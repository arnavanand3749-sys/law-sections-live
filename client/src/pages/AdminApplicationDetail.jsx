import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getAdminLawyerDetail, verifyLawyer, approveLawyer, rejectLawyer, suspendLawyer, archiveLawyer, getDocumentUrl } from '../services/adminService';
import { ArrowLeft, Check, X, AlertCircle, FileText, ExternalLink, Archive } from 'lucide-react';

const AdminApplicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lawyer, setLawyer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [verifyState, setVerifyState] = useState({
    identityVerified: false,
    enrollmentVerified: false,
    profileVerified: false,
    adminNotes: ''
  });

  const [modal, setModal] = useState(null);
  const [reason, setReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const fetchDetail = async () => {
    try {
      const data = await getAdminLawyerDetail(id);
      setLawyer(data);
      setVerifyState({
        identityVerified: data.identity_verified || false,
        enrollmentVerified: data.enrollment_verified || false,
        profileVerified: data.profile_verified || false,
        adminNotes: data.admin_notes || ''
      });
    } catch (err) {
      setError(err.message || 'Failed to load details');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveVerification = async () => {
    try {
      await verifyLawyer(id, verifyState);
      fetchDetail();
    } catch (err) {
      alert('Error saving verification');
    }
  };

  const handleAction = async (action) => {
    setActionLoading(true);
    try {
      if (action === 'approve') await approveLawyer(id);
      if (action === 'reject') await rejectLawyer(id, reason);
      if (action === 'suspend') await suspendLawyer(id, reason);
      if (action === 'archive') await archiveLawyer(id, reason);
      
      setModal(null);
      setReason('');
      fetchDetail();
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleViewDoc = async (docId) => {
    try {
      const url = await getDocumentUrl(id, docId);
      window.open(url, '_blank');
    } catch (err) {
      alert('Could not open document');
    }
  };

  if (loading) return <div className="container-wide" style={{ padding: '2rem' }}><div className="skeleton" style={{ height: '400px' }}></div></div>;
  if (error || !lawyer) return <div className="container-wide error-state">{error || 'Not found'}</div>;

  return (
    <div className="container-wide" style={{ padding: '2rem 1rem' }}>
      <Link to="/admin/applications" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back to Applications
      </Link>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--text-primary)' }}>Application Review</h1>
        <span className={`badge ${lawyer.verification_status.toLowerCase()}`} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
          {lawyer.verification_status.replace('_', ' ')}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', alignItems: 'start' }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '1.25rem' }}>Lawyer Information</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ width: '120px', height: '120px', borderRadius: '12px', background: 'var(--border-dim)', overflow: 'hidden' }}>
                {lawyer.profiles?.avatar_url && <img src={lawyer.profiles.avatar_url} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
              </div>
              <div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>{lawyer.profiles?.full_name}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{lawyer.profiles?.email}</p>
                <p style={{ color: 'var(--text-secondary)' }}>{lawyer.profiles?.phone || lawyer.profiles?.phone_number || 'No phone provided'}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Enrollment Number</div>
                <div style={{ color: 'var(--text-primary)' }}>{lawyer.enrollment_number}</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Specialization</div>
                <div style={{ color: 'var(--text-primary)' }}>{lawyer.specialization}</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Experience</div>
                <div style={{ color: 'var(--text-primary)' }}>{lawyer.experience_years} Years</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Consultation Fee</div>
                <div style={{ color: 'var(--text-primary)' }}>₹{lawyer.consultation_fee}</div>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Bio</div>
              <p style={{ color: 'var(--text-primary)', lineHeight: '1.6' }}>{lawyer.bio || 'No bio provided'}</p>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '2rem' }}>
            <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '1.25rem' }}>Documents</h2>
            {lawyer.lawyer_documents && lawyer.lawyer_documents.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {lawyer.lawyer_documents.map(doc => (
                  <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid var(--border-dim)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <FileText size={20} color="var(--accent)" />
                      <div>
                        <div style={{ color: 'var(--text-primary)' }}>{doc.document_type.replace('_', ' ')}</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{new Date(doc.uploaded_at || doc.created_at).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <button onClick={() => handleViewDoc(doc.id)} className="btn-pill" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                      <ExternalLink size={14} /> View
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No documents uploaded.</p>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Internal Verification</h3>
            
            <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '1rem' }}>
              <input type="checkbox" id="identity" checked={verifyState.identityVerified} onChange={(e) => setVerifyState(s => ({...s, identityVerified: e.target.checked}))} style={{ width: '18px', height: '18px' }} />
              <label htmlFor="identity" style={{ margin: 0 }}>Identity Verified</label>
            </div>
            
            <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '1rem' }}>
              <input type="checkbox" id="enrollment" checked={verifyState.enrollmentVerified} onChange={(e) => setVerifyState(s => ({...s, enrollmentVerified: e.target.checked}))} style={{ width: '18px', height: '18px' }} />
              <label htmlFor="enrollment" style={{ margin: 0 }}>Enrollment Verified</label>
            </div>

            <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '1rem' }}>
              <input type="checkbox" id="profile" checked={verifyState.profileVerified} onChange={(e) => setVerifyState(s => ({...s, profileVerified: e.target.checked}))} style={{ width: '18px', height: '18px' }} />
              <label htmlFor="profile" style={{ margin: 0 }}>Profile Details Verified</label>
            </div>

            <div className="form-group">
              <label>Admin Notes</label>
              <textarea 
                className="form-textarea" 
                value={verifyState.adminNotes}
                onChange={(e) => setVerifyState(s => ({...s, adminNotes: e.target.value}))}
                placeholder="Internal notes only..."
                style={{ minHeight: '100px' }}
              />
            </div>

            <button className="btn-pill" onClick={handleSaveVerification} style={{ width: '100%', marginTop: '1rem' }}>
              Save Verification Notes
            </button>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Actions</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {lawyer.verification_status !== 'VERIFIED' && (
                <button className="btn-pill primary" onClick={() => setModal('approve')} style={{ width: '100%', justifyContent: 'center' }}>
                  <Check size={18} /> Approve Application
                </button>
              )}
              
              {lawyer.verification_status !== 'REJECTED' && (
                <button className="btn-pill danger" onClick={() => setModal('reject')} style={{ width: '100%', justifyContent: 'center' }}>
                  <X size={18} /> Reject Application
                </button>
              )}

              {lawyer.verification_status === 'VERIFIED' && (
                <button className="btn-pill" onClick={() => setModal('suspend')} style={{ width: '100%', justifyContent: 'center', borderColor: 'var(--text-muted)', color: 'var(--text-secondary)' }}>
                  <AlertCircle size={18} /> Suspend Lawyer
                </button>
              )}
              {lawyer.verification_status !== 'SUSPENDED' && (
                <button className="btn-pill danger" onClick={() => setModal('archive')} style={{ width: '100%', justifyContent: 'center' }}>
                  <Archive size={18} /> Remove from public directory
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="glass-card modal-content" onClick={e => e.stopPropagation()}>
            <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', textTransform: 'capitalize' }}>{modal} Lawyer</h2>
            
            {(modal === 'reject' || modal === 'suspend' || modal === 'archive') && (
              <div className="form-group">
                <label>Reason (Required)</label>
                <textarea 
                  className="form-textarea" 
                  value={reason} 
                  onChange={e => setReason(e.target.value)}
                  placeholder="Please provide a reason..."
                />
              </div>
            )}
            
            {modal === 'approve' && (
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Are you sure you want to approve {lawyer.profiles?.full_name}? This will grant them access to the lawyer dashboard and list them publicly.
              </p>
            )}
            {modal === 'archive' && (
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>This removes the lawyer from the public directory and changes their account back to a regular user. Their application record stays available for admin audit.</p>
            )}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <button className="btn-pill" onClick={() => setModal(null)}>Cancel</button>
              <button 
                className={`btn-pill ${modal === 'reject' || modal === 'archive' ? 'danger' : 'primary'}`}
                onClick={() => handleAction(modal)}
                disabled={actionLoading || ((modal === 'reject' || modal === 'suspend') && !reason.trim())}
              >
                {actionLoading ? 'Processing...' : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminApplicationDetail;
