import React, { useState } from 'react';
import { db } from '../db';
import { FaGraduationCap, FaHandsHelping, FaLaptopCode, FaCheckCircle, FaStar } from 'react-icons/fa';

export default function Volunteers() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    role: 'Teaching & Mentoring',
    experience: '',
    motivation: ''
  });
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    db.addVolunteer(formData);
    setSuccess(true);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      city: '',
      role: 'Teaching & Mentoring',
      experience: '',
      motivation: ''
    });
    setTimeout(() => setSuccess(false), 8000);
  };

  return (
    <div className="animate-fade">
      {/* Page Banner */}
      <section className="page-banner text-center">
        <div className="container">
          <span className="section-subtitle">Get Involved</span>
          <h1 style={{ fontFamily: 'var(--font-headings)' }}>Join InAmigos Foundation</h1>
          <p>Intern or volunteer with us to construct on-ground reforms and expand your skills.</p>
        </div>
      </section>

      {/* Roles & Benefits Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'flex-start' }} className="grid-vol">
            {/* Left Col: Available Roles & Benefits */}
            <div style={{ textAlign: 'left' }}>
              <span className="section-subtitle">Roles & Openings</span>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Where Can You Help?</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
                {[
                  { title: 'Teaching Assistant (Project Bachpanshala)', icon: <FaGraduationCap />, desc: 'Deliver basic computer tutoring, homework guidance, and soft skills mentoring to underprivileged kids.' },
                  { title: 'Technical & Design Intern (Vikas Hub)', icon: <FaLaptopCode />, desc: 'Work on web app features, design brochures, or create digital outreach layouts.' },
                  { title: 'Animal Care Volunteer (Project Jeev)', icon: <FaHandsHelping />, desc: 'Participate in feeding drives, assist veterinary doctors in dressing wounds, and coordinate local adoptions.' }
                ].map((role, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary-green)',
                      padding: '0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      fontSize: '1.25rem',
                      flexShrink: 0
                    }}>{role.icon}</div>
                    <div>
                      <h4 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>{role.title}</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{role.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <span className="section-subtitle">Benefits of Volunteering</span>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Grow With Us</h2>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  'Official Internship & Volunteering Certificates signed by the Director.',
                  'Letter of Recommendation (LOR) for top performers.',
                  '1-on-1 career mentoring sessions from CEO Govind Shukla.',
                  'Real-world exposure to ground-level social and environmental work.',
                  'Networking opportunity with 200+ active change agents across India.'
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.9rem', color: 'var(--text-dark)', fontWeight: 500 }}>
                    <FaStar style={{ color: 'var(--primary-green)', fontSize: '0.8rem', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Col: Application Form (Connected to DB) */}
            <div className="card" style={{ padding: '2.5rem', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--primary-light-border)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem', fontFamily: 'var(--font-headings)' }}>Application Form</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Join as a volunteer or apply for a formal internship</p>
              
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
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#15803d' }}>Application Submitted!</h4>
                    <p style={{ fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>
                      Thank you for choosing InAmigos. Our screening team has received your application. We will review it in our Admin dashboard and reach out to you within 3 business days.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Your Full Name *</label>
                    <input 
                      type="text" className="form-control" name="fullName" required
                      value={formData.fullName} onChange={handleInputChange} placeholder="e.g. Aditya Sharma"
                    />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input 
                        type="email" className="form-control" name="email" required
                        value={formData.email} onChange={handleInputChange} placeholder="aditya@example.com"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input 
                        type="tel" className="form-control" name="phone" required
                        value={formData.phone} onChange={handleInputChange} placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">City *</label>
                      <input 
                        type="text" className="form-control" name="city" required
                        value={formData.city} onChange={handleInputChange} placeholder="Bilaspur"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Target Role *</label>
                      <select 
                        className="form-control" name="role"
                        value={formData.role} onChange={handleInputChange}
                      >
                        <option value="Teaching & Mentoring">Teaching & Mentoring</option>
                        <option value="Technical & Design Intern">Technical & Design Intern</option>
                        <option value="Animal Care Volunteer">Animal Care Volunteer</option>
                        <option value="Ground Campaigner (Seva/Prakriti)">Ground Campaigner (Seva/Prakriti)</option>
                        <option value="Content Writer & Social Media">Content Writer & Social Media</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Experience (Optional)</label>
                    <input 
                      type="text" className="form-control" name="experience"
                      value={formData.experience} onChange={handleInputChange} placeholder="Briefly describe any past volunteering work..."
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Why do you want to join InAmigos? *</label>
                    <textarea 
                      className="form-control" name="motivation" required
                      value={formData.motivation} onChange={handleInputChange} placeholder="State your motivation or why this project appeals to you..."
                      style={{ minHeight: '80px' }}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .grid-vol { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}} />
    </div>
  );
}
