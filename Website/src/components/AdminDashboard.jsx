import React, { useState, useEffect } from 'react';
import { 
  FaChartBar, FaDonate, FaUsers, FaEnvelope, FaBookOpen, 
  FaPlus, FaEdit, FaTrash, FaCheck, FaTimes, FaReply, FaSearch, FaImage, FaLock
} from 'react-icons/fa';
import { db } from '../db';

export default function AdminDashboard({ currentUser, adminResetTrigger }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [campaigns, setCampaigns] = useState([]);
  const [donations, setDonations] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [blogs, setBlogs] = useState([]);

  // Search & Filter States
  const [donorSearch, setDonorSearch] = useState('');
  const [volFilter, setVolFilter] = useState('All');
  const [enquiryFilter, setEnquiryFilter] = useState('All');
  
  // Form States
  const [campaignForm, setCampaignForm] = useState({
    id: '', title: '', subtitle: '', description: '', category: 'Food Security', image: '', target: '', metricLabel: '', metricValue: ''
  });
  const [isCampaignEditing, setIsCampaignEditing] = useState(false);
  const [showCampaignForm, setShowCampaignForm] = useState(false);

  const [blogForm, setBlogForm] = useState({
    title: '', summary: '', content: '', author: 'Govind Shukla', category: 'General', image: '', tags: ''
  });
  const [showBlogForm, setShowBlogForm] = useState(false);

  const [galleryForm, setGalleryForm] = useState({
    url: '', title: '', category: 'Seva'
  });
  const [showGalleryForm, setShowGalleryForm] = useState(false);

  // Message reply simulator states
  const [replyText, setReplyText] = useState('');
  const [replyMessageId, setReplyMessageId] = useState(null);

  // Load all data from DB
  const loadData = () => {
    setCampaigns(db.getCampaigns());
    setDonations(db.getDonations());
    setVolunteers(db.getVolunteers());
    setMessages(db.getMessages());
    setBlogs(db.getBlogs());
  };

  useEffect(() => {
    loadData();
    // Default tab based on role permissions
    if (currentUser) {
      if (currentUser.role === 'Volunteer Coordinator') {
        setActiveTab('volunteers');
      } else {
        setActiveTab('overview');
      }
    }
    // Reset forms, reply panel, and list filters
    setShowCampaignForm(false);
    setIsCampaignEditing(false);
    setShowBlogForm(false);
    setShowGalleryForm(false);
    setReplyMessageId(null);
    setVolFilter('All');
    setEnquiryFilter('All');
  }, [currentUser, adminResetTrigger]);

  // Role Security Helpers
  const isSuperAdmin = currentUser?.role === 'Super Admin';
  const isCampaignManager = currentUser?.role === 'Campaign Manager';
  const isVolunteerCoordinator = currentUser?.role === 'Volunteer Coordinator';

  // Define tab permissions
  const tabConfig = [
    { id: 'overview', label: 'Overview & Charts', icon: <FaChartBar />, allowed: isSuperAdmin || isCampaignManager },
    { id: 'campaigns', label: 'Manage Campaigns', icon: <FaPlus />, allowed: isSuperAdmin || isCampaignManager },
    { id: 'donations', label: 'Donations Tracker', icon: <FaDonate />, allowed: isSuperAdmin },
    { id: 'volunteers', label: 'Volunteers / Interns', icon: <FaUsers />, allowed: isSuperAdmin || isVolunteerCoordinator },
    { id: 'enquiries', label: 'Enquiries Inbox', icon: <FaEnvelope />, badge: messages.filter(m => !m.read).length, allowed: isSuperAdmin || isVolunteerCoordinator },
    { id: 'publisher', label: 'Publish Content', icon: <FaBookOpen />, allowed: isSuperAdmin || isCampaignManager }
  ];

  const allowedTabs = tabConfig.filter(t => t.allowed);

  // If page refresh or tab state is somehow out-of-sync
  const activeTabAllowed = tabConfig.find(t => t.id === activeTab)?.allowed;

  // Campaign handlers
  const handleCampaignSubmit = (e) => {
    e.preventDefault();
    if (isCampaignEditing) {
      db.updateCampaign({
        ...campaignForm,
        target: Number(campaignForm.target)
      });
      setIsCampaignEditing(false);
    } else {
      db.addCampaign({
        ...campaignForm,
        target: Number(campaignForm.target)
      });
    }
    setCampaignForm({
      id: '', title: '', subtitle: '', description: '', category: 'Food Security', image: '', target: '', metricLabel: '', metricValue: ''
    });
    setShowCampaignForm(false);
    loadData();
  };

  const editCampaign = (campaign) => {
    setCampaignForm(campaign);
    setIsCampaignEditing(true);
    setShowCampaignForm(true);
  };

  const deleteCampaign = (id) => {
    if (confirm("Are you sure you want to delete this campaign?")) {
      db.deleteCampaign(id);
      loadData();
    }
  };

  // Volunteer status update
  const handleVolunteerStatus = (id, status) => {
    db.updateVolunteerStatus(id, status);
    loadData();
  };

  // Message handlers
  const handleMarkRead = (id) => {
    db.markMessageRead(id);
    loadData();
  };

  const handleDeleteMessage = (id) => {
    if (confirm("Delete this message?")) {
      db.deleteMessage(id);
      loadData();
    }
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    alert(`Reply simulated successfully! Email sent to the user regarding enquiry.`);
    db.markMessageRead(replyMessageId);
    setReplyText('');
    setReplyMessageId(null);
    loadData();
  };

  // Blog publishing
  const handleBlogSubmit = (e) => {
    e.preventDefault();
    db.addBlog({
      ...blogForm,
      tags: blogForm.tags.split(',').map(t => t.trim())
    });
    setBlogForm({
      title: '', summary: '', content: '', author: 'Govind Shukla', category: 'General', image: '', tags: ''
    });
    setShowBlogForm(false);
    loadData();
  };

  // Gallery publishing
  const handleGallerySubmit = (e) => {
    e.preventDefault();
    db.addGalleryItem(galleryForm);
    setGalleryForm({ url: '', title: '', category: 'Seva' });
    setShowGalleryForm(false);
    alert("Image successfully added to the gallery!");
  };

  // Analytics Helpers
  const totalFundsRaised = donations.reduce((sum, d) => sum + d.amount, 0);
  const corporateDonations = donations.filter(d => d.type?.includes('Corporate')).reduce((sum, d) => sum + d.amount, 0);
  const individualDonations = totalFundsRaised - corporateDonations;

  // Custom SVG Bar Chart Configuration
  const campaignFundDistribution = campaigns.map(c => ({
    title: c.title,
    raised: c.raised
  }));

  if (!currentUser) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <FaLock style={{ fontSize: '3rem', color: 'var(--danger)', marginBottom: '1rem' }} />
        <h3>Access Denied</h3>
        <p>Please log in using the Staff Portal to view this page.</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 120px)' }} className="admin-layout">
      {/* Admin Sidebar */}
      <aside style={{
        width: '260px',
        backgroundColor: 'var(--dark-gray)',
        color: '#94A3B8',
        padding: '2rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        borderRight: '1px solid rgba(255, 255, 255, 0.05)'
      }} className="admin-sidebar">
        <div style={{ padding: '0 0.75rem 1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', marginBottom: '1.5rem' }}>
          <h4 style={{ color: 'var(--white)', margin: 0, fontFamily: 'var(--font-headings)' }}>{currentUser.name}</h4>
          <span style={{ fontSize: '0.75rem', color: 'var(--primary-green)', fontWeight: 600 }}>{currentUser.role} Control</span>
        </div>

        {allowedTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setShowCampaignForm(false);
              setShowBlogForm(false);
              setShowGalleryForm(false);
              setReplyMessageId(null);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-sm)',
              color: activeTab === tab.id ? 'var(--white)' : '#94A3B8',
              backgroundColor: activeTab === tab.id ? 'rgba(0, 204, 131, 0.15)' : 'transparent',
              fontWeight: activeTab === tab.id ? 700 : 500,
              fontSize: '0.9rem',
              width: '100%',
              textAlign: 'left',
              borderLeft: activeTab === tab.id ? '3px solid var(--primary-green)' : '3px solid transparent'
            }}
            className="sidebar-tab-btn"
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {tab.icon} {tab.label}
            </span>
            {tab.badge > 0 && (
              <span style={{
                backgroundColor: 'var(--danger)',
                color: 'var(--white)',
                fontSize: '0.7rem',
                fontWeight: 700,
                padding: '0.1rem 0.4rem',
                borderRadius: 'var(--radius-full)'
              }}>{tab.badge}</span>
            )}
          </button>
        ))}
      </aside>

      {/* Main Admin Workspace */}
      <main style={{ flexGrow: 1, padding: '2.5rem', backgroundColor: '#F8FAFC', overflowY: 'auto' }} className="admin-main">
        
        {/* Security Access Validation Block */}
        {!activeTabAllowed ? (
          <div className="card" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px', margin: '4rem auto' }}>
            <FaLock style={{ fontSize: '3rem', color: 'var(--danger)', marginBottom: '1.25rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Access Restrained</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Your account role **{currentUser.role}** lacks authorized permissions to review financial spreadsheets or transaction logs.
            </p>
          </div>
        ) : (
          <>
            {/* Tab 1: Overview Dashboard */}
            {activeTab === 'overview' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>NGO Operations Summary</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Real-time statistics and overview</p>
                  </div>
                </div>

                {/* Metrics cards grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '1.5rem',
                  marginBottom: '2.5rem'
                }} className="admin-grid-4">
                  
                  {/* Financial Total (Super Admin Only) */}
                  <div className="card" style={{ padding: '1.5rem', flexDirection: 'row', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary-green)', borderRadius: 'var(--radius-md)', display: 'flex', fontSize: '1.5rem' }}>
                      <FaDonate />
                    </div>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>Total Funds Raised</span>
                      {isSuperAdmin ? (
                        <strong style={{ fontSize: '1.5rem' }}>₹{totalFundsRaised.toLocaleString('en-IN')}</strong>
                      ) : (
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, display: 'inline-block', marginTop: '4px' }}>
                          ₹ Restricted
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="card" style={{ padding: '1.5rem', flexDirection: 'row', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: 'var(--info)', borderRadius: 'var(--radius-md)', display: 'flex', fontSize: '1.5rem' }}>
                      <FaChartBar />
                    </div>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>Active Projects</span>
                      <strong style={{ fontSize: '1.5rem' }}>{campaigns.filter(c => c.status === 'Active').length}</strong>
                    </div>
                  </div>

                  <div className="card" style={{ padding: '1.5rem', flexDirection: 'row', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: 'var(--radius-md)', display: 'flex', fontSize: '1.5rem' }}>
                      <FaUsers />
                    </div>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>Approved Volunteers</span>
                      <strong style={{ fontSize: '1.5rem' }}>{volunteers.filter(v => v.status === 'Approved').length}</strong>
                    </div>
                  </div>

                  <div className="card" style={{ padding: '1.5rem', flexDirection: 'row', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', borderRadius: 'var(--radius-md)', display: 'flex', fontSize: '1.5rem' }}>
                      <FaEnvelope />
                    </div>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>Unread Messages</span>
                      <strong style={{ fontSize: '1.5rem' }}>{messages.filter(m => !m.read).length}</strong>
                    </div>
                  </div>
                </div>

                {/* Graphs Grid (Restricted for Financials) */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }} className="admin-grid-2">
                  
                  {/* SVG Bar Chart (Super Admin Only) */}
                  <div className="chart-container">
                    <h4 style={{ marginBottom: '1.5rem' }}>Funds Raised per Campaign (INR)</h4>
                    {isSuperAdmin ? (
                      <div style={{ width: '100%', overflowX: 'auto' }}>
                        <svg width="100%" height="260" viewBox="0 0 500 260" preserveAspectRatio="xMidYMid meet">
                          {[50, 100, 150, 200].map(yVal => (
                            <g key={yVal}>
                              <line x1="40" y1={220 - yVal} x2="480" y2={220 - yVal} className="chart-grid-line" />
                              <text x="35" y={220 - yVal + 3} textAnchor="end" className="chart-text" style={{ fontSize: '8px' }}>
                                {(yVal * 2500).toLocaleString('en-IN')}
                              </text>
                            </g>
                          ))}
                          
                          <line x1="40" y1="20" x2="40" y2="220" className="chart-axis" />
                          <line x1="40" y1="220" x2="480" y2="220" className="chart-axis" />
                          
                          {campaignFundDistribution.map((item, idx) => {
                            const barWidth = 40;
                            const gap = 30;
                            const x = 60 + idx * (barWidth + gap);
                            const maxRaisedValue = 500000;
                            const percentage = Math.min(item.raised / maxRaisedValue, 1);
                            const barHeight = percentage * 180;
                            const y = 220 - barHeight;

                            return (
                              <g key={item.title}>
                                <rect x={x} y={y} width={barWidth} height={barHeight} className="chart-bar">
                                  <title>{item.title}: ₹{item.raised.toLocaleString('en-IN')}</title>
                                </rect>
                                <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" style={{ fontSize: '9px', fontWeight: 'bold', fill: 'var(--text-dark)' }}>
                                  ₹{(item.raised / 1000).toFixed(0)}k
                                </text>
                                <text x={x + barWidth / 2} y="235" textAnchor="middle" className="chart-text" style={{ fontSize: '8px' }}>
                                  {item.title.replace('Project ', '')}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '200px', backgroundColor: 'var(--light-gray)', borderRadius: 'var(--radius-md)' }}>
                        <FaLock style={{ fontSize: '2rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                          Restricted: Super Admin privilege required to view financial records.
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Funding Distribution (Super Admin Only) */}
                  <div className="chart-container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <h4 style={{ marginBottom: '1.25rem' }}>Funding Breakdown</h4>
                    
                    {isSuperAdmin ? (
                      <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                            <span>Corporate (CSR)</span>
                            <span style={{ color: 'var(--info)' }}>₹{corporateDonations.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="progress-bar-container" style={{ height: '12px' }}>
                            <div className="progress-bar-fill" style={{ 
                              width: `${(corporateDonations / totalFundsRaised) * 100}%`,
                              backgroundColor: 'var(--info)'
                            }} />
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {((corporateDonations / totalFundsRaised) * 100 || 0).toFixed(1)}% of total funding
                          </span>
                        </div>

                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                            <span>Individual Donors</span>
                            <span style={{ color: 'var(--primary-green)' }}>₹{individualDonations.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="progress-bar-container" style={{ height: '12px' }}>
                            <div className="progress-bar-fill" style={{ 
                              width: `${(individualDonations / totalFundsRaised) * 100}%`,
                              backgroundColor: 'var(--primary-green)'
                            }} />
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {((individualDonations / totalFundsRaised) * 100 || 0).toFixed(1)}% of total funding
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '160px', backgroundColor: 'var(--light-gray)', borderRadius: 'var(--radius-md)' }}>
                        <FaLock style={{ fontSize: '2.5rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }} />
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Restricted Card</span>
                      </div>
                    )}

                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Total receipts counted: {donations.length} records.
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* Tab 2: Manage Campaigns */}
            {activeTab === 'campaigns' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>NGO Projects & Campaigns</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Create, edit, or terminate fundraising campaigns</p>
                  </div>
                  {!showCampaignForm && (
                    <button onClick={() => { setIsCampaignEditing(false); setShowCampaignForm(true); }} className="btn btn-primary btn-sm">
                      <FaPlus /> New Campaign
                    </button>
                  )}
                </div>

                {showCampaignForm && (
                  <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>
                      {isCampaignEditing ? 'Edit Campaign Details' : 'Create New Campaign'}
                    </h3>
                    
                    <form onSubmit={handleCampaignSubmit}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                          <label className="form-label">Campaign Title *</label>
                          <input 
                            type="text" className="form-control" required
                            value={campaignForm.title}
                            onChange={e => setCampaignForm({...campaignForm, title: e.target.value})}
                            placeholder="e.g. Project SEVA"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Subtitle / Key Goal *</label>
                          <input 
                            type="text" className="form-control" required
                            value={campaignForm.subtitle}
                            onChange={e => setCampaignForm({...campaignForm, subtitle: e.target.value})}
                            placeholder="e.g. Food & clothing drive"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Campaign Description *</label>
                        <textarea 
                          className="form-control" required
                          value={campaignForm.description}
                          onChange={e => setCampaignForm({...campaignForm, description: e.target.value})}
                          placeholder="Detailed statement explaining the project scope..."
                        />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                          <label className="form-label">Category *</label>
                          <select 
                            className="form-control"
                            value={campaignForm.category}
                            onChange={e => setCampaignForm({...campaignForm, category: e.target.value})}
                          >
                            <option value="Food Security">Food Security</option>
                            <option value="Education">Education</option>
                            <option value="Animal Welfare">Animal Welfare</option>
                            <option value="Women Empowerment">Women Empowerment</option>
                            <option value="Environment">Environment</option>
                            <option value="Skill Development">Skill Development</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Financial Target (INR) *</label>
                          <input 
                            type="number" className="form-control" required
                            value={campaignForm.target}
                            onChange={e => setCampaignForm({...campaignForm, target: e.target.value})}
                            placeholder="500000"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Cover Image URL</label>
                          <input 
                            type="url" className="form-control"
                            value={campaignForm.image}
                            onChange={e => setCampaignForm({...campaignForm, image: e.target.value})}
                            placeholder="https://images.unsplash.com/..."
                          />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary">
                          {isCampaignEditing ? 'Save Changes' : 'Launch Campaign'}
                        </button>
                        <button 
                          type="button" 
                          onClick={() => {
                            setShowCampaignForm(false);
                            setIsCampaignEditing(false);
                          }} 
                          className="btn btn-outline"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="card" style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} className="admin-table">
                    <thead>
                      <tr style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid var(--border-color)' }}>
                        <th style={{ padding: '1rem' }}>Campaign</th>
                        <th style={{ padding: '1rem' }}>Category</th>
                        <th style={{ padding: '1rem' }}>Target</th>
                        <th style={{ padding: '1rem' }}>Raised</th>
                        <th style={{ padding: '1rem' }}>Progress</th>
                        <th style={{ padding: '1rem' }}>Status</th>
                        <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {campaigns.map(c => {
                        const progress = Math.min((c.raised / c.target) * 100, 100);
                        return (
                          <tr key={c.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <td style={{ padding: '1rem' }}>
                              <div style={{ fontWeight: 600 }}>{c.title}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.subtitle}</div>
                            </td>
                            <td style={{ padding: '1rem' }}>{c.category}</td>
                            <td style={{ padding: '1rem' }}>₹{c.target.toLocaleString('en-IN')}</td>
                            <td style={{ padding: '1rem' }}>₹{c.raised.toLocaleString('en-IN')}</td>
                            <td style={{ padding: '1rem', width: '150px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <div className="progress-bar-container" style={{ margin: 0, height: '6px' }}>
                                  <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                                </div>
                                <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{progress.toFixed(0)}%</span>
                              </div>
                            </td>
                            <td style={{ padding: '1rem' }}>
                              <span className={`badge ${c.status === 'Active' ? 'badge-green' : 'badge-dark'}`}>
                                {c.status}
                              </span>
                            </td>
                            <td style={{ padding: '1rem', textAlign: 'right' }}>
                              <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                                <button 
                                  onClick={() => editCampaign(c)} 
                                  style={{ color: 'var(--info)', fontSize: '1rem' }} 
                                  title="Edit"
                                ><FaEdit /></button>
                                <button 
                                  onClick={() => deleteCampaign(c.id)} 
                                  style={{ color: 'var(--danger)', fontSize: '1rem' }} 
                                  title="Delete"
                                  disabled={!isSuperAdmin}
                                  style={{ color: isSuperAdmin ? 'var(--danger)' : '#CBD5E1', fontSize: '1rem', cursor: isSuperAdmin ? 'pointer' : 'not-allowed' }}
                                ><FaTrash /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 3: Donations Tracker */}
            {activeTab === 'donations' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Donations Ledger</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Search and filter individual and corporate contribution records</p>
                  </div>
                </div>

                <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ position: 'relative', flexGrow: 1 }}>
                    <FaSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input 
                      type="text" 
                      className="form-control"
                      placeholder="Search by Donor Name, Email, or Campaign..."
                      value={donorSearch}
                      onChange={e => setDonorSearch(e.target.value)}
                      style={{ paddingLeft: '2.5rem' }}
                    />
                  </div>
                  <button 
                    onClick={() => {
                      alert("Ledger exported successfully! CSV download simulated.");
                    }} 
                    className="btn btn-outline"
                    style={{ padding: '0.75rem 1.25rem' }}
                  >
                    Export CSV
                  </button>
                </div>

                <div className="card" style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} className="admin-table">
                    <thead>
                      <tr style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid var(--border-color)' }}>
                        <th style={{ padding: '1rem' }}>Transaction ID</th>
                        <th style={{ padding: '1rem' }}>Donor</th>
                        <th style={{ padding: '1rem' }}>Campaign</th>
                        <th style={{ padding: '1rem' }}>Amount</th>
                        <th style={{ padding: '1rem' }}>Date</th>
                        <th style={{ padding: '1rem' }}>Payment Method</th>
                        <th style={{ padding: '1rem' }}>Type</th>
                        <th style={{ padding: '1rem' }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {donations
                        .filter(d => {
                          const searchStr = `${d.id} ${d.donorName} ${d.donorEmail} ${d.campaignTitle}`.toLowerCase();
                          return searchStr.includes(donorSearch.toLowerCase());
                        })
                        .map(d => (
                          <tr key={d.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <td style={{ padding: '1rem', fontWeight: 'bold', fontSize: '0.85rem' }}>{d.id}</td>
                            <td style={{ padding: '1rem' }}>
                              <div style={{ fontWeight: 600 }}>{d.donorName}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{d.donorEmail}</div>
                              {d.panNumber && d.panNumber !== 'N/A' && (
                                <div style={{ fontSize: '0.7rem', color: 'var(--primary-green)', fontWeight: 600 }}>PAN: {d.panNumber} (80G Eligible)</div>
                              )}
                            </td>
                            <td style={{ padding: '1rem' }}>{d.campaignTitle}</td>
                            <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--primary-green)' }}>
                              ₹{d.amount.toLocaleString('en-IN')}
                            </td>
                            <td style={{ padding: '1rem' }}>{d.date}</td>
                            <td style={{ padding: '1rem' }}>{d.paymentMethod}</td>
                            <td style={{ padding: '1rem' }}>
                              <span className={`badge ${d.type?.includes('Corporate') ? 'badge-dark' : 'badge-green'}`}>
                                {d.type || 'Individual'}
                              </span>
                            </td>
                            <td style={{ padding: '1rem' }}>
                              <span className="badge badge-green">
                                {d.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 4: Volunteers / Interns Applications */}
            {activeTab === 'volunteers' && (
              <div>
                <div style={{ display: 'flex', justifyItems: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Volunteer & Intern Submissions</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Audit applications and recruit staff for upcoming events</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
                    <button
                      key={status}
                      onClick={() => setVolFilter(status)}
                      className={`btn btn-sm ${volFilter === status ? 'btn-dark' : 'btn-outline'}`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {volunteers
                    .filter(v => volFilter === 'All' || v.status === volFilter)
                    .map(v => (
                      <div key={v.id} className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                              <h4 style={{ margin: 0 }}>{v.fullName}</h4>
                              <span className={`badge ${
                                v.status === 'Approved' ? 'badge-green' : 
                                v.status === 'Pending' ? 'badge-yellow' : 'badge-red'
                              }`}>{v.status}</span>
                            </div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                              Email: <strong>{v.email}</strong> | Phone: <strong>{v.phone}</strong> | City: <strong>{v.city}</strong>
                            </p>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dark)' }}>
                              <div>
                                <strong>Applied Role: </strong> 
                                <span style={{ color: 'var(--primary-green)', fontWeight: 600 }}>{v.role}</span>
                              </div>
                              <div>
                                <strong>Experience: </strong> {v.experience}
                              </div>
                              <div>
                                <strong>Motivation: </strong> {v.motivation}
                              </div>
                            </div>
                          </div>

                          {v.status === 'Pending' && (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button 
                                onClick={() => handleVolunteerStatus(v.id, 'Approved')} 
                                className="btn btn-primary btn-sm"
                              >
                                <FaCheck /> Approve
                              </button>
                              <button 
                                onClick={() => handleVolunteerStatus(v.id, 'Rejected')} 
                                className="btn btn-outline btn-sm"
                                style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                              >
                                <FaTimes /> Reject
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            )}

            {/* Tab 5: Contact Enquiries Inbox */}
            {activeTab === 'enquiries' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Enquiries Inbox</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Messages and partner inquiries submitted by website visitors</p>
                  </div>
                </div>

                {/* Filter buttons for UX consistency */}
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {['All', 'Unread', 'Read'].map(status => (
                    <button
                      key={status}
                      onClick={() => setEnquiryFilter(status)}
                      className={`btn btn-sm ${enquiryFilter === status ? 'btn-dark' : 'btn-outline'}`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                {replyMessageId && (
                  <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem', borderColor: 'var(--primary-green)' }}>
                    <h4 style={{ marginBottom: '1rem' }}>Compose Reply to {messages.find(m => m.id === replyMessageId)?.name}</h4>
                    <form onSubmit={handleSendReply}>
                      <div className="form-group">
                        <label className="form-label">Message Body</label>
                        <textarea 
                          className="form-control" 
                          required 
                          value={replyText}
                          onChange={e => setReplyText(e.target.value)}
                          placeholder="Type your message response here..."
                          style={{ minHeight: '120px' }}
                        />
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button type="submit" className="btn btn-primary btn-sm">
                          Send Email (Simulated)
                        </button>
                        <button 
                          type="button" 
                          onClick={() => setReplyMessageId(null)} 
                          className="btn btn-outline btn-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {messages
                    .filter(msg => {
                      if (enquiryFilter === 'All') return true;
                      if (enquiryFilter === 'Unread') return !msg.read;
                      if (enquiryFilter === 'Read') return msg.read;
                      return true;
                    })
                    .map(msg => (
                      <div 
                        key={msg.id} 
                        className="card" 
                        style={{ 
                          padding: '1.5rem', 
                          borderLeft: `4px solid ${msg.read ? 'transparent' : 'var(--primary-green)'}`,
                          backgroundColor: msg.read ? 'var(--white)' : '#F0FDF4'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem' }}>
                          <div style={{ flex: '1 1 400px', textAlign: 'left' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                              <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{msg.name}</h4>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{msg.date}</span>
                              {!msg.read && <span className="badge badge-green">New</span>}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                              Sender Email: <strong>{msg.email}</strong>
                            </div>
                            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.5rem', color: 'var(--charcoal)' }}>
                              Subject: {msg.subject}
                            </div>
                            <div style={{ 
                              fontSize: '0.9rem', 
                              color: '#475569', 
                              lineHeight: 1.5,
                              backgroundColor: msg.read ? 'var(--light-gray)' : 'rgba(255, 255, 255, 0.6)', 
                              padding: '1rem', 
                              borderRadius: 'var(--radius-sm)',
                              borderLeft: '3px solid #CBD5E1'
                            }}>
                              {msg.message}
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-start' }}>
                            {!msg.read && (
                              <button 
                                onClick={() => handleMarkRead(msg.id)} 
                                className="btn btn-outline btn-sm"
                              >
                                Mark Read
                              </button>
                            )}
                            <button 
                              onClick={() => {
                                setReplyMessageId(msg.id);
                                setReplyText(`Hi ${msg.name},\n\nThank you for reaching out to InAmigos Foundation.\n\nBest regards,\nGovind Shukla`);
                              }} 
                              className="btn btn-primary btn-sm"
                            >
                              <FaReply /> Reply
                            </button>
                            <button 
                              onClick={() => handleDeleteMessage(msg.id)} 
                              className="btn btn-outline btn-sm"
                              style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Tab 6: Publish Content */}
            {activeTab === 'publisher' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Content Publisher</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Publish blog posts, success stories, or images into the gallery</p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="admin-grid-2">
                  <div className="card" style={{ padding: '1.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                      <FaBookOpen style={{ color: 'var(--primary-green)', fontSize: '1.25rem' }} />
                      <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Publish Blog Post</h3>
                    </div>
                    
                    <form onSubmit={handleBlogSubmit}>
                      <div className="form-group">
                        <label className="form-label">Article Title *</label>
                        <input 
                          type="text" className="form-control" required
                          value={blogForm.title}
                          onChange={e => setBlogForm({...blogForm, title: e.target.value})}
                          placeholder="e.g. Impact of Clean Water Drive"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Short Summary *</label>
                        <input 
                          type="text" className="form-control" required
                          value={blogForm.summary}
                          onChange={e => setBlogForm({...blogForm, summary: e.target.value})}
                          placeholder="Brief excerpt shown on the main blog listings"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Body Content *</label>
                        <textarea 
                          className="form-control" required
                          value={blogForm.content}
                          onChange={e => setBlogForm({...blogForm, content: e.target.value})}
                          placeholder="Full blog post text..."
                          style={{ minHeight: '120px' }}
                        />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                          <label className="form-label">Category *</label>
                          <select 
                            className="form-control"
                            value={blogForm.category}
                            onChange={e => setBlogForm({...blogForm, category: e.target.value})}
                          >
                            <option value="Education">Education</option>
                            <option value="Food Security">Food Security</option>
                            <option value="Animal Welfare">Animal Welfare</option>
                            <option value="Environment">Environment</option>
                            <option value="Women Empowerment">Women Empowerment</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Image URL</label>
                          <input 
                            type="url" className="form-control"
                            value={blogForm.image}
                            onChange={e => setBlogForm({...blogForm, image: e.target.value})}
                            placeholder="https://images.unsplash.com/..."
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Tags (comma-separated)</label>
                        <input 
                          type="text" className="form-control"
                          value={blogForm.tags}
                          onChange={e => setBlogForm({...blogForm, tags: e.target.value})}
                          placeholder="Digital, Education, Seva"
                        />
                      </div>

                      <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Publish Post
                      </button>
                    </form>
                  </div>

                  <div className="card" style={{ padding: '1.75rem', height: 'fit-content' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                      <FaImage style={{ color: 'var(--primary-green)', fontSize: '1.25rem' }} />
                      <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Add Gallery Image</h3>
                    </div>

                    <form onSubmit={handleGallerySubmit}>
                      <div className="form-group">
                        <label className="form-label">Image URL *</label>
                        <input 
                          type="url" className="form-control" required
                          value={galleryForm.url}
                          onChange={e => setGalleryForm({...galleryForm, url: e.target.value})}
                          placeholder="https://images.unsplash.com/photo-..."
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Image Caption / Title *</label>
                        <input 
                          type="text" className="form-control" required
                          value={galleryForm.title}
                          onChange={e => setGalleryForm({...galleryForm, title: e.target.value})}
                          placeholder="e.g. Free education camp for children"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Project Tag *</label>
                        <select 
                          className="form-control"
                          value={galleryForm.category}
                          onChange={e => setGalleryForm({...galleryForm, category: e.target.value})}
                        >
                          <option value="Seva">Project SEVA</option>
                          <option value="Bachpanshala">BACHPANSHALA</option>
                          <option value="Jeev">Project JEEV</option>
                          <option value="Udaan">Project UDAAN</option>
                          <option value="Prakriti">Project PRAKRITI</option>
                          <option value="Vikas">Project VIKAS</option>
                        </select>
                      </div>

                      <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Add Photo
                      </button>
                    </form>
                  </div>

                </div>
              </div>
            )}
          </>
        )}

      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .admin-layout { flex-direction: column !important; }
          .admin-sidebar { width: 100% !important; padding: 1rem !important; flex-direction: row !important; overflow-x: auto; align-items: center; }
          .admin-sidebar div { display: none !important; }
          .sidebar-tab-btn { white-space: nowrap !important; width: auto !important; }
          .admin-main { padding: 1.5rem !important; }
          .admin-grid-4 { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 500px) {
          .admin-grid-4 { grid-template-columns: 1fr !important; }
          .admin-grid-2 { grid-template-columns: 1fr !important; }
        }
        .admin-table th, .admin-table td { padding: 0.75rem 1rem; font-size: 0.85rem; }
      `}} />
    </div>
  );
}
