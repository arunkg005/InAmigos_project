import React, { useState, useEffect } from 'react';
import { db } from '../db';
import { FaTimes, FaCalendarAlt, FaUser, FaTag } from 'react-icons/fa';

export default function Blog({ refreshTrigger }) {
  const [blogs, setBlogs] = useState([]);
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    setBlogs(db.getBlogs());
  }, [refreshTrigger]);

  return (
    <div className="animate-fade">
      {/* Page Banner */}
      <section className="page-banner text-center">
        <div className="container">
          <span className="section-subtitle">News & Stories</span>
          <h1 style={{ fontFamily: 'var(--font-headings)' }}>InAmigos Blog</h1>
          <p>Read success stories, ground updates, and field research from our coordinators.</p>
        </div>
      </section>

      {/* Blogs Listings */}
      <section className="section-padding">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2.5rem'
          }} className="grid-blog">
            {blogs.map(post => (
              <article key={post.id} className="card">
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>
                
                <div className="card-body" style={{ textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>
                      {post.category}
                    </span>
                  </div>
                  
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                    {post.title}
                  </h3>
                  
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem', flexGrow: 1, lineHeight: 1.5 }}>
                    {post.summary}
                  </p>

                  <div style={{
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '0.75rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)'
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <FaUser /> {post.author}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <FaCalendarAlt /> {post.date}
                    </span>
                  </div>

                  <button 
                    onClick={() => setActivePost(post)}
                    className="btn btn-outline btn-sm"
                    style={{ marginTop: '1rem', width: '100%' }}
                  >
                    Read Full Story
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Detail Modal */}
      {activePost && (
        <div className="modal-overlay" onClick={() => setActivePost(null)}>
          <div 
            className="modal-content"
            onClick={e => e.stopPropagation()}
            style={{ maxWidth: '750px', width: '90%' }}
          >
            <button className="modal-close" onClick={() => setActivePost(null)}><FaTimes /></button>
            
            <div style={{ height: '300px', overflow: 'hidden' }}>
              <img 
                src={activePost.image} 
                alt={activePost.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>

            <div style={{ padding: '2rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <span className="badge badge-green">{activePost.category}</span>
                {activePost.tags?.map((tag, idx) => (
                  <span key={idx} className="badge badge-dark" style={{ fontSize: '0.65rem' }}>
                    <FaTag style={{ fontSize: '0.6rem', marginRight: '0.2rem' }} /> {tag}
                  </span>
                ))}
              </div>

              <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', fontFamily: 'var(--font-headings)' }}>
                {activePost.title}
              </h2>

              <div style={{ 
                display: 'flex', 
                gap: '1.5rem', 
                fontSize: '0.8rem', 
                color: 'var(--text-muted)', 
                borderBottom: '1px solid var(--border-color)', 
                paddingBottom: '0.75rem',
                marginBottom: '1.5rem' 
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <FaUser style={{ color: 'var(--primary-green)' }} /> Published by: <strong>{activePost.author}</strong>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <FaCalendarAlt style={{ color: 'var(--primary-green)' }} /> Date: <strong>{activePost.date}</strong>
                </span>
              </div>

              <p style={{ 
                fontSize: '0.95rem', 
                color: 'var(--text-dark)', 
                lineHeight: 1.7, 
                whiteSpace: 'pre-line' 
              }}>
                {activePost.content}
              </p>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .grid-blog { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 500px) {
          .grid-blog { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}
