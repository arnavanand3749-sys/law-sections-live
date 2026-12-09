import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SignIn, SignUp } from '@clerk/react';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';

const clerkEnabled = Boolean(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);

function ClerkAuthScreen({ signUp, onUseLegacy, redirectUrl }) {
  return (
    <div className="container-narrow" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem', gap: '1rem' }}>
      {signUp
        ? <SignUp signInUrl="/login" fallbackRedirectUrl={redirectUrl} />
        : <SignIn signUpUrl="/login?mode=signup" fallbackRedirectUrl={redirectUrl} />}
      <button type="button" onClick={onUseLegacy} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', textDecoration: 'underline', fontSize: '0.9rem' }}>
        Have an existing LawSections account? Use the previous sign-in
      </button>
    </div>
  );
}

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotMessage, setForgotMessage] = useState('');
  const [useLegacy, setUseLegacy] = useState(false);

  const { login, signup, resetPassword, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    const emailVerified = new URLSearchParams(location.search).get('emailVerified') === '1';
    if (!emailVerified || authLoading) return;

    if (user) {
      navigate(from, { replace: true });
      return;
    }

    setIsLogin(true);
    setForgotMessage('Your email has been verified. Please log in to continue.');
  }, [authLoading, from, location.search, navigate, user]);

  if (clerkEnabled && !useLegacy) {
    return (
      <ClerkAuthScreen
        signUp={new URLSearchParams(location.search).get('mode') === 'signup'}
        onUseLegacy={() => setUseLegacy(true)}
        redirectUrl={from}
      />
    );
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (isLogin) {
      if (!formData.email || !formData.password) {
        return setError('Please fill in all fields');
      }
      try {
        setLoading(true);
        await login(formData.email, formData.password);
        navigate(from, { replace: true });
      } catch (err) {
        setError(err.response?.data?.error || err.message || 'Failed to login');
      } finally {
        setLoading(false);
      }
    } else {
      if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
        return setError('Please fill in all fields');
      }
      if (formData.password.length < 6) {
        return setError('Password must be at least 6 characters');
      }
      if (formData.password !== formData.confirmPassword) {
        return setError('Passwords do not match');
      }
      try {
        setLoading(true);
        await signup(formData.fullName, formData.email, formData.password);
        setForgotMessage('Account created. Check your email and confirm your address before logging in.');
        setIsLogin(true);
      } catch (err) {
        setError(err.response?.data?.error || err.message || 'Failed to sign up');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setForgotMessage('');
    if (!formData.email) {
      return setError('Please enter your email');
    }
    try {
      setLoading(true);
      await resetPassword(formData.email);
      setForgotMessage('Password reset link sent to your email.');
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  if (showForgot) {
    return (
      <div className="container-narrow" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem', fontFamily: 'var(--serif)' }}>Reset Password</h2>
          
          {error && (
            <div style={{ backgroundColor: 'rgba(248, 113, 113, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '0.75rem 1rem', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {forgotMessage && (
            <div style={{ backgroundColor: 'rgba(52, 211, 153, 0.1)', border: '1px solid var(--accent)', color: 'var(--accent)', padding: '0.75rem 1rem', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <span>{forgotMessage}</span>
            </div>
          )}

          <form onSubmit={handleForgotSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="email" 
                  name="email"
                  className="form-input" 
                  placeholder="name@example.com" 
                  style={{ paddingLeft: '2.75rem' }}
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <button type="submit" className="btn-pill primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }} disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'} 
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>
          
          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <button onClick={() => { setShowForgot(false); setError(''); setForgotMessage(''); }} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', textDecoration: 'underline' }}>
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-narrow" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '0' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-dim)' }}>
          <button 
            type="button"
            style={{ flex: 1, padding: '1.25rem', background: 'none', border: 'none', borderBottom: isLogin ? '2px solid var(--accent)' : '2px solid transparent', color: isLogin ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', transition: 'var(--transition)' }}
            onClick={() => { setIsLogin(true); setError(''); }}
          >
            Login
          </button>
          <button 
            type="button"
            style={{ flex: 1, padding: '1.25rem', background: 'none', border: 'none', borderBottom: !isLogin ? '2px solid var(--accent)' : '2px solid transparent', color: !isLogin ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', transition: 'var(--transition)' }}
            onClick={() => { setIsLogin(false); setError(''); }}
          >
            Sign Up
          </button>
        </div>

        <div style={{ padding: '2rem' }}>
          {error && (
            <div style={{ backgroundColor: 'rgba(248, 113, 113, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '0.75rem 1rem', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {forgotMessage && (
            <div style={{ backgroundColor: 'rgba(52, 211, 153, 0.1)', border: '1px solid var(--accent)', color: 'var(--accent)', padding: '0.75rem 1rem', borderRadius: 'var(--radius)', marginBottom: '1.5rem' }}>
              {forgotMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    name="fullName"
                    className="form-input" 
                    placeholder="John Doe" 
                    style={{ paddingLeft: '2.75rem' }}
                    value={formData.fullName}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            )}
            
            <div className="form-group" style={{ marginBottom: '1.25rem' }}>
              <label>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="email" 
                  name="email"
                  className="form-input" 
                  placeholder="name@example.com" 
                  style={{ paddingLeft: '2.75rem' }}
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label>Password</label>
                {isLogin && (
                  <button type="button" onClick={() => { setShowForgot(true); setError(''); }} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: '0.875rem', cursor: 'pointer' }}>
                    Forgot?
                  </button>
                )}
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="password" 
                  name="password"
                  className="form-input" 
                  placeholder="••••••••" 
                  style={{ paddingLeft: '2.75rem' }}
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {!isLogin && (
              <div className="form-group" style={{ marginTop: '1.25rem' }}>
                <label>Confirm Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    type="password" 
                    name="confirmPassword"
                    className="form-input" 
                    placeholder="••••••••" 
                    style={{ paddingLeft: '2.75rem' }}
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            )}

            <button type="submit" className="btn-pill primary" style={{ width: '100%', justifyContent: 'center', marginTop: '2rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }} disabled={loading}>
              {loading ? 'Processing...' : (isLogin ? 'Login' : 'Create Account')} 
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
