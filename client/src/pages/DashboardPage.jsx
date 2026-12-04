import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getConsultations, updateConsultation } from '../services/consultationService';
import { createReview } from '../services/lawyerService';

export default function DashboardPage() {
  const { profile } = useAuth();
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewData, setReviewData] = useState({ lawyerId: null, rating: 5, comment: '' });
  const [reviewLoading, setReviewLoading] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchConsultations();
  }, [profile]);

  const fetchConsultations = async () => {
    try {
      setLoading(true);
      const res = await getConsultations();
      const list = res.data?.data?.consultations ?? res.data?.data ?? res.data ?? [];
      setConsultations(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error('Error fetching consultations', err);
      setError('Failed to load consultations');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await updateConsultation(id, { status });
      fetchConsultations();
    } catch (err) {
      console.error('Error updating status', err);
      alert('Failed to update status');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    try {
      await createReview(reviewData.lawyerId, {
        rating: reviewData.rating,
        reviewText: reviewData.comment
      });
      setReviewModalOpen(false);
      setReviewData({ lawyerId: null, rating: 5, comment: '' });
      alert('Review submitted successfully!');
    } catch (err) {
      console.error('Error submitting review', err);
      alert('Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  const openReviewModal = (lawyerId) => {
    setReviewData({ lawyerId, rating: 5, comment: '' });
    setReviewModalOpen(true);
  };

  if (loading) {
    return (
      <div className="container page-header">
        <h1>My Dashboard</h1>
        <div className="skeleton" style={{ height: '200px', marginTop: '2rem' }}></div>
      </div>
    );
  }

  const renderBadge = (status) => {
    let badgeClass = 'badge ';
    switch (status) {
      case 'REQUESTED': badgeClass += 'pending'; break;
      case 'CONFIRMED': badgeClass += 'verified'; break;
      case 'COMPLETED': badgeClass += 'verified'; break;
      case 'CANCELLED': badgeClass += 'rejected'; break;
      case 'REJECTED': badgeClass += 'rejected'; break;
      default: badgeClass += 'pending';
    }
    return <span className={badgeClass}>{status}</span>;
  };

  const renderUserDashboard = () => (
    <div style={{ marginTop: '2rem' }}>
      {profile?.lawyer && profile.role !== 'LAWYER' && (
        <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--accent)' }}>
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Lawyer application {profile.lawyer.verification_status?.toLowerCase().replace('_', ' ') || 'pending'}</h2>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
            Your application is being reviewed. You will get the lawyer dashboard and incoming-request controls after an administrator approves it.
          </p>
        </div>
      )}
      <h2>My Consultations</h2>
      {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
      
      {consultations.length === 0 ? (
        <div className="empty-state glass-card" style={{ marginTop: '1rem' }}>
          <p>No consultations yet. Find a lawyer to get started.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
          {consultations.map(c => (
            <div key={c.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {c.lawyer?.profile?.full_name || c.lawyer?.name || 'Lawyer'}
                </h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  {c.consultation_type || c.type} Consultation - {new Date(c.scheduled_at || c.created_at).toLocaleString()}
                </p>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  {renderBadge(c.status)}
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {(c.status === 'REQUESTED' || c.status === 'CONFIRMED') && (
                  <button className="btn-pill" onClick={() => handleUpdateStatus(c.id, 'CANCELLED')}>
                    Cancel
                  </button>
                )}
                {c.status === 'COMPLETED' && !c.reviewed && (
                  <button className="btn-pill primary" onClick={() => openReviewModal(c.lawyer_id || c.lawyerId)}>
                    Leave Review
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderLawyerDashboard = () => {
    const requested = consultations.filter(c => c.status === 'REQUESTED');
    const confirmed = consultations.filter(c => c.status === 'CONFIRMED');
    const completed = consultations.filter(c => c.status === 'COMPLETED');

    return (
      <div style={{ marginTop: '2rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Profile Status</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span>Verification Status:</span>
            {renderBadge(profile?.lawyer?.verification_status || profile?.verification_status || 'PENDING')}
          </div>
          {profile?.lawyer?.id && (
            <div style={{ marginTop: '1rem' }}>
              <a href={`/lawyers/${profile.lawyer.id}`} style={{ color: 'var(--accent)', textDecoration: 'underline' }}>View Public Profile</a>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gap: '2rem' }}>
          <section>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Incoming Requests</h3>
            {requested.length === 0 ? <p>No incoming requests.</p> : (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {requested.map(c => (
                  <div key={c.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ color: 'var(--text-primary)' }}>{c.user?.full_name || c.user?.name || 'Client'}</h4>
                      <p style={{ fontSize: '0.9rem' }}>{c.consultation_type || c.type} - {new Date(c.scheduled_at || c.created_at).toLocaleString()}</p>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{c.description || c.issueDescription}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn-pill" onClick={() => setSelectedRequest(c)}>View details</button>
                      <button className="btn-pill danger" onClick={() => handleUpdateStatus(c.id, 'REJECTED')}>Reject</button>
                      <button className="btn-pill primary" onClick={() => handleUpdateStatus(c.id, 'CONFIRMED')}>Accept</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Upcoming Consultations</h3>
            {confirmed.length === 0 ? <p>No upcoming consultations.</p> : (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {confirmed.map(c => (
                  <div key={c.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ color: 'var(--text-primary)' }}>{c.user?.full_name || c.user?.name || 'Client'}</h4>
                      <p style={{ fontSize: '0.9rem' }}>{c.consultation_type || c.type} - {new Date(c.scheduled_at || c.created_at).toLocaleString()}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn-pill" onClick={() => setSelectedRequest(c)}>View details</button>
                      <button className="btn-pill primary" onClick={() => handleUpdateStatus(c.id, 'COMPLETED')}>
                        Mark Complete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Completed Consultations</h3>
            {completed.length === 0 ? <p>No completed consultations.</p> : (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {completed.map(c => (
                  <div key={c.id} className="glass-card" style={{ padding: '1rem' }}>
                    <h4 style={{ color: 'var(--text-primary)' }}>{c.user?.full_name || c.user?.name || 'Client'}</h4>
                    <p style={{ fontSize: '0.9rem' }}>{c.consultation_type || c.type} - {new Date(c.scheduled_at || c.created_at).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  };

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <div className="page-header" style={{ paddingTop: '2rem' }}>
        <h1 style={{ color: 'var(--text-primary)' }}>My Dashboard</h1>
      </div>

      {profile?.role === 'LAWYER' ? renderLawyerDashboard() : renderUserDashboard()}

      {selectedRequest && (
        <div className="modal-overlay" onClick={() => setSelectedRequest(null)}>
          <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
            <h2 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Consultation request</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: 0, marginBottom: '1.5rem' }}>
              Details shared by the client for this request.
            </p>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div><strong>Client</strong><p>{selectedRequest.user?.full_name || selectedRequest.user?.name || 'Client'}</p></div>
              <div><strong>Phone</strong><p>{selectedRequest.user_phone || selectedRequest.user?.phone || 'Not provided'}</p></div>
              <div><strong>Email</strong><p>{selectedRequest.user_email || selectedRequest.user?.email || 'Not provided'}</p></div>
              <div><strong>Preferred consultation</strong><p>{selectedRequest.consultation_type || selectedRequest.type || 'Not specified'}</p></div>
              <div><strong>Requested date and time</strong><p>{selectedRequest.scheduled_at ? new Date(selectedRequest.scheduled_at).toLocaleString() : 'Not specified'}</p></div>
              <div><strong>Message</strong><p style={{ whiteSpace: 'pre-wrap' }}>{selectedRequest.description || selectedRequest.issueDescription || 'No message provided'}</p></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button className="btn-pill" onClick={() => setSelectedRequest(null)}>Close</button>
              {selectedRequest.status === 'REQUESTED' && (
                <>
                  <button className="btn-pill danger" onClick={() => { handleUpdateStatus(selectedRequest.id, 'REJECTED'); setSelectedRequest(null); }}>Reject</button>
                  <button className="btn-pill primary" onClick={() => { handleUpdateStatus(selectedRequest.id, 'CONFIRMED'); setSelectedRequest(null); }}>Accept</button>
                </>
              )}
              {selectedRequest.status === 'CONFIRMED' && (
                <button className="btn-pill primary" onClick={() => { handleUpdateStatus(selectedRequest.id, 'COMPLETED'); setSelectedRequest(null); }}>Mark Complete</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewModalOpen && (
        <div className="modal-overlay" onClick={() => setReviewModalOpen(false)}>
          <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
            <h2 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Leave a Review</h2>
            <form onSubmit={handleReviewSubmit}>
              <div className="form-group">
                <label>Rating</label>
                <div style={{ display: 'flex', gap: '0.5rem', fontSize: '1.5rem', cursor: 'pointer' }}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <span 
                      key={star} 
                      onClick={() => setReviewData(prev => ({ ...prev, rating: star }))}
                      style={{ color: star <= reviewData.rating ? 'var(--accent)' : 'var(--text-muted)' }}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Review</label>
                <textarea
                  className="form-textarea"
                  required
                  value={reviewData.comment}
                  onChange={e => setReviewData(prev => ({ ...prev, comment: e.target.value }))}
                  placeholder="Share your experience..."
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn-pill" onClick={() => setReviewModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-pill primary" disabled={reviewLoading}>
                  {reviewLoading ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
