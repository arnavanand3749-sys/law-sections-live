import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getSectionBySlug } from '../data/sections';
import '../styles/pages.css';

export default function SectionPage() {
  const { slug } = useParams();
  const section = getSectionBySlug ? getSectionBySlug(slug) : null;

  if (!section) {
    return (
      <div className="container" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
        <Link to="/" className="read-link" style={{ marginBottom: '20px', display: 'inline-flex' }}>
          <i className="bi bi-arrow-left"></i> Back to Home
        </Link>
        <div className="section-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--serif)', color: 'var(--text-primary)' }}>Section Not Found</h2>
          <p style={{ color: 'var(--text-secondary)' }}>The section you are looking for does not exist or has been removed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: '2rem', marginBottom: '4rem' }}>
      <Link to="/" className="read-link" style={{ marginBottom: '20px', display: 'inline-flex' }}>
        <i className="bi bi-arrow-left"></i> Back to Home
      </Link>
      
      <div className="section-card" style={{ padding: '2rem' }}>
        <div className="card-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
          {section.title} <span className="code-tag">{section.act}</span>
        </div>
        
        <div className="statute-box" style={{ marginBottom: '2rem' }}>
          "{section.statuteText}"
        </div>
        
        <div className="explain-box" style={{ marginBottom: '2rem' }}>
          <strong>Plain English:</strong><br />
          {section.explanation}
        </div>

        {section.punishment && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)' }}>Punishment</h3>
            <div style={{ background: 'var(--bg-surface-hover)', padding: '1rem', borderRadius: '8px', marginTop: '1rem' }}>
              <p>{section.punishment}</p>
            </div>
          </div>
        )}

        {section.keyFacts && section.keyFacts.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)' }}>Key Facts</h3>
            <ul style={{ color: 'var(--text-secondary)', marginTop: '1rem', paddingLeft: '1.5rem' }}>
              {section.keyFacts.map((fact, idx) => (
                <li key={idx} style={{ marginBottom: '0.5rem' }}>{fact}</li>
              ))}
            </ul>
          </div>
        )}

        {section.examples && section.examples.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)' }}>Examples</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              {section.examples.map((ex, idx) => (
                <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderLeft: '3px solid var(--info)', borderRadius: '0 8px 8px 0' }}>
                  {ex}
                </div>
              ))}
            </div>
          </div>
        )}

        {section.landmarkCases && section.landmarkCases.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)' }}>Landmark Cases</h3>
            <ul style={{ color: 'var(--text-secondary)', marginTop: '1rem', paddingLeft: '1.5rem' }}>
              {section.landmarkCases.map((caseItem, idx) => (
                <li key={idx} style={{ marginBottom: '0.5rem' }}>{caseItem}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <footer style={{ borderTop: '1px solid var(--border-dim)', marginTop: '40px', paddingTop: '20px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Not Legal Advice. (For Education purpose only)</p>
      </footer>
    </div>
  );
}
