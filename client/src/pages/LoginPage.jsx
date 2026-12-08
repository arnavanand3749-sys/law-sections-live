import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SignIn, SignUp } from '@clerk/react';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Phone, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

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
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotMessage, setForgotMessage] = useState('');
  const [showPhoneVerification, setShowPhoneVerification] = useState(false);
  const [showEmailConfirmation, setShowEmailConfirmation] = useState(false);
  const [phoneCodeSent, setPhoneCodeSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [verificationPhone, setVerificationPhone] = useState('');
  const [useLegacy, setUseLegacy] = useState(false);

  const { login, signup, resetPassword, sendPhoneOtp, verifyPhoneOtp, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    const emailVerified = new URLSearchParams(location.search).get('emailVerified') === '1';
    const pendingPhone = user?.user_metadata?.pending_phone || localStorage.getItem('lawsections-pending-phone');
    if (emailVerified && pendingPhone) {
      setVerificationPhone(pendingPhone);
      setShowEmailConfirmation(false);
      setShowPhoneVerification(true);
      setPhoneCodeSent(false);
    }
  }, [location.search, user]);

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
      if (!formData.fullName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
        return setError('Please fill in all fields');
      }
      const normalizedPhone = formData.phone.replace(/[\s()-]/g, '');
      if (!/^\+[1-9]\d{7,14}$/.test(normalizedPhone)) {
        return setError('Enter your mobile number with country code, for example +919876543210');
      }
      if (formData.password.length < 6) {
        return setError('Password must be at least 6 characters');
      }
      if (formData.password !== formData.confirmPassword) {
        return setError('Passwords do not match');
      }
      try {
        setLoading(true);
        await signup(formData.fullName, formData.email, formData.password, normalizedPhone);
        setVerificationPhone(normalizedPhone);
        localStorage.setItem('lawsections-pending-phone', normalizedPhone);
        setShowEmailConfirmation(true);
      } catch (err) {
        setError(err.response?.data?.error || err.message || 'Failed to sign up');
      } finally {
        setLoading(false);
      }
    }
  };

  const handlePhoneVerification = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^\d{6}$/.test(otp)) {
      return setError('Enter the 6-digit code sent to your phone');
    }
    try {
      setLoading(true);
      await verifyPhoneOtp(verificationPhone, otp);
      localStorage.removeItem('lawsections-pending-phone');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'The verification code could not be confirmed');
    } finally {
      setLoading(false);
    }
  };

  const resendPhoneOtp = async () => {
    try {
      setLoading(true);
      setError('');
      await sendPhoneOtp(verificationPhone);
      setPhoneCodeSent(true);
      setForgotMessage('A new verification code has been sent.');
    } catch (err) {
      setError(err.message || 'Unable to resend the verification code');
    } finally {
      setLoading(false);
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

  if (showEmailConfirmation) {
    return (
      <div className="container-narrow" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '2rem', textAlign: 'center' }}>
          <Mail size={30} style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginTop: 0 }}>Confirm your email</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>We sent a confirmation link to <strong>{formData.email}</strong>. Open it first, then we’ll send the SMS verification code to your mobile.</p>
        </div>
      </div>
    );
  }

  if (showPhoneVerification) {
    return (
      <div className="container-narrow" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--accent)' }}>
            <ShieldCheck size={26} />
            <h2 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--serif)', margin: 0 }}>Verify your mobile</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginTop: 0, marginBottom: '1.5rem' }}>
            {phoneCodeSent ? `We sent a 6-digit code to ${verificationPhone}. Enter it to verify your number.` : `Your email is confirmed. Send a 6-digit SMS code to ${verificationPhone} to finish signing up.`}
          </p>

          {error && (
            <div style={{ backgroundColor: 'rgba(248, 113, 113, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '0.75rem 1rem', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <AlertCircle size={18} /><span>{error}</span>
            </div>
          )}
          {forgotMessage && (
            <div style={{ backgroundColor: 'rgba(52, 211, 153, 0.1)', border: '1px solid var(--accent)', color: 'var(--accent)', padding: '0.75rem 1rem', borderRadius: 'var(--radius)', marginBottom: '1.5rem' }}>{forgotMessage}</div>
          )}

          {phoneCodeSent && <form onSubmit={handlePhoneVerification}>
            <div className="form-group">
              <label>Verification code</label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                className="form-input"
                placeholder="123456"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                style={{ letterSpacing: '0.35em', textAlign: 'center', fontSize: '1.2rem' }}
              />
            </div>
            <button type="submit" className="btn-pill primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem' }} disabled={loading}>
              {loading ? 'Verifying...' : 'Verify mobile'}
            </button>
          </form>}
          <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
            <button type="button" onClick={resendPhoneOtp} disabled={loading} className={phoneCodeSent ? '' : 'btn-pill primary'} style={phoneCodeSent ? { background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline' } : { minWidth: '190px' }}>
              {loading ? 'Sending...' : (phoneCodeSent ? 'Resend code' : 'Send verification code')}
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

            {!isLogin && (
              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label>Mobile Number</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    placeholder="+919876543210"
                    style={{ paddingLeft: '2.75rem' }}
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <small style={{ display: 'block', marginTop: '0.4rem', color: 'var(--text-muted)' }}>Include your country code. We’ll send a verification code by SMS.</small>
              </div>
            )}
            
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
