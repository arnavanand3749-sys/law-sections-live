import React, { createContext, useContext, useState, useEffect } from 'react';
import { API_BASE_URL } from '../utils/constants';

const AuthContext = createContext(null);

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

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [supabase, setSupabase] = useState(null);

  // Fetch profile from backend
  const fetchProfile = async (token) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success) setProfile(data.data.user);
      }
    } catch (error) {
      console.warn('Profile fetch failed:', error.message);
      setProfile(null);
    }
  };

  useEffect(() => {
    let mounted = true;

    if (!supabasePromise) {
      // No Supabase credentials — skip auth, just render the app
      setLoading(false);
      return;
    }

    supabasePromise.then(client => {
      if (!mounted || !client) {
        setLoading(false);
        return;
      }
      setSupabase(client);

      client.auth.getSession().then(({ data: { session } }) => {
        if (!mounted) return;
        setSession(session);
        setUser(session?.user || null);
        if (session?.user) {
          localStorage.setItem('token', session.access_token);
          fetchProfile(session.access_token);
        } else {
          localStorage.removeItem('token');
        }
        setLoading(false);
      }).catch(() => {
        if (mounted) setLoading(false);
      });

      const { data: { subscription } } = client.auth.onAuthStateChange(
        async (_event, session) => {
          setSession(session);
          setUser(session?.user || null);
          if (session?.user) {
            localStorage.setItem('token', session.access_token);
            await fetchProfile(session.access_token);
          } else {
            setProfile(null);
            localStorage.removeItem('token');
          }
          setLoading(false);
        }
      );

      return () => subscription.unsubscribe();
    });

    return () => { mounted = false; };
  }, []);

  const login = async (email, password) => {
    if (!supabase) throw new Error('Authentication not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in client/.env');
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Login failed');
    const { session: sess, user: userProfile } = data.data;
    if (sess) {
      await supabase.auth.setSession({
        access_token: sess.access_token,
        refresh_token: sess.refresh_token,
      });
      setProfile(userProfile);
    }
    return data;
  };

  const signup = async (fullName, email, password) => {
    if (!supabase) throw new Error('Authentication not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in client/.env');
    const res = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Signup failed');
    const { session: sess, user: userProfile } = data.data;
    if (sess) {
      await supabase.auth.setSession({
        access_token: sess.access_token,
        refresh_token: sess.refresh_token,
      });
      setProfile(userProfile);
    }
    return data;
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut().catch(() => {});
    setUser(null);
    setProfile(null);
    setSession(null);
    localStorage.removeItem('token');
  };

  const resetPassword = async (email) => {
    const res = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return res.json();
  };

  const value = {
    user,
    profile,
    session,
    loading,
    isAuthenticated: !!user,
    isAdmin: profile?.role === 'ADMIN',
    isLawyer: profile?.role === 'LAWYER',
    login,
    signup,
    logout,
    resetPassword
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
