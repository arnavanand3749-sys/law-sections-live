import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { createAdminLawyer } from '../services/adminService';

const initialForm = {
  fullName: '', email: '', enrollmentNumber: '', specialization: '', city: '', state: '',
  experienceYears: '', consultationFee: '', languages: 'Hindi, English',
  consultationTypes: 'In-Person, Phone, Video', practiceAreas: '', education: '', officeDetails: '', bio: ''
};

export default function AdminAddLawyer() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const lawyer = await createAdminLawyer(form);
      navigate(`/admin/applications/${lawyer.id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Could not create the lawyer profile');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = { width: '100%', padding: '0.75rem 1rem', background: 'rgba(4, 8, 15, 0.38)', border: '1px solid var(--border-dim)', borderRadius: '8px', color: 'var(--text-primary)', font: 'inherit' };
  const fields = [
    ['fullName', 'Lawyer full name', 'text'], ['email', 'Registered user email', 'email'],
    ['enrollmentNumber', 'Bar enrollment number', 'text'], ['specialization', 'Specialization', 'text'],
    ['city', 'City', 'text'], ['state', 'State', 'text'], ['experienceYears', 'Years of experience', 'number'],
    ['consultationFee', 'Consultation fee (₹)', 'number'], ['languages', 'Languages (comma-separated)', 'text'],
    ['consultationTypes', 'Consultation types (comma-separated)', 'text'], ['practiceAreas', 'Practice areas (comma-separated)', 'text'],
    ['education', 'Education', 'text'], ['officeDetails', 'Office details', 'text']
  ];

  return (
    <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
      <Link to="/admin/applications" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}><ArrowLeft size={18} /> Back to lawyer management</Link>
      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}><UserPlus color="var(--accent)" /><h1 style={{ color: 'var(--text-primary)', margin: 0 }}>Add Lawyer</h1></div>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>The person must already have a registered account. This creates a pending lawyer profile for you to review and approve before it appears publicly.</p>
        {error && <div style={{ color: 'var(--danger)', background: 'var(--danger-dim)', padding: '0.85rem 1rem', borderRadius: '8px', marginBottom: '1rem' }}>{error}</div>}
        <form onSubmit={submit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {fields.map(([name, label, type]) => <label key={name} className="form-group" style={{ margin: 0 }}><span>{label}{['fullName', 'email', 'enrollmentNumber', 'specialization', 'city', 'state'].includes(name) ? ' *' : ''}</span><input required={['fullName', 'email', 'enrollmentNumber', 'specialization', 'city', 'state'].includes(name)} type={type} name={name} value={form[name]} onChange={update} style={inputStyle} /></label>)}
          </div>
          <label className="form-group" style={{ marginTop: '1rem' }}><span>Professional bio</span><textarea name="bio" value={form.bio} onChange={update} rows="5" style={inputStyle} placeholder="A short public introduction for the lawyer profile" /></label>
          <button type="submit" className="btn-pill primary" disabled={loading} style={{ marginTop: '0.5rem' }}>{loading ? 'Creating profile…' : 'Create pending lawyer profile'}</button>
        </form>
      </div>
    </div>
  );
}
