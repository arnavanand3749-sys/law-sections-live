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

  const detail = section.detailContent || {};

  return (
    <div className="container" style={{ marginTop: '2rem', marginBottom: '4rem' }}>
      <Link to="/" className="read-link" style={{ marginBottom: '20px', display: 'inline-flex' }}>
        <i className="bi bi-arrow-left"></i> Back to Home
      </Link>

      {/* Title */}
      <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
        <div className="card-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          {section.title} <span className="code-tag">{section.section} — {section.act}</span>
        </div>
        {section.subtitle && (
          <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: 0 }}>{section.subtitle}</p>
        )}
      </div>

      {/* Statutory Text */}
      {section.statutoryText && (
        <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <div className="statute-box" style={{ marginBottom: '0' }}>
            {section.statutoryText}
          </div>
        </div>
      )}

      {/* Plain English Explanation */}
      {section.plainEnglish && (
        <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <div className="explain-box" style={{ marginBottom: '0' }}>
            <strong>Plain English Explanation:</strong><br />
            {section.plainEnglish.split('\n').map((line, i) => (
              <React.Fragment key={i}>{line}<br /></React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Punishment */}
      {detail.punishment && detail.punishment.length > 0 && (
        <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '1rem' }}>
            ⚖️ Punishment
          </h3>
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {detail.punishment.map((p, idx) => (
              <div key={idx} style={{
                background: 'rgba(52, 211, 153, 0.05)',
                border: '1px solid rgba(52, 211, 153, 0.15)',
                borderRadius: '12px',
                padding: '1.2rem'
              }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.3rem' }}>
                  {p.label}
                </div>
                <div style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.3rem' }}>
                  {p.value}
                </div>
                {p.description && (
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{p.description}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Facts */}
      {detail.keyFacts && detail.keyFacts.length > 0 && (
        <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '1rem' }}>
            📋 Key Facts
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {detail.keyFacts.map((kf, idx) => (
              <div key={idx} style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'baseline',
                padding: '0.8rem 1rem',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '8px',
                borderLeft: '3px solid var(--accent)'
              }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', minWidth: '140px', flexShrink: 0 }}>
                  {kf.label}
                </span>
                <span style={{ color: 'var(--text-primary)' }}>{kf.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comparison */}
      {detail.comparison && detail.comparison.text && (
        <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '1rem' }}>
            🔀 {detail.comparison.title || 'Comparison'}
          </h3>
          <div style={{
            background: 'rgba(255, 193, 7, 0.05)',
            border: '1px solid rgba(255, 193, 7, 0.15)',
            padding: '1.2rem',
            borderRadius: '12px',
            color: 'var(--text-secondary)',
            lineHeight: '1.7'
          }}>
            {detail.comparison.text.split('\n').map((line, i) => (
              <React.Fragment key={i}>{line}<br /></React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Examples */}
      {detail.examples && detail.examples.length > 0 && (
        <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '1rem' }}>
            💡 Examples
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {detail.examples.map((ex, idx) => (
              <div key={idx} style={{
                background: 'rgba(99, 179, 237, 0.05)',
                borderLeft: '3px solid #63b3ed',
                padding: '1rem 1.2rem',
                borderRadius: '0 10px 10px 0'
              }}>
                <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '0.4rem' }}>
                  {ex.title}
                </div>
                <div style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{ex.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Landmark Cases */}
      {detail.landmarks && detail.landmarks.length > 0 && (
        <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '1rem' }}>
            🏛️ Landmark Cases & Notes
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {detail.landmarks.map((lm, idx) => (
              <div key={idx} style={{
                background: 'rgba(236, 201, 75, 0.05)',
                borderLeft: '3px solid #ecc94b',
                padding: '1rem 1.2rem',
                borderRadius: '0 10px 10px 0'
              }}>
                <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '0.4rem' }}>
                  {lm.name}
                </div>
                <div style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{lm.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FAQs */}
      {detail.faqs && detail.faqs.length > 0 && (
        <div className="section-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '1rem' }}>
            ❓ Frequently Asked Questions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {detail.faqs.map((faq, idx) => (
              <div key={idx} style={{
                background: 'rgba(255,255,255,0.02)',
                padding: '1.2rem',
                borderRadius: '10px',
                border: '1px solid var(--border-dim)'
              }}>
                <div style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '0.5rem' }}>
                  Q: {faq.question}
                </div>
                <div style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  A: {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Official Source */}
      {section.officialSourceUrl && (
        <div className="section-card" style={{ padding: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
          <a href={section.officialSourceUrl} target="_blank" rel="noopener noreferrer"
            style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: '600' }}>
            📄 View Official Source Document →
          </a>
        </div>
      )}

      <footer style={{ borderTop: '1px solid var(--border-dim)', marginTop: '40px', paddingTop: '20px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Not Legal Advice. (For Education purpose only)</p>
      </footer>
    </div>
  );
}
