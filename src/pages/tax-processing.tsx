import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function TaxProcessingPage() {
  return (
    <>
      <Head>
        <title>Tax Document Processing | SynergyTechHub</title>
        <meta name="description" content="AI-powered tax document processing and compliance verification" />
      </Head>

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>Tax Document Processing</h1>
          <p>Automated tax document extraction and compliance verification for government agencies</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>95%</strong>
              <span>Accuracy rate</span>
            </div>
            <div className="stat">
              <strong>30 sec</strong>
              <span>Per return</span>
            </div>
            <div className="stat">
              <strong>€650K</strong>
              <span>Annual savings</span>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>The Challenge</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Manual Return Processing</h3>
              <p>Tax agency staff manually verify items in submitted tax returns, checking calculations, deductions, and supporting documents</p>
            </div>
            <div className="challenge-card">
              <h3>Document Reconciliation</h3>
              <p>Submitted forms must match supporting documents (invoices, receipts, payroll records). Manual matching is tedious and error-prone</p>
            </div>
            <div className="challenge-card">
              <h3>Compliance Verification</h3>
              <p>Complex rules for deductions, credits, exemptions. Must validate against regulatory requirements and previous filings</p>
            </div>
            <div className="challenge-card">
              <h3>Audit Workload</h3>
              <p>High volume of returns requires extensive manual audit prep. Difficult to prioritize high-risk returns for investigation</p>
            </div>
          </div>
        </section>
        <section className="workflow-section screenshots-section">
          <h2>See It In Action</h2>
          <div className="screenshots-grid">
            <div className="screenshot-card">
              <img src="/screenshots/upload-interface.png" alt="Document upload interface" />
              <h3>1. Submit Tax Returns</h3>
              <p>Citizens upload W-2s, 1099s, receipts. Batch upload supported for accountants and agencies.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/document-processing.jpg" alt="AI processing documents" />
              <h3>2. Automated Data Extraction</h3>
              <p>AI extracts income, deductions, credits from all tax forms with 95%+ accuracy validation.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/results-dashboard.jpg" alt="Results dashboard" />
              <h3>3. Tax Review Dashboard</h3>
              <p>Review extracted data, auto-calculated totals, and audit flags before final submission.</p>
            </div>
          </div>
        </section>
        <section className="workflow-section solution-section">
          <h2>AI-Powered Tax Processing</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>Document Intake</h3>
              <p>Receive tax returns and supporting documents</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>Data Extraction</h3>
              <p>OCR extracts all financial data from forms</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>Compliance Check</h3>
              <p>Verify tax rules and calculation accuracy</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>Risk Ranking</h3>
              <p>Auto-approve low-risk, flag high-risk for audit</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Workflow Process</h2>
          <div className="workflow-steps">
            {[
              { title: 'Tax Return Receipt', desc: 'Citizen or professional submits tax return form with supporting documentation (W2s, 1099s, receipts, invoices)' },
              { title: 'Form OCR Extraction', desc: 'AI reads and extracts income, deductions, credits, exemptions from all form pages' },
              { title: 'Supporting Document Verification', desc: 'Extract data from W2s, 1099s, receipts. Cross-verify against reported amounts in return' },
              { title: 'Calculation Validation', desc: 'Verify all math is correct. Check tax bracket application, credit calculations' },
              { title: 'Compliance Rule Check', desc: 'Validate deductions are permissible, exemptions are valid, amounts within regulatory limits' },
              { title: 'Risk Score Assignment', desc: 'ML model scores return based on flags, anomalies, mismatch patterns. Low/medium/high risk' },
              { title: 'Processing Decision', desc: 'Low-risk returns auto-approved immediately. Medium/high routed to auditor for review' }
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
              <h3>Processing Time</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">15 minutes</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">30 seconds</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Returns/Day Per Staff</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">12 returns</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">800 returns</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Accuracy Rate</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">91%</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">95%</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Auto-Approval Rate</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">Manual only</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">73%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="workflow-section roi-section">
          <h2>Annual ROI Calculation</h2>
          <div className="roi-grid">
            <div className="roi-box">
              <h4>Labor Savings</h4>
              <p>6 FTE tax processors @ €45k = €270k</p>
              <p>Reduced audit prep time = €140k</p>
              <p>Eliminated manual errors = €95k</p>
              <p className="roi-total">€505,000</p>
            </div>
            <div className="roi-box">
              <h4>Compliance Gains</h4>
              <p>Improved accuracy (4% better) = €85k</p>
              <p>Higher fraud detection = €75k</p>
              <p>Faster refund processing = €45k</p>
              <p className="roi-total">€205,000</p>
            </div>
            <div className="roi-box summary">
              <h4>Annual Benefit</h4>
              <p className="big-number">€710,000</p>
              <p>Platform cost: €60k</p>
              <p className="highlight">Year 1 ROI: 1050%</p>
              <p>Payback: 1.0 month</p>
            </div>
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Modernize Tax Processing</h2>
          <p>See how AI can streamline government tax operations</p>
          <div className="cta-buttons">
            <a href="mailto:info@synergytechhub.com" className="btn btn-primary">info@synergytechhub.com</a>
            <a href="/architecture" className="btn btn-secondary">View Technical Details</a>
          </div>
        </section>
      </div>

      <style jsx>{`
        .workflow-container { max-width: 1200px; margin: 0 auto; padding: 20px; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        .nav-top { margin-bottom: 40px; }
        .nav-top a { color: #ec4899; text-decoration: none; font-weight: 500; }
        .hero-workflow { text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; color: white; margin-bottom: 60px; }
        .hero-workflow h1 { font-size: 3.5rem; margin-bottom: 20px; font-weight: 800; }
        .hero-workflow p { font-size: 1.3rem; color: #cbd5e1; margin-bottom: 40px; }
        .hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-top: 40px; max-width: 600px; margin-left: auto; margin-right: auto; }
        .stat { background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.2); }
        .stat strong { display: block; font-size: 2rem; color: #ec4899; margin-bottom: 5px; }
        .stat span { display: block; color: #cbd5e1; font-size: 0.9rem; }
        .workflow-section { margin-bottom: 80px; }
        .workflow-section h2 { font-size: 2.5rem; margin-bottom: 40px; color: #0f172a; text-align: center; }
        .challenge-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .challenge-card { background: #f1f5f9; padding: 30px; border-radius: 12px; border-left: 4px solid #ef4444; height: 100%; display: flex; flex-direction: column; }
        .challenge-card h3 { font-size: 1.2rem; margin-bottom: 12px; color: #0f172a; }
        .challenge-card p { color: #475569; line-height: 1.6; margin: 0; flex-grow: 1; }
        .solution-section { background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%); padding: 40px; border-radius: 16px; }
        .solution-flow { display: flex; align-items: center; gap: 15px; flex-wrap: wrap; justify-content: center; }
        .flow-step { background: white; padding: 20px; border-radius: 12px; text-align: center; flex: 1; min-width: 180px; max-width: 250px; border: 2px solid #ec4899; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .step-number { background: #ec4899; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin: 0 auto 12px; }
        .flow-step h3 { font-size: 1.1rem; margin-bottom: 8px; color: #0f172a; }
        .flow-step p { font-size: 0.9rem; color: #475569; margin: 0; line-height: 1.4; }
        .flow-arrow { font-size: 2rem; font-weight: bold; color: #ec4899; }
        .workflow-steps { display: grid; gap: 15px; }
        .step-accordion { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.3s ease; }
        .step-accordion:hover { background: #f1f5f9; border-color: #ec4899; box-shadow: 0 4px 12px rgba(236,72,153,0.1); }
        .step-accordion h3 { margin: 0 0 10px 0; color: #0f172a; font-size: 1.1rem; }
        .step-accordion p { margin: 0; color: #475569; }
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }
        .metric-card { background: white; padding: 30px; border-radius: 12px; display: flex; flex-direction: column; border: 2px solid #ec4899; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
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
        .roi-box.summary { background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%); border: 2px solid #ec4899; }
        .roi-total { font-weight: 600; color: #ec4899; border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 10px; }
        .big-number { font-size: 2.5rem; font-weight: bold; color: #be185d; margin: 15px 0; }
        .highlight { color: #be185d; font-weight: 600; }
        .cta-section { text-align: center; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 60px 40px; border-radius: 16px; color: white; }
        .cta-section h2 { color: white; }
        .cta-section p { font-size: 1.1rem; color: #cbd5e1; margin-bottom: 30px; }
        .cta-buttons { display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; }
        .btn { padding: 15px 30px; border-radius: 8px; text-decoration: none; font-weight: 600; transition: all 0.3s ease; display: inline-block; }
        .btn-primary { background: #ec4899; color: white; }
        .btn-primary:hover { background: #be185d; transform: translateY(-2px); }
        .btn-secondary { background: transparent; color: #ec4899; border: 2px solid #ec4899; }
        .btn-secondary:hover { background: #ec4899; color: white; }
        @media (max-width: 768px) { .hero-workflow h1 { font-size: 2.2rem; } .workflow-section h2 { font-size: 1.8rem; } .solution-flow { flex-direction: column; } .flow-arrow { transform: rotate(90deg); } .challenge-grid, .screenshots-grid, .metrics-grid, .roi-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
