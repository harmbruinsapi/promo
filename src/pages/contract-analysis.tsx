import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function ContractAnalysisPage() {
  return (
    <>
      <Head>
        <title>Contract Analysis & Review | SynergyTechHub</title>
        <meta name="description" content="AI-powered legal contract analysis and risk detection" />
      </Head>

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>Legal Contract Analysis</h1>
          <p>Automated contract review, risk identification, and compliance verification for law firms</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>89%</strong>
              <span>Review time reduction</span>
            </div>
            <div className="stat">
              <strong>4 hours</strong>
              <span>Per contract (vs 40 hours)</span>
            </div>
            <div className="stat">
              <strong>€520K</strong>
              <span>Annual billing gain</span>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>The Challenge</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Manual Contract Review</h3>
              <p>Junior associates spend 40+ hours reviewing contracts for risks, missing clauses, and compliance issues</p>
            </div>
            <div className="challenge-card">
              <h3>Hidden Risk Detection</h3>
              <p>Easy to miss unfavorable terms, missing insurance clauses, unusual liability limitations, or regulatory gaps</p>
            </div>
            <div className="challenge-card">
              <h3>Due Diligence Bottleneck</h3>
              <p>M&A transactions require reviewing hundreds of contracts. Manual review delays transactions by weeks</p>
            </div>
            <div className="challenge-card">
              <h3>Client Satisfaction</h3>
              <p>Lengthy review periods and high legal fees frustrate clients. Competitive pressure to provide faster analysis</p>
            </div>
          </div>
        </section>

        <section className="workflow-section screenshots-section">
          <h2>See It In Action</h2>
          <div className="screenshots-grid">
            <div className="screenshot-card">
              <img src="/screenshots/upload-interface.png" alt="Document upload interface" />
              <h3>1. Upload Legal Contracts</h3>
              <p>Upload contracts, NDAs, vendor agreements in any format. Handles multi-page and scanned documents.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/document-processing.jpg" alt="AI processing documents" />
              <h3>2. Clause Extraction & Risk Analysis</h3>
              <p>AI identifies key clauses, obligations, deadlines, and flags high-risk terms automatically.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/results-dashboard.jpg" alt="Results dashboard" />
              <h3>3. Contract Review Dashboard</h3>
              <p>View extracted clauses, risk assessment, and comparison against standard terms side-by-side.</p>
            </div>
          </div>
        </section>

        <section className="workflow-section solution-section">
          <h2>AI-Powered Contract Intelligence</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>Document Upload</h3>
              <p>Upload contract in PDF or Word format</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>Clause Extraction</h3>
              <p>AI identifies and categorizes all clauses</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>Risk Assessment</h3>
              <p>Flag missing clauses and unusual terms</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>Attorney Review</h3>
              <p>Detailed recommendations for partner review</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Workflow Process</h2>
          <div className="workflow-steps">
            {[
              { title: 'Contract Document Upload', desc: 'Client or associate uploads contract PDF or Word document. System automatically detects contract type (NDA, SPA, Employment, Service Agreement, etc.)' },
              { title: 'Document OCR & Parsing', desc: 'AI extracts text from all pages. Handles scanned documents, images, and poor quality PDFs' },
              { title: 'Clause Extraction & Categorization', desc: 'AI identifies standard clauses: limitation of liability, indemnification, IP ownership, termination, dispute resolution, etc.' },
              { title: 'Risk Flag & Anomaly Detection', desc: 'Identifies missing standard clauses, unusual terms, aggressive limitations, missing insurance requirements' },
              { title: 'Compliance Verification', desc: 'Checks alignment with regulatory requirements (GDPR, CCPA, industry-specific regulations)' },
              { title: 'Comparative Analysis', desc: 'Compares terms to standard templates and firm historical contracts. Shows variations' },
              { title: 'Attorney Review Dashboard', desc: 'Present findings with highlighted sections, risk ratings, and negotiation recommendations' }
            ].map((step, i) => (
              <div key={i} className="step-accordion">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workflow-section metrics-section">
          <h2>Performance Metrics</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <h3>Review Time Per Contract</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">40 hours</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">4 hours</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Contracts Reviewed/Month</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">20 contracts</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">150 contracts</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Risk Detection Rate</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">Inconsistent</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">94% catch rate</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Client Delivery Time</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">10-15 days</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">1-2 days</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="workflow-section roi-section">
          <h2>Annual ROI Calculation</h2>
          <div className="roi-grid">
            <div className="roi-box">
              <h4>Time Savings</h4>
              <p>3 junior associates @ €65k = €195k</p>
              <p>Reduced partner review time = €140k</p>
              <p>Faster M&A due diligence = €85k</p>
              <p className="roi-total">€420,000</p>
            </div>
            <div className="roi-box">
              <h4>Revenue Generation</h4>
              <p>150 more contracts reviewed = €75k fees</p>
              <p>Faster client delivery = €25k retention</p>
              <p>Competitive advantage leads = €20k</p>
              <p className="roi-total">€120,000</p>
            </div>
            <div className="roi-box summary">
              <h4>Annual Benefit</h4>
              <p className="big-number">€540,000</p>
              <p>Platform cost: €60k</p>
              <p className="highlight">Year 1 ROI: 800%</p>
              <p>Payback: 1.3 months</p>
            </div>
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Accelerate Contract Review</h2>
          <p>See how AI can transform your legal practice</p>
          <div className="cta-buttons">
            <a href="mailto:info@synergytechhub.com" className="btn btn-primary">info@synergytechhub.com</a>
            <a href="/architecture" className="btn btn-secondary">View Technical Details</a>
          </div>
        </section>
      </div>

      <style jsx>{`
        .workflow-container { max-width: 1200px; margin: 0 auto; padding: 20px; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        .nav-top { margin-bottom: 40px; }
        .nav-top a { color: #8b5cf6; text-decoration: none; font-weight: 500; }
        .hero-workflow { text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; color: white; margin-bottom: 60px; }
        .hero-workflow h1 { font-size: 3.5rem; margin-bottom: 20px; font-weight: 800; }
        .hero-workflow p { font-size: 1.3rem; color: #cbd5e1; margin-bottom: 40px; }
        .hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-top: 40px; max-width: 600px; margin-left: auto; margin-right: auto; }
        .stat { background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.2); }
        .stat strong { display: block; font-size: 2rem; color: #8b5cf6; margin-bottom: 5px; }
        .stat span { display: block; color: #cbd5e1; font-size: 0.9rem; }
        .workflow-section { margin-bottom: 80px; }
        .workflow-section h2 { font-size: 2.5rem; margin-bottom: 40px; color: #0f172a; text-align: center; }
        .challenge-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .challenge-card { background: #f1f5f9; padding: 30px; border-radius: 12px; border-left: 4px solid #ef4444; height: 100%; display: flex; flex-direction: column; }
        .challenge-card h3 { font-size: 1.2rem; margin-bottom: 12px; color: #0f172a; }
        .challenge-card p { color: #475569; line-height: 1.6; margin: 0; flex-grow: 1; }
        .solution-section { background: linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%); padding: 40px; border-radius: 16px; }
        .solution-flow { display: flex; align-items: center; gap: 15px; flex-wrap: wrap; justify-content: center; }
        .flow-step { background: white; padding: 20px; border-radius: 12px; text-align: center; flex: 1; min-width: 180px; max-width: 250px; border: 2px solid #8b5cf6; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .step-number { background: #8b5cf6; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin: 0 auto 12px; }
        .flow-step h3 { font-size: 1.1rem; margin-bottom: 8px; color: #0f172a; }
        .flow-step p { font-size: 0.9rem; color: #475569; margin: 0; line-height: 1.4; }
        .flow-arrow { font-size: 2rem; font-weight: bold; color: #8b5cf6; }
        .workflow-steps { display: grid; gap: 15px; }
        .step-accordion { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.3s ease; }
        .step-accordion:hover { background: #f1f5f9; border-color: #8b5cf6; box-shadow: 0 4px 12px rgba(139,92,246,0.1); }
        .step-accordion h3 { margin: 0 0 10px 0; color: #0f172a; font-size: 1.1rem; }
        .step-accordion p { margin: 0; color: #475569; }
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }
        .metric-card { background: white; padding: 30px; border-radius: 12px; display: flex; flex-direction: column; border: 2px solid #8b5cf6; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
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
        .roi-box.summary { background: linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%); border: 2px solid #8b5cf6; }
        .roi-total { font-weight: 600; color: #8b5cf6; border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 10px; }
        .big-number { font-size: 2.5rem; font-weight: bold; color: #7c3aed; margin: 15px 0; }
        .highlight { color: #7c3aed; font-weight: 600; }
        .cta-section { text-align: center; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 60px 40px; border-radius: 16px; color: white; }
        .cta-section h2 { color: white; }
        .cta-section p { font-size: 1.1rem; color: #cbd5e1; margin-bottom: 30px; }
        .cta-buttons { display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; }
        .btn { padding: 15px 30px; border-radius: 8px; text-decoration: none; font-weight: 600; transition: all 0.3s ease; display: inline-block; }
        .btn-primary { background: #8b5cf6; color: white; }
        .btn-primary:hover { background: #7c3aed; transform: translateY(-2px); }
        .btn-secondary { background: transparent; color: #8b5cf6; border: 2px solid #8b5cf6; }
        .btn-secondary:hover { background: #8b5cf6; color: white; }
        @media (max-width: 768px) { .hero-workflow h1 { font-size: 2.2rem; } .workflow-section h2 { font-size: 1.8rem; } .solution-flow { flex-direction: column; } .flow-arrow { transform: rotate(90deg); } .challenge-grid, .screenshots-grid, .metrics-grid, .roi-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
