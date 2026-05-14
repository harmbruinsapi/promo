import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function MedicalDocumentsPage() {
  return (
    <>
      <Head>
        <title>Medical Document Digitization | Zayvon</title>
        <meta name="description" content="AI-powered medical document digitization and extraction" />
      </Head>

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>Medical Document Digitization</h1>
          <p>Structured extraction of medical records with review gates, traceable edits, and controlled publication to care systems.</p>
        </section>

        <section className="workflow-section">
          <h2>The Challenge</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Backlog of Paper Records</h3>
              <p>Healthcare systems have massive archives of paper patient records, test results, discharge summaries, and correspondence</p>
            </div>
            <div className="challenge-card">
              <h3>Manual Data Entry</h3>
              <p>Medical records staff manually type content into EMR systems. Time-consuming and prone to transcription errors</p>
            </div>
            <div className="challenge-card">
              <h3>Handwritten Content</h3>
              <p>Physicians' handwritten notes difficult to parse. Varying handwriting styles, medical abbreviations, unclear scans</p>
            </div>
            <div className="challenge-card">
              <h3>Patient Access Delays</h3>
              <p>Patients cannot access digital records until manually processed. Impacts care continuity and patient satisfaction</p>
            </div>
          </div>
        </section>
        <section className="workflow-section solution-section">
          <h2>AI-Powered Medical Record Digitization</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>Document Scan</h3>
              <p>Bulk scan paper records at 200-300 DPI</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>AI Recognition</h3>
              <p>OCR + handwriting recognition extracts text</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>Medical Parsing</h3>
              <p>Extract diagnoses, medications, allergies, vitals</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>EMR Integration</h3>
              <p>Auto-populate patient EHR records in healthcare system</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Why It Is Safe</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Human Approval Before Publish</h3>
              <p>Records stay in review status until an authorized operator approves the final values.</p>
            </div>
            <div className="challenge-card">
              <h3>Traceable Changes</h3>
              <p>Every field correction and decision can be logged and reviewed for operational audit.</p>
            </div>
            <div className="challenge-card">
              <h3>Template-Controlled Extraction</h3>
              <p>Only configured regions and fields are processed, reducing uncontrolled output risk.</p>
            </div>
            <div className="challenge-card">
              <h3>Role-Based Access</h3>
              <p>Access to document review and publication is restricted to assigned operational roles.</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Workflow Process</h2>
          <div className="workflow-steps">
            {[
              { title: 'Paper Document Intake', desc: 'Medical records staff organize and batch paper documents by patient. High-speed scanner uploads batch of 100+ documents' },
              { title: 'Document Quality Assessment', desc: 'AI analyzes scan quality, detects skewed pages or poor contrast. Flags for re-scanning if needed' },
              { title: 'Text Extraction via OCR', desc: 'Optical character recognition converts printed and handwritten text to digital format' },
              { title: 'Medical Entity Recognition', desc: 'AI identifies clinical concepts: diagnoses (ICD), medications (RxNorm), procedures, lab values, allergies' },
              { title: 'Data Normalization', desc: 'Convert abbreviations and synonyms to standardized medical terminology' },
              { title: 'EMR Record Population', desc: 'Auto-populate extracted data into appropriate EHR fields. Human review for confidence scores below threshold' },
              { title: 'Patient Access Provision', desc: 'Digitized records immediately available to patient via patient portal' }
            ].map((step, i) => (
              <div key={i} className="step-accordion">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Digitize Your Medical Records</h2>
          <p>Discuss your real workflow, validation steps, and safety requirements with our team.</p>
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
        .nav-top a { color: #f97316; text-decoration: none; font-weight: 500; }
        .hero-workflow { text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; color: white; margin-bottom: 60px; }
        .hero-workflow h1 { font-size: 3.5rem; margin-bottom: 20px; font-weight: 800; }
        .hero-workflow p { font-size: 1.3rem; color: #cbd5e1; margin-bottom: 40px; }
        .hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-top: 40px; max-width: 600px; margin-left: auto; margin-right: auto; }
        .stat { background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.2); }
        .stat strong { display: block; font-size: 2rem; color: #f97316; margin-bottom: 5px; }
        .stat span { display: block; color: #cbd5e1; font-size: 0.9rem; }
        .workflow-section { margin-bottom: 80px; }
        .workflow-section h2 { font-size: 2.5rem; margin-bottom: 40px; color: #0f172a; text-align: center; }
        .challenge-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .challenge-card { background: #f1f5f9; padding: 30px; border-radius: 12px; border-left: 4px solid #ef4444; height: 100%; display: flex; flex-direction: column; }
        .challenge-card h3 { font-size: 1.2rem; margin-bottom: 12px; color: #0f172a; }
        .challenge-card p { color: #475569; line-height: 1.6; margin: 0; flex-grow: 1; }
        .solution-section { background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%); padding: 40px; border-radius: 16px; }
        .solution-flow { display: flex; align-items: center; gap: 15px; flex-wrap: wrap; justify-content: center; }
        .flow-step { background: white; padding: 20px; border-radius: 12px; text-align: center; flex: 1; min-width: 180px; max-width: 250px; border: 2px solid #f97316; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .step-number { background: #f97316; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin: 0 auto 12px; }
        .flow-step h3 { font-size: 1.1rem; margin-bottom: 8px; color: #0f172a; }
        .flow-step p { font-size: 0.9rem; color: #475569; margin: 0; line-height: 1.4; }
        .flow-arrow { font-size: 2rem; font-weight: bold; color: #f97316; }
        .workflow-steps { display: grid; gap: 15px; }
        .step-accordion { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.3s ease; }
        .step-accordion:hover { background: #f1f5f9; border-color: #f97316; box-shadow: 0 4px 12px rgba(249,115,22,0.12); }
        .step-accordion h3 { margin: 0 0 10px 0; color: #0f172a; font-size: 1.1rem; }
        .step-accordion p { margin: 0; color: #475569; }
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }
        .metric-card { background: white; padding: 30px; border-radius: 12px; display: flex; flex-direction: column; border: 2px solid #f97316; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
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
        .roi-box.summary { background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%); border: 2px solid #f97316; }
        .roi-total { font-weight: 600; color: #f97316; border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 10px; }
        .big-number { font-size: 2.5rem; font-weight: bold; color: #c2410c; margin: 15px 0; }
        .highlight { color: #c2410c; font-weight: 600; }
        .cta-section { text-align: center; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 60px 40px; border-radius: 16px; color: white; }
        .cta-section h2 { color: white; }
        .cta-section p { font-size: 1.1rem; color: #cbd5e1; margin-bottom: 30px; }
        .contact-note { margin-top: -10px; margin-bottom: 28px; font-size: 1rem; color: #d7e4f3; }
        .contact-note a { color: #6ee7b7; text-decoration: underline; }
        .cta-buttons { display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; }
        .btn { padding: 15px 30px; border-radius: 8px; text-decoration: none; font-weight: 600; transition: all 0.3s ease; display: inline-block; }
        .btn-primary { background: #f97316; color: white; }
        .btn-primary:hover { background: #c2410c; transform: translateY(-2px); }
        .btn-secondary { background: transparent; color: #f97316; border: 2px solid #f97316; }
        .btn-secondary:hover { background: #f97316; color: white; }
        @media (max-width: 768px) { .hero-workflow h1 { font-size: 2.2rem; } .workflow-section h2 { font-size: 1.8rem; } .solution-flow { flex-direction: column; } .flow-arrow { transform: rotate(90deg); } .challenge-grid, .screenshots-grid, .metrics-grid, .roi-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
