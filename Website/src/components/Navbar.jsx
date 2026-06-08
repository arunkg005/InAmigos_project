import React, { useState } from 'react';
import { 
  FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, 
  FaEnvelope, FaPhone, FaBars, FaTimes, FaUserShield, FaSignOutAlt 
} from 'react-icons/fa';

export default function Navbar({ currentPage, setCurrentPage, onDonateClick, currentUser, onLogout, onAdminClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'causes', label: 'Campaigns' },
    { id: 'volunteers', label: 'Volunteers' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'blog', label: 'Blog' },
    { id: 'events', label: 'Events' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header style={{ width: '100%', position: 'sticky', top: 0, zIndex: 1000, boxShadow: 'var(--shadow-sm)' }}>
      {/* Top dark info bar */}
      <div style={{
        backgroundColor: 'var(--dark-gray)',
        color: 'var(--text-light)',
        fontSize: '0.8rem',
        padding: '0.4rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <a href="mailto:support@inamigosfoundation.org.in" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94A3B8' }} className="top-link">
            <FaEnvelope style={{ color: 'var(--primary-green)' }} /> support@inamigosfoundation.org.in
          </a>
          <a href="tel:+916267309902" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94A3B8' }} className="top-link">
            <FaPhone style={{ color: 'var(--primary-green)' }} /> +91 6267309902
          </a>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {/* Socials */}
          <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
            <a href="https://facebook.com/inamigosfoundation" target="_blank" rel="noreferrer" style={{ color: '#94A3B8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><FaFacebookF /></a>
            <a href="https://instagram.com/inamigosfoundation" target="_blank" rel="noreferrer" style={{ color: '#94A3B8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><FaInstagram /></a>
            <a href="https://linkedin.com/company/inamigos-foundation" target="_blank" rel="noreferrer" style={{ color: '#94A3B8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><FaLinkedinIn /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" style={{ color: '#94A3B8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><FaYoutube /></a>
          </div>
          
          {/* Admin panel / Login entry */}
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ color: 'var(--white)', fontSize: '0.75rem', fontWeight: 600 }}>
                Hi, <span style={{ color: 'var(--primary-green)' }}>{currentUser.name.split(' ')[0]}</span> ({currentUser.role})
              </span>
              <button 
                onClick={onAdminClick}
                style={{
                  color: currentPage === 'admin' ? 'var(--primary-green)' : '#94A3B8',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '4px',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                Dashboard
              </button>
              <button 
                onClick={onLogout}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  color: 'var(--danger)',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '4px',
                  border: '1px solid rgba(239, 68, 68, 0.2)'
                }}
                title="Log Out"
              >
                <FaSignOutAlt /> Log Out
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setCurrentPage('login')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: currentPage === 'login' ? 'var(--primary-green)' : '#94A3B8',
                fontWeight: 600,
                fontSize: '0.75rem',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '0.2rem 0.6rem',
                borderRadius: 'var(--radius-sm)',
                border: `1px solid ${currentPage === 'login' ? 'var(--primary-green)' : 'rgba(255, 255, 255, 0.1)'}`
              }}
            >
              <FaUserShield /> Staff Login
            </button>
          )}
        </div>
      </div>

      {/* Main navigation header */}
      <nav style={{
        backgroundColor: 'var(--white)',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative'
      }}>
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}
        >
          <img 
            src="https://inamigosfoundation.org.in/public/storage/settings/174421468011.jpg" 
            alt="InAmigos Foundation Logo" 
            style={{ height: '48px', objectFit: 'contain', borderRadius: '4px' }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ 
              fontFamily: 'var(--font-headings)', 
              fontWeight: 700, 
              fontSize: '1.25rem', 
              color: 'var(--charcoal)',
              letterSpacing: '-0.3px'
            }}>
              InAmigos
            </span>
            <span style={{ 
              fontSize: '0.7rem', 
              fontWeight: 500, 
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Foundation
            </span>
          </div>
        </div>

        {/* Desktop Menu links */}
        <ul style={{
          display: 'flex',
          listStyle: 'none',
          gap: '1.5rem',
          alignItems: 'center',
          fontWeight: 600,
          fontSize: '0.95rem',
          margin: 0,
          padding: 0
        }} className="desktop-menu">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                style={{
                  color: currentPage === item.id ? 'var(--primary-green)' : 'var(--text-dark)',
                  padding: '0.25rem 0.5rem',
                  borderBottom: `2px solid ${currentPage === item.id ? 'var(--primary-green)' : 'transparent'}`,
                  fontWeight: currentPage === item.id ? 700 : 600,
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Actions (Donate Now button + Mobile toggle) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {!currentUser && currentPage !== 'login' && (
            <button 
              className="btn btn-primary btn-sm" 
              onClick={onDonateClick}
              style={{ padding: '0.5rem 1.25rem' }}
            >
              Donate Now
            </button>
          )}
          
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ 
              display: 'none', 
              fontSize: '1.4rem', 
              color: 'var(--text-dark)' 
            }}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            backgroundColor: 'var(--white)',
            boxShadow: 'var(--shadow-md)',
            padding: '1.5rem',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            borderTop: '1px solid var(--border-color)',
            animation: 'slideUp var(--transition-fast)'
          }}>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
              {navItems.map((item) => (
                <li key={item.id} style={{ width: '100%' }}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.5rem 0',
                      color: currentPage === item.id ? 'var(--primary-green)' : 'var(--text-dark)',
                      fontWeight: currentPage === item.id ? 700 : 500,
                      borderBottom: '1px solid var(--light-gray)'
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              {currentUser && (
                <li style={{ width: '100%' }}>
                  <button
                    onClick={() => handleNavClick('admin')}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.5rem 0',
                      color: currentPage === 'admin' ? 'var(--primary-green)' : 'var(--text-dark)',
                      fontWeight: currentPage === 'admin' ? 700 : 500,
                      borderBottom: '1px solid var(--light-gray)'
                    }}
                  >
                    Admin Dashboard
                  </button>
                </li>
              )}
            </ul>
          </div>
        )}
      </nav>
      
      {/* Dynamic CSS injection for responsive classes */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        .top-link:hover {
          color: var(--primary-green) !important;
        }
      `}} />
    </header>
  );
}
