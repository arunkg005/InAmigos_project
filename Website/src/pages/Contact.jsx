import React, { useState } from 'react';
import { db } from '../db';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaCheckCircle, FaUser } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    db.addMessage(formData);
    setSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSuccess(false), 8000);
  };

  return (
    <div className="animate-fade">
      {/* Page Banner */}
      <section className="page-banner text-center">
        <div className="container">
          <span className="section-subtitle">Reach Us</span>
          <h1 style={{ fontFamily: 'var(--font-headings)' }}>Contact InAmigos Foundation</h1>
          <p>Get in touch for corporate partnership queries, CSR ties, or media audits.</p>
        </div>
      </section>

      {/* Office Info & Form Grid */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3.5rem', alignItems: 'flex-start' }} className="grid-contact">
            {/* Left: Contact Info */}
            <div style={{ textAlign: 'left' }} className="contact-info-panel">
              <span className="section-subtitle">Headquarters</span>
              <h2 className="section-title" style={{ marginBottom: '2rem' }}>We\'d Love to Hear From You</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary-green)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    fontSize: '1.25rem',
                    flexShrink: 0
                  }}><FaMapMarkerAlt /></div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>Registered Office Address</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      Ward No. 5, Gram Post, Sipat Ujwal Nagar,<br/>
                      Bilaspur, Chhattisgarh, Pin-495555, India
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary-green)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    fontSize: '1.25rem',
                    flexShrink: 0
                  }}><FaEnvelope /></div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>Electronic Enquiries</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      General: <a href="mailto:support@inamigosfoundation.org.in" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>support@inamigosfoundation.org.in</a><br/>
                      Secondary: <a href="mailto:inamigosfoundation@gmail.com" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>inamigosfoundation@gmail.com</a>
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary-green)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    fontSize: '1.25rem',
                    flexShrink: 0
                  }}><FaPhone /></div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>Phone Assistance</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      Emergency/Volunteer line: <strong style={{ color: 'var(--text-dark)' }}>+91 6267309902</strong><br/>
                      Office hours: Mon to Sat (09:00 AM - 06:00 PM)
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Maps Interactive Container */}
              <div style={{
                marginTop: '2.5rem',
                height: '240px',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <iframe 
                  title="InAmigos Foundation Location Map"
                  src="https://maps.google.com/maps?q=Sipat%20Bilaspur%20Chhattisgarh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="card" style={{ padding: '2.5rem', boxShadow: 'var(--shadow-lg)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem', fontFamily: 'var(--font-headings)' }}>Send Message</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Get a response from our coordination center within 24 hours</p>
              
              {success ? (
                <div style={{
                  backgroundColor: 'var(--primary-light)',
                  border: '1px solid var(--primary-light-border)',
                  color: '#15803d',
                  padding: '2rem 1.5rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <FaCheckCircle style={{ fontSize: '3.5rem', color: 'var(--success)' }} />
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#15803d' }}>Enquiry Logged!</h4>
                    <p style={{ fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>
                      Thank you for contacting InAmigos. Your inquiry has been sent to our administrator console. We will review your message in the Admin Dashboard and respond via email shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Your Full Name *</label>
                    <input 
                      type="text" className="form-control" name="name" required
                      value={formData.name} onChange={handleInputChange} placeholder="Aditya Sharma"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input 
                      type="email" className="form-control" name="email" required
                      value={formData.email} onChange={handleInputChange} placeholder="aditya@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Subject *</label>
                    <input 
                      type="text" className="form-control" name="subject" required
                      value={formData.subject} onChange={handleInputChange} placeholder="e.g. CSR Partnership/Volunteer Query"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Message *</label>
                    <textarea 
                      className="form-control" name="message" required
                      value={formData.message} onChange={handleInputChange} placeholder="Write your enquiry details here..."
                      style={{ minHeight: '120px' }}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .grid-contact { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}} />
    </div>
  );
}
