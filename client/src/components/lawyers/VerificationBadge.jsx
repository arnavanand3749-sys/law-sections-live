import React from 'react';

const VerificationBadge = ({ identityVerified, enrollmentVerified, profileVerified, compact }) => {
  if (compact) {
    if (!identityVerified && !enrollmentVerified && !profileVerified) return null;
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent)', fontSize: '0.85rem' }}>
        <span>✓</span> Verified
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {identityVerified && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', background: 'var(--accent-dim)', padding: '6px 12px', borderRadius: '16px', fontSize: '0.9rem' }}>
          <span>✓</span> Identity Verified
        </div>
      )}
      {enrollmentVerified && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', background: 'var(--accent-dim)', padding: '6px 12px', borderRadius: '16px', fontSize: '0.9rem' }}>
          <span>✓</span> Enrollment Number Verified
        </div>
      )}
      {profileVerified && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', background: 'var(--accent-dim)', padding: '6px 12px', borderRadius: '16px', fontSize: '0.9rem' }}>
          <span>✓</span> Profile Verified by LawSections India
        </div>
      )}
    </div>
  );
};

export default VerificationBadge;
