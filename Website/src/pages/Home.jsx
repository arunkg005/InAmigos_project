import React, { useState, useEffect } from 'react';
import { FaHeart, FaChevronRight, FaGraduationCap, FaSeedling, FaPaw, FaHandsHelping } from 'react-icons/fa';
import { db } from '../db';

export default function Home({ setCurrentPage, setSelectedCampaignId, setIsDonateOpen }) {
  const [featuredCampaigns, setFeaturedCampaigns] = useState([]);
  
  const bgImages = [
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1600&auto=format&fit=crop"
  ];
  const [bgIndex, setBgIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex(prev => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Take top 3 featured or active campaigns
    const active = db.getCampaigns().filter(c => c.status === 'Active');
    setFeaturedCampaigns(active.slice(0, 3));
  }, []);

  const handleDonateClick = (campaignId) => {
    setSelectedCampaignId(campaignId);
    setIsDonateOpen(true);
  };

  return (
    <div className="animate-fade">
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        height: '80vh',
        minHeight: '500px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        color: 'var(--white)',
        textAlign: 'left'
      }}>
        {/* Rotating background image slideshow */}
        {bgImages.map((imgUrl, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.45)), url("${imgUrl}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: bgIndex === idx ? 1 : 0,
              transition: 'opacity 1.5s ease-in-out',
              zIndex: 1
            }}
          />
        ))}

        <div className="container" style={{ zIndex: 10, position: 'relative' }}>
          <div style={{ maxWidth: '650px' }}>
            <span style={{ 
              backgroundColor: 'var(--primary-green)', 
              color: 'var(--white)', 
              padding: '0.4rem 1rem', 
              fontSize: '0.8rem', 
              fontWeight: 700, 
              borderRadius: 'var(--radius-sm)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              display: 'inline-block',
              marginBottom: '1.25rem'
            }}>
              Section 8 Registered NGO
            </span>
            <h1 style={{ 
              fontFamily: 'var(--font-headings)', 
              fontSize: '3.5rem', 
              fontWeight: 700, 
              lineHeight: 1.15,
              color: 'var(--white)', 
              marginBottom: '1.25rem' 
            }} className="hero-title">
              Empowering Lives, Restoring Hope.
            </h1>
            <p style={{ fontSize: '1.15rem', color: '#E2E8F0', marginBottom: '2.5rem', lineHeight: 1.6 }}>
              InAmigos Foundation operates across India to eliminate hunger, secure stray animal medical aid, deliver digital literacy to kids, and train youth for a better livelihood.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setCurrentPage('causes')} 
                className="btn btn-primary"
              >
                View Campaigns <FaChevronRight />
              </button>
              <button 
                onClick={() => setCurrentPage('volunteers')} 
                className="btn btn-white"
              >
                Join as Volunteer
              </button>
            </div>
          </div>
        </div>
        
        {/* Animated wave bottom */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60px',
          backgroundColor: 'var(--white)',
          clipPath: 'ellipse(60% 80% at 50% 100%)',
          zIndex: 5
        }} />
      </section>

      {/* Impact Metric Dashboard (Addressing #3 from problems) */}
      <section style={{ padding: '3.5rem 0', marginTop: '-3rem', position: 'relative', zIndex: 20 }}>
        <div className="container">
          <div style={{
            backgroundColor: 'var(--white)',
            boxShadow: 'var(--shadow-lg)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem',
            border: '1px solid var(--border-color)',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            textAlign: 'center'
          }} className="grid-metrics">
            
            {[
              { icon: <FaHandsHelping />, count: '52,430+', label: 'Meals Served', color: 'var(--primary-green)' },
              { icon: <FaGraduationCap />, count: '1,200+', label: 'Children Educated', color: '#3B82F6' },
              { icon: <FaPaw />, count: '3,450+', label: 'Animals Protected', color: '#EC4899' },
              { icon: <FaSeedling />, count: '21,300+', label: 'Trees Planted', color: '#10B981' }
            ].map((metric, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ fontSize: '2rem', color: metric.color, display: 'flex', marginBottom: '0.25rem' }}>
                  {metric.icon}
                </div>
                <strong style={{ fontSize: '2.25rem', fontFamily: 'var(--font-headings)', fontWeight: 800, color: 'var(--charcoal)' }}>
                  {metric.count}
                </strong>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {metric.label}
                </span>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '4rem', alignItems: 'center' }} className="grid-about-teaser">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop" 
                alt="Volunteers smiling" 
                style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', height: '400px', objectFit: 'cover' }}
              />
            </div>
            
            <div style={{ textAlign: 'left' }}>
              <span className="section-subtitle">Who We Are</span>
              <h2 className="section-title">Nurturing Communities & Driving Sustainable Change</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1rem', lineHeight: 1.6 }}>
                InAmigos Foundation is dedicated to implementing community-first action drives. Founded in 2020, our primary mission is to foster ground-level reforms across environmental sustainability, gender equality, digital-centric education, and animal relief. 
              </p>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.6 }}>
                With a strong network of 200+ volunteers across 28 states, we ensure that every contribution translates directly into verified impact. Transparency, audit integrity, and commitment drive our daily activities.
              </p>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => setCurrentPage('about')} className="btn btn-secondary">
                  Learn Our Story
                </button>
                <button onClick={() => setCurrentPage('volunteers')} className="btn btn-outline">
                  View Volunteer Roles
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Campaigns Showcase (Addressing #4 from problems) */}
      <section className="section-padding" style={{ backgroundColor: 'var(--light-gray)' }}>
        <div className="container">
          <span className="section-subtitle">Active Campaigns</span>
          <h2 className="section-title">Support Our Core Social Causes</h2>
          <p className="section-description">
            Your contributions directly fund our active drives. All donations qualify for 50% tax deductions under Section 80G.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem'
          }} className="grid-campaigns">
            {featuredCampaigns.map(c => {
              const percentage = Math.min((c.raised / c.target) * 100, 100);
              return (
                <div key={c.id} className="card">
                  <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                    <img 
                      src={c.image} 
                      alt={c.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <span style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      backgroundColor: 'var(--white)',
                      color: 'var(--primary-green)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.25rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      boxShadow: 'var(--shadow-sm)'
                    }}>{c.category}</span>
                  </div>
                  
                  <div className="card-body" style={{ textAlign: 'left' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{c.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem', flexGrow: 1, height: '80px', overflow: 'hidden' }}>
                      {c.subtitle}. {c.description.substring(0, 100)}...
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                      <span>Raised: <strong>₹{c.raised.toLocaleString('en-IN')}</strong></span>
                      <span>Target: <strong>₹{c.target.toLocaleString('en-IN')}</strong></span>
                    </div>

                    <div className="progress-bar-container">
                      <div className="progress-bar-fill" style={{ width: `${percentage}%` }} />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Goal Met: <strong>{percentage.toFixed(0)}%</strong>
                      </span>
                      <button 
                        onClick={() => handleDonateClick(c.id)} 
                        className="btn btn-primary btn-sm"
                      >
                        Donate
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <button onClick={() => setCurrentPage('causes')} className="btn btn-outline">
              See All Campaigns
            </button>
          </div>
        </div>
      </section>

      {/* Volunteer Funnel Journey (Addressing #14 & #15 from problems) */}
      <section className="section-padding">
        <div className="container">
          <span className="section-subtitle">Get Involved</span>
          <h2 className="section-title">Your Volunteering Journey</h2>
          <p className="section-description">
            We offer structure-driven opportunities for students and professionals to drive social change on the field or digitally.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2.5rem',
            marginTop: '1.5rem',
            position: 'relative'
          }} className="grid-funnel">
            
            {[
              { step: '01', title: 'Submit Application', desc: 'Choose a role matching your interest and submit your application.' },
              { step: '02', title: 'Orientation & Training', desc: 'Receive toolkits, program insights, and undergo domain mentoring.' },
              { step: '03', title: 'Drive Social Action', desc: 'Execute ground drives or digital content and get accredited certification.' }
            ].map((stepItem, idx) => (
              <div key={idx} className="card" style={{ padding: '2.5rem', border: '1px solid var(--border-color)', position: 'relative' }}>
                <span style={{
                  fontSize: '4rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-headings)',
                  color: 'rgba(0, 204, 131, 0.08)',
                  position: 'absolute',
                  top: '1rem',
                  right: '1.5rem',
                  lineHeight: 1
                }}>{stepItem.step}</span>
                
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--charcoal)', textAlign: 'left' }}>
                  {stepItem.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textAlign: 'left', lineHeight: 1.5 }}>
                  {stepItem.desc}
                </p>
              </div>
            ))}

          </div>

          <div style={{ marginTop: '3rem' }}>
            <button onClick={() => setCurrentPage('volunteers')} className="btn btn-primary">
              Become a Volunteer Now
            </button>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .hero-title { font-size: 2.5rem !important; }
          .grid-metrics { grid-template-columns: 1fr 1fr !important; gap: 1.5rem !important; }
          .grid-about-teaser { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .grid-campaigns { grid-template-columns: 1fr 1fr !important; }
          .grid-funnel { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
        }
        @media (max-width: 600px) {
          .grid-metrics { grid-template-columns: 1fr !important; }
          .grid-campaigns { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}
