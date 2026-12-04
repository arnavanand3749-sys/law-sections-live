import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle, ChevronRight, ChevronLeft, File } from 'lucide-react';
import { API_BASE_URL } from '../utils/constants';

const LawyerRegisterPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    enrollmentNumber: '',
    specialization: '',
    practiceAreas: '',
    experienceYears: '',
    languages: '',
    consultationFee: '',
    bio: '',
    education: '',
    officeAddress: '',
    websiteUrl: '',
    linkedinUrl: '',
    googleBusinessUrl: ''
  });

  const [files, setFiles] = useState({
    enrollmentCertificate: null,
    idProof: null,
    photo: null,
    degree: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;
    if (selectedFiles.length > 0) {
      setFiles(prev => ({ ...prev, [name]: selectedFiles[0] }));
    }
  };

  const validateStep = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.city || !formData.state) return false;
    } else if (step === 2) {
      if (!formData.enrollmentNumber || !formData.specialization || !formData.experienceYears) return false;
    } else if (step === 4) {
      if (!files.enrollmentCertificate || !files.idProof || !files.photo) return false;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(s => s + 1);
      setError(null);
    } else {
      setError('Please fill all required fields before proceeding.');
    }
  };

  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Create FormData to send files and data
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== '') submitData.append(key, value.trim ? value.trim() : value);
      });
      Object.keys(files).forEach(key => {
        if (files[key]) submitData.append(key, files[key]);
      });

      // Do not use the shared JSON API client for FormData: it sets a JSON content
      // type globally. Native fetch leaves the multipart boundary to the browser,
      // allowing Multer to read both fields and uploaded documents.
      const response = await fetch(`${API_BASE_URL}/lawyers/register`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
        body: submitData
      });
      const responseData = await response.json().catch(() => ({}));
      if (!response.ok) {
        const requestError = new Error(
          responseData.errors?.map((item) => item.message).filter(Boolean).join(' ') ||
          responseData.error || responseData.message || `Request failed with status ${response.status}`
        );
        requestError.response = { data: responseData };
        throw requestError;
      }
      
      setStep(6); // Success step
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const states = ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Uttar Pradesh', 'West Bengal', 'Rajasthan', 'Kerala', 'Telangana'];
  const specializations = ['Criminal Law', 'Family Law', 'Property Law', 'Corporate Law', 'Cyber Law', 'Constitutional Law', 'Tax Law', 'Labour Law', 'Civil Law', 'Other'];

  return (
    <div className="container" style={{ padding: '3rem 1rem' }}>
      {step < 6 && (
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ color: 'var(--text-primary)', textAlign: 'center', marginBottom: '0.5rem' }}>Apply for Lawyer Role</h1>
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '2rem' }}>Submit your details and documents for administrator review. Your public profile is shown only after approval.</p>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ position: 'absolute', top: '50%', left: '0', right: '0', height: '2px', background: 'var(--border-dim)', zIndex: 0 }}></div>
            <div style={{ position: 'absolute', top: '50%', left: '0', width: `${((step - 1) / 4) * 100}%`, height: '2px', background: 'var(--accent)', zIndex: 1, transition: 'width 0.3s' }}></div>
            
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} style={{ 
                width: '32px', height: '32px', borderRadius: '50%', 
                background: step >= i ? 'var(--accent)' : 'var(--bg-deep)', 
                border: step >= i ? 'none' : '2px solid var(--border-dim)',
                color: step >= i ? '#000' : 'var(--text-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
                fontWeight: 'bold', fontSize: '0.9rem', transition: 'all 0.3s'
              }}>
                {step > i ? <CheckCircle size={16} /> : i}
              </div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="glass-card" style={{ padding: '1rem', marginBottom: '2rem', borderLeft: '4px solid var(--danger)', color: 'var(--text-primary)' }}>
          {error}
        </div>
      )}

      {step < 6 && (
        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <form onSubmit={step === 5 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
            
            {step === 1 && (
              <div>
                <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Personal Information</h2>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" name="fullName" className="form-input" value={formData.fullName} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" name="email" className="form-input" value={formData.email} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="phone" className="form-input" value={formData.phone} onChange={handleInputChange} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label>City *</label>
                    <input type="text" name="city" className="form-input" value={formData.city} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <select name="state" className="form-select" value={formData.state} onChange={handleInputChange} required>
                      <option value="">Select State</option>
                      {states.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Professional Details</h2>
                <div className="form-group">
                  <label>Bar Council Enrollment Number *</label>
                  <input type="text" name="enrollmentNumber" className="form-input" value={formData.enrollmentNumber} onChange={handleInputChange} required placeholder="e.g. MAH/123/2010" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label>Specialization *</label>
                    <select name="specialization" className="form-select" value={formData.specialization} onChange={handleInputChange} required>
                      <option value="">Select Specialization</option>
                      {specializations.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Years of Experience *</label>
                    <input type="number" name="experienceYears" className="form-input" value={formData.experienceYears} onChange={handleInputChange} required min="0" max="70" step="1" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Practice Areas (comma separated)</label>
                  <input type="text" name="practiceAreas" className="form-input" value={formData.practiceAreas} onChange={handleInputChange} placeholder="e.g. Divorce, Child Custody, Alimony" />
                </div>
                <div className="form-group">
                  <label>Languages (comma separated)</label>
                  <input type="text" name="languages" className="form-input" value={formData.languages} onChange={handleInputChange} placeholder="e.g. English, Hindi, Marathi" />
                </div>
                <div className="form-group">
                  <label>Consultation Fee (₹)</label>
                  <input type="number" name="consultationFee" className="form-input" value={formData.consultationFee} onChange={handleInputChange} min="0" step="1" placeholder="e.g. 1500" />
                </div>
                <div className="form-group">
                  <label>Short Bio</label>
                  <textarea name="bio" className="form-textarea" value={formData.bio} onChange={handleInputChange} placeholder="Brief description of your practice and achievements..."></textarea>
                </div>
                <div className="form-group">
                  <label>Education</label>
                  <textarea name="education" className="form-textarea" value={formData.education} onChange={handleInputChange} placeholder="e.g. LL.B. from Delhi University (2010)" style={{ minHeight: '80px' }}></textarea>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Office & Links</h2>
                <div className="form-group">
                  <label>Office / Chamber Address</label>
                  <textarea name="officeAddress" className="form-textarea" value={formData.officeAddress} onChange={handleInputChange} placeholder="Full address of your primary office or chamber..." style={{ minHeight: '80px' }}></textarea>
                </div>
                <div className="form-group">
                  <label>Professional Website (Optional)</label>
                  <input type="url" name="websiteUrl" className="form-input" value={formData.websiteUrl} onChange={handleInputChange} placeholder="https://" />
                </div>
                <div className="form-group">
                  <label>LinkedIn Profile (Optional)</label>
                  <input type="url" name="linkedinUrl" className="form-input" value={formData.linkedinUrl} onChange={handleInputChange} placeholder="https://linkedin.com/in/..." />
                </div>
                <div className="form-group">
                  <label>Google Business Profile (Optional)</label>
                  <input type="url" name="googleBusinessUrl" className="form-input" value={formData.googleBusinessUrl} onChange={handleInputChange} placeholder="https://" />
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Document Upload</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                  Please upload clear, legible copies of your documents. Max 10MB per file. (PDF, JPG, PNG)
                </p>

                {['enrollmentCertificate', 'idProof', 'photo', 'degree'].map(docKey => (
                  <div key={docKey} style={{ marginBottom: '1.5rem', background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', border: '1px dashed var(--border-dim)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <div>
                        <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.25rem', textTransform: 'capitalize' }}>
                          {docKey.replace(/([A-Z])/g, ' $1').trim()} {docKey !== 'degree' && '*'}
                        </h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Upload your {docKey.replace(/([A-Z])/g, ' $1').toLowerCase()}</p>
                      </div>
                    </div>
                    
                    <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                      <div className="btn-pill" style={{ pointerEvents: 'none' }}><Upload size={16} /> Choose File</div>
                      <input type="file" name={docKey} accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} style={{ display: 'none' }} />
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {files[docKey] ? files[docKey].name : 'No file chosen'}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            )}

            {step === 5 && (
              <div>
                <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Review & Submit</h2>
                
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
                  <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '1.1rem' }}>Personal & Professional</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div><span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Name:</span> <div style={{ color: 'var(--text-primary)' }}>{formData.fullName}</div></div>
                    <div><span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Email:</span> <div style={{ color: 'var(--text-primary)' }}>{formData.email}</div></div>
                    <div><span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Location:</span> <div style={{ color: 'var(--text-primary)' }}>{formData.city}, {formData.state}</div></div>
                    <div><span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Enrollment No:</span> <div style={{ color: 'var(--text-primary)' }}>{formData.enrollmentNumber}</div></div>
                    <div><span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Specialization:</span> <div style={{ color: 'var(--text-primary)' }}>{formData.specialization}</div></div>
                    <div><span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Experience:</span> <div style={{ color: 'var(--text-primary)' }}>{formData.experienceYears} Years</div></div>
                  </div>
                </div>

                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
                  <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '1.1rem' }}>Documents Attached</h3>
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {Object.keys(files).filter(k => files[k]).map(k => (
                      <li key={k} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                        <File size={14} color="var(--accent)" /> {files[k].name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="form-group" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '1rem' }}>
                  <input type="checkbox" id="terms" required style={{ marginTop: '0.25rem', width: '18px', height: '18px' }} />
                  <label htmlFor="terms" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    By submitting, you agree to LawSections verification process. Your profile and documents will be reviewed by our team. Providing false information may result in permanent ban.
                  </label>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-dim)' }}>
              {step > 1 ? (
                <button type="button" className="btn-pill" onClick={prevStep}>
                  <ChevronLeft size={18} /> Back
                </button>
              ) : <div></div>}
              
              {step < 5 ? (
                <button type="submit" className="btn-pill primary">
                  Next Step <ChevronRight size={18} />
                </button>
              ) : (
                <button type="submit" className="btn-pill primary" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Application'}
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {step === 6 && (
        <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', background: 'var(--accent-dim)', color: 'var(--accent)', marginBottom: '2rem' }}>
            <CheckCircle size={40} />
          </div>
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '2rem' }}>Application Submitted!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem', lineHeight: '1.6' }}>
            Thank you for applying to LawSections. An administrator will review your application and documents. Your lawyer profile will be listed only after approval.
          </p>
          <button className="btn-pill" onClick={() => navigate('/')}>
            Return to Homepage
          </button>
        </div>
      )}
    </div>
  );
};

export default LawyerRegisterPage;
