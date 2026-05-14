import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function ReviewModerationPage() {
  return (
    <>
      <Head>
        <title>Review Moderation & Content Safety | SynergyTechHub</title>
        <meta name="description" content="AI-powered review moderation and content safety for travel and e-commerce" />
      </Head>

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>Review Moderation & Content Safety</h1>
          <p>Automated multilingual review moderation and content policy enforcement</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>96%</strong>
              <span>Policy violation detection</span>
            </div>
            <div className="stat">
              <strong>2 sec</strong>
              <span>Per review</span>
            </div>
            <div className="stat">
              <strong>€410K</strong>
              <span>Annual savings</span>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>The Challenge</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>High Volume of Reviews</h3>
              <p>Travel and e-commerce platforms receive thousands of reviews daily across multiple languages and locales</p>
            </div>
            <div className="challenge-card">
              <h3>Policy Violation Detection</h3>
              <p>Manual moderation cannot catch hate speech, profanity, false claims, external URLs, contact info in 20+ languages</p>
            </div>
            <div className="challenge-card">
              <h3>Toxic Content Management</h3>
              <p>Spam, fraudulent reviews, offensive language damage user experience and platform reputation</p>
            </div>
            <div className="challenge-card">
              <h3>Moderation Staff Burden</h3>
              <p>Reviewing inappropriate content has significant emotional toll on content moderators. High burnout rate</p>
            </div>
          </div>
        </section>

        <section className="workflow-section screenshots-section">
          <h2>See It In Action</h2>
          <div className="screenshots-grid">
            <div className="screenshot-card">
              <img src="/screenshots/upload-interface.png" alt="Document upload interface" />
              <h3>1. Review Submission Stream</h3>
              <p>Real-time feed of user reviews, comments, and ratings from your e-commerce platform.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/document-processing.jpg" alt="AI processing documents" />
              <h3>2. AI Violation Detection</h3>
              <p>AI analyzes sentiment, detects spam, profanity, fake reviews, and policy violations instantly.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/results-dashboard.jpg" alt="Results dashboard" />
              <h3>3. Moderation Dashboard</h3>
              <p>Review flagged content, confidence scores, and approve/reject decisions with bulk actions.</p>
            </div>
          </div>
        </section>

        <section className="workflow-section solution-section">
          <h2>AI-Powered Content Moderation</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>Review Submission</h3>
              <p>User submits review in any language</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>Language Detection</h3>
              <p>AI identifies language and translates to English</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>Policy Analysis</h3>
              <p>Check for hate speech, spam, contact info, external links</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>Automatic Decision</h3>
              <p>Approve, flag for review, or reject with reason</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Workflow Process</h2>
          <div className="workflow-steps">
            {[
              { title: 'User Review Submission', desc: 'Traveler or customer submits review and rating on booking/product page. Can include title, text, photos' },
              { title: 'Language Identification & Translation', desc: 'AI detects source language (40+ supported). Translates to English for processing while preserving original' },
              { title: 'Toxicity Detection', desc: 'NLP model identifies hate speech, profanity, slurs, discriminatory language in any language' },
              { title: 'Spam & Fraud Detection', desc: 'Flag suspicious patterns: new accounts reviewing competitor properties, contact info, external URLs' },
              { title: 'Sentiment & Authenticity Check', desc: 'Verify review sentiment aligns with rating. Detect fake or competitor reviews based on patterns' },
              { title: 'Policy Violation Determination', desc: 'Final decision: Auto-approve safe reviews, flag borderline for human review, reject clear violations' },
              { title: 'User Feedback & Appeals', desc: 'If rejected, show user specific policy violation. Allow appeals for human review' }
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
              <h3>Moderation Time</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">3 minutes</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">2 seconds</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Reviews/Day Per Moderator</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">200 reviews</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">5000+ reviews</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Violation Detection Rate</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">72%</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">96%</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Multilingual Coverage</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">5 languages</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">40+ languages</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="workflow-section roi-section">
          <h2>Annual ROI Calculation</h2>
          <div className="roi-grid">
            <div className="roi-box">
              <h4>Moderation Cost Savings</h4>
              <p>8 FTE moderators @ €35k = €280k</p>
              <p>Reduced team burnout/turnover = €75k</p>
              <p>Eliminated outsourcing costs = €45k</p>
              <p className="roi-total">€400,000</p>
            </div>
            <div className="roi-box">
              <h4>Business Impact</h4>
              <p>Faster review publication = €35k engagement</p>
              <p>Improved user trust = €25k retention</p>
              <p>Better platform reputation = €15k brand value</p>
              <p className="roi-total">€75,000</p>
            </div>
            <div className="roi-box summary">
              <h4>Annual Benefit</h4>
              <p className="big-number">€475,000</p>
              <p>Platform cost: €40k</p>
              <p className="highlight">Year 1 ROI: 1090%</p>
              <p>Payback: 1.0 month</p>
            </div>
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Automate Your Content Moderation</h2>
          <p>See how AI can scale your review management safely</p>
          <div className="cta-buttons">
            <a href="mailto:info@synergytechhub.com" className="btn btn-primary">info@synergytechhub.com</a>
            <a href="/architecture" className="btn btn-secondary">View Technical Details</a>
          </div>
        </section>
      </div>

      <style jsx>{`
        .workflow-container { max-width: 1200px; margin: 0 auto; padding: 20px; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        .nav-top { margin-bottom: 40px; }
        .nav-top a { color: #f59e0b; text-decoration: none; font-weight: 500; }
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
        .solution-section { background: linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%); padding: 40px; border-radius: 16px; }
        .solution-flow { display: flex; align-items: center; gap: 15px; flex-wrap: wrap; justify-content: center; }
        .flow-step { background: white; padding: 20px; border-radius: 12px; text-align: center; flex: 1; min-width: 180px; max-width: 250px; border: 2px solid #f59e0b; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .step-number { background: #f59e0b; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin: 0 auto 12px; }
        .flow-step h3 { font-size: 1.1rem; margin-bottom: 8px; color: #0f172a; }
        .flow-step p { font-size: 0.9rem; color: #475569; margin: 0; line-height: 1.4; }
        .flow-arrow { font-size: 2rem; font-weight: bold; color: #f59e0b; }
        .workflow-steps { display: grid; gap: 15px; }
        .step-accordion { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.3s ease; }
        .step-accordion:hover { background: #f1f5f9; border-color: #f59e0b; box-shadow: 0 4px 12px rgba(245,158,11,0.1); }
        .step-accordion h3 { margin: 0 0 10px 0; color: #0f172a; font-size: 1.1rem; }
        .step-accordion p { margin: 0; color: #475569; }
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }
        .metric-card { background: white; padding: 30px; border-radius: 12px; display: flex; flex-direction: column; border: 2px solid #f59e0b; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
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
        .roi-box.summary { background: linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%); border: 2px solid #f59e0b; }
        .roi-total { font-weight: 600; color: #f59e0b; border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 10px; }
        .big-number { font-size: 2.5rem; font-weight: bold; color: #d97706; margin: 15px 0; }
        .highlight { color: #d97706; font-weight: 600; }
        .cta-section { text-align: center; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 60px 40px; border-radius: 16px; color: white; }
        .cta-section h2 { color: white; }
        .cta-section p { font-size: 1.1rem; color: #cbd5e1; margin-bottom: 30px; }
        .cta-buttons { display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; }
        .btn { padding: 15px 30px; border-radius: 8px; text-decoration: none; font-weight: 600; transition: all 0.3s ease; display: inline-block; }
        .btn-primary { background: #f59e0b; color: white; }
        .btn-primary:hover { background: #d97706; transform: translateY(-2px); }
        .btn-secondary { background: transparent; color: #f59e0b; border: 2px solid #f59e0b; }
        .btn-secondary:hover { background: #f59e0b; color: white; }
        @media (max-width: 768px) { .hero-workflow h1 { font-size: 2.2rem; } .workflow-section h2 { font-size: 1.8rem; } .solution-flow { flex-direction: column; } .flow-arrow { transform: rotate(90deg); } .challenge-grid, .screenshots-grid, .metrics-grid, .roi-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
