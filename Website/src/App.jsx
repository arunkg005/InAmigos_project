import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DonateModal from './components/DonateModal';
import { db } from './db';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Campaigns from './pages/Campaigns';
import Volunteers from './pages/Volunteers';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Events from './pages/Events';
import Contact from './pages/Contact';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import SandboxPayment from './components/SandboxPayment';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  
  // Auth & RBAC State
  const [currentUser, setCurrentUser] = useState(db.getCurrentUser());
  
  // Modal & Sandbox payment states
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [selectedCampaignId, setSelectedCampaignId] = useState('');
  const [checkoutTransaction, setCheckoutTransaction] = useState(null);
  const [forcedReceiptDetails, setForcedReceiptDetails] = useState(null);

  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [adminResetTrigger, setAdminResetTrigger] = useState(0);
  const [showAlert, setShowAlert] = useState(true);

  const handleGoToAdmin = () => {
    setCurrentPage('admin');
    setAdminResetTrigger(prev => prev + 1);
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleOpenDonate = (campaignId = '') => {
    setSelectedCampaignId(campaignId);
    setForcedReceiptDetails(null); // Reset when opening fresh
    setIsDonateOpen(true);
  };

  const handleCheckoutInitiated = (formData) => {
    setCheckoutTransaction(formData);
    setCurrentPage('sandbox-payment');
  };

  const handlePaymentSuccess = (paymentResult) => {
    // Save donation record in localStorage
    const newDonation = db.addDonation({
      donorName: checkoutTransaction.donorName,
      donorEmail: checkoutTransaction.donorEmail,
      panNumber: checkoutTransaction.panNumber || 'N/A',
      amount: Number(checkoutTransaction.amount),
      campaignId: checkoutTransaction.campaignId,
      campaignTitle: checkoutTransaction.campaignTitle,
      paymentMethod: paymentResult.paymentMethod,
      type: checkoutTransaction.panNumber ? 'Individual (80G claim)' : 'Individual'
    });

    setForcedReceiptDetails(newDonation);
    setCheckoutTransaction(null);
    setRefreshTrigger(prev => prev + 1);
    
    // Redirect to campaigns list and open the success modal receipt
    setCurrentPage('causes');
    setIsDonateOpen(true);
  };

  const handlePaymentCancel = () => {
    setCheckoutTransaction(null);
    setCurrentPage('causes');
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentPage('admin');
  };

  const handleLogout = () => {
    db.logoutUser();
    setCurrentUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            setSelectedCampaignId={setSelectedCampaignId} 
            setIsDonateOpen={setIsDonateOpen} 
          />
        );
      case 'about':
        return <About />;
      case 'causes':
        return (
          <Campaigns 
            onDonateClick={handleOpenDonate} 
            refreshTrigger={refreshTrigger} 
          />
        );
      case 'volunteers':
        return <Volunteers />;
      case 'gallery':
        return <Gallery />;
      case 'blog':
        return <Blog refreshTrigger={refreshTrigger} />;
      case 'events':
        return <Events />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return <AdminDashboard currentUser={currentUser} adminResetTrigger={adminResetTrigger} />;
      case 'login':
        return <Login onLoginSuccess={handleLoginSuccess} onCancel={() => setCurrentPage('home')} />;
      case 'sandbox-payment':
        return (
          <SandboxPayment 
            transactionContext={checkoutTransaction}
            onPaymentSuccess={handlePaymentSuccess}
            onPaymentCancel={handlePaymentCancel}
          />
        );
      default:
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            setSelectedCampaignId={setSelectedCampaignId} 
            setIsDonateOpen={setIsDonateOpen} 
          />
        );
    }
  };

  return (
    <>
      {/* Global Dev Alert Banner */}
      {showAlert && currentPage !== 'admin' && currentPage !== 'sandbox-payment' && (
        <div style={{
          backgroundColor: '#F0FDF4',
          borderBottom: '1px solid var(--primary-light-border)',
          padding: '0.6rem 1.5rem',
          fontSize: '0.85rem',
          color: '#15803d',
          fontWeight: 600,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '1rem',
          position: 'relative',
          zIndex: 1001
        }}>
          <span style={{ textAlign: 'center' }}>
            ⚠️ <strong>Demo Project:</strong> This is a redesign proposal concept built for the InAmigos Foundation internship project. Visit the official website at <a href="https://inamigosfoundation.org.in" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'inherit' }}>inamigosfoundation.org.in</a>.
          </span>
          <button 
            onClick={() => setShowAlert(false)} 
            style={{ 
              fontWeight: 'bold', 
              color: '#166534', 
              fontSize: '1rem', 
              lineHeight: 1,
              marginLeft: '0.5rem'
            }}
          >
            &times;
          </button>
        </div>
      )}

      {/* Main Navigation */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onDonateClick={() => handleOpenDonate('seva')}
        currentUser={currentUser}
        onLogout={handleLogout}
        onAdminClick={handleGoToAdmin}
      />

      {/* Renders Active Page View */}
      <main style={{ flexGrow: 1 }}>
        {renderPage()}
      </main>

      {/* Main Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Global Exemption Tax Receipt / Donate Modal */}
      <DonateModal 
        isOpen={isDonateOpen} 
        onClose={() => {
          setIsDonateOpen(false);
          setForcedReceiptDetails(null);
        }} 
        defaultCampaignId={selectedCampaignId} 
        onDonationComplete={() => setRefreshTrigger(prev => prev + 1)}
        forcedReceiptDetails={forcedReceiptDetails}
        onCheckoutInitiated={handleCheckoutInitiated}
      />
    </>
  );
}
