import React from 'react';

const LawyerCard = ({ lawyer }) => {
  return (
    <div className="glass-card lawyer-card" style={{
      display: 'flex', flexDirection: 'column', padding: '24px', borderRadius: 'var(--radius)',
      background: 'var(--bg-surface)', border: '1px solid var(--border-dim)',
      transition: 'all var(--transition)', cursor: 'pointer', gap: '16px'
    }} onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.boxShadow = 'var(--accent-glow)';
      e.currentTarget.style.background = 'var(--bg-surface-hover)';
    }} onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.background = 'var(--bg-surface)';
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <img 
          src={lawyer.profile_photo_url || lawyer.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(lawyer.full_name || 'Lawyer')}&background=random`} 
          alt={lawyer.full_name}
          style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
        />
        <div>
          <h3 style={{ margin: 0, color: 'var(--text-primary)', fontFamily: 'var(--sans)', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {lawyer.full_name}
            {(lawyer.verification_status === 'VERIFIED' || lawyer.profile_verified || lawyer.enrollment_verified) && (
              <span style={{ color: 'var(--accent)', fontSize: '1rem' }} title="Verified">✓</span>
            )}
          </h3>
          {lawyer.isDemo && <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Demo profile</span>}
          <span style={{
            display: 'inline-block', padding: '4px 8px', borderRadius: '4px',
            background: 'var(--accent-dim)', color: 'var(--accent)', fontSize: '0.85rem', marginTop: '4px'
          }}>
            {lawyer.specialization}
          </span>
        </div>
      </div>
      
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
        <span>{lawyer.experience_years} years exp.</span>
        <span>·</span>
        <span>{lawyer.city}</span>
        <span>·</span>
        <span>{lawyer.languages?.join(', ')}</span>
      </div>

      <div style={{ color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: 'bold' }}>
        ₹{lawyer.consultation_fee} <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 'normal' }}>/ consultation</span>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {lawyer.bio}
      </p>

      <div style={{ display: 'flex', gap: '12px', marginTop: 'auto', paddingTop: '16px' }}>
        <button style={{
          flex: 1, padding: '10px', borderRadius: '24px', border: '1px solid var(--accent)',
          background: 'transparent', color: 'var(--accent)', cursor: 'pointer', fontWeight: '600', transition: 'all var(--transition)'
        }} onMouseEnter={(e) => { e.target.style.background = 'var(--accent-dim)'; }} onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}>
          View Profile
        </button>
        <button style={{
          flex: 1, padding: '10px', borderRadius: '24px', border: 'none',
          background: 'var(--accent)', color: '#000', cursor: 'pointer', fontWeight: '600', transition: 'all var(--transition)'
        }} onMouseEnter={(e) => { e.target.style.opacity = 0.9; }} onMouseLeave={(e) => { e.target.style.opacity = 1; }}>
          Book Consultation
        </button>
      </div>
    </div>
  );
};

export default LawyerCard;
