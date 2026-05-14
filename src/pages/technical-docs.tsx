import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function TechnicalDocsPage() {
  return (
    <>
      <Head>
        <title>Technical Documentation Generation | SynergyTechHub</title>
        <meta name="description" content="AI-powered technical documentation generation from code" />
      </Head>

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>Technical Documentation Generation</h1>
          <p>Automated API and system documentation from source code and architecture</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>91%</strong>
              <span>Effort reduction</span>
            </div>
            <div className="stat">
              <strong>2 days</strong>
              <span>Per project (vs 30 days)</span>
            </div>
            <div className="stat">
              <strong>€385K</strong>
              <span>Annual savings</span>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>The Challenge</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>Manual Documentation Work</h3>
              <p>Technical writers must understand code, then manually write API docs, architecture guides, endpoint specifications</p>
            </div>
            <div className="challenge-card">
              <h3>Documentation Lag</h3>
              <p>Code changes frequently but documentation updates slowly. Outdated docs confuse developers and increase support burden</p>
            </div>
            <div className="challenge-card">
              <h3>Maintenance Burden</h3>
              <p>Keeping docs in sync with code changes requires constant rework as systems evolve</p>
            </div>
            <div className="challenge-card">
              <h3>Multiple Documentation Formats</h3>
              <p>Need OpenAPI specs, REST API docs, architecture diagrams, integration guides. Manual creation of each is time-intensive</p>
            </div>
          </div>
        </section>

        <section className="workflow-section screenshots-section">
          <h2>See It In Action</h2>
          <div className="screenshots-grid">
            <div className="screenshot-card">
              <img src="/screenshots/upload-interface.png" alt="Document upload interface" />
              <h3>1. Connect Code Repository</h3>
              <p>Link GitHub, GitLab, or Bitbucket repos. AI scans codebases, API endpoints, and comments.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/document-processing.jpg" alt="AI processing documents" />
              <h3>2. Auto-Generate Documentation</h3>
              <p>AI generates API references, usage examples, and integration guides from code annotations.</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/results-dashboard.jpg" alt="Results dashboard" />
              <h3>3. Documentation Portal</h3>
              <p>View generated docs, edit descriptions, and publish versioned documentation with one click.</p>
            </div>
          </div>
        </section>

        <section className="workflow-section solution-section">
          <h2>AI-Powered Documentation Generation</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>Source Code Analysis</h3>
              <p>AI analyzes code structure and patterns</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>API Extraction</h3>
              <p>Extract endpoints, methods, parameters, responses</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>Content Generation</h3>
              <p>Auto-generate descriptions, examples, code samples</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>Multi-Format Output</h3>
              <p>Export OpenAPI, Markdown, HTML, Swagger</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>Workflow Process</h2>
          <div className="workflow-steps">
            {[
              { title: 'Source Code Repository Connection', desc: 'Engineer connects GitHub/GitLab repository. AI gets access to all source files with proper authentication' },
              { title: 'Code Structure Analysis', desc: 'AI parses code structure: identifies classes, methods, endpoints, parameters, return types, error codes' },
              { title: 'API Endpoint Extraction', desc: 'Extract REST/GraphQL endpoints: URL paths, HTTP methods, request/response schemas, authentication requirements' },
              { title: 'Documentation Content Generation', desc: 'AI generates descriptions, code examples, usage patterns based on code intent and structure' },
              { title: 'Architecture Diagramming', desc: 'Auto-generate system architecture diagrams showing component relationships and data flows' },
              { title: 'Multi-Format Export', desc: 'Export as OpenAPI/Swagger spec, Markdown docs, interactive HTML docs, API reference' },
              { title: 'Continuous Synchronization', desc: 'Monitor code changes. Auto-update documentation when API changes detected' }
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
              <h3>Documentation Time</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">30 days</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">2 days</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Documentation Coverage</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">65% endpoints</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">100% endpoints</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Update Latency</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">3 weeks delay</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">Real-time sync</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>Support Tickets</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">Before</span>
                  <span className="value">45/month</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">After</span>
                  <span className="value">8/month</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="workflow-section roi-section">
          <h2>Annual ROI Calculation</h2>
          <div className="roi-grid">
            <div className="roi-box">
              <h4>Documentation Savings</h4>
              <p>3 FTE technical writers @ €52k = €156k</p>
              <p>Reduced code review documentation time = €95k</p>
              <p>Eliminated manual update cycles = €75k</p>
              <p className="roi-total">€326,000</p>
            </div>
            <div className="roi-box">
              <h4>Developer Productivity</h4>
              <p>Better onboarding for new developers = €65k</p>
              <p>Reduced support/clarification questions = €45k</p>
              <p>Faster API adoption = €35k</p>
              <p className="roi-total">€145,000</p>
            </div>
            <div className="roi-box summary">
              <h4>Annual Benefit</h4>
              <p className="big-number">€471,000</p>
              <p>Platform cost: €45k</p>
              <p className="highlight">Year 1 ROI: 945%</p>
              <p>Payback: 1.1 months</p>
            </div>
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Automate Your Documentation</h2>
          <p>See how AI can keep your docs in sync with code</p>
          <div className="cta-buttons">
            <a href="mailto:info@synergytechhub.com" className="btn btn-primary">info@synergytechhub.com</a>
            <a href="/architecture" className="btn btn-secondary">View Technical Details</a>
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
