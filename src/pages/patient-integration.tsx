import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function PatientIntegrationPage() {
  return (
    <>
      <Head>
        <title>Patient Data Integration | Zayvon</title>
        <meta name="description" content="AI-powered patient data integration and interoperability" />
      </Head>

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>Patient Data Integration</h1>
          <p>Controlled patient-record integration across systems with governance checks, conflict resolution, and approved publishing.</p>
        </section>

        <section className="workflow-section">
          <h2>The Challenge</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Data Fragmentation</h3>
              <p>Patient records scattered across multiple hospital EHR systems, clinics, and specialist providers with no unified view</p>
            </div>
            <div className="challenge-card">
              <h3>Duplicate Patient Records</h3>
              <p>Same patient has multiple records due to name variations, misspellings, different phone numbers. Difficult to consolidate</p>
            </div>
            <div className="challenge-card">
              <h3>Manual Data Entry</h3>
              <p>IT staff manually reconcile records from different systems. Time-consuming, error-prone, expensive integration projects</p>
            </div>
            <div className="challenge-card">
              <h3>Care Continuity Gaps</h3>
              <p>Physicians lack complete patient history. Missing medication info, allergy data, previous diagnoses lead to care gaps</p>
            </div>
          </div>
        </section>

        <section className="workflow-section solution-section">
          <h2>AI-Powered Patient Integration</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>Data Source Connection</h3>
              <p>Connect to multiple EHR and data systems</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>Record Matching</h3>
              <p>AI matches records across systems using fuzzy matching</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>Data Reconciliation</h3>
              <p>Merge conflicting data with confidence scoring</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>Unified Access</h3>
              <p>Single patient view across all providers</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Why It Is Safe</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Conflict Review Before Merge</h3>
              <p>Potentially conflicting values are explicitly reviewed before records are consolidated.</p>
            </div>
            <div className="challenge-card">
              <h3>Traceability by Step</h3>
              <p>Source, match decision, and merge approval can be tracked through the workflow stages.</p>
            </div>
            <div className="challenge-card">
              <h3>Policy-Driven Integration Rules</h3>
              <p>Field mappings and merge behavior are controlled by configured operational templates.</p>
            </div>
            <div className="challenge-card">
              <h3>Role and Access Control</h3>
              <p>Only authorized users can approve final merged records for downstream systems.</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Workflow Process</h2>
          <div className="workflow-steps">
            {[
              { title: 'Healthcare System Registration', desc: 'Hospital network registers multiple EHR systems (Epic, Cerner, Medidata, Allscripts) for data integration' },
              { title: 'API Connection Establishment', desc: 'Secure HL7/FHIR connections established to each data source system with proper authentication and encryption' },
              { title: 'Patient Record Extraction', desc: 'AI pulls patient demographics, medical history, medications, allergies, test results from all connected systems' },
              { title: 'Duplicate Detection & Matching', desc: 'ML model identifies potential duplicate records using name, DOB, SSN, phone. Handles typos and variations' },
              { title: 'Conflict Resolution', desc: 'When data conflicts exist (different phone numbers, addresses), AI ranks by recency and reliability' },
              { title: 'Unified Record Creation', desc: 'Merge duplicate records into single patient profile with complete integrated medical history' },
              { title: 'Continuous Synchronization', desc: 'Monitor data sources for updates. Real-time sync ensures unified record always current' }
            ].map((step, i) => (
              <div key={i} className="step-accordion">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Unify Your Patient Data</h2>
          <p>Discuss your real integration flow, safety controls, and governance requirements with our team.</p>
          <p className="contact-note">
            Direct contact: <a href="mailto:info@synergytechhub.com">info@synergytechhub.com</a>
          </p>
          <div className="cta-buttons">
            <a href="mailto:info@synergytechhub.com" className="btn btn-primary">info@synergytechhub.com</a>
            <a href="mailto:info@synergytechhub.com" className="btn btn-secondary">View Technical Details</a>
          </div>
        </section>
      </div>

      <style jsx>{`
        .workflow-container { max-width: 1200px; margin: 0 auto; padding: 20px; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        .nav-top { margin-bottom: 40px; }
        .nav-top a { color: #06b6d4; text-decoration: none; font-weight: 500; }
        .hero-workflow { text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; color: white; margin-bottom: 60px; }
        .hero-workflow h1 { font-size: 3.5rem; margin-bottom: 20px; font-weight: 800; }
        .hero-workflow p { font-size: 1.3rem; color: #cbd5e1; margin-bottom: 40px; }
        .hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-top: 40px; max-width: 600px; margin-left: auto; margin-right: auto; }
        .stat { background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.2); }
        .stat strong { display: block; font-size: 2rem; color: #06b6d4; margin-bottom: 5px; }
        .stat span { display: block; color: #cbd5e1; font-size: 0.9rem; }
        .workflow-section { margin-bottom: 80px; }
        .workflow-section h2 { font-size: 2.5rem; margin-bottom: 40px; color: #0f172a; text-align: center; }
        .challenge-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .challenge-card { background: #f1f5f9; padding: 30px; border-radius: 12px; border-left: 4px solid #ef4444; height: 100%; display: flex; flex-direction: column; }
        .challenge-card h3 { font-size: 1.2rem; margin-bottom: 12px; color: #0f172a; }
        .challenge-card p { color: #475569; line-height: 1.6; margin: 0; flex-grow: 1; }
        .solution-section { background: linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%); padding: 40px; border-radius: 16px; }
        .solution-flow { display: flex; align-items: center; gap: 15px; flex-wrap: wrap; justify-content: center; }
        .flow-step { background: white; padding: 20px; border-radius: 12px; text-align: center; flex: 1; min-width: 180px; max-width: 250px; border: 2px solid #06b6d4; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .step-number { background: #06b6d4; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin: 0 auto 12px; }
        .flow-step h3 { font-size: 1.1rem; margin-bottom: 8px; color: #0f172a; }
        .flow-step p { font-size: 0.9rem; color: #475569; margin: 0; line-height: 1.4; }
        .flow-arrow { font-size: 2rem; font-weight: bold; color: #06b6d4; }
        .workflow-steps { display: grid; gap: 15px; }
        .step-accordion { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.3s ease; }
        .step-accordion:hover { background: #f1f5f9; border-color: #06b6d4; box-shadow: 0 4px 12px rgba(6,182,212,0.1); }
        .step-accordion h3 { margin: 0 0 10px 0; color: #0f172a; font-size: 1.1rem; }
        .step-accordion p { margin: 0; color: #475569; }
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }
        .metric-card { background: white; padding: 30px; border-radius: 12px; display: flex; flex-direction: column; border: 2px solid #06b6d4; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
        .metric-card h3 { font-size: 1.2rem; margin-bottom: 20px; color: #0f172a; text-align: center; }
        .metric-before-after { display: flex; align-items: center; justify-content: space-between; gap: 15px; flex: 1; }
        .before, .after { flex: 1; text-align: center; background: #f1f5f9; padding: 20px 15px; border-radius: 8px; min-height: 80px; display: flex; flex-direction: column; justify-content: center; }
        .label { display: block; font-size: 0.9rem; color: #64748b; margin-bottom: 8px; font-weight: 500; text-transform: uppercase; }
        .value { display: block; font-size: 1.4rem; font-weight: bold; color: #0f172a; }
        .arrow { font-size: 1.8rem; font-weight: bold; flex-shrink: 0; }
        .roi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; align-items: start; }
        .roi-box { background: #f8fafc; padding: 30px; border-radius: 12px; border: 1px solid #e2e8f0; height: 100%; }
        .roi-box h4 { color: #0f172a; margin-bottom: 15px; }
        .roi-box p { margin: 8px 0; color: #475569; line-height: 1.6; }
        .roi-box.summary { background: linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%); border: 2px solid #06b6d4; }
        .roi-total { font-weight: 600; color: #06b6d4; border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 10px; }
        .big-number { font-size: 2.5rem; font-weight: bold; color: #0891b2; margin: 15px 0; }
        .highlight { color: #0891b2; font-weight: 600; }
        .cta-section { text-align: center; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 60px 40px; border-radius: 16px; color: white; }
        .cta-section h2 { color: white; }
        .cta-section p { font-size: 1.1rem; color: #cbd5e1; margin-bottom: 30px; }
        .contact-note { margin-top: -10px; margin-bottom: 28px; font-size: 1rem; color: #d5ecf2; }
        .contact-note a { color: #67e8f9; text-decoration: underline; }
        .cta-buttons { display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; }
        .btn { padding: 15px 30px; border-radius: 8px; text-decoration: none; font-weight: 600; transition: all 0.3s ease; display: inline-block; }
        .btn-primary { background: #06b6d4; color: white; }
        .btn-primary:hover { background: #0891b2; transform: translateY(-2px); }
        .btn-secondary { background: transparent; color: #06b6d4; border: 2px solid #06b6d4; }
        .btn-secondary:hover { background: #06b6d4; color: white; }
        @media (max-width: 768px) { .hero-workflow h1 { font-size: 2.2rem; } .workflow-section h2 { font-size: 1.8rem; } .solution-flow { flex-direction: column; } .flow-arrow { transform: rotate(90deg); } .challenge-grid, .screenshots-grid, .metrics-grid, .roi-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
