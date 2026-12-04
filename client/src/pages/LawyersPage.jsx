import React, { useState } from 'react';
import { useLawyers } from '../hooks/useLawyers';
import LawyerCard from '../components/lawyers/LawyerCard';
import LawyerFilters from '../components/lawyers/LawyerFilters';
import { Link } from 'react-router-dom';

const LawyersPage = () => {
  const [filters, setFilters] = useState({});
  const { lawyers, loading, error, total, page, setPage, setFilters: hookSetFilters } = useLawyers(filters);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    hookSetFilters(newFilters);
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    hookSetFilters({});
    setPage(1);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'transparent', color: 'var(--text-primary)', padding: '40px 20px', fontFamily: 'var(--sans)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: '3rem', margin: '0 0 16px 0', background: 'linear-gradient(to right, #fff, #999)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Connect With a Lawyer
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', margin: 0 }}>
            Find verified legal professionals for your needs
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '10px 0 0' }}>
            Showcase directory — profiles marked here are demo profiles.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', fontSize: '1.3rem', marginBottom: '0.3rem' }}>Are you a legal professional?</h2>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Submit your credentials and documents. An administrator will review your application before your profile is listed.</p>
          </div>
          <Link to="/lawyer/register" className="btn-pill primary">Apply for Lawyer Role</Link>
        </div>

        <LawyerFilters filters={filters} onChange={handleFilterChange} onClear={clearFilters} />

        <div style={{ marginTop: '40px' }}>
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} style={{ height: '300px', background: 'var(--bg-surface)', borderRadius: 'var(--radius)', animation: 'pulse 1.5s infinite' }} />
              ))}
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', color: 'var(--danger)', padding: '40px', background: 'var(--bg-surface)', borderRadius: 'var(--radius)' }}>
              Error loading lawyers: {error}
            </div>
          ) : lawyers.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '60px', background: 'var(--bg-surface)', borderRadius: 'var(--radius)' }}>
              No lawyers found matching your criteria.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {lawyers.map(lawyer => (
                <Link to={`/lawyers/${lawyer.id}`} key={lawyer.id} style={{ textDecoration: 'none' }}>
                  <LawyerCard lawyer={lawyer} />
                </Link>
              ))}
            </div>
          )}
        </div>

        {total > 0 && Math.ceil(total / 10) > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '40px' }}>
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{
                padding: '8px 16px', borderRadius: 'var(--radius)', border: '1px solid var(--border-dim)',
                background: 'var(--bg-surface)', color: 'var(--text-primary)', cursor: page === 1 ? 'not-allowed' : 'pointer',
                opacity: page === 1 ? 0.5 : 1
              }}
            >
              Previous
            </button>
            <span style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}>
              Page {page} of {Math.ceil(total / 10)}
            </span>
            <button 
              onClick={() => setPage(p => p + 1)}
              disabled={page >= Math.ceil(total / 10)}
              style={{
                padding: '8px 16px', borderRadius: 'var(--radius)', border: '1px solid var(--border-dim)',
                background: 'var(--bg-surface)', color: 'var(--text-primary)', cursor: page >= Math.ceil(total / 10) ? 'not-allowed' : 'pointer',
                opacity: page >= Math.ceil(total / 10) ? 0.5 : 1
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LawyersPage;
