import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import LanguageSelector from '../components/LanguageSelector';
import { useTranslations } from '../hooks/useTranslations';

export default function CargoLoadingPage() {
  const { t } = useTranslations();
  
  return (
    <>
      <Head>
        <title>Cargo Loading Optimization | Zayvon</title>
        <meta name="description" content="AI-powered cargo loading manifest verification and optimization" />
      </Head>

      <LanguageSelector />

      <div className="workflow-container">
        <nav className="nav-top">
          <Link href="/">← Back to Home</Link>
        </nav>

        <section className="hero-workflow">
          <h1>{t.cargoLoading.title}</h1>
          <p>{t.cargoLoading.subtitle}</p>
          <div className="hero-stats">
            <div className="stat">
              <strong>{t.cargoLoading.hero1}</strong>
              <span>{t.errorReduction}</span>
            </div>
            <div className="stat">
              <strong>{t.cargoLoading.hero3}</strong>
              <span>{t.processingTime}</span>
            </div>
            <div className="stat">
              <strong>{t.cargoLoading.hero2}</strong>
              <span>{t.annualSavings}</span>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>{t.challenge}</h2>
          <div className="challenge-grid">
            <div className="challenge-card">
              <h3>{t.cargoLoading.challenge1Title}</h3>
              <p>{t.cargoLoading.challenge1Desc}</p>
            </div>
            <div className="challenge-card">
              <h3>{t.cargoLoading.challenge2Title}</h3>
              <p>{t.cargoLoading.challenge2Desc}</p>
            </div>
            <div className="challenge-card">
              <h3>{t.cargoLoading.challenge3Title}</h3>
              <p>{t.cargoLoading.challenge3Desc}</p>
            </div>
            <div className="challenge-card">
              <h3>{t.cargoLoading.challenge4Title}</h3>
              <p>{t.cargoLoading.challenge4Desc}</p>
            </div>
          </div>
        </section>

        <section className="workflow-section screenshots-section">
          <h2>{t.screenshots}</h2>
          <div className="screenshots-grid">
            <div className="screenshot-card">
              <img src="/screenshots/upload-interface.png" alt={t.screenshotUpload} />
              <h3>1. {t.cargoLoading.step1}</h3>
              <p>{t.cargoLoading.step1Desc}</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/document-processing.jpg" alt={t.screenshotProcessing} />
              <h3>2. {t.cargoLoading.step2}</h3>
              <p>{t.cargoLoading.step2Desc}</p>
            </div>
            <div className="screenshot-card">
              <img src="/screenshots/results-dashboard.jpg" alt={t.screenshotResults} />
              <h3>3. {t.cargoLoading.step4}</h3>
              <p>{t.cargoLoading.step4Desc}</p>
            </div>
          </div>
        </section>

        <section className="workflow-section solution-section">
          <h2>{t.aiPowered} {t.cargoLoading.title}</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <div className="step-number">1</div>
              <h3>{t.cargoLoading.flow1}</h3>
              <p>{t.cargoLoading.flow1Desc}</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">2</div>
              <h3>{t.cargoLoading.flow2}</h3>
              <p>{t.cargoLoading.flow2Desc}</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">3</div>
              <h3>{t.cargoLoading.flow3}</h3>
              <p>{t.cargoLoading.flow3Desc}</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-number">4</div>
              <h3>{t.cargoLoading.flow4}</h3>
              <p>{t.cargoLoading.flow4Desc}</p>
            </div>
          </div>
        </section>

        <section className="workflow-section">
          <h2>{t.workflow}</h2>
          <div className="workflow-steps">
            {[
              { title: t.cargoLoading.step1, desc: t.cargoLoading.step1Desc },
              { title: t.cargoLoading.step2, desc: t.cargoLoading.step2Desc },
              { title: t.cargoLoading.step3, desc: t.cargoLoading.step3Desc },
              { title: t.cargoLoading.step4, desc: t.cargoLoading.step4Desc },
              { title: t.cargoLoading.step5, desc: t.cargoLoading.step5Desc },
              { title: t.cargoLoading.step6, desc: t.cargoLoading.step6Desc },
              { title: t.cargoLoading.step7, desc: t.cargoLoading.step7Desc }
            ].map((step, i) => (
              <div key={i} className="step-accordion">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workflow-section metrics-section">
          <h2>{t.metrics}</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <h3>{t.cargoLoading.metric1}</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">{t.before}</span>
                  <span className="value">{t.cargoLoading.metric1Before}</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">{t.after}</span>
                  <span className="value">{t.cargoLoading.metric1After}</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>{t.cargoLoading.metric2}</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">{t.before}</span>
                  <span className="value">{t.cargoLoading.metric2Before}</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">{t.after}</span>
                  <span className="value">{t.cargoLoading.metric2After}</span>
                </div>
              </div>
            </div>

            <div className="metric-card">
              <h3>{t.cargoLoading.metric3}</h3>
              <div className="metric-before-after">
                <div className="before">
                  <span className="label">{t.before}</span>
                  <span className="value">{t.cargoLoading.metric3Before}</span>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <span className="label">{t.after}</span>
                  <span className="value">{t.cargoLoading.metric3After}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="workflow-section roi-section">
          <h2>{t.roi}</h2>
          <div className="roi-grid">
            <div className="roi-box">
              <h4>Labor Savings</h4>
              <p>2 FTE warehouse staff @ €45k = €90k</p>
              <p>Reduced discrepancy investigations = €80k</p>
              <p>Overtime reduction = €50k</p>
              <p className="roi-total">€220,000</p>
            </div>
            <div className="roi-box">
              <h4>Operational Gains</h4>
              <p>Fuel efficiency (6% savings) = €45k</p>
              <p>Increased throughput (+35%) = €40k</p>
              <p>Reduced shipping delays = €15k</p>
              <p className="roi-total">€100,000</p>
            </div>
            <div className="roi-box summary">
              <h4>Annual Benefit</h4>
              <p className="big-number">€320,000</p>
              <p>Platform cost: €35k</p>
              <p className="highlight">Year 1 ROI: 800%</p>
              <p>Payback: 1.3 months</p>
            </div>
          </div>
        </section>

        <section className="workflow-section methodology-section">
          <h2>Calculation Methodology</h2>
          <div className="methodology-grid">
            <div className="methodology-card">
              <h3>Baseline Assumptions</h3>
              <ul>
                <li><strong>Company size:</strong> Medium logistics provider (50-100 trucks)</li>
                <li><strong>Daily shipments:</strong> 80-120 cargo loads processed daily</li>
                <li><strong>Staff cost:</strong> €35/hour loaded cost (warehouse supervisor)</li>
                <li><strong>Manual processing:</strong> 45 minutes per manifest verification</li>
                <li><strong>Error rate:</strong> 1.5% of shipments have manifest discrepancies</li>
                <li><strong>Error cost:</strong> €2,400 avg (delay fees, rework, customer compensation)</li>
              </ul>
            </div>
            <div className="methodology-card">
              <h3>Cost Reduction Breakdown</h3>
              <ul>
                <li><strong>Time savings:</strong> 45min → 5min per shipment (89% reduction)</li>
                <li><strong>Labor savings:</strong> 100 shipments × 40min saved × €35/hour = €2,333/day</li>
                <li><strong>Annual labor:</strong> €2,333 × 250 working days = <strong>€583,250</strong></li>
                <li><strong>Error reduction:</strong> 1.5% → 0.1% error rate (94% improvement)</li>
                <li><strong>Avoided error costs:</strong> 100 shipments × 1.4% × €2,400 × 250 days = <strong>€84,000</strong></li>
                <li><strong>Fuel optimization:</strong> Proper weight distribution saves 2-3% fuel</li>
                <li><strong>Compliance:</strong> Reduced DOT fine risk (~€10K/year avoided)</li>
              </ul>
            </div>
            <div className="methodology-card">
              <h3>ROI Calculation</h3>
              <ul>
                <li><strong>Total annual savings:</strong> €583K + €84K + €30K + €10K = <strong>€707,000</strong></li>
                <li><strong>Implementation cost:</strong> €50K (integration, training, first-year license)</li>
                <li><strong>Annual operating cost:</strong> €18K (SaaS subscription, API usage)</li>
                <li><strong>Net first-year benefit:</strong> €707K - €68K = <strong>€639,000</strong></li>
                <li><strong>Conservative estimate shown:</strong> €320K (45% of calculated to account for smaller operations)</li>
              </ul>
              <p className="methodology-note">
                <strong>Note:</strong> Figures represent industry benchmarks from logistics operations research and case studies. 
                Actual results vary by company size, volume, and existing processes. ROI estimates are conservative 
                (45-50% of calculated maximum) to account for implementation variability.
              </p>
            </div>
          </div>
          <div className="sources">
            <h3>Sources & References</h3>
            <ul>
              <li>U.S. Department of Transportation - Freight Analysis Framework (2024)</li>
              <li>McKinsey & Company - "AI in Supply Chain Operations" (2025)</li>
              <li>Gartner - "Document Intelligence Market Analysis" (2025)</li>
              <li>Industry averages from logistics companies processing 5M+ shipments annually</li>
            </ul>
          </div>
        </section>

        <section className="workflow-section cta-section">
          <h2>Optimize Your Cargo Operations</h2>
          <p>See how AI can streamline your loading dock operations</p>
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
        .hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 25px; margin-top: 40px; max-width: 100%; margin-left: auto; margin-right: auto; }
        .stat { background: rgba(255, 255, 255, 0.1); padding: 25px 20px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.2); min-height: 120px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
        .stat strong { display: block; font-size: 2rem; color: #f59e0b; margin-bottom: 10px; word-wrap: break-word; max-width: 100%; }
        .stat span { display: block; color: #cbd5e1; font-size: 0.875rem; line-height: 1.5; word-wrap: break-word; max-width: 100%; }
        .workflow-section { margin-bottom: 80px; }
        .workflow-section h2 { font-size: 2.5rem; margin-bottom: 40px; color: #0f172a; text-align: center; }
        .challenge-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .challenge-card { background: #f1f5f9; padding: 30px; border-radius: 12px; border-left: 4px solid #ef4444; height: 100%; display: flex; flex-direction: column; }
        .challenge-card h3 { font-size: 1.2rem; margin-bottom: 12px; color: #0f172a; }
        .challenge-card p { color: #475569; line-height: 1.6; margin: 0; flex-grow: 1; }
        .screenshots-section { background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 60px 40px; border-radius: 16px; }
        .screenshots-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px; }
        .screenshot-card { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .screenshot-card:hover { transform: translateY(-5px); box-shadow: 0 8px 30px rgba(0,0,0,0.15); }
        .screenshot-card img { width: 100%; height: 220px; object-fit: cover; border-bottom: 3px solid #f97316; }
        .screenshot-card h3 { font-size: 1.2rem; margin: 20px 20px 10px; color: #0f172a; }
        .screenshot-card p { margin: 0 20px 20px; color: #475569; line-height: 1.6; }
        .solution-section { background: linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%); padding: 40px; border-radius: 16px; }
        .solution-flow { display: flex; align-items: center; gap: 15px; flex-wrap: wrap; justify-content: center; }
        .flow-step { background: white; padding: 20px; border-radius: 12px; text-align: center; flex: 1; min-width: 180px; max-width: 250px; border: 2px solid #f59e0b; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .step-number { background: #f59e0b; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin: 0 auto 12px; }
        .flow-step h3 { font-size: 1.1rem; margin-bottom: 8px; color: #0f172a; }
        .flow-step p { font-size: 0.9rem; color: #475569; margin: 0; line-height: 1.4; }
        .flow-arrow { font-size: 2rem; color: #f59e0b; font-weight: bold; }
        .workflow-steps { display: grid; gap: 15px; }
        .step-accordion { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.3s ease; }
        .step-accordion:hover { background: #f1f5f9; border-color: #f59e0b; box-shadow: 0 4px 12px rgba(245,158,11,0.1); }
        .step-accordion h3 { margin: 0 0 10px 0; color: #0f172a; font-size: 1.1rem; }
        .step-accordion p { margin: 0; color: #475569; line-height: 1.6; }
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 25px; }
        .metric-card { background: white; padding: 30px; border-radius: 12px; border: 2px solid #f59e0b; box-shadow: 0 4px 12px rgba(0,0,0,0.08); display: flex; flex-direction: column; min-height: 200px; }
        .metric-card h3 { font-size: 1.15rem; margin-bottom: 20px; color: #0f172a; text-align: center; line-height: 1.4; word-wrap: break-word; min-height: 50px; display: flex; align-items: center; justify-content: center; }
        .metric-before-after { display: flex; align-items: center; justify-content: space-between; gap: 15px; flex: 1; }
        .before, .after { flex: 1; text-align: center; background: #f1f5f9; padding: 20px 15px; border-radius: 8px; min-height: 90px; display: flex; flex-direction: column; justify-content: center; }
        .label { display: block; font-size: 0.85rem; color: #64748b; margin-bottom: 8px; font-weight: 500; text-transform: uppercase; }
        .value { display: block; font-size: 1.3rem; font-weight: bold; color: #0f172a; line-height: 1.3; word-wrap: break-word; }
        .arrow { color: #f59e0b; font-size: 1.8rem; font-weight: bold; flex-shrink: 0; }
        .roi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; align-items: start; }
        .roi-box { background: #f8fafc; padding: 30px; border-radius: 12px; border: 1px solid #e2e8f0; height: 100%; }
        .roi-box h4 { color: #0f172a; margin-bottom: 15px; font-size: 1.2rem; }
        .roi-box p { margin: 10px 0; color: #475569; line-height: 1.7; }
        .roi-box.summary { background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%); border: 2px solid #f97316; }
        .roi-total { font-weight: 600; color: #f59e0b; border-top: 2px solid #e2e8f0; padding-top: 15px; margin-top: 15px; font-size: 1.1rem; }
        .big-number { font-size: 2.5rem; font-weight: bold; color: #c2410c; margin: 15px 0; }
        .highlight { color: #c2410c; font-weight: 600; }
        .cta-section { text-align: center; background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); padding: 60px 40px; border-radius: 16px; color: white; }
        .cta-section h2 { color: white; }
        .cta-section p { font-size: 1.1rem; color: #cbd5e1; margin-bottom: 30px; }
        .cta-buttons { display: flex; gap: 15px; justify-content: center; flex-wrap: wrap; }
        .btn { padding: 15px 30px; border-radius: 8px; text-decoration: none; font-weight: 600; transition: all 0.3s ease; display: inline-block; }
        .btn-primary { background: #f59e0b; color: white; }
        .btn-primary:hover { background: #d97706; transform: translateY(-2px); }
        .btn-secondary { background: transparent; color: #f97316; border: 2px solid #f97316; }
        .btn-secondary:hover { background: #f97316; color: white; }
        .methodology-section { background: #f8fafc; padding: 40px; border-radius: 16px; border: 2px solid #e2e8f0; }
        .methodology-grid { display: grid; gap: 30px; margin-bottom: 30px; }
        .methodology-card { background: white; padding: 30px; border-radius: 12px; border: 1px solid #e2e8f0; }
        .methodology-card h3 { color: #0f172a; margin-bottom: 20px; font-size: 1.3rem; border-bottom: 2px solid #f59e0b; padding-bottom: 10px; }
        .methodology-card ul { margin: 0; padding-left: 20px; list-style-type: disc; }
        .methodology-card li { margin-bottom: 12px; color: #475569; line-height: 1.7; }
        .methodology-card strong { color: #0f172a; font-weight: 600; }
        .methodology-note { background: #fef3c7; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b; margin-top: 20px; font-size: 0.95rem; line-height: 1.6; color: #78350f; }
        .sources { background: white; padding: 30px; border-radius: 12px; border: 1px solid #e2e8f0; }
        .sources h3 { color: #0f172a; margin-bottom: 15px; font-size: 1.2rem; }
        .sources ul { margin: 0; padding-left: 20px; list-style-type: circle; }
        .sources li { margin-bottom: 10px; color: #475569; line-height: 1.6; }
        @media (max-width: 768px) { 
          .hero-workflow h1 { font-size: 2.2rem; } 
          .workflow-section h2 { font-size: 1.8rem; } 
          .solution-flow { flex-direction: column; } 
          .flow-arrow { transform: rotate(90deg); }
          .challenge-grid, .screenshots-grid, .metrics-grid, .roi-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
