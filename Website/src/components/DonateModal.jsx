import React, { useState, useEffect } from 'react';
import { FaTimes, FaHeart, FaShieldAlt, FaPrint, FaArrowLeft, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { db } from '../db';

export default function DonateModal({ isOpen, onClose, defaultCampaignId, onDonationComplete, forcedReceiptDetails, onCheckoutInitiated }) {
  const [campaigns, setCampaigns] = useState([]);
  const [step, setStep] = useState(1); // 1: Form, 2: Payment options, 3: Processing, 4: Success
  const [formData, setFormData] = useState({
    donorName: '',
    donorEmail: '',
    phone: '',
    panNumber: '',
    amount: '',
    campaignId: '',
    paymentMethod: 'UPI'
  });
  const [taxExemptionValue, setTaxExemptionValue] = useState(0);
  const [receiptDetails, setReceiptDetails] = useState(null);

  useEffect(() => {
    if (isOpen) {
      if (forcedReceiptDetails) {
        setReceiptDetails(forcedReceiptDetails);
        setStep(4);
      } else {
        const activeCampaigns = db.getCampaigns().filter(c => c.status === 'Active');
        setCampaigns(activeCampaigns);
        setFormData(prev => ({
          ...prev,
          campaignId: defaultCampaignId || (activeCampaigns[0]?.id || ''),
          amount: '',
          donorName: '',
          donorEmail: '',
          phone: '',
          panNumber: ''
        }));
        setStep(1);
      }
    }
  }, [isOpen, defaultCampaignId, forcedReceiptDetails]);

  // Calculate 80G Tax Exemption (50% of donated amount)
  useEffect(() => {
    const amt = Number(formData.amount);
    if (!isNaN(amt) && amt > 0) {
      setTaxExemptionValue(amt * 0.5);
    } else {
      setTaxExemptionValue(0);
    }
  }, [formData.amount]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGoToPayment = (e) => {
    e.preventDefault();
    if (!formData.donorName || !formData.donorEmail || !formData.amount || !formData.campaignId) {
      alert("Please fill in all required fields.");
      return;
    }
    onClose();
    if (onCheckoutInitiated) {
      const selectedCampaign = campaigns.find(c => c.id === formData.campaignId);
      onCheckoutInitiated({
        ...formData,
        campaignTitle: selectedCampaign ? selectedCampaign.title : 'General Fund'
      });
    }
  };

  const handleConfirmPayment = () => {
    setStep(3); // Show spinner
    
    // Simulate API call to payment gateway
    setTimeout(() => {
      const selectedCampaign = campaigns.find(c => c.id === formData.campaignId);
      
      const newDonation = db.addDonation({
        donorName: formData.donorName,
        donorEmail: formData.donorEmail,
        panNumber: formData.panNumber || 'N/A',
        amount: Number(formData.amount),
        campaignId: formData.campaignId,
        campaignTitle: selectedCampaign ? selectedCampaign.title : 'General Fund',
        paymentMethod: formData.paymentMethod,
        type: formData.panNumber ? 'Individual (80G claim)' : 'Individual'
      });

      setReceiptDetails(newDonation);
      setStep(4); // Success screen
      if (onDonationComplete) {
        onDonationComplete();
      }
    }, 2500);
  };

  const printReceipt = () => {
    const printWindow = window.open('', '_blank', 'width=800,height=900');
    const selectedCampaignName = receiptDetails?.campaignTitle || 'General Fund';
    const stampDate = new Date(receiptDetails?.date).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
    
    const receiptHtml = `
      <html>
        <head>
          <title>Receipt - InAmigos Foundation</title>
          <style>
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; line-height: 1.5; }
            .receipt-box { border: 2px solid #00CC83; padding: 30px; border-radius: 12px; position: relative; }
            .header-table { width: 100%; border-bottom: 2px solid #f1f5f9; padding-bottom: 20px; margin-bottom: 20px; }
            .logo-text { font-size: 24px; font-weight: 700; color: #1e1f26; }
            .logo-green { color: #00CC83; }
            .ngo-info { text-align: right; font-size: 12px; color: #64748b; }
            .receipt-title { text-align: center; font-size: 20px; font-weight: 700; color: #00CC83; text-transform: uppercase; margin: 20px 0; letter-spacing: 1px; }
            .details-table { width: 100%; margin-bottom: 30px; border-collapse: collapse; }
            .details-table td { padding: 10px; border-bottom: 1px solid #f1f5f9; }
            .details-table td.label { font-weight: 600; color: #475569; width: 35%; }
            .details-table td.value { color: #0f172a; }
            .certifications { border: 1px dashed #00CC83; background: #f0fdf4; padding: 15px; border-radius: 6px; font-size: 12px; text-align: center; color: #15803d; margin-bottom: 30px; }
            .footer-table { width: 100%; margin-top: 50px; }
            .signature { text-align: right; font-size: 14px; }
            .signature img { width: 120px; height: auto; }
            .watermark { position: absolute; top: 35%; left: 30%; transform: rotate(-30deg); font-size: 80px; color: rgba(0, 204, 131, 0.05); font-weight: 800; pointer-events: none; user-select: none; }
          </style>
        </head>
        <body>
          <div class="receipt-box">
            <div class="watermark">INAMIGOS</div>
            <table class="header-table">
              <tr>
                <td>
                  <span class="logo-text">InAmigos <span class="logo-green">Foundation</span></span><br/>
                  <span style="font-size: 10px; color:#64748b;">EMPOWERING LIVES, RESTORING HOPE</span>
                </td>
                <td class="ngo-info">
                  <strong>InAmigos Foundation</strong><br/>
                  Section 8 registered Non-Profit Organization<br/>
                  Reg No: U85300CT2020NPL010729<br/>
                  PAN: AAFCI7761N | GSTIN: 22AAFCI7761N1Z5<br/>
                  Bilaspur, Chhattisgarh, 495555
                </td>
              </tr>
            </table>
            
            <div class="receipt-title">Donation Receipt</div>
            
            <div class="certifications">
              <strong>TAX BENEFIT DIRECTIVE:</strong> Donations to InAmigos Foundation are exempt under section 80G of the Income Tax Act, 1961.<br/>
              Approval Code: AAICI9708DF20214 | Validity: Lifetime (From Assessment Year 2021-22)
            </div>

            <table class="details-table">
              <tr>
                <td class="label">Receipt Number</td>
                <td class="value"><strong>${receiptDetails?.id}</strong></td>
              </tr>
              <tr>
                <td class="label">Date of Payment</td>
                <td class="value">${stampDate}</td>
              </tr>
              <tr>
                <td class="label">Donor Name</td>
                <td class="value">${receiptDetails?.donorName}</td>
              </tr>
              <tr>
                <td class="label">Donor Email</td>
                <td class="value">${receiptDetails?.donorEmail}</td>
              </tr>
              <tr>
                <td class="label">Donor PAN (for Tax benefit)</td>
                <td class="value">${receiptDetails?.panNumber}</td>
              </tr>
              <tr>
                <td class="label">Support Cause</td>
                <td class="value">${selectedCampaignName}</td>
              </tr>
              <tr>
                <td class="label">Donation Amount</td>
                <td class="value"><strong>INR ${receiptDetails?.amount?.toLocaleString('en-IN')}.00</strong></td>
              </tr>
              <tr>
                <td class="label">Payment Method</td>
                <td class="value">${receiptDetails?.paymentMethod}</td>
              </tr>
              <tr>
                <td class="label">Eligible 80G Deduction</td>
                <td class="value"><strong>INR ${(receiptDetails?.amount * 0.5)?.toLocaleString('en-IN')}.00</strong> (50% of the donated amount)</td>
              </tr>
            </table>

            <table class="footer-table">
              <tr>
                <td style="font-size: 11px; color: #64748b; width: 60%;">
                  * This is a computer generated receipt, no physical signature is required.<br/>
                  * InAmigos Foundation certifies that the donor will be issued Form 10BE in due time for claiming tax credit.
                </td>
                <td class="signature">
                  <span style="font-size:11px; color:#64748b;">For InAmigos Foundation</span><br/><br/>
                  <span style="font-family:'Courier New', monospace; font-size:16px; font-weight:700; color:#475569; border-bottom: 1px solid #475569; padding-bottom:3px;">Govind Shukla</span><br/>
                  <strong style="font-size:11px; display:inline-block; margin-top:5px;">Founder & CEO</strong>
                </td>
              </tr>
            </table>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `;
    
    printWindow.document.write(receiptHtml);
    printWindow.document.close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: step === 4 ? '500px' : '550px' }}>
        <button className="modal-close" onClick={onClose}><FaTimes /></button>
        
        {/* Step 1: Donor & Amount Form */}
        {step === 1 && (
          <div style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary-green)',
                padding: '0.6rem',
                borderRadius: '50%',
                display: 'flex'
              }}><FaHeart /></div>
              <div>
                <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Support a Cause</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>Empower community welfare through secure contributions</p>
              </div>
            </div>

            <form onSubmit={handleGoToPayment}>
              <div className="form-group">
                <label className="form-label">Support Campaign *</label>
                <select 
                  className="form-control"
                  name="campaignId"
                  value={formData.campaignId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="" disabled>Select a Campaign</option>
                  {campaigns.map(c => (
                    <option key={c.id} value={c.id}>{c.title} ({c.category})</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Donor Full Name *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="donorName" 
                    value={formData.donorName}
                    onChange={handleInputChange}
                    placeholder="Aditya Sharma"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Donor Email *</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    name="donorEmail" 
                    value={formData.donorEmail}
                    onChange={handleInputChange}
                    placeholder="aditya@example.com"
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input 
                    type="tel" 
                    className="form-control" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">PAN Card Number (for 80G Tax Exemption)</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="panNumber" 
                    value={formData.panNumber}
                    onChange={handleInputChange}
                    placeholder="ABCDE1234F"
                    maxLength={10}
                    style={{ textTransform: 'uppercase' }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ position: 'relative' }}>
                <label className="form-label">Donation Amount (INR) *</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontWeight: 'bold', color: 'var(--text-dark)' }}>₹</span>
                  <input 
                    type="number" 
                    className="form-control" 
                    name="amount" 
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="5000"
                    min="100"
                    style={{ paddingLeft: '2.25rem' }}
                    required
                  />
                </div>
              </div>

              {/* Live 80G Calculator Display */}
              {taxExemptionValue > 0 && (
                <div style={{
                  backgroundColor: 'var(--primary-light)',
                  border: '1px solid var(--primary-light-border)',
                  color: '#15803d',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1.5rem',
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <FaShieldAlt style={{ fontSize: '1.25rem', flexShrink: 0 }} />
                  <div>
                    <strong>80G Tax Exemption Active:</strong> You are eligible to claim tax deductions of <strong>₹{taxExemptionValue.toLocaleString('en-IN')}</strong> (50% of ₹{Number(formData.amount).toLocaleString('en-IN')}) under Section 80G.
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Proceed to Payment
              </button>
            </form>
          </div>
        )}

        {/* Step 2: Payment Options Selection */}
        {step === 2 && (
          <div style={{ padding: '2rem' }}>
            <button onClick={() => setStep(1)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              <FaArrowLeft /> Edit Details
            </button>
            
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>Select Payment Method</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Secure simulated checkout portal</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {[
                { id: 'UPI', label: 'UPI / Scan QR Code (GPay, PhonePe, Paytm)' },
                { id: 'Card', label: 'Credit / Debit Card (Visa, MasterCard, RuPay)' },
                { id: 'Net Banking', label: 'Net Banking (SBI, HDFC, ICICI, Axis)' },
                { id: 'Wallet', label: 'Digital Wallets' }
              ].map(method => (
                <label 
                  key={method.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem',
                    border: `2px solid ${formData.paymentMethod === method.id ? 'var(--primary-green)' : 'var(--border-color)'}`,
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    backgroundColor: formData.paymentMethod === method.id ? 'var(--primary-light)' : 'transparent',
                    fontWeight: 600,
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value={method.id}
                    checked={formData.paymentMethod === method.id}
                    onChange={handleInputChange}
                    style={{ accentColor: 'var(--primary-green)' }}
                  />
                  <span>{method.label}</span>
                </label>
              ))}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: 'var(--light-gray)',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1.5rem',
              fontWeight: 700
            }}>
              <span>Total Contribution:</span>
              <span style={{ color: 'var(--primary-green)', fontSize: '1.2rem' }}>₹{Number(formData.amount).toLocaleString('en-IN')}.00</span>
            </div>

            <button onClick={handleConfirmPayment} className="btn btn-primary" style={{ width: '100%' }}>
              Pay Securely
            </button>
          </div>
        )}

        {/* Step 3: Animated Loader Processing */}
        {step === 3 && (
          <div style={{ padding: '4rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
            <FaSpinner className="spinner-icon" style={{ fontSize: '3.5rem', color: 'var(--primary-green)' }} />
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Processing Payment</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Connecting securely to bank gateway. Please do not close or refresh this modal...</p>
            </div>
          </div>
        )}

        {/* Step 4: Success and PDF Receipt Exporter */}
        {step === 4 && receiptDetails && (
          <div style={{ padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
            <FaCheckCircle style={{ fontSize: '4.5rem', color: 'var(--success)' }} />
            
            <div>
              <h2 style={{ fontSize: '1.8rem', color: 'var(--success)', marginBottom: '0.5rem', fontFamily: 'var(--font-headings)' }}>Thank You, {receiptDetails.donorName}!</h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-dark)', maxWidth: '400px', margin: '0 auto' }}>
                Your generous contribution of <strong>₹{receiptDetails.amount.toLocaleString('en-IN')}</strong> towards <strong>{receiptDetails.campaignTitle}</strong> was successful.
              </p>
            </div>

            <div style={{
              width: '100%',
              backgroundColor: 'var(--light-gray)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem',
              fontSize: '0.85rem',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Receipt ID:</span>
                <strong>{receiptDetails.id}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Date:</span>
                <span>{receiptDetails.date}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>PAN Number:</span>
                <span>{receiptDetails.panNumber}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Method:</span>
                <span>{receiptDetails.paymentMethod}</span>
              </div>
            </div>

            {receiptDetails.panNumber !== 'N/A' && (
              <div style={{
                backgroundColor: 'var(--primary-light)',
                border: '1px solid var(--primary-light-border)',
                color: '#15803d',
                padding: '0.8rem 1rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                width: '100%',
                textAlign: 'left'
              }}>
                <strong>80G Exemption:</strong> Save this receipt to claim tax deduction of <strong>₹{(receiptDetails.amount * 0.5).toLocaleString('en-IN')}</strong> on your IT returns.
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', width: '100%', marginTop: '0.5rem' }}>
              <button 
                onClick={printReceipt} 
                className="btn btn-outline" 
                style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                <FaPrint /> Print / Save Tax Receipt
              </button>
              <button 
                onClick={onClose} 
                className="btn btn-primary" 
                style={{ padding: '0.75rem 2.5rem' }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .spinner-icon {
          animation: spin 1.5s linear infinite;
        }
      `}} />
    </div>
  );
}
