import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages.css';

export default function SuggestionPage() {
  return (
    <div className="container" style={{ marginTop: '2rem', marginBottom: '4rem' }}>
      <Link to="/" className="read-link" style={{ marginBottom: '20px', display: 'inline-flex' }}>
        <i className="bi bi-arrow-left"></i> Back to Home
      </Link>
      
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div className="section-card" style={{ padding: '3rem' }}>
          <h1 style={{ fontFamily: 'var(--serif)', color: 'var(--text-primary)', textAlign: 'center', marginBottom: '1rem' }}>Suggest a Section</h1>
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '2rem' }}>
            Help us improve LawSections by suggesting new sections or corrections to existing ones. Your input makes this resource better for everyone.
          </p>
          
          <form action="mailto:arnav.anand3749@gmail.com" method="POST" encType="text/plain">
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="sectionNumber" style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Section Number</label>
              <input 
                type="text" 
                id="sectionNumber" 
                name="sectionNumber" 
                placeholder="e.g., 420 IPC" 
                required 
                style={{
                  width: '100%', padding: '12px', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border-dim)', borderRadius: '10px',
                  color: 'var(--text-primary)', outline: 'none'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = 'var(--accent-glow)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'var(--border-dim)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="suggestionDetails" style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Suggestion Details</label>
              <textarea 
                id="suggestionDetails" 
                name="suggestionDetails" 
                rows="5" 
                placeholder="Provide details about the section or correction you are suggesting." 
                required
                style={{
                  width: '100%', padding: '12px', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border-dim)', borderRadius: '10px',
                  color: 'var(--text-primary)', outline: 'none', resize: 'vertical'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = 'var(--accent-glow)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'var(--border-dim)'; e.target.style.boxShadow = 'none'; }}
              ></textarea>
            </div>
            
            <div style={{ marginBottom: '2rem' }}>
              <label htmlFor="contactInfo" style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Your Contact Info (optional)</label>
              <input 
                type="email" 
                id="contactInfo" 
                name="contactInfo" 
                placeholder="Your email address" 
                style={{
                  width: '100%', padding: '12px', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border-dim)', borderRadius: '10px',
                  color: 'var(--text-primary)', outline: 'none'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = 'var(--accent-glow)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'var(--border-dim)'; e.target.style.boxShadow = 'none'; }}
              />
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>We'll only use this to follow up if needed.</div>
            </div>
            
            <button 
              type="submit" 
              style={{
                background: 'var(--accent)', color: '#06090f', border: 'none',
                padding: '12px 24px', borderRadius: '50px', fontWeight: 700, cursor: 'pointer',
                transition: 'var(--transition)'
              }}
              onMouseOver={(e) => { e.target.style.background = '#2dd4a0'; e.target.style.boxShadow = '0 0 30px rgba(52,211,153,0.3)'; }}
              onMouseOut={(e) => { e.target.style.background = 'var(--accent)'; e.target.style.boxShadow = 'none'; }}
            >
              Submit Suggestion
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
