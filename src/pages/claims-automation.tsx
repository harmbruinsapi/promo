import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function ClaimsProcessingPage() {
  return (
    <>
      <Head>
        <title>Claims Processing Automation | SynergyTechHub</title>
        <meta name="description" content="AI-powered insurance claims processing and validation" />
      </Head>

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>Claims Processing Automation</h1>
          <p>End-to-end insurance claim validation, document verification, and automated approvals</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>78%</strong>
              <span>Process time reduction</span>
            </div>
            <div className="stat">
              <strong>5 days</strong>
              <span>To approval (vs 21 days)</span>
            </div>
            <div className="stat">
              <strong>€580K</strong>
              <span>Annual savings</span>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>The Challenge</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Manual Document Review</h3>
              <p>Claim adjusters spend 6-8 hours reviewing policy documents, claim forms, medical records, receipts, photos to verify eligibility</p>
            </div>
            <div className="challenge-card">
              <h3>Complex Validation Logic</h3>
              <p>Verify coverage dates, policy limits, exclusions, deductibles, pre-authorization requirements. High error rates on complex cases</p>
            </div>
            <div className="challenge-card">
              <h3>Document Inconsistencies</h3>
              <p>Claim amounts must match across invoice, receipt, and supporting documentation. Manual cross-checking is time-consuming</p>
            </div>
            <div className="challenge-card">
              <h3>Fraud Detection</h3>
              <p>Manual review cannot detect sophisticated fraud patterns. 3-5% of claims have suspicious elements requiring investigation</p>
            </div>
          </div>
        </section>

        <section className="workflow-section screenshots-section">
          <h2>See It In Action</h2>
          <div className="screenshots-grid">
            <div className="screenshot-card">
              <img src="/screenshots/upload-interface.png" alt="Document upload interface" />
              <h3>1. Submit Claim Documents</h3>
              <p>Upload claim forms, policy documents, medical bills, repair estimates in multiple formats.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/document-processing.jpg" alt="AI processing documents" />
              <h3>2. Intelligent Fraud Detection</h3>
              <p>AI extracts claim data, validates against policy, flags suspicious patterns and anomalies.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/results-dashboard.jpg" alt="Results dashboard" />
              <h3>3. Claims Review Dashboard</h3>
              <p>View claim status, approval recommendations, and fraud risk scores with detailed breakdowns.</p>
            </div>
          </div>
        </section>

        <section className="workflow-section solution-section">
          <h2>AI-Powered Claims Validation</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>Document Intake</h3>
              <p>Upload claim form, policy, supporting documents</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>Data Extraction</h3>
              <p>OCR extracts policy numbers, claim amounts, dates</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>Eligibility Check</h3>
              <p>Verify coverage, limits, and exclusions automatically</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>Intelligent Approval</h3>
              <p>Auto-approve low-risk claims, route complex ones to adjusters</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Workflow Process</h2>
          <div className="workflow-steps">
            {[
              { title: 'Claim Submission Reception', desc: 'Customer or broker uploads claim form along with supporting documentation (invoices, receipts, medical records, photos)' },
              { title: 'Document OCR & Extraction', desc: 'AI reads and extracts claim amount, service date, provider information, policy number from all documents' },
              { title: 'Policy Eligibility Verification', desc: 'Validate coverage dates, policy type, claim amount against policy limits and deductibles' },
              { title: 'Cross-Document Consistency Check', desc: 'Verify claim amounts match across invoice, receipt, and claim form. Flag discrepancies' },
              { title: 'Fraud Risk Assessment', desc: 'Analyze claim patterns, amounts, provider history against known fraud indicators' },
              { title: 'Auto-Approval Decision', desc: 'Low-risk, straightforward claims auto-approved. Complex cases routed to senior adjusters' },
              { title: 'Customer Communication', desc: 'Automatic approval notifications via email/SMS. Pending claims show estimated timeline' }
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
                  <span className="value">21 days</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">5 days</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Claims Per FTE</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">8 claims/day</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">35 claims/day</span>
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
                  <span className="value">67% auto</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Customer Satisfaction</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">6.2/10</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">8.7/10</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="workflow-section roi-section">
          <h2>Annual ROI Calculation</h2>
          <div className="roi-grid">
            <div className="roi-box">
              <h4>Labor Cost Reduction</h4>
              <p>3 FTE claim adjusters @ €55k = €165k</p>
              <p>Reduced manual review hours = €140k</p>
              <p>Fraud investigation savings = €95k</p>
              <p className="roi-total">€400,000</p>
            </div>
            <div className="roi-box">
              <h4>Business Impact</h4>
              <p>Faster approvals (fewer appeals) = €120k</p>
              <p>Reduced fraud losses (2% reduction) = €85k</p>
              <p>Customer retention improvement = €75k</p>
              <p className="roi-total">€280,000</p>
            </div>
            <div className="roi-box summary">
              <h4>Annual Benefit</h4>
              <p className="big-number">€680,000</p>
              <p>Platform cost: €85k</p>
              <p className="highlight">Year 1 ROI: 700%</p>
              <p>Payback: 1.5 months</p>
            </div>
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Accelerate Your Claims Processing</h2>
          <p>See how AI can streamline your entire claims lifecycle</p>
          <div className="cta-buttons">
            <a href="mailto:info@synergytechhub.com" className="btn btn-primary">info@synergytechhub.com</a>
            <a href="/architecture" className="btn btn-secondary">View Technical Details</a>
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
        .stat strong { display: block; font-size: 2rem; color: #f59e0b; margin-bottom: 5px; }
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
