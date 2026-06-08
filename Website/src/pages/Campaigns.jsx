import React, { useState, useEffect } from 'react';
import { db } from '../db';
import { FaHeart, FaChevronRight, FaTimesCircle } from 'react-icons/fa';

export default function Campaigns({ onDonateClick, refreshTrigger }) {
  const [campaigns, setCampaigns] = useState([]);
  const [filter, setFilter] = useState('All'); // 'All', 'Active', 'Completed'

  useEffect(() => {
    setCampaigns(db.getCampaigns());
  }, [refreshTrigger]);

  const filteredCampaigns = campaigns.filter(c => {
    if (filter === 'All') return true;
    return c.status === filter;
  });

  return (
    <div className="animate-fade">
      {/* Page Banner */}
      <section className="page-banner text-center">
        <div className="container">
          <span className="section-subtitle">Make an Impact</span>
          <h1 style={{ fontFamily: 'var(--font-headings)' }}>NGO Campaigns & Causes</h1>
          <p>Support our ongoing ground missions. Direct 80G tax benefit applicable.</p>
        </div>
      </section>

      {/* Filter and Content Grid */}
      <section className="section-padding">
        <div className="container">
          {/* Filters */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.75rem',
            marginBottom: '3rem'
          }} className="filters-container">
            {['All', 'Active', 'Completed'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`btn btn-sm ${filter === cat ? 'btn-dark' : 'btn-outline'}`}
                style={{ borderRadius: 'var(--radius-full)', padding: '0.5rem 1.5rem' }}
              >
                {cat} Campaigns
              </button>
            ))}
          </div>

          {/* Empty state handler (Addressing #12 & #13 from problems) */}
          {filteredCampaigns.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              backgroundColor: 'var(--light-gray)',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              <FaTimesCircle style={{ fontSize: '3rem', color: 'var(--text-muted)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No Campaigns Found</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                There are currently no campaigns matching your filter. Feel free to contribute to our general support fund or apply to volunteer.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button onClick={() => onDonateClick('seva')} className="btn btn-primary btn-sm">Donate to General Fund</button>
                <button onClick={() => setFilter('All')} className="btn btn-outline btn-sm">Reset Filter</button>
              </div>
            </div>
          ) : (
            /* Campaigns Grid */
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem'
            }} className="grid-causes">
              {filteredCampaigns.map(c => {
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
                      
                      {c.status === 'Completed' && (
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          backgroundColor: 'rgba(0, 0, 0, 0.4)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--white)',
                          fontWeight: 700,
                          fontSize: '1.2rem'
                        }}>
                          Campaign Completed
                        </div>
                      )}
                    </div>
                    
                    <div className="card-body" style={{ textAlign: 'left' }}>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{c.title}</h3>
                      <span style={{ 
                        fontSize: '0.8rem', 
                        color: 'var(--primary-green)', 
                        fontWeight: 600, 
                        display: 'block', 
                        marginBottom: '0.75rem' 
                      }}>
                        {c.subtitle}
                      </span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem', flexGrow: 1, lineHeight: 1.5 }}>
                        {c.description}
                      </p>

                      {/* Outcome metric block (outcome-first UX) */}
                      {c.metricLabel && (
                        <div style={{
                          backgroundColor: 'var(--light-gray)',
                          padding: '0.5rem 1rem',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.8rem',
                          marginBottom: '1rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}>
                          <span style={{ color: 'var(--text-muted)' }}>Outcome:</span>
                          <strong style={{ color: 'var(--primary-green)' }}>{c.metricValue} {c.metricLabel}</strong>
                        </div>
                      )}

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
                        
                        {c.status === 'Active' ? (
                          <button 
                            onClick={() => onDonateClick(c.id)} 
                            className="btn btn-primary btn-sm"
                          >
                            Donate
                          </button>
                        ) : (
                          <span style={{ color: 'var(--success)', fontSize: '0.8rem', fontWeight: 700 }}>
                            Goal Achieved!
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .grid-causes { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .grid-causes { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}
