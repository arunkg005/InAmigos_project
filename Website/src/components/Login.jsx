import React, { useState } from 'react';
import { FaUserShield, FaEnvelope, FaLock, FaKey, FaChevronRight, FaArrowLeft } from 'react-icons/fa';
import { db } from '../db';

export default function Login({ onLoginSuccess, onCancel }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showDemoAccounts, setShowDemoAccounts] = useState(
    window.location.hostname === 'localhost' || 
    window.location.hostname === '127.0.0.1' || 
    window.location.search.includes('demo=true')
  );

  const handleToggleDemo = () => {
    setShowDemoAccounts(prev => !prev);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    const user = db.loginUser(email, password);
    if (user) {
      onLoginSuccess(user);
    } else {
      setError('Invalid email address or passcode. Please try again or select a demo account.');
    }
  };

  const selectDemoAccount = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 1.5rem',
      backgroundColor: '#F8FAFC',
      minHeight: 'calc(100vh - 120px)'
    }} className="login-wrapper">
      <div className="card" style={{
        maxWidth: '480px',
        width: '100%',
        boxShadow: 'var(--shadow-lg)',
        padding: '2.5rem',
        border: '1px solid var(--border-color)',
        backgroundColor: 'var(--white)'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div 
            onClick={handleToggleDemo}
            style={{
              display: 'inline-flex',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary-green)',
              padding: '1rem',
              borderRadius: '50%',
              fontSize: '2rem',
              marginBottom: '1rem',
              cursor: 'pointer'
            }}
            title="Click to toggle developer login presets"
          >
            <FaUserShield />
          </div>
          <h2 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.8rem', marginBottom: '0.25rem' }}>Staff Portal</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Role-Based Access Control Console</p>
        </div>

        {/* Error Notification */}
        {error && (
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            color: 'var(--danger)',
            fontSize: '0.85rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            marginBottom: '1.5rem',
            textAlign: 'left'
          }}>
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
          <div className="form-group">
            <label className="form-label">Work Email *</label>
            <div style={{ position: 'relative' }}>
              <FaEnvelope style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="email" 
                className="form-control" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="username@inamigos.org"
                style={{ paddingLeft: '2.5rem' }}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password Passcode *</label>
            <div style={{ position: 'relative' }}>
              <FaLock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="password" 
                className="form-control" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ paddingLeft: '2.5rem' }}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Verify Identity <FaChevronRight />
          </button>
          
          <button 
            type="button"
            onClick={onCancel}
            className="btn btn-outline"
            style={{ width: '100%', marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            <FaArrowLeft /> Back to Website
          </button>
        </form>

        {/* Demo Accounts Panel (Hidden for production users, toggleable for developers) */}
        {showDemoAccounts && (
          <div style={{
            marginTop: '2rem',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '1.5rem',
            textAlign: 'left'
          }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-dark)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FaKey style={{ color: 'var(--primary-green)' }} /> Quick Demo Logins:
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Click a preset below to pre-populate credentials and test different RBAC permission tiers.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { label: 'Super Admin (CEO)', desc: 'Full financial/NGO controls', email: 'admin@inamigos.org', pass: 'admin123', color: 'var(--primary-green)' },
                { label: 'Campaign Manager', desc: 'Edits campaigns and blogs only', email: 'manager@inamigos.org', pass: 'manager123', color: 'var(--info)' },
                { label: 'Volunteer Coordinator', desc: 'Manages applications & inbox only', email: 'coordinator@inamigos.org', pass: 'coordinator123', color: 'var(--warning)' }
              ].map(profile => (
                <button
                  key={profile.email}
                  type="button"
                  onClick={() => selectDemoAccount(profile.email, profile.pass)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.6rem 0.8rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: email === profile.email ? 'var(--light-gray)' : 'transparent',
                    textAlign: 'left',
                    transition: 'var(--transition-fast)'
                  }}
                  className="demo-profile-btn"
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-dark)' }}>{profile.label}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{profile.desc}</div>
                  </div>
                  <span style={{
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    backgroundColor: profile.color,
                    color: 'var(--white)',
                    padding: '0.15rem 0.4rem',
                    borderRadius: '4px'
                  }}>Select</span>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .demo-profile-btn:hover {
          border-color: var(--primary-green) !important;
          background-color: var(--primary-light) !important;
        }
      `}} />
    </div>
  );
}
