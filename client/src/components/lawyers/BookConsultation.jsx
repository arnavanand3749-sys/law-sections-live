import React, { useState } from 'react';
import { createConsultation } from '../../services/consultationService';

export default function BookConsultation({ lawyer, isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    type: 'Video',
    issueDescription: '',
    preferredDate: '',
    phoneNumber: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (lawyer?.isDemo) {
      setSuccess(true);
      setLoading(false);
      return;
    }
    
    try {
      await createConsultation({
        lawyerId: lawyer.id,
        consultationType: formData.type,
        description: formData.issueDescription,
        scheduledAt: formData.preferredDate ? new Date(formData.preferredDate).toISOString() : undefined,
        userPhone: formData.phoneNumber,
        userEmail: formData.email
      });
      setSuccess(true);
      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Failed to book consultation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
        <h2>Book Consultation with {lawyer?.name || 'Lawyer'}</h2>
        
        {success ? (
          <div className="success-state" style={{ color: 'var(--accent)', marginTop: '2rem' }}>
            <p>{lawyer?.isDemo ? 'Demo booking saved for showcase purposes. No real consultation has been created.' : 'Consultation request sent! The lawyer will review your request.'}</p>
            <button className="btn-pill" onClick={onClose} style={{ marginTop: '1rem' }}>Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
            <div className="form-group">
              <label>Consultation Type</label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {['In-Person', 'Phone', 'Video'].map(type => (
                  <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'normal' }}>
                    <input
                      type="radio"
                      name="type"
                      value={type}
                      checked={formData.type === type}
                      onChange={handleChange}
                    />
                    {type}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="issueDescription">Describe Your Legal Issue</label>
              <textarea
                id="issueDescription"
                name="issueDescription"
                className="form-textarea"
                required
                maxLength={2000}
                value={formData.issueDescription}
                onChange={handleChange}
                placeholder="Briefly describe what you need help with..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="preferredDate">Preferred Date & Time</label>
              <input
                type="datetime-local"
                id="preferredDate"
                name="preferredDate"
                className="form-input"
                required
                value={formData.preferredDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                className="form-input"
                required
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
            </div>

            {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
              <button type="button" className="btn-pill" onClick={onClose} disabled={loading}>
                Cancel
              </button>
              <button type="submit" className="btn-pill primary" disabled={loading}>
                {loading ? 'Sending...' : 'Request Consultation'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
