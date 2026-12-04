import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../services/adminService';
import { Users, Briefcase, FileText, CheckCircle, XCircle, MessageSquare, ChevronRight, UserPlus } from 'lucide-react';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const dashboardData = await getDashboard();
        setData(dashboardData);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="container-wide" style={{ padding: '2rem 1rem' }}>
        <h1 style={{ color: 'var(--text-primary)', marginBottom: '2rem' }}>Admin Dashboard</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-card skeleton" style={{ height: '120px' }}></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-wide error-state">
        <p>Error: {error}</p>
      </div>
    );
  }

  const stats = data?.stats || {};
  const recentApplications = data?.recentApplications || [];

  const statCards = [
    { label: 'Total Users', value: stats.total_users || 0, icon: <Users size={24} color="var(--info)" /> },
    { label: 'Total Lawyers', value: stats.total_lawyers || 0, icon: <Briefcase size={24} color="var(--accent)" /> },
    { label: 'Pending Applications', value: stats.pending_applications || 0, icon: <FileText size={24} color="#f59e0b" /> },
    { label: 'Verified Lawyers', value: stats.verified_lawyers || 0, icon: <CheckCircle size={24} color="var(--accent)" /> },
    { label: 'Rejected', value: stats.rejected_applications || 0, icon: <XCircle size={24} color="var(--danger)" /> },
    { label: 'Consultations', value: stats.total_consultations || 0, icon: <MessageSquare size={24} color="var(--info)" /> },
  ];

  return (
    <div className="container-wide" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--text-primary)' }}>Admin Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/admin/analytics" className="btn-pill">View Analytics</Link>
          <Link to="/admin/lawyers/add" className="btn-pill"><UserPlus size={17} /> Add Lawyer</Link>
          <Link to="/admin/applications" className="btn-pill primary">View All Applications</Link>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div><h2 style={{ color: 'var(--text-primary)', fontSize: '1.15rem', marginBottom: '0.35rem' }}>Lawyer management</h2><p style={{ color: 'var(--text-secondary)' }}>Create pending profiles, review documents, approve public listings, or archive a listing safely.</p></div>
        <Link to="/admin/applications" className="btn-pill">Manage lawyers <ChevronRight size={16} /></Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {statCards.map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
              {stat.icon}
            </div>
            <div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{stat.label}</div>
              <div style={{ color: 'var(--text-primary)', fontSize: '1.75rem', fontWeight: 'bold' }}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ color: 'var(--text-primary)' }}>Recent Applications</h2>
          <Link to="/admin/applications" style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
            View All <ChevronRight size={16} />
          </Link>
        </div>
        
        {recentApplications.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No recent applications.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-dim)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '1rem 0', fontWeight: '500' }}>Name</th>
                  <th style={{ padding: '1rem 0', fontWeight: '500' }}>Email</th>
                  <th style={{ padding: '1rem 0', fontWeight: '500' }}>Applied Date</th>
                  <th style={{ padding: '1rem 0', fontWeight: '500' }}>Status</th>
                  <th style={{ padding: '1rem 0', fontWeight: '500', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map(app => (
                  <tr key={app.id} style={{ borderBottom: '1px solid var(--border-dim)' }}>
                    <td style={{ padding: '1rem 0', color: 'var(--text-primary)' }}>{app.profiles?.full_name}</td>
                    <td style={{ padding: '1rem 0', color: 'var(--text-secondary)' }}>{app.profiles?.email}</td>
                    <td style={{ padding: '1rem 0', color: 'var(--text-secondary)' }}>{new Date(app.created_at).toLocaleDateString()}</td>
                    <td style={{ padding: '1rem 0' }}>
                      <span className={`badge ${app.verification_status.toLowerCase()}`}>
                        {app.verification_status.replace('_', ' ')}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 0', textAlign: 'right' }}>
                      <Link to={`/admin/applications/${app.id}`} style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>Review</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
