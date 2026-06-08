import React from 'react';
import { FaGraduationCap, FaAward, FaBuilding, FaFileAlt, FaFilePdf, FaCalendarCheck } from 'react-icons/fa';

export default function About() {
  const downloadDocument = (docName) => {
    alert(`Downloading ${docName}... (Simulated document retrieval secure)`);
  };

  return (
    <div className="animate-fade">
      {/* Page Banner */}
      <section className="page-banner text-center">
        <div className="container">
          <span className="section-subtitle" style={{ color: 'var(--primary-green)' }}>Learn Our Origin</span>
          <h1 style={{ fontFamily: 'var(--font-headings)' }}>About InAmigos Foundation</h1>
          <p>Driven by vision, sustained by action, verified by trust.</p>
        </div>
      </section>

      {/* Leadership & Story */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3.5rem', alignItems: 'center' }} className="grid-about">
            <div style={{ textAlign: 'left' }}>
              <span className="section-subtitle">Our Founding Story</span>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>Led by Commitment to Change</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Founded on **September 23, 2020** by **Govind Shukla (Founder & CEO)**, InAmigos Foundation began as a grassroots movement in Chhattisgarh to address acute food insecurity during regional emergencies. 
              </p>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Over the years, the foundation expanded into a systematic Section 8 registered organization. We observed that single-issue charities fail to address the interconnected nature of poverty, environmental degradation, and animal neglect. Consequently, we adopted an integrated approach that targets education, livelihood training, street animal healthcare, and environmental restoration.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Today, InAmigos is recognized by national compliance institutions. We operate in multiple states and count on a strong network of professionals, students, and local workers to execute our missions.
              </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary-green)', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaAward style={{ color: 'var(--primary-green)' }} /> Our Mission
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                  To bridge resource gaps in marginalized communities through structured campaigns focusing on nutrition, digital literacy, and economic self-sufficiency.
                </p>
              </div>

              <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #3B82F6', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaBuilding style={{ color: '#3B82F6' }} /> Our Vision
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                  To cultivate an equitable society where every child has digital skills, every woman enjoys financial independence, stray animals receive dignity, and nature is preserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Trust Center (Addressing #21 & #23 from problems) */}
      <section className="section-padding" style={{ backgroundColor: 'var(--light-gray)' }}>
        <div className="container" style={{ textAlign: 'left' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-subtitle">Transparency & Trust</span>
            <h2 className="section-title">Compliance & Certifications</h2>
            <p className="section-description" style={{ margin: '0 auto' }}>
              We adhere to the highest standard of corporate governance and NGO audits. Download our official credentials below.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            marginBottom: '2.5rem'
          }} className="grid-certs">
            {[
              { title: '80G Registration', desc: 'Allows donors to claim 50% tax deductions under Sec 80G.', reg: 'Approval Code: AAICI9708DF20214' },
              { title: '12A Income Tax', desc: 'Certifies the foundation as a non-profit exempt from income taxes.', reg: 'Reg No: U85300CT2020NPL010729' },
              { title: 'NITI Aayog Darpan', desc: 'Listed on the official Indian NGO registration network.', reg: 'Unique ID: CG/2020/0269412' },
              { title: 'ISO 9001:2015', desc: 'Accredited quality management standard for NGO operations.', reg: 'Certificate No: ISO/2020/QMS9912' },
              { title: 'CSR-1 Registration', desc: 'Eligible to receive Corporate Social Responsibility grants.', reg: 'Reg Code: CSR00018151' },
              { title: 'Corporate PAN / TAN', desc: 'Official tax registration codes for Indian corporate entities.', reg: 'PAN: AAFCI7761N | TAN: BPSI09261P' }
            ].map((cert, idx) => (
              <div key={idx} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyItems: 'space-between' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.4rem', color: 'var(--charcoal)' }}>{cert.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{cert.desc}</p>
                </div>
                <div style={{
                  fontSize: '0.75rem', 
                  fontFamily: 'monospace',
                  backgroundColor: '#E2E8F0',
                  color: 'var(--text-dark)',
                  padding: '0.35rem 0.5rem',
                  borderRadius: '4px',
                  fontWeight: 600,
                  marginTop: 'auto'
                }}>
                  {cert.reg}
                </div>
              </div>
            ))}
          </div>

          {/* Audit Downloads */}
          <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }} className="audit-download-box">
            <div style={{ maxWidth: '600px' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Financial Reports & Filings</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                We believe in complete transparency. Our annual tax returns, auditor statements, and program expense reports are available for public scrutiny.
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button 
                onClick={() => downloadDocument('Annual_Impact_Report_2024-25.pdf')}
                className="btn btn-outline btn-sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <FaFilePdf style={{ color: 'var(--danger)' }} /> Annual Impact Report
              </button>
              <button 
                onClick={() => downloadDocument('Audited_Financial_Statement_2024-25.pdf')}
                className="btn btn-outline btn-sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <FaFileAlt style={{ color: 'var(--primary-green)' }} /> Audited Financials
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section (Addressing #10 & #11 from problems) */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-subtitle">Our Progress</span>
            <h2 className="section-title">Timeline of Achievements</h2>
            <p className="section-description">
              How a small relief effort in Bilaspur evolved into a national Section 8 Non-Profit organization.
            </p>
          </div>

          {/* Timeline Widgets */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            maxWidth: '800px',
            margin: '0 auto'
          }} className="timeline-container">
            
            {[
              { year: '2020', title: 'Foundation & COVID Relief', desc: 'InAmigos is founded on Sept 23. Launched Project SEVA, serving over 15,000 emergency meals to displaced families in Bilaspur.' },
              { year: '2021', title: 'Educational Initiatives & 12A/80G Accreditation', desc: 'Launched Project BACHPANSHALA. Received critical legal clearances including Section 12A and 80G tax benefit status.' },
              { year: '2022', title: 'Environmental Drives & Animal Help', desc: 'Introduced Project PRAKRITI (planted 10,000 saplings) and Project JEEV (established street animal veterinary emergency squad).' },
              { year: '2023', title: 'Women Empowerment (Project UDAAN)', desc: 'Opened vocational stitching centers. Helped 120 women establish independent tailor businesses.' },
              { year: '2024', title: 'Project VIKAS & National Footprint', desc: 'Introduced internship trainings. Surpassed 30,000+ interns trained and set up representatives across 28 states.' },
              { year: '2025-2026', title: 'Digital Literacy Expansion', desc: 'Fitted smart labs in 5 regional centers, delivering computer coding modules to over 1,200 kids.' }
            ].map((time, idx) => (
              <div key={idx} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'row', gap: '1.5rem', alignItems: 'center', textAlign: 'left' }} className="timeline-card">
                <div style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: 'var(--primary-green)',
                  fontFamily: 'var(--font-headings)',
                  borderRight: '2px solid var(--border-color)',
                  paddingRight: '1.5rem',
                  minWidth: '90px',
                  textAlign: 'center'
                }}>
                  {time.year}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--charcoal)' }}>{time.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>{time.desc}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .grid-about { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .grid-certs { grid-template-columns: 1fr 1fr !important; }
          .timeline-card { flex-direction: column !important; align-items: flex-start !important; }
          .timeline-card div:first-child { border-right: none !important; border-bottom: 2px solid var(--border-color) !important; padding-right: 0 !important; padding-bottom: 0.5rem !important; margin-bottom: 0.5rem !important; text-align: left !important; min-width: auto !important; }
          .audit-download-box { flex-direction: column !important; align-items: flex-start !important; }
        }
        @media (max-width: 600px) {
          .grid-certs { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}
