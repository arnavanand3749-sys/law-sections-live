import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { isAuthenticated, isAdmin, profile, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = async () => {
    await logout();
    setShowDropdown(false);
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };
  
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid var(--border-dim)' }} className="glass-card">
      <div className="container-wide" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600, fontSize: '1.25rem', color: 'var(--text-primary)' }}>
          <i className="bi bi-bank2" style={{ color: 'var(--accent)', fontSize: '1.5rem' }}></i>
          <span>Law<span style={{ color: 'var(--accent)' }}>Sections</span></span>
        </Link>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          <NavLink to="/" style={({isActive}) => ({ color: isActive ? 'var(--accent)' : 'var(--text-primary)' })}>Home</NavLink>
          <NavLink to="/lawyers" style={({isActive}) => ({ color: isActive ? 'var(--accent)' : 'var(--text-primary)' })}>Find a Lawyer</NavLink>
          <NavLink to="/lawyer/register" style={({isActive}) => ({ color: isActive ? 'var(--accent)' : 'var(--text-primary)' })}>Join as Lawyer</NavLink>
          <NavLink to="/contact" style={({isActive}) => ({ color: isActive ? 'var(--accent)' : 'var(--text-primary)' })}>Contact</NavLink>
          {isAdmin && (
            <NavLink to="/admin" style={({isActive}) => ({ color: isActive ? 'var(--accent)' : 'var(--text-primary)' })}>Admin</NavLink>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {isAuthenticated ? (
            <div style={{ position: 'relative' }} className="desktop-nav">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-surface-hover)', 
                  border: '1px solid var(--border-dim)', padding: '0.35rem 0.75rem', borderRadius: '2rem',
                  color: 'var(--text-primary)', cursor: 'pointer', transition: 'var(--transition)'
                }}
              >
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--accent)', color: 'var(--bg-deep)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem' }}>
                  {getInitials(profile?.full_name)}
                </div>
                <span style={{ fontSize: '0.9rem' }}>{profile?.full_name?.split(' ')[0] || 'User'}</span>
              </button>
              
              {showDropdown && (
                <div style={{ 
                  position: 'absolute', top: '120%', right: 0, width: '200px',
                  backgroundColor: 'var(--bg-deep)', border: '1px solid var(--border-dim)',
                  borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  display: 'flex', flexDirection: 'column'
                }}>
                  <Link to="/dashboard" onClick={() => setShowDropdown(false)} style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-dim)' }}>
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <button onClick={handleLogout} style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', width: '100%' }}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn-pill desktop-nav" style={{ border: '1px solid var(--border-dim)' }}>Login</Link>
          )}
          
          <Link to="/suggest" className="btn-pill primary desktop-nav">Suggest Edits</Link>
          
          <button onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex' }}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {isOpen && (
        <div className="glass-card" style={{ position: 'absolute', top: '70px', left: 0, right: 0, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: 'none', borderRadius: '0 0 var(--radius) var(--radius)' }}>
          <NavLink to="/" onClick={() => setIsOpen(false)} style={{ color: 'var(--text-primary)' }}>Home</NavLink>
          <NavLink to="/lawyers" onClick={() => setIsOpen(false)} style={{ color: 'var(--text-primary)' }}>Find a Lawyer</NavLink>
          <NavLink to="/lawyer/register" onClick={() => setIsOpen(false)} style={{ color: 'var(--text-primary)' }}>Join as Lawyer</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} style={{ color: 'var(--text-primary)' }}>Contact</NavLink>
          {isAdmin && (
            <NavLink to="/admin" onClick={() => setIsOpen(false)} style={{ color: 'var(--text-primary)' }}>Admin</NavLink>
          )}
          <hr style={{ borderColor: 'var(--border-dim)' }} />
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" onClick={() => setIsOpen(false)} style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              <button onClick={() => { handleLogout(); setIsOpen(false); }} style={{ color: 'var(--danger)', background: 'none', border: 'none', textAlign: 'left', padding: 0, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)} style={{ color: 'var(--text-primary)' }}>Login</Link>
          )}
          <Link to="/suggest" onClick={() => setIsOpen(false)} className="btn-pill primary" style={{ textAlign: 'center', marginTop: '0.5rem' }}>Suggest Edits</Link>
        </div>
      )}
    </nav>
  );
}
