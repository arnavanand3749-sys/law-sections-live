import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAdminLawyers } from '../services/adminService';
import { Search, ChevronLeft, ChevronRight, UserPlus } from 'lucide-react';

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState('ALL');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const statuses = ['ALL', 'PENDING', 'UNDER_REVIEW', 'VERIFIED', 'REJECTED', 'SUSPENDED'];

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const data = await getAdminLawyers({ page, limit: 10, status, search });
      setApplications(data.lawyers);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message || 'Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchApplications();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [page, status, search]);

  return (
    <div className="container-wide" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div><h1 style={{ color: 'var(--text-primary)', marginBottom: '0.35rem' }}>Lawyer Management</h1><p style={{ color: 'var(--text-secondary)' }}>Review applications, control directory status, and manage lawyer records.</p></div>
        <Link to="/admin/lawyers/add" className="btn-pill primary"><UserPlus size={18} /> Add Lawyer</Link>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {statuses.map(s => (
            <button
              key={s}
              className={`filter-chip ${status === s ? 'active' : ''}`}
              onClick={() => { setStatus(s); setPage(1); }}
            >
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>
        <div className="search-box" style={{ width: '100%', maxWidth: '300px' }}>
          <Search size={18} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Search name, enrollment..." 
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
      </div>

      <div className="glass-card" style={{ overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton" style={{ height: '60px' }}></div>)}
          </div>
        ) : error ? (
          <div className="error-state">{error}</div>
        ) : applications.length === 0 ? (
          <div className="empty-state">No applications found.</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-dim)', background: 'rgba(255,255,255,0.02)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '1.5rem', fontWeight: '500' }}>Name & Email</th>
                  <th style={{ padding: '1.5rem', fontWeight: '500' }}>Enrollment No.</th>
                  <th style={{ padding: '1.5rem', fontWeight: '500' }}>City</th>
                  <th style={{ padding: '1.5rem', fontWeight: '500' }}>Applied On</th>
                  <th style={{ padding: '1.5rem', fontWeight: '500' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => (
                  <tr 
                    key={app.id} 
                    style={{ borderBottom: '1px solid var(--border-dim)', cursor: 'pointer', transition: 'background var(--transition)' }}
                    onClick={() => navigate(`/admin/applications/${app.id}`)}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '1.5rem' }}>
                      <div style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{app.profiles?.full_name}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>{app.profiles?.email}</div>
                    </td>
                    <td style={{ padding: '1.5rem', color: 'var(--text-primary)' }}>{app.enrollment_number}</td>
                    <td style={{ padding: '1.5rem', color: 'var(--text-secondary)' }}>{app.city || '-'}</td>
                    <td style={{ padding: '1.5rem', color: 'var(--text-secondary)' }}>{new Date(app.created_at).toLocaleDateString()}</td>
                    <td style={{ padding: '1.5rem' }}>
                      <span className={`badge ${app.verification_status.toLowerCase()}`}>
                        {app.verification_status.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {!loading && totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
          <button 
            className="btn-pill" 
            disabled={page === 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
          >
            <ChevronLeft size={18} /> Prev
          </button>
          <span style={{ color: 'var(--text-secondary)' }}>Page {page} of {totalPages}</span>
          <button 
            className="btn-pill" 
            disabled={page === totalPages}
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminApplications;
