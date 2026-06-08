import React, { useState } from 'react';
import { 
  FaShieldAlt, FaQrcode, FaCreditCard, FaUniversity, FaMobileAlt, 
  FaArrowLeft, FaExclamationTriangle, FaCheckCircle, FaTimesCircle, FaLock 
} from 'react-icons/fa';

export default function SandboxPayment({ transactionContext, onPaymentSuccess, onPaymentCancel }) {
  const [activeMethod, setActiveMethod] = useState('UPI');
  const [showDevOptions, setShowDevOptions] = useState(
    window.location.hostname === 'localhost' || 
    window.location.hostname === '127.0.0.1' || 
    window.location.search.includes('demo=true')
  );
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  
  const [selectedBank, setSelectedBank] = useState('');
  const [netBankingStep, setNetBankingStep] = useState(1); // 1: Select, 2: Auth page
  
  const [errorScreen, setErrorScreen] = useState(''); // Holds error reason if failed

  if (!transactionContext) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <FaExclamationTriangle style={{ fontSize: '3rem', color: 'var(--warning)', marginBottom: '1rem' }} />
        <h3>No Transaction Context Found</h3>
        <button onClick={onPaymentCancel} className="btn btn-primary" style={{ marginTop: '1rem' }}>Return to Home</button>
      </div>
    );
  }

  const { amount, donorName, donorEmail, campaignTitle } = transactionContext;

  const handleCardSubmit = (e) => {
    e.preventDefault();
    if (cardData.number.replace(/\s/g, '').length < 16) {
      alert("Invalid Card Number. Must be 16 digits.");
      return;
    }
    if (cardData.cvv.length < 3) {
      alert("Invalid CVV. Must be 3 digits.");
      return;
    }
    // Open mock OTP Modal
    setShowOtpModal(true);
  };

  const handleOtpVerify = (e) => {
    e.preventDefault();
    if (otpCode === '123456' || otpCode === '1234') {
      setShowOtpModal(false);
      triggerSuccess('Card');
    } else {
      setOtpError('Invalid OTP Code. Use demo code "123456".');
    }
  };

  const handleNetBankingAuth = () => {
    if (!selectedBank) {
      alert("Please select a bank to proceed.");
      return;
    }
    setNetBankingStep(2);
  };

  const triggerSuccess = (methodUsed) => {
    onPaymentSuccess({
      amount,
      donorName,
      donorEmail,
      paymentMethod: methodUsed
    });
  };

  const triggerFailure = (reason) => {
    setErrorScreen(reason || 'Transaction declined by issuer bank.');
  };

  if (errorScreen) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem',
        backgroundColor: '#F8FAFC',
        minHeight: 'calc(100vh - 120px)'
      }}>
        <div className="card" style={{ maxWidth: '450px', width: '100%', padding: '2.5rem', textAlign: 'center' }}>
          <FaTimesCircle style={{ fontSize: '4.5rem', color: 'var(--danger)', marginBottom: '1.5rem' }} />
          <h2 style={{ fontFamily: 'var(--font-headings)', color: 'var(--charcoal)', marginBottom: '0.5rem' }}>Transaction Failed</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
            We could not process this donation. Reason:<br/>
            <strong style={{ color: 'var(--danger)' }}>{errorScreen}</strong>
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button onClick={() => setErrorScreen('')} className="btn btn-primary">Try Another Method</button>
            <button onClick={onPaymentCancel} className="btn btn-outline">Cancel Donation</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: 'calc(100vh - 120px)', padding: '2rem 1.5rem' }}>
      
      {/* Global Security / Development Banner */}
      {showDevOptions ? (
        <div style={{
          maxWidth: '850px',
          margin: '0 auto 1.5rem',
          backgroundColor: '#FFFBEB',
          border: '1px solid #FCD34D',
          color: '#B45309',
          padding: '1rem 1.5rem',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.9rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          textAlign: 'left'
        }}>
          <FaShieldAlt style={{ fontSize: '1.5rem', flexShrink: 0 }} />
          <div>
            <strong>Payment Sandbox Simulator (Dev Mode):</strong> This is a secure testing interface. No real money will be charged. Do not enter actual credit card pin numbers or passwords.
          </div>
        </div>
      ) : (
        <div style={{
          maxWidth: '850px',
          margin: '0 auto 1.5rem',
          backgroundColor: '#F0FDF4',
          border: '1px solid rgba(0, 204, 131, 0.3)',
          color: '#15803D',
          padding: '0.75rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          textAlign: 'left'
        }}>
          <FaLock style={{ fontSize: '1.1rem', flexShrink: 0, color: 'var(--primary-green)' }} />
          <div>
            <strong>Secure Gateway:</strong> Your connection is encrypted. Please proceed with verifying your payment methods securely.
          </div>
        </div>
      )}

      <div style={{
        maxWidth: '850px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1.2fr',
        gap: '2rem',
        alignItems: 'start'
      }} className="sandbox-grid">
        
        {/* Left Col: Order/Donation Summary */}
        <div className="card" style={{ padding: '1.5rem', textAlign: 'left', backgroundColor: 'var(--white)' }}>
          <h3 
            onClick={() => setShowDevOptions(prev => !prev)}
            style={{ fontSize: '1.2rem', marginBottom: '1rem', fontFamily: 'var(--font-headings)', cursor: 'pointer' }}
            title="Click to toggle developer testing controls"
          >
            Billing Summary
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Cause:</span>
              <strong style={{ color: 'var(--charcoal)' }}>{campaignTitle}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Donor:</span>
              <span>{donorName}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Email:</span>
              <span>{donorEmail}</span>
            </div>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              paddingTop: '0.5rem',
              fontSize: '1.15rem', 
              fontWeight: 800,
              color: 'var(--primary-green)'
            }}>
              <span>Total Bill:</span>
              <span>₹{amount.toLocaleString('en-IN')}.00</span>
            </div>
          </div>

          <button 
            onClick={onPaymentCancel} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.4rem', 
              fontSize: '0.8rem', 
              color: 'var(--text-muted)', 
              marginTop: '2rem',
              backgroundColor: 'transparent'
            }}
          >
            <FaArrowLeft /> Abort Transaction
          </button>
        </div>

        {/* Right Col: Interactive Bank Simulator */}
        <div className="card" style={{ overflow: 'hidden', backgroundColor: 'var(--white)' }}>
          {/* Method tabs */}
          <div style={{ display: 'flex', backgroundColor: '#F1F5F9', borderBottom: '1px solid var(--border-color)' }}>
            {[
              { id: 'UPI', label: 'UPI QR', icon: <FaQrcode /> },
              { id: 'Card', label: 'Cards', icon: <FaCreditCard /> },
              { id: 'Net Banking', label: 'NetBanking', icon: <FaUniversity /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveMethod(tab.id);
                  setNetBankingStep(1);
                }}
                style={{
                  flexGrow: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '1rem',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: activeMethod === tab.id ? 'var(--primary-green)' : 'var(--text-muted)',
                  borderBottom: activeMethod === tab.id ? '3px solid var(--primary-green)' : '3px solid transparent',
                  backgroundColor: activeMethod === tab.id ? 'var(--white)' : 'transparent'
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <div style={{ padding: '2rem', textAlign: 'left' }}>
            {/* UPI Tab */}
            {activeMethod === 'UPI' && (
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                  Scan the generated test barcode with your mobile scanner app to complete:
                </p>

                {/* CSS Barcode illustration */}
                <div style={{
                  width: '160px',
                  height: '160px',
                  border: '4px solid var(--charcoal)',
                  padding: '10px',
                  borderRadius: '12px',
                  position: 'relative',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gridTemplateRows: 'repeat(5, 1fr)',
                  gap: '4px',
                  backgroundColor: '#fff'
                }}>
                  {/* Mock QR corners */}
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '1/3', gridRow: '1/3' }} />
                  <div style={{ backgroundColor: '#fff', gridColumn: '2', gridRow: '2', zIndex: 10 }} />
                  
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '4/6', gridRow: '1/3' }} />
                  <div style={{ backgroundColor: '#fff', gridColumn: '4', gridRow: '2', zIndex: 10 }} />

                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '1/3', gridRow: '4/6' }} />
                  <div style={{ backgroundColor: '#fff', gridColumn: '2', gridRow: '4', zIndex: 10 }} />
                  
                  {/* Random pixels */}
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '3', gridRow: '3' }} />
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '4', gridRow: '4' }} />
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '5', gridRow: '5' }} />
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '3', gridRow: '1' }} />
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '1', gridRow: '3' }} />
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '5', gridRow: '3' }} />
                  <div style={{ backgroundColor: 'var(--charcoal)', gridColumn: '3', gridRow: '5' }} />

                  {/* Logo Center */}
                  <div style={{
                    gridColumn: '3',
                    gridRow: '3',
                    backgroundColor: 'var(--primary-green)',
                    borderRadius: '50%',
                    zIndex: 20
                  }} />
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  UPI ID: inamigos@paytm (Sandbox)
                </div>

                <div style={{ display: 'flex', gap: '1rem', width: '100%', marginTop: '0.5rem' }}>
                  <button onClick={() => triggerSuccess('UPI')} className="btn btn-primary" style={{ flexGrow: 1 }}>
                    {showDevOptions ? "Simulate UPI Success" : "Confirm Payment Transfer"}
                  </button>
                  {showDevOptions && (
                    <button 
                      onClick={() => triggerFailure('UPI Payment timed out on user device.')} 
                      className="btn btn-outline"
                      style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                    >
                      Simulate Failure
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Card Tab */}
            {activeMethod === 'Card' && (
              <form onSubmit={handleCardSubmit}>
                <div className="form-group">
                  <label className="form-label">Cardholder Name</label>
                  <input 
                    type="text" className="form-control" required
                    value={cardData.name}
                    onChange={e => setCardData({...cardData, name: e.target.value})}
                    placeholder="Aditya Sharma"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Card Number (16 Digits)</label>
                  <input 
                    type="text" className="form-control" required
                    value={cardData.number}
                    onChange={e => {
                      // Format spacing card number
                      const val = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '').substring(0, 16);
                      const parts = val.match(/.{1,4}/g) || [];
                      setCardData({...cardData, number: parts.join(' ')});
                    }}
                    placeholder="4111 2222 3333 4444"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div className="form-group">
                    <label className="form-label">Expiry Date</label>
                    <input 
                      type="text" className="form-control" required
                      value={cardData.expiry}
                      onChange={e => {
                        let val = e.target.value.replace(/[^0-9]/g, '').substring(0, 4);
                        if (val.length > 2) {
                          val = val.substring(0, 2) + '/' + val.substring(2);
                        }
                        setCardData({...cardData, expiry: val});
                      }}
                      placeholder="MM/YY"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVV (3 Digits)</label>
                    <input 
                      type="password" className="form-control" required
                      value={cardData.cvv}
                      onChange={e => setCardData({...cardData, cvv: e.target.value.replace(/[^0-9]/g, '').substring(0, 3)})}
                      placeholder="•••"
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ flexGrow: 1 }}>
                    {showDevOptions ? "Simulate OTP Verification" : "Verify & Authenticate Card"}
                  </button>
                  {showDevOptions && (
                    <button 
                      type="button"
                      onClick={() => triggerFailure('Card declined due to insufficient account balance.')} 
                      className="btn btn-outline"
                      style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                    >
                      Simulate Failure
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Net Banking Tab */}
            {activeMethod === 'Net Banking' && (
              <div>
                {netBankingStep === 1 ? (
                  <div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                      Select your banking institution to proceed to mock bank portal:
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                      {[
                        'State Bank of India', 'HDFC Bank',
                        'ICICI Bank', 'Axis Bank',
                        'Punjab National Bank', 'Kotak Mahindra Bank'
                      ].map(bank => (
                        <label 
                          key={bank}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem',
                            border: `2px solid ${selectedBank === bank ? 'var(--primary-green)' : 'var(--border-color)'}`,
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            backgroundColor: selectedBank === bank ? 'var(--primary-light)' : 'transparent',
                            fontSize: '0.85rem',
                            fontWeight: 600
                          }}
                        >
                          <input 
                            type="radio" 
                            name="bank" 
                            value={bank}
                            checked={selectedBank === bank}
                            onChange={e => setSelectedBank(e.target.value)}
                            style={{ accentColor: 'var(--primary-green)' }}
                          />
                          <span>{bank}</span>
                        </label>
                      ))}
                    </div>

                    <button onClick={handleNetBankingAuth} className="btn btn-primary" style={{ width: '100%' }}>
                      {showDevOptions ? "Redirect to Mock Bank Login" : "Authenticate Bank Checkout"}
                    </button>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                    <FaLock style={{ fontSize: '2.5rem', color: 'var(--primary-green)', marginBottom: '1rem' }} />
                    <h4 style={{ marginBottom: '0.5rem' }}>Simulated {selectedBank} Portal</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                      Authenticate the debit of **₹{amount.toLocaleString('en-IN')}.00** from your account.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button onClick={() => triggerSuccess('Net Banking')} className="btn btn-primary" style={{ flexGrow: 1 }}>
                        {showDevOptions ? "Authorize Debit" : "Confirm Authorization"}
                      </button>
                      <button 
                        onClick={() => triggerFailure('Authorization denied by account holder.')} 
                        className="btn btn-outline"
                        style={{ 
                          borderColor: showDevOptions ? 'var(--danger)' : 'var(--border-color)', 
                          color: showDevOptions ? 'var(--danger)' : 'var(--text-muted)', 
                          flexGrow: showDevOptions ? 1 : 0,
                          padding: showDevOptions ? '0.5rem 1rem' : '0.5rem 1.5rem'
                        }}
                      >
                        {showDevOptions ? "Decline Debit" : "Cancel"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* OTP verification Modal */}
      {showOtpModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '400px', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Secure SMS OTP</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              We have sent a simulated verification pin to your phone.
            </p>

            <form onSubmit={handleOtpVerify}>
              {otpError && (
                <div style={{ color: 'var(--danger)', fontSize: '0.75rem', marginBottom: '0.75rem', fontWeight: 600 }}>
                  {otpError}
                </div>
              )}
              <div className="form-group">
                <label className="form-label">
                  {showDevOptions ? 'Enter 6-Digit OTP Code (Demo hint: "123456") *' : 'Enter 6-Digit OTP Code *'}
                </label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={otpCode}
                  onChange={e => {
                    setOtpCode(e.target.value.substring(0, 6));
                    setOtpError('');
                  }}
                  placeholder="123456"
                  style={{ textAlign: 'center', letterSpacing: '0.5em', fontSize: '1.2rem', fontWeight: 'bold' }}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flexGrow: 1 }}>
                  Confirm OTP
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowOtpModal(false)} 
                  className="btn btn-outline"
                  style={{ flexGrow: 1 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          .sandbox-grid { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}
