import React, { useState, useEffect } from 'react';
import { db } from '../db';
import { FaTimes, FaSearchPlus } from 'react-icons/fa';

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [filter, setFilter] = useState('All');
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    setGallery(db.getGallery());
  }, []);

  const categories = ['All', 'Seva', 'Bachpanshala', 'Jeev', 'Udaan', 'Prakriti', 'Vikas'];

  const filteredGallery = gallery.filter(item => {
    if (filter === 'All') return true;
    return item.category.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="animate-fade">
      {/* Page Banner */}
      <section className="page-banner text-center">
        <div className="container">
          <span className="section-subtitle">Visual Proof</span>
          <h1 style={{ fontFamily: 'var(--font-headings)' }}>Media & Drive Gallery</h1>
          <p>Outcome photos and updates directly from our regional projects.</p>
        </div>
      </section>

      {/* Filter and Grid */}
      <section className="section-padding">
        <div className="container">
          {/* Filters */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '3rem'
          }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`btn btn-sm ${filter === cat ? 'btn-dark' : 'btn-outline'}`}
                style={{ borderRadius: 'var(--radius-full)', padding: '0.4rem 1.2rem' }}
              >
                {cat === 'All' ? 'All Drives' : `Project ${cat.toUpperCase()}`}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem'
          }} className="grid-gallery">
            {filteredGallery.map(img => (
              <div 
                key={img.id} 
                className="card"
                onClick={() => setActiveImage(img)}
                style={{ cursor: 'pointer', overflow: 'hidden', position: 'relative' }}
                className="gallery-card"
              >
                <div style={{ height: '260px', overflow: 'hidden', position: 'relative' }} className="image-wrap">
                  <img 
                    src={img.url} 
                    alt={img.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition-normal)' }}
                    className="gallery-img"
                  />
                  <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0, 204, 131, 0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--white)',
                    fontSize: '1.5rem',
                    opacity: 0,
                    transition: 'var(--transition-normal)'
                  }} className="gallery-overlay">
                    <FaSearchPlus />
                  </div>
                </div>

                <div className="card-body" style={{ padding: '1.25rem', textAlign: 'left' }}>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{img.title}</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>Project: <strong>{img.category.toUpperCase()}</strong></span>
                    <span>{img.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="modal-overlay" onClick={() => setActiveImage(null)}>
          <div 
            className="modal-content"
            onClick={e => e.stopPropagation()}
            style={{ 
              maxWidth: '800px', 
              background: 'transparent', 
              boxShadow: 'none', 
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <button 
              onClick={() => setActiveImage(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                color: 'var(--white)',
                fontSize: '2rem',
                backgroundColor: 'rgba(0,0,0,0.5)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 100
              }}
            >
              <FaTimes />
            </button>
            
            <img 
              src={activeImage.url} 
              alt={activeImage.title} 
              style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '8px' }}
            />
            
            <div style={{
              backgroundColor: 'var(--white)',
              padding: '1.5rem',
              borderRadius: '8px',
              width: '100%',
              marginTop: '1rem',
              textAlign: 'left'
            }}>
              <span className="badge badge-green" style={{ marginBottom: '0.5rem' }}>
                Project {activeImage.category.toUpperCase()}
              </span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{activeImage.title}</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Date: {activeImage.date}</span>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .grid-gallery { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 500px) {
          .grid-gallery { grid-template-columns: 1fr !important; }
        }
        .gallery-card:hover .gallery-overlay {
          opacity: 1 !important;
        }
        .gallery-card:hover .gallery-img {
          transform: scale(1.08) !important;
        }
      `}} />
    </div>
  );
}
