import React, { useState } from 'react';
import { 
  FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, 
  FaMapMarkerAlt, FaEnvelope, FaPhone, FaHeart 
} from 'react-icons/fa';

export default function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: 'var(--dark-gray)',
      color: '#94A3B8',
      padding: '4rem 0 2rem',
      fontSize: '0.9rem',
      borderTop: '5px solid var(--primary-green)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 2fr',
          gap: '2.5rem',
          marginBottom: '3rem'
        }} className="footer-grid">
          
          {/* Col 1: Brand details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }} onClick={() => setCurrentPage('home')}>
              <img 
                src="https://inamigosfoundation.org.in/public/storage/settings/1744214680113.jpg" 
                alt="InAmigos Footer Logo" 
                style={{ height: '42px', borderRadius: '4px' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                <span style={{ fontFamily: 'var(--font-headings)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--white)' }}>
                  InAmigos
                </span>
                <span style={{ fontSize: '0.65rem', fontWeight: 500, color: 'var(--primary-green)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Foundation
                </span>
              </div>
            </div>
            
            <p style={{ lineHeight: 1.5, color: '#64748B' }}>
              InAmigos Foundation is a Section 8 registered non-profit organization dedicated to fostering community development, protecting animals, educating children, and empowering women.
            </p>
            
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href="https://facebook.com/inamigosfoundation" target="_blank" rel="noreferrer" className="social-footer-btn"><FaFacebookF /></a>
              <a href="https://instagram.com/inamigosfoundation" target="_blank" rel="noreferrer" className="social-footer-btn"><FaInstagram /></a>
              <a href="https://linkedin.com/company/inamigos-foundation" target="_blank" rel="noreferrer" className="social-footer-btn"><FaLinkedinIn /></a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-footer-btn"><FaYoutube /></a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ color: 'var(--white)', marginBottom: '1.25rem', fontSize: '1.1rem', position: 'relative', paddingBottom: '0.5rem' }}>
              Quick Links
              <span style={{ position: 'absolute', bottom: 0, left: 0, width: '30px', height: '2px', backgroundColor: 'var(--primary-green)' }}></span>
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
              <li><button onClick={() => setCurrentPage('home')} className="footer-link-btn">Home</button></li>
              <li><button onClick={() => setCurrentPage('about')} className="footer-link-btn">About Us</button></li>
              <li><button onClick={() => setCurrentPage('causes')} className="footer-link-btn">Campaigns</button></li>
              <li><button onClick={() => setCurrentPage('volunteers')} className="footer-link-btn">Join Us</button></li>
              <li><button onClick={() => setCurrentPage('blog')} className="footer-link-btn">Blog & News</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="footer-link-btn">Contact Us</button></li>
            </ul>
          </div>

          {/* Col 3: Causes */}
          <div>
            <h4 style={{ color: 'var(--white)', marginBottom: '1.25rem', fontSize: '1.1rem', position: 'relative', paddingBottom: '0.5rem' }}>
              Our Projects
              <span style={{ position: 'absolute', bottom: 0, left: 0, width: '30px', height: '2px', backgroundColor: 'var(--primary-green)' }}></span>
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
              <li><button onClick={() => setCurrentPage('causes')} className="footer-link-btn">Project SEVA</button></li>
              <li><button onClick={() => setCurrentPage('causes')} className="footer-link-btn">Project JEEV</button></li>
              <li><button onClick={() => setCurrentPage('causes')} className="footer-link-btn">BACHPANSHALA</button></li>
              <li><button onClick={() => setCurrentPage('causes')} className="footer-link-btn">Project UDAAN</button></li>
              <li><button onClick={() => setCurrentPage('causes')} className="footer-link-btn">Project PRAKRITI</button></li>
              <li><button onClick={() => setCurrentPage('causes')} className="footer-link-btn">Project VIKAS</button></li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ color: 'var(--white)', marginBottom: '0.5rem', fontSize: '1.1rem', position: 'relative', paddingBottom: '0.5rem' }}>
              Subscribe
              <span style={{ position: 'absolute', bottom: 0, left: 0, width: '30px', height: '2px', backgroundColor: 'var(--primary-green)' }}></span>
            </h4>
            <p style={{ fontSize: '0.85rem' }}>Stay updated with our latest impact reports and volunteer drives.</p>
            
            <form onSubmit={handleSubscribe} style={{ display: 'flex', width: '100%' }}>
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  flexGrow: 1,
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.85rem',
                  backgroundColor: '#2D303E',
                  border: '1px solid #45495E',
                  borderTopLeftRadius: 'var(--radius-sm)',
                  borderBottomLeftRadius: 'var(--radius-sm)',
                  color: 'var(--white)',
                  outline: 'none'
                }}
              />
              <button 
                type="submit" 
                style={{
                  backgroundColor: 'var(--primary-green)',
                  color: 'var(--white)',
                  padding: '0.5rem 1rem',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  borderTopRightRadius: 'var(--radius-sm)',
                  borderBottomRightRadius: 'var(--radius-sm)',
                }}
              >
                Go
              </button>
            </form>
            {subscribed && (
              <span style={{ color: 'var(--primary-green)', fontSize: '0.8rem', fontWeight: 600 }}>
                Successfully subscribed! Thank you.
              </span>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem', marginTop: '0.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaMapMarkerAlt style={{ color: 'var(--primary-green)', flexShrink: 0 }} /> Ward 5, Sipat Ujwal Nagar, Bilaspur, CG 495555
              </span>
            </div>
          </div>

        </div>

        {/* Credentials and Certifications Row (Addressing #21 & #22 from problems) */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '1.5rem 0',
          margin: '2rem 0',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <span style={{ color: 'var(--white)', fontWeight: 600, fontSize: '0.85rem', marginRight: '1rem' }}>
            Official Accreditations:
          </span>
          <div className="badge-grid">
            <span className="cert-badge">80G CERTIFIED (Tax Exemption)</span>
            <span className="cert-badge">12A REGISTERED</span>
            <span className="cert-badge">NITI AAYOG DARPAN (CG/2020/0269412)</span>
            <span className="cert-badge">ISO 9001:2015</span>
            <span className="cert-badge">CSR-1 REGISTERED (CSR00018151)</span>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem',
          color: '#64748B'
        }}>
          <span>
            &copy; {currentYear} InAmigos Foundation. All rights reserved.
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            Made with <FaHeart style={{ color: 'var(--primary-green)' }} /> for community welfare
          </span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={() => setCurrentPage('about')} style={{ fontSize: '0.8rem', color: '#64748B' }} className="footer-sublink">Transparency & Financials</button>
            <span>|</span>
            <button onClick={() => setCurrentPage('contact')} style={{ fontSize: '0.8rem', color: '#64748B' }} className="footer-sublink">Privacy Policy</button>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 500px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .social-footer-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: #2D303E;
          color: var(--white);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
          font-size: 1.05rem;
        }
        .social-footer-btn svg {
          display: block;
        }
        .social-footer-btn:hover {
          background-color: var(--primary-green);
          transform: translateY(-2px);
        }
        .footer-link-btn {
          color: #94A3B8;
          font-size: 0.9rem;
          font-weight: 500;
          transition: var(--transition-fast);
          padding: 0;
          text-align: left;
        }
        .footer-link-btn:hover, .footer-sublink:hover {
          color: var(--primary-green) !important;
        }
        .cert-badge {
          display: inline-block;
          border: 1px dashed rgba(0, 204, 131, 0.4);
          background-color: rgba(0, 204, 131, 0.05);
          color: var(--primary-green);
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.35rem 0.75rem;
          border-radius: 4px;
        }
        .badge-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          justify-content: center;
        }
      `}} />
    </footer>
  );
}
