import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function LoanApprovalPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  return (
    <>
      <Head>
        <title>Loan Approval Automation | SynergyTechHub</title>
        <meta name="description" content="Automate mortgage and business loan approvals with AI-powered document processing" />
      </Head>

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>Loan Approval Automation</h1>
          <p>Reduce approval time from 3 weeks to 3 days with AI-powered document processing</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>87%</strong>
              <span>Time reduction</span>
            </div>
            <div className="stat">
              <strong>99.2%</strong>
              <span>Accuracy</span>
            </div>
            <div className="stat">
              <strong>€875K</strong>
              <span>Annual ROI</span>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>The Challenge</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Document Variety</h3>
              <p>Mortgage applications span 30+ document types: income statements, tax returns, bank statements, employment letters, appraisals</p>
            </div>
            <div className="challenge-card">
              <h3>Processing Bottleneck</h3>
              <p>Manual verification of 50-100 documents per application takes 3-4 weeks with email coordination between departments</p>
            </div>
            <div className="challenge-card">
              <h3>Compliance Exposure</h3>
              <p>GDPR requires audit trails for PII handling. Current spreadsheet tracking fails regulatory inspection. Risk: €20M+ penalties</p>
            </div>
            <div className="challenge-card">
              <h3>Error Rate</h3>
              <p>Manual review introduces 2-3% error rate. Missed income verification leads to bad approvals or wrongful rejections</p>
            </div>
          </div>
        </section>

        <section className="workflow-section screenshots-section">
          <h2>See It In Action</h2>
          <div className="screenshots-grid">
            <div className="screenshot-card">
              <img src="/screenshots/upload-interface.png" alt="Document upload interface" />
              <h3>1. Upload Loan Documents</h3>
              <p>Drag-and-drop mortgage applications, tax returns, pay stubs, bank statements in one batch.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/document-processing.jpg" alt="AI processing documents" />
              <h3>2. AI Classification & Extraction</h3>
              <p>AI automatically classifies 30+ document types and extracts key financial data with PII protection.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/results-dashboard.jpg" alt="Results dashboard" />
              <h3>3. Approval Dashboard</h3>
              <p>Review extracted data, risk scores, and automated approval recommendations in real-time.</p>
            </div>
          </div>
        </section>

        <section className="workflow-section solution-section">
          <h2>AI-Powered Approval Workflow</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>Document Intake</h3>
              <p>Upload mortgage application bundle</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>AI Classification</h3>
              <p>Classify 30+ document types automatically</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>Data Extraction</h3>
              <p>Extract income, assets, liabilities with PII masking</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>Approval Routing</h3>
              <p>Risk scoring + multi-level approval</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Workflow Steps</h2>
          <div className="workflow-steps">
            {[
              { title: 'Application Receipt & Validation', desc: 'Validate document completeness and format' },
              { title: 'Document Classification', desc: 'AI auto-identifies tax returns, pay stubs, bank statements, etc.' },
              { title: 'PII Masking & Extraction', desc: 'Remove sensitive data before human review (SSN, account numbers)' },
              { title: 'Cross-Document Verification', desc: 'Verify income consistency across documents, detect fraud patterns' },
              { title: 'Automated Risk Scoring', desc: 'ML model calculates DTI, LTV, credit profile. Auto-approve low-risk.' },
              { title: 'Approval Routing', desc: 'Medium-risk to loan officer, high-risk to manager' },
              { title: 'Decision Communication', desc: 'Send approval/denial with full audit trail' }
            ].map((step, i) => (
              <div
                key={i}
                className="step-accordion"
                onClick={() => setExpandedSection(expandedSection === `step${i}` ? null : `step${i}`)}
              >
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workflow-section metrics-section">
          <h2>Business Impact</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <h3>Decision Time</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">21 days</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">3 days</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Productivity</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">8 apps/day</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">45 apps/day</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Error Rate</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">2.3%</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">0.1%</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Compliance</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">Manual</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">100% Audit</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="workflow-section roi-section">
          <h2>Annual ROI</h2>
          <div className="roi-grid">
            <div className="roi-box">
              <h4>Operational Savings</h4>
              <p>6 FTE @ €60k = €360k</p>
              <p>Reduced rework = €60k</p>
              <p>Compliance automation = €25k</p>
              <p className="roi-total">€445,000</p>
            </div>
            <div className="roi-box">
              <h4>Revenue Impact</h4>
              <p>15% conversion increase = €180k</p>
              <p>Risk reduction = €250k</p>
              <p className="roi-total">€430,000</p>
            </div>
            <div className="roi-box summary">
              <h4>Annual Benefit</h4>
              <p className="big-number">€875,000</p>
              <p>Platform cost: €120k</p>
              <p className="highlight">Year 1 ROI: 630%</p>
              <p>Payback: 1.6 months</p>
            </div>
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Ready to Transform Loan Approval?</h2>
          <p>Schedule a 30-minute technical intake to review your process</p>
          <div className="cta-buttons">
            <a href="mailto:info@synergytechhub.com" className="btn btn-primary">info@synergytechhub.com</a>
            <a href="/architecture" className="btn btn-secondary">View Architecture</a>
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
        .solution-section { background: linear-gradient(135deg, #fff7ed 0%, #ecfdf5 100%); padding: 40px; border-radius: 16px; }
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
        .roi-box.summary { background: linear-gradient(135deg, #fef3c7 0%, #fef08a 100%); border: 2px solid #fbbf24; }
        .roi-total { font-weight: 600; color: #f97316; border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 10px; }
        .big-number { font-size: 2.5rem; font-weight: bold; color: #b45309; margin: 15px 0; }
        .highlight { color: #b45309; font-weight: 600; }
        .cta-section { text-align: center; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 60px 40px; border-radius: 16px; color: white; }
        .cta-section h2 { color: white; }
        .cta-section p { font-size: 1.1rem; color: #cbd5e1; margin-bottom: 30px; }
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
