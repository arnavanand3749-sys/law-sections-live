import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const { updatePassword } = useAuth();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      await updatePassword(password);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'This reset link is invalid or has expired. Please request a new one.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-narrow" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '2rem' }}>
        <h1 style={{ color: 'var(--text-primary)', marginTop: 0, fontFamily: 'var(--serif)' }}>Choose a new password</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Set a new password for your LawSections account.</p>

        {error && (
          <div style={{ backgroundColor: 'rgba(248, 113, 113, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '0.75rem 1rem', borderRadius: 'var(--radius)', display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <AlertCircle size={18} /><span>{error}</span>
          </div>
        )}

        {success ? (
          <div>
            <div style={{ color: 'var(--accent)', display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1.5rem' }}>
              <CheckCircle size={20} /><span>Password updated successfully.</span>
            </div>
            <button className="btn-pill primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => navigate('/dashboard', { replace: true })}>
              Continue to dashboard
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>New password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="form-input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength="6" required style={{ paddingLeft: '2.75rem' }} />
              </div>
            </div>
            <div className="form-group">
              <label>Confirm new password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="form-input" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength="6" required style={{ paddingLeft: '2.75rem' }} />
              </div>
            </div>
            <button type="submit" className="btn-pill primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Updating...' : 'Update password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
