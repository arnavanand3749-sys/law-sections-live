import React, { useState, useEffect } from 'react';
import '../styles/pages.css';

export default function AdminAnalytics() {
  const [dateRange, setDateRange] = useState('7days');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Mock fetching data. In real app: fetch(`/api/admin/analytics?range=${dateRange}`)
    setLoading(true);
    setTimeout(() => {
      setData({
        stats: {
          pageViews: 12450,
          searches: 8320,
          lawyerProfileViews: 3105,
          consultationRequests: 412,
          uniqueVisitors: 9800
        },
        topSearches: [
          { rank: 1, term: 'murder', count: 1205 },
          { rank: 2, term: 'online fraud', count: 980 },
          { rank: 3, term: 'dowry death', count: 750 },
          { rank: 4, term: 'maintenance', count: 620 }
        ],
        noResultSearches: [
          { term: 'cryptocurrency scam', count: 145 },
          { term: 'drone laws', count: 82 }
        ],
        chartData: [
          { date: 'Mon', views: 120 },
          { date: 'Tue', views: 250 },
          { date: 'Wed', views: 180 },
          { date: 'Thu', views: 300 },
          { date: 'Fri', views: 280 },
          { date: 'Sat', views: 400 },
          { date: 'Sun', views: 350 }
        ]
      });
      setLoading(false);
    }, 800);
  }, [dateRange]);

  return (
    <div className="container" style={{ maxWidth: '1200px', padding: '2rem 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontFamily: 'var(--serif)', color: 'var(--text-primary)', margin: 0 }}>Analytics Dashboard</h1>
        
        <div style={{ display: 'flex', gap: '10px', background: 'var(--bg-surface)', padding: '5px', borderRadius: '50px', border: '1px solid var(--border-dim)' }}>
          {[
            { id: '7days', label: 'Last 7 Days' },
            { id: '30days', label: 'Last 30 Days' },
            { id: '90days', label: 'Last 90 Days' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setDateRange(btn.id)}
              style={{
                background: dateRange === btn.id ? 'var(--accent)' : 'transparent',
                color: dateRange === btn.id ? '#06090f' : 'var(--text-secondary)',
                border: 'none', padding: '8px 16px', borderRadius: '50px',
                fontWeight: dateRange === btn.id ? 'bold' : 'normal',
                cursor: 'pointer', transition: 'var(--transition)'
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--accent)' }}>
          <div className="spinner-border" role="status" style={{ width: '3rem', height: '3rem' }}></div>
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Loading analytics...</p>
        </div>
      ) : error ? (
        <div className="section-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--danger)' }}>
          Failed to load analytics data.
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { label: 'Page Views', value: data.stats.pageViews },
              { label: 'Searches', value: data.stats.searches },
              { label: 'Lawyer Profile Views', value: data.stats.lawyerProfileViews },
              { label: 'Consultation Requests', value: data.stats.consultationRequests },
              { label: 'Unique Visitors', value: data.stats.uniqueVisitors }
            ].map((stat, idx) => (
              <div key={idx} className="section-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</div>
                <div style={{ color: 'var(--text-primary)', fontSize: '2rem', fontWeight: 'bold', marginTop: '0.5rem', fontFamily: 'var(--serif)' }}>
                  {stat.value.toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            {/* Top Searches */}
            <div className="section-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '1rem' }}>Top Searches</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-secondary)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-dim)', textAlign: 'left' }}>
                    <th style={{ padding: '0.5rem' }}>Rank</th>
                    <th style={{ padding: '0.5rem' }}>Term</th>
                    <th style={{ padding: '0.5rem', textAlign: 'right' }}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {data.topSearches.map(item => (
                    <tr key={item.rank} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>#{item.rank}</td>
                      <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-primary)' }}>{item.term}</td>
                      <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>{item.count.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* No Result Searches */}
            <div className="section-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '1rem' }}>No-Result Searches</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-secondary)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-dim)', textAlign: 'left' }}>
                    <th style={{ padding: '0.5rem' }}>Term</th>
                    <th style={{ padding: '0.5rem', textAlign: 'right' }}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {data.noResultSearches.map((item, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-primary)' }}>{item.term}</td>
                      <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>{item.count.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chart */}
          <div className="section-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ color: 'var(--text-primary)', fontFamily: 'var(--serif)', marginBottom: '2rem' }}>Page Views Over Time</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '200px', gap: '10px' }}>
              {data.chartData.map((d, idx) => {
                const max = Math.max(...data.chartData.map(c => c.views));
                const heightPercent = (d.views / max) * 100;
                return (
                  <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                    <div style={{ 
                      width: '100%', 
                      maxWidth: '40px', 
                      height: `${heightPercent}%`, 
                      background: 'linear-gradient(to top, var(--accent-dim), var(--accent))',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 1s ease'
                    }}></div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{d.date}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
