import React from 'react';

const LawyerFilters = ({ filters, onChange, onClear }) => {
  const specializations = [
    'Criminal Law', 'Family Law', 'Property Law', 'Corporate Law',
    'Cyber Law', 'Constitutional Law', 'Tax Law', 'Labour Law'
  ];

  const inputStyle = {
    padding: '10px 16px',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border-dim)',
    background: 'var(--bg-deep)',
    color: 'var(--text-primary)',
    width: '100%',
    fontFamily: 'var(--sans)',
    outline: 'none'
  };

  const handleFilterChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div style={{
      display: 'flex', flexWrap: 'wrap', gap: '16px', padding: '20px',
      background: 'var(--bg-surface)', borderRadius: 'var(--radius)',
      border: '1px solid var(--border-dim)'
    }}>
      <div style={{ flex: '1 1 200px' }}>
        <input 
          type="text" 
          name="search"
          placeholder="Search by name..." 
          value={filters.search || ''} 
          onChange={handleFilterChange}
          style={inputStyle}
        />
      </div>
      <div style={{ flex: '1 1 200px' }}>
        <select 
          name="specialization"
          value={filters.specialization || ''} 
          onChange={handleFilterChange}
          style={inputStyle}
        >
          <option value="">All Specializations</option>
          {specializations.map(spec => (
            <option key={spec} value={spec}>{spec}</option>
          ))}
        </select>
      </div>
      <div style={{ flex: '1 1 150px' }}>
        <input 
          type="text" 
          name="city"
          placeholder="City" 
          value={filters.city || ''} 
          onChange={handleFilterChange}
          style={inputStyle}
        />
      </div>
      <div style={{ flex: '1 1 150px' }}>
        <input 
          type="number" 
          name="minExperience"
          placeholder="Min Years Exp." 
          value={filters.minExperience || ''} 
          onChange={handleFilterChange}
          style={inputStyle}
        />
      </div>
      <div style={{ flex: '1 1 150px' }}>
        <input 
          type="number" 
          name="maxFee"
          placeholder="Max Fee (₹)" 
          value={filters.maxFee || ''} 
          onChange={handleFilterChange}
          style={inputStyle}
        />
      </div>
      <div style={{ flex: '1 1 150px', display: 'flex', alignItems: 'center' }}>
        <button 
          onClick={onClear}
          style={{
            padding: '10px 16px', width: '100%', borderRadius: 'var(--radius)',
            border: '1px solid var(--border-dim)', background: 'transparent',
            color: 'var(--text-secondary)', cursor: 'pointer', transition: 'all var(--transition)'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default LawyerFilters;
