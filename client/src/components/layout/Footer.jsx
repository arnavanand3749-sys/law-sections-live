import React from 'react';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-dim)', padding: '3rem 0', marginTop: '4rem' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-primary)', fontWeight: 600 }}>
          <i className="bi bi-bank2" style={{ color: 'var(--accent)' }}></i>
          LawSections
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Disclaimer: The information provided on this platform is for educational and informational purposes only. It does not constitute legal advice.
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          &copy; 2025 LawSections. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
