import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLawyer, useLawyerReviews } from '../hooks/useLawyers';
import { useAuth } from '../context/AuthContext';
import VerificationBadge from '../components/lawyers/VerificationBadge';
import BookConsultation from '../components/lawyers/BookConsultation';

const LawyerProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [bookingOpen, setBookingOpen] = useState(false);
  const { lawyer, loading, error } = useLawyer(id);
  const { reviews, loading: reviewsLoading, avgRating } = useLawyerReviews(id);

  if (loading) {
    return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-primary)' }}>Loading profile...</div>;
  }

  if (error || !lawyer) {
    return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--danger)' }}>{error || 'Lawyer not found'}</div>;
  }

  return (
    <div style={{ minHeight: '100vh', background: 'transparent', color: 'var(--text-primary)', padding: '40px 20px', fontFamily: 'var(--sans)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        <Link to="/lawyers" style={{ color: 'var(--text-secondary)', textDecoration: 'none', display: 'inline-block', marginBottom: '24px', fontSize: '1rem', transition: 'color var(--transition)' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
          ← Back to Directory
        </Link>

        {/* Profile Header Card */}
        <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius)', padding: '32px', border: '1px solid var(--border-dim)', marginBottom: '24px', display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
          <img 
            src={lawyer.profile_photo_url || lawyer.profiles?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(lawyer.profiles?.full_name || 'Lawyer')}&background=random`} 
            alt={lawyer.profiles?.full_name}
            style={{ width: '150px', height: '150px', borderRadius: 'var(--radius)', objectFit: 'cover', border: '2px solid var(--border-dim)' }}
          />
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: '2.5rem', margin: '0 0 12px 0' }}>{lawyer.profiles?.full_name}</h1>
            {lawyer.isDemo && <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Showcase demo profile</div>}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
              <span style={{ background: 'var(--accent-dim)', color: 'var(--accent)', padding: '6px 16px', borderRadius: '24px', fontSize: '0.9rem', fontWeight: '500' }}>
                {lawyer.specialization}
              </span>
              {avgRating > 0 && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fbbf24', background: 'rgba(251, 191, 36, 0.1)', padding: '6px 16px', borderRadius: '24px', fontSize: '0.9rem', fontWeight: '500' }}>
                  ★ {avgRating.toFixed(1)}
                </span>
              )}
            </div>
            
            <VerificationBadge 
              identityVerified={Boolean(lawyer.identity_verified || lawyer.verification_status === 'VERIFIED')} 
              enrollmentVerified={Boolean(lawyer.enrollment_verified || lawyer.verification_status === 'VERIFIED')}
              profileVerified={Boolean(lawyer.profile_verified || lawyer.verification_status === 'VERIFIED')}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '200px' }}>
            <div style={{ padding: '20px', background: 'var(--bg-deep)', borderRadius: 'var(--radius)', border: '1px solid var(--border-dim)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>₹{lawyer.consultation_fee}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>per consultation</div>
            </div>
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  navigate('/login', { state: { from: { pathname: `/lawyers/${id}` } } });
                } else {
                  setBookingOpen(true);
                }
              }}
              style={{
                padding: '16px', borderRadius: 'var(--radius)', border: 'none', background: 'var(--accent)', color: '#000', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'opacity var(--transition)', boxShadow: 'var(--accent-glow)'
              }}
              onMouseEnter={(e) => e.target.style.opacity = 0.9}
              onMouseLeave={(e) => e.target.style.opacity = 1}
            >
              Book Consultation
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          
          {/* Main Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', gridColumn: 'span 2' }}>
            <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius)', padding: '32px', border: '1px solid var(--border-dim)' }}>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginTop: 0, marginBottom: '20px', color: 'var(--text-primary)' }}>About</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.05rem', whiteSpace: 'pre-wrap' }}>
                {lawyer.bio || 'No bio provided.'}
              </p>
            </div>

            <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius)', padding: '32px', border: '1px solid var(--border-dim)' }}>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginTop: 0, marginBottom: '20px', color: 'var(--text-primary)' }}>Practice Areas</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {lawyer.practice_areas?.map((area, idx) => (
                  <span key={idx} style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-dim)', color: 'var(--text-primary)', padding: '8px 16px', borderRadius: '24px', fontSize: '0.9rem' }}>
                    {area}
                  </span>
                )) || <span style={{ color: 'var(--text-secondary)' }}>Not specified</span>}
              </div>
            </div>

            <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius)', padding: '32px', border: '1px solid var(--border-dim)' }}>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginTop: 0, marginBottom: '20px', color: 'var(--text-primary)' }}>Reviews</h2>
              {reviewsLoading ? (
                <div style={{ color: 'var(--text-secondary)' }}>Loading reviews...</div>
              ) : reviews.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {reviews.map(review => {
                    const reviewer = review.user || review.profiles;
                    return (
                      <div key={review.id} style={{ background: 'var(--bg-deep)', padding: '20px', borderRadius: 'var(--radius)', border: '1px solid var(--border-dim)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                          <img src={reviewer?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(reviewer?.full_name || 'User')}&background=random`} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                          <div>
                            <div style={{ fontWeight: '600' }}>{reviewer?.full_name || 'Verified Client'}</div>
                            <div style={{ color: '#fbbf24', fontSize: '0.9rem' }}>{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</div>
                          </div>
                          <div style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            {new Date(review.created_at).toLocaleDateString()}
                          </div>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>{review.review_text}</p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ color: 'var(--text-secondary)' }}>No reviews yet.</div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius)', padding: '24px', border: '1px solid var(--border-dim)' }}>
              <h3 style={{ marginTop: 0, marginBottom: '16px', color: 'var(--text-primary)', fontSize: '1.2rem' }}>Information</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px' }}>Experience</div>
                  <div style={{ color: 'var(--text-primary)' }}>{lawyer.experience_years} years</div>
                </div>
                
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px' }}>Location</div>
                  <div style={{ color: 'var(--text-primary)' }}>{lawyer.city}{lawyer.state ? `, ${lawyer.state}` : ''}</div>
                </div>
                
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px' }}>Languages</div>
                  <div style={{ color: 'var(--text-primary)' }}>{lawyer.languages?.join(', ')}</div>
                </div>

                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px' }}>Consultation Types</div>
                  <div style={{ color: 'var(--text-primary)' }}>{lawyer.consultation_types?.join(', ')}</div>
                </div>
                
                {lawyer.education && (
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px' }}>Education</div>
                    <div style={{ color: 'var(--text-primary)' }}>{lawyer.education}</div>
                  </div>
                )}
              </div>
            </div>

            <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius)', padding: '24px', border: '1px solid var(--border-dim)' }}>
              <h3 style={{ marginTop: 0, marginBottom: '16px', color: 'var(--text-primary)', fontSize: '1.2rem' }}>Office Details</h3>
              <p style={{ color: 'var(--text-secondary)', margin: 0, whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                {lawyer.office_details || 'Not specified'}
              </p>
            </div>
            
            {(lawyer.professional_website || lawyer.linkedin_profile) && (
              <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius)', padding: '24px', border: '1px solid var(--border-dim)' }}>
                <h3 style={{ marginTop: 0, marginBottom: '16px', color: 'var(--text-primary)', fontSize: '1.2rem' }}>Links</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {lawyer.professional_website && (
                    <a href={lawyer.professional_website} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--info)', textDecoration: 'none' }}>Professional Website</a>
                  )}
                  {lawyer.linkedin_profile && (
                    <a href={lawyer.linkedin_profile} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--info)', textDecoration: 'none' }}>LinkedIn Profile</a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      <BookConsultation
        lawyer={{ id: lawyer.id, name: lawyer.profiles?.full_name, isDemo: lawyer.isDemo }}
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        onSuccess={() => setBookingOpen(false)}
      />
    </div>
  );
};

export default LawyerProfilePage;
