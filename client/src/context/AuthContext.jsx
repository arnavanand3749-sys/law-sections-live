import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useAuth as useClerkAuth, useClerk, useUser as useClerkUser } from '@clerk/react';
import { API_BASE_URL } from '../utils/constants';

const AuthContext = createContext(null);
const PROFILE_REFRESH_MAX_AGE_MS = 5 * 60 * 1000;
const clerkEnabled = Boolean(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);

// Keep Clerk-specific hooks in a child component. That lets local development
// and the legacy Supabase login keep working until Clerk keys are configured.
function ClerkSessionBridge({ onSession, onSignedOut, onReady }) {
  const { isLoaded, isSignedIn, getToken } = useClerkAuth();
  const { user } = useClerkUser();
  const { signOut } = useClerk();

  useEffect(() => {
    onReady(signOut);
    return () => onReady(null);
  }, [onReady, signOut]);

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      onSignedOut();
      return;
    }

    let active = true;
    getToken().then((token) => {
      if (active && token) onSession(token, user);
    }).catch((error) => console.warn('Clerk token error:', error.message));
    return () => { active = false; };
  }, [getToken, isLoaded, isSignedIn, onSession, onSignedOut, user]);

  return null;
}

// Lazy-load Supabase only when credentials exist
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let supabasePromise = null;
if (supabaseUrl && supabaseAnonKey) {
  supabasePromise = import('@supabase/supabase-js').then(({ createClient }) => {
    return createClient(supabaseUrl, supabaseAnonKey);
  }).catch(e => {
    console.warn('Supabase init failed:', e.message);
    return null;
  });
}

const parseJsonSafe = async (res) => {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error(res.ok ? 'Invalid server response' : `Server error (${res.status})`);
  }
};

const getErrorMessage = (data, fallback) => {
  if (data?.error) return data.error;
  if (data?.message) return data.message;
  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.map(({ message }) => message).filter(Boolean).join('. ') || fallback;
  }
  return fallback;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [supabase, setSupabase] = useState(null);
  const profileRef = useRef(null);
  const sessionRef = useRef(null);
  const lastProfileTokenRef = useRef(null);
  const lastProfileFetchAtRef = useRef(0);
  const inFlightProfileRequestRef = useRef(null);
  const authSourceRef = useRef(null);
  const clerkSignOutRef = useRef(null);

  const setCurrentProfile = useCallback((nextProfile) => {
    profileRef.current = nextProfile;
    setProfile(nextProfile);
  }, []);

  const setCurrentSession = useCallback((nextSession) => {
    sessionRef.current = nextSession;
    setSession(nextSession);
  }, []);

  const clearAuthState = useCallback(() => {
    inFlightProfileRequestRef.current = null;
    lastProfileTokenRef.current = null;
    lastProfileFetchAtRef.current = 0;
    authSourceRef.current = null;
    localStorage.removeItem('token');
    setUser(null);
    setCurrentProfile(null);
    setCurrentSession(null);
  }, [setCurrentProfile, setCurrentSession]);

  // The backend remains the authority for roles. This helper only deduplicates
  // identical in-flight requests and reuses a short-lived in-memory profile.
  const fetchProfile = useCallback(async (token, { force = false } = {}) => {
    if (!token) {
      setCurrentProfile(null);
      return null;
    }

    const inFlight = inFlightProfileRequestRef.current;
    if (inFlight?.token === token) {
      return inFlight.promise;
    }

    const profileIsFresh = (
      !force &&
      profileRef.current &&
      lastProfileTokenRef.current === token &&
      Date.now() - lastProfileFetchAtRef.current < PROFILE_REFRESH_MAX_AGE_MS
    );
    if (profileIsFresh) return profileRef.current;

    const request = (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await parseJsonSafe(res);
          if (data.success && data.data?.user) {
            lastProfileTokenRef.current = token;
            lastProfileFetchAtRef.current = Date.now();
            setCurrentProfile(data.data.user);
            return data.data.user;
          }
        } else if (res.status === 401) {
          clearAuthState();
        }
      } catch (error) {
        console.warn('Profile fetch failed:', error.message);
      } finally {
        if (inFlightProfileRequestRef.current?.promise === request) {
          inFlightProfileRequestRef.current = null;
        }
      }
      return null;
    })();

    inFlightProfileRequestRef.current = { token, promise: request };
    return request;
  }, [clearAuthState, setCurrentProfile]);

  const syncClerkSession = useCallback(async (token, clerkUser) => {
    if (!token) return;
    const accountChanged = authSourceRef.current !== 'clerk'
      || sessionRef.current?.access_token !== token;
    if (accountChanged) {
      setCurrentProfile(null);
      lastProfileTokenRef.current = null;
      lastProfileFetchAtRef.current = 0;
    }
    authSourceRef.current = 'clerk';
    localStorage.setItem('token', token);
    setCurrentSession({ access_token: token, user: clerkUser });
    setUser(clerkUser);
    await fetchProfile(token, { force: accountChanged });
    setLoading(false);
  }, [fetchProfile, setCurrentProfile, setCurrentSession]);

  const handleClerkSignedOut = useCallback(() => {
    // Do not erase a legacy Supabase session merely because Clerk has no
    // session. This is what keeps existing accounts working during migration.
    if (authSourceRef.current === 'clerk') clearAuthState();
    setLoading(false);
  }, [clearAuthState]);

  const setClerkSignOut = useCallback((signOut) => {
    clerkSignOutRef.current = signOut;
  }, []);

  useEffect(() => {
    let mounted = true;
    let subscription = null;

    if (clerkEnabled) {
      setLoading(false);
      return () => { mounted = false; };
    }

    const initAuth = async () => {
      try {
        if (!supabasePromise) {
          // Fallback: restore session from stored JWT token via backend /auth/me
          const storedToken = localStorage.getItem('token');
          if (storedToken) {
            const userProfile = await fetchProfile(storedToken);
            if (mounted && userProfile) {
              setUser(userProfile);
              setCurrentSession({ access_token: storedToken });
            }
          }
          return;
        }

        const client = await supabasePromise;
        if (!mounted) return;

        if (!client) {
          const storedToken = localStorage.getItem('token');
          if (storedToken) {
            const userProfile = await fetchProfile(storedToken);
            if (mounted && userProfile) {
              setUser(userProfile);
              setCurrentSession({ access_token: storedToken });
            }
          }
          return;
        }

        setSupabase(client);

        const { data: { session: currentSession } } = await client.auth.getSession();
        if (!mounted) return;

        if (currentSession?.user) {
          setCurrentSession(currentSession);
          setUser(currentSession.user);
          localStorage.setItem('token', currentSession.access_token);
          await fetchProfile(currentSession.access_token, { force: true });
        } else {
          // Also check if a token was stored without Supabase session
          const storedToken = localStorage.getItem('token');
          if (storedToken) {
            const userProfile = await fetchProfile(storedToken);
            if (mounted && userProfile) {
              setUser(userProfile);
              setCurrentSession({ access_token: storedToken });
            } else {
              localStorage.removeItem('token');
            }
          }
        }

        const { data: authListener } = client.auth.onAuthStateChange(
          (event, newSession) => {
            if (!mounted) return;

            // getSession is the sole bootstrap path. INITIAL_SESSION can be
            // emitted with null while a just-completed server login is being
            // copied into this browser client, so it must not clear auth state.
            if (event === 'INITIAL_SESSION') {
              setLoading(false);
              return;
            }

            if (event === 'SIGNED_OUT') {
              clearAuthState();
              setLoading(false);
              return;
            }

            if (!newSession?.user) {
              setLoading(false);
              return;
            }

            const previousAuthUserId = sessionRef.current?.user?.id;
            const nextAuthUserId = newSession?.user?.id;
            if (previousAuthUserId && nextAuthUserId && previousAuthUserId !== nextAuthUserId) {
              // Do not briefly show the prior account's role or profile during
              // an account switch while the new server profile is loading.
              setCurrentProfile(null);
              lastProfileTokenRef.current = null;
              lastProfileFetchAtRef.current = 0;
            }
            setCurrentSession(newSession);
            setUser(newSession.user);
            localStorage.setItem('token', newSession.access_token);
            // A token refresh only changes credentials, not the profile or role
            // stored by the API. SIGNED_IN and USER_UPDATED do revalidate it.
            if (event === 'SIGNED_IN' || event === 'USER_UPDATED') {
              void fetchProfile(newSession.access_token, { force: true });
            }
            setLoading(false);
          }
        );
        subscription = authListener?.subscription || null;

        const refreshOnReturn = () => {
          if (document.visibilityState !== 'visible') return;
          const token = sessionRef.current?.access_token || localStorage.getItem('token');
          if (token) void fetchProfile(token);
        };
        window.addEventListener('focus', refreshOnReturn);
        document.addEventListener('visibilitychange', refreshOnReturn);

        const previousSubscription = subscription;
        subscription = {
          unsubscribe: () => {
            previousSubscription?.unsubscribe();
            window.removeEventListener('focus', refreshOnReturn);
            document.removeEventListener('visibilitychange', refreshOnReturn);
          }
        };
      } catch (err) {
        console.warn('Auth initialization error:', err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    initAuth();

    return () => {
      mounted = false;
      if (subscription) subscription.unsubscribe();
    };
  }, [clearAuthState, fetchProfile, setCurrentSession]);

  const applyAuthSession = async (sess, userProfile) => {
    if (sess?.access_token) {
      authSourceRef.current = 'supabase';
      localStorage.setItem('token', sess.access_token);
      setCurrentSession(sess);
    }
    if (userProfile) {
      setCurrentProfile(userProfile);
      setUser(userProfile);
    }
    if (sess?.access_token && sess?.refresh_token) {
      // Login/signup is performed by the backend. Mirror that session into the
      // browser Supabase client so it owns automatic token refresh as well.
      const client = supabase || await supabasePromise;
      if (!client) return;
      await client.auth.setSession({
        access_token: sess.access_token,
        refresh_token: sess.refresh_token,
      }).catch((e) => console.warn('Supabase setSession warning:', e.message));
    }
  };

  const login = async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await parseJsonSafe(res);
    if (!res.ok || !data.success) {
      throw new Error(getErrorMessage(data, 'Login failed'));
    }
    const { session: sess, user: userProfile } = data.data || {};
    await applyAuthSession(sess, userProfile);
    return data;
  };

  const signup = async (fullName, email, password, phone) => {
    const res = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password, phone })
    });
    const data = await parseJsonSafe(res);
    if (!res.ok || !data.success) {
      throw new Error(getErrorMessage(data, 'Signup failed'));
    }
    const { session: sess, user: userProfile } = data.data || {};
    // When email confirmation is enabled, Supabase intentionally does not
    // issue a session until the user follows the confirmation link.
    if (!data.data?.requiresEmailVerification) {
      await applyAuthSession(sess, userProfile);
    }
    return data;
  };

  const logout = async () => {
    if (authSourceRef.current === 'clerk') {
      await clerkSignOutRef.current?.().catch(() => {});
      clearAuthState();
      return;
    }
    const token = localStorage.getItem('token');
    if (token) {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      }).catch(() => {});
    }
    if (supabase) await supabase.auth.signOut().catch(() => {});
    clearAuthState();
  };

  const resetPassword = async (email) => {
    const res = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await parseJsonSafe(res);
    if (!res.ok || !data.success) {
      throw new Error(getErrorMessage(data, 'Failed to send reset link'));
    }
    return data;
  };

  const updatePassword = async (password) => {
    const client = supabase || await supabasePromise;
    if (!client) {
      throw new Error('Password recovery is unavailable. Please try again shortly.');
    }

    const { error: updateError } = await client.auth.updateUser({ password });
    if (updateError) throw new Error(updateError.message);
  };

  const getSupabaseClient = async () => {
    const client = supabase || await supabasePromise;
    if (!client) {
      throw new Error('Phone verification is unavailable. Please try again shortly.');
    }
    return client;
  };

  const sendPhoneOtp = async (phone) => {
    const client = await getSupabaseClient();
    const { error } = await client.auth.updateUser({ phone });
    if (error) throw new Error(error.message);
  };

  const verifyPhoneOtp = async (phone, token) => {
    const client = await getSupabaseClient();
    const { data, error } = await client.auth.verifyOtp({
      phone,
      token,
      type: 'phone_change'
    });
    if (error) throw new Error(error.message);

    const accessToken = data.session?.access_token || sessionRef.current?.access_token || localStorage.getItem('token');
    if (!accessToken) throw new Error('Your session has expired. Please log in and try again.');

    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({ phone })
    });
    const profileResult = await parseJsonSafe(res);
    if (!res.ok || !profileResult.success) {
      throw new Error(getErrorMessage(profileResult, 'Phone was verified but could not be saved to your profile.'));
    }

    // The profile is the trusted application record. Clear the temporary
    // unverified number from Auth metadata once the OTP has been accepted.
    await client.auth.updateUser({ data: { pending_phone: null } });
    await fetchProfile(accessToken, { force: true });
    return profileResult.data?.user;
  };

  const value = {
    user,
    profile,
    session,
    loading,
    isAuthenticated: !!(user || profile),
    isAdmin: profile?.role === 'ADMIN',
    isLawyer: profile?.role === 'LAWYER',
    login,
    signup,
    logout,
    resetPassword,
    updatePassword,
    sendPhoneOtp,
    verifyPhoneOtp,
    refreshProfile: () => fetchProfile(localStorage.getItem('token'), { force: true })
  };

  return (
    <AuthContext.Provider value={value}>
      {clerkEnabled && (
        <ClerkSessionBridge
          onSession={syncClerkSession}
          onSignedOut={handleClerkSignedOut}
          onReady={setClerkSignOut}
        />
      )}
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
