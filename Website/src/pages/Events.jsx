import React, { useState } from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaCheckCircle, FaUserPlus } from 'react-icons/fa';

export default function Events() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [rsvpForm, setRsvpForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    eventId: ''
  });
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [selectedEventName, setSelectedEventName] = useState('');

  const events = {
    upcoming: [
      {
        id: 'evt_1',
        title: 'Project PRAKRITI: Mass Afforestation Drive',
        date: 'June 20, 2026',
        time: '08:00 AM - 12:00 PM',
        location: 'Ujwal Nagar Forest Reserve, Bilaspur',
        desc: 'Join us to plant over 1,500 indigenous tree saplings. Bring water bottles; shovels, gloves, and saplings will be provided on-site.',
        category: 'Environment'
      },
      {
        id: 'evt_2',
        title: 'Project SEVA: Weekly Hot Meal Distribution',
        date: 'June 25, 2026',
        time: '12:30 PM - 03:00 PM',
        location: 'Railway Station Slums, Bilaspur',
        desc: 'Help cook and distribute hot nutritious lunch packages to over 500 children and elder residents in railway communities.',
        category: 'Food Security'
      }
    ],
    ongoing: [
      {
        id: 'evt_3',
        title: 'Project UDAAN: 3-Month Stitching & Designing Course',
        date: 'May 1 - July 31, 2026',
        time: 'Mon to Fri (10:00 AM - 01:00 PM)',
        location: 'InAmigos Skill Center, Sipat Road',
        desc: 'Ongoing vocational training center equipping 25 local women with design and financial savings competencies.',
        category: 'Women Empowerment'
      },
      {
        id: 'evt_4',
        title: 'Project BACHPANSHALA: Smart Tech Summer Camp',
        date: 'June 1 - June 30, 2026',
        time: 'Daily (09:00 AM - 11:30 AM)',
        location: 'Smart Lab, Municipal School, Bilaspur',
        desc: 'Special computer summer camp teaching basic slideshow structures and internet search modules to 120 primary grade children.',
        category: 'Education'
      }
    ],
    past: [
      {
        id: 'evt_5',
        title: 'Project JEEV: Rabies Vaccination Camp',
        date: 'April 12, 2026',
        time: 'Completed',
        location: 'Sector 5 Residential Blocks, Bilaspur',
        desc: 'Successfully vaccinated 180 stray dogs and cats against rabies in collaboration with veterinary practitioners.',
        category: 'Animal Welfare'
      },
      {
        id: 'evt_6',
        title: 'Annual Intern Convocation Ceremony 2025',
        date: 'December 28, 2025',
        time: 'Completed',
        location: 'Town Hall Auditorium, Bilaspur',
        desc: 'Awarded program completion credentials and recommendations to over 450 interns from Project Vikas.',
        category: 'Skill Development'
      }
    ]
  };

  const handleRsvpClick = (event) => {
    setRsvpForm(prev => ({ ...prev, eventId: event.id }));
    setSelectedEventName(event.title);
    setShowRsvpModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRsvpForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    setRsvpSuccess(true);
    setRsvpForm({ fullName: '', email: '', phone: '', eventId: '' });
    setTimeout(() => {
      setRsvpSuccess(false);
      setShowRsvpModal(false);
    }, 4000);
  };

  return (
    <div className="animate-fade">
      {/* Page Banner */}
      <section className="page-banner text-center">
        <div className="container">
          <span className="section-subtitle">Join the Action</span>
          <h1 style={{ fontFamily: 'var(--font-headings)' }}>NGO Drives & Events</h1>
          <p>RSVP to upcoming environmental conservation and feeding drives in your area.</p>
        </div>
      </section>

      {/* Tabs */}
      <section className="section-padding">
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '3rem',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '1rem'
          }}>
            {[
              { id: 'upcoming', label: 'Upcoming Events' },
              { id: 'ongoing', label: 'Ongoing Programs' },
              { id: 'past', label: 'Past Campaigns' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.5rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: activeTab === tab.id ? 'var(--primary-green)' : 'var(--text-muted)',
                  borderBottom: `3px solid ${activeTab === tab.id ? 'var(--primary-green)' : 'transparent'}`,
                  marginTop: '3px'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2rem'
          }} className="grid-events">
            {events[activeTab].map(evt => (
              <div key={evt.id} className="card" style={{ padding: '2rem', textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="badge badge-green">{evt.category}</span>
                  {activeTab === 'past' && <span className="badge badge-dark">Completed</span>}
                </div>
                
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', flexGrow: 0 }}>{evt.title}</h3>
                
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1, lineHeight: 1.5 }}>
                  {evt.desc}
                </p>

                <div style={{
                  backgroundColor: 'var(--light-gray)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                  color: 'var(--text-dark)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaCalendarAlt style={{ color: 'var(--primary-green)' }} /> <strong>Date:</strong> {evt.date}
                  </div>
                  {activeTab !== 'past' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FaClock style={{ color: 'var(--primary-green)' }} /> <strong>Time:</strong> {evt.time}
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaMapMarkerAlt style={{ color: 'var(--primary-green)', flexShrink: 0 }} /> 
                    <span><strong>Location:</strong> {evt.location}</span>
                  </div>
                </div>

                {activeTab === 'upcoming' && (
                  <button 
                    onClick={() => handleRsvpClick(evt)} 
                    className="btn btn-primary"
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                  >
                    <FaUserPlus /> RSVP as Volunteer
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RSVP Modal */}
      {showRsvpModal && (
        <div className="modal-overlay" onClick={() => setShowRsvpModal(false)}>
          <div 
            className="modal-content"
            onClick={e => e.stopPropagation()}
            style={{ maxWidth: '450px', padding: '2rem' }}
          >
            <button className="modal-close" onClick={() => setShowRsvpModal(false)}>&times;</button>
            
            {rsvpSuccess ? (
              <div style={{
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.25rem',
                padding: '1rem 0'
              }}>
                <FaCheckCircle style={{ fontSize: '3.5rem', color: 'var(--success)' }} />
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--success)', marginBottom: '0.5rem' }}>RSVP Confirmed!</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                    Your seat is reserved. We have sent an orientation checklist to your email. See you at the drive!
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>RSVP Confirmation</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  Register to volunteer for:<br/>
                  <strong style={{ color: 'var(--text-dark)' }}>{selectedEventName}</strong>
                </p>

                <form onSubmit={handleRsvpSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input 
                      type="text" className="form-control" name="fullName" required
                      value={rsvpForm.fullName} onChange={handleInputChange} placeholder="Aditya Sharma"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input 
                      type="email" className="form-control" name="email" required
                      value={rsvpForm.email} onChange={handleInputChange} placeholder="aditya@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input 
                      type="tel" className="form-control" name="phone" required
                      value={rsvpForm.phone} onChange={handleInputChange} placeholder="+91 98765 43210"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Confirm Reservation
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .grid-events { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
        }
      `}} />
    </div>
  );
}
