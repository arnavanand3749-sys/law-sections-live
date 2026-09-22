import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages.css';

export default function ContactPage() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', flexDirection: 'column', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '400px', marginBottom: '20px' }}>
        <Link to="/" className="read-link" style={{ display: 'inline-flex' }}>
          <i className="bi bi-arrow-left"></i> Back to Home
        </Link>
      </div>
      
      <div className="section-card" style={{ padding: '40px', textAlign: 'center', maxWidth: '400px', width: '100%' }}>
        <h1 style={{ fontFamily: 'var(--serif)', color: 'var(--text-primary)', fontSize: '2.5rem', marginTop: 0 }}>Contact Me</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', lineHeight: '1.6' }}>
          If you have any questions, suggestions, or feedback, I'd Love to hear it from you!
        </p>
        
        <p style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '20px' }}>Arnav Anand, Founder & Developer</p>
        
        <a 
          href="mailto:arnav.anand3749@gmail.com" 
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            background: 'var(--accent-dim)', color: 'var(--accent)', padding: '12px 20px',
            borderRadius: '50px', textDecoration: 'none', fontWeight: 500, marginBottom: '15px',
            border: '1px solid transparent', transition: 'var(--transition)'
          }}
          onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = 'var(--accent-glow)'; }}
          onMouseOut={(e) => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <i className="bi bi-envelope-fill"></i> arnav.anand3749@gmail.com
        </a>
        
        <div style={{ margin: '20px 0', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ flex: 1, borderBottom: '1px solid var(--border-dim)', margin: '0 10px' }}></div>
          OR
          <div style={{ flex: 1, borderBottom: '1px solid var(--border-dim)', margin: '0 10px' }}></div>
        </div>
        
        <p style={{ marginBottom: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>You can connect with me on:</p>
        
        <a 
          href="https://www.linkedin.com/in/arnav-anand-51a48838b/" 
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            background: 'var(--accent)', color: '#06090f', padding: '12px 20px',
            borderRadius: '50px', textDecoration: 'none', fontWeight: 700,
            transition: 'var(--transition)'
          }}
          onMouseOver={(e) => { e.currentTarget.style.background = '#2dd4a0'; e.currentTarget.style.boxShadow = '0 0 30px rgba(52,211,153,0.3)'; }}
          onMouseOut={(e) => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <i className="bi bi-linkedin"></i> LinkedIn
        </a>
      </div>
    </div>
  );
}
