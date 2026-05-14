import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function CargoDriverPage() {
  const [formData, setFormData] = useState({ company: '', fleetSize: '', email: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Head>
        <title>Cargo Driver — Know exactly what's inside every truck</title>
        <meta name="description" content="Real-time cargo visibility for transport companies. Pallet counts, delivery proof, and damage tracking — all in one platform." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* ── HERO ────────────────────────────────────────────── */}
      <header className="hero">
        <nav className="nav">
          <Link href="/" className="nav-logo">
            <span className="logo-icon">◼</span> Cargo Driver
          </Link>
          <a href="#demo-form" className="nav-cta">info@synergytechhub.com</a>
        </nav>

        <div className="hero-content">
          <h1>Know exactly what's inside every truck.</h1>
          <p className="hero-sub">
            Cargo Driver gives transport companies real-time visibility
            into cargo loading, pallet counts, and delivery proof.
          </p>
          <a href="#demo-form" className="btn btn-primary btn-lg">info@synergytechhub.com</a>
        </div>
        <div className="hero-visual">
          <div className="truck-diagram">
            <div className="truck-body">
              <div className="truck-grid">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`pallet-cell ${i < 9 ? 'filled' : ''}`}>
                    {i < 9 && <span>P{i + 1}</span>}
                  </div>
                ))}
              </div>
            </div>
            <div className="truck-cab" />
          </div>
          <p className="hero-visual-label">Live pallet view — 9 of 12 loaded</p>
        </div>
      </header>

      {/* ── PROBLEMS ────────────────────────────────────────── */}
      <section className="section section-dark" id="problems">
        <div className="container">
          <h2 className="section-title">
            Transport doesn't fail because trucks can't drive.<br />
            It fails because information breaks.
          </h2>
          <div className="problems-grid">
            {[
              { icon: '📦', title: 'Wrong Pallet Counts', desc: 'Drivers count manually, mistakes happen at every stop. Disputes cost time and money.' },
              { icon: '📋', title: 'Missing Delivery Proof', desc: 'No signature, no photo, no timestamp. Customers deny receiving goods — and you can\'t prove otherwise.' },
              { icon: '⚠️', title: 'Cargo Damage Disputes', desc: 'Was the cargo damaged in loading? In transit? At delivery? Without evidence, blame shifts to the carrier.' },
              { icon: '🔍', title: 'Planners Lacking Visibility', desc: 'The dispatch office has no idea what is actually inside a truck, where it is, or when it arrives.' },
            ].map((p, i) => (
              <div key={i} className="problem-card">
                <span className="problem-icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISUAL PROBLEM ILLUSTRATION ─────────────────────── */}
      <section className="section" id="chaos">
        <div className="container">
          <h2 className="section-title">The daily reality on the loading dock</h2>
          <div className="chaos-grid">
            {[
              { icon: '🏭', label: 'Warehouse loading confusion', desc: 'Pallets stacked without a plan. No one knows what goes where.' },
              { icon: '🤷', label: 'Pallet count disputes', desc: '"We loaded 18." — "We only received 16." No system of record.' },
              { icon: '💥', label: 'Damaged cargo', desc: 'Crushed boxes, shifted loads — discovered only at delivery.' },
              { icon: '✋', label: 'Drivers counting manually', desc: 'Paper sheets, mental math, human error — every single day.' },
            ].map((item, i) => (
              <div key={i} className="chaos-card">
                <div className="chaos-icon">{item.icon}</div>
                <h3>{item.label}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────── */}
      <section className="section section-dark" id="how-it-works">
        <div className="container">
          <h2 className="section-title">How Cargo Driver Works</h2>
          <div className="steps-flow">
            {[
              { num: '1', title: 'Load the truck', desc: 'Cargo is placed. The driver opens the app and starts the trip.' },
              { num: '2', title: 'Scan cargo', desc: 'AI detects pallets, counts them, and maps their position.' },
              { num: '3', title: 'Deliver goods', desc: 'At each stop, the driver confirms delivery with the app.' },
              { num: '4', title: 'Capture proof', desc: 'Signature, photos, GPS, and timestamp are stored automatically.' },
              { num: '5', title: 'Track returns', desc: 'Empties and returns are logged. The loop is closed.' },
            ].map((step, i) => (
              <div key={i} className="step-item">
                <div className="step-num">{step.num}</div>
                <div className="step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE: VISUAL TRUCK LOADING ──────────────────── */}
      <section className="section" id="truck-loading">
        <div className="container feature-split">
          <div className="feature-text">
            <span className="feature-label">Visual Truck Loading</span>
            <h2>Drivers see exactly how cargo is positioned inside the truck.</h2>
            <p>
              The pallet grid shows every position in the trailer. Balance indicators flag
              uneven weight distribution. Dispatchers and drivers share the same live view.
            </p>
            <ul className="feature-list">
              <li>Truck pallet grid visualization</li>
              <li>Drag-and-drop pallet placement</li>
              <li>Weight balance indicator</li>
            </ul>
          </div>
          <div className="feature-visual">
            <div className="truck-loading-demo">
              <div className="demo-grid">
                {['A1','A2','A3','A4','B1','B2','B3','B4','C1','C2','C3','C4'].map((cell, i) => (
                  <div key={i} className={`demo-cell ${i < 8 ? 'occupied' : i === 8 ? 'highlight' : ''}`}>
                    <span className="cell-id">{cell}</span>
                    {i < 8 && <span className="cell-weight">{(Math.floor(Math.random() * 400) + 400)}kg</span>}
                  </div>
                ))}
              </div>
              <div className="balance-bar">
                <div className="balance-fill" style={{ width: '62%' }} />
                <span className="balance-label">Balance: 62% — Good</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURE: AI CARGO SCANNING ─────────────────────── */}
      <section className="section section-dark" id="ai-scanning">
        <div className="container feature-split reverse">
          <div className="feature-text">
            <span className="feature-label">AI Cargo Scanning</span>
            <h2>Eliminate disputes about pallet counts — automatically.</h2>
            <p>
              Point the camera at the cargo. AI counts every pallet, verifies the load
              against the manifest, and flags discrepancies before the truck leaves.
            </p>
            <ul className="feature-list">
              <li>Pallet scanning camera</li>
              <li>Automatic pallet count</li>
              <li>Loading verification against manifest</li>
            </ul>
          </div>
          <div className="feature-visual">
            <div className="scan-demo">
              <div className="scan-viewport">
                <div className="scan-line" />
                <div className="scan-pallet" style={{ top: '15%', left: '10%' }}>P1</div>
                <div className="scan-pallet" style={{ top: '15%', left: '40%' }}>P2</div>
                <div className="scan-pallet" style={{ top: '15%', left: '70%' }}>P3</div>
                <div className="scan-pallet" style={{ top: '50%', left: '10%' }}>P4</div>
                <div className="scan-pallet" style={{ top: '50%', left: '40%' }}>P5</div>
                <div className="scan-pallet" style={{ top: '50%', left: '70%' }}>P6</div>
              </div>
              <div className="scan-result">
                <span className="scan-ok">✓ 6 pallets detected</span>
                <span className="scan-match">Manifest: 6 — Match</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURE: DELIVERY EVIDENCE ─────────────────────── */}
      <section className="section" id="delivery-evidence">
        <div className="container feature-split">
          <div className="feature-text">
            <span className="feature-label">Delivery Evidence</span>
            <h2>Every delivery is captured, timestamped, and stored.</h2>
            <p>
              No more "we never received that" disputes. Every delivery is backed by
              signature, photo evidence, exact GPS location, and a timestamp.
            </p>
            <ul className="feature-list">
              <li>Digital signature capture</li>
              <li>Delivery photos</li>
              <li>Timestamp and GPS proof</li>
            </ul>
          </div>
          <div className="feature-visual">
            <div className="evidence-demo">
              <div className="evidence-card">
                <div className="evidence-header">
                  <span>Delivery #4821</span>
                  <span className="evidence-status">✓ Confirmed</span>
                </div>
                <div className="evidence-row">
                  <span className="evidence-label">Signature</span>
                  <div className="sig-box"><svg viewBox="0 0 120 40"><path d="M5 30 Q20 5 40 25 T80 20 T115 30" fill="none" stroke="#1e40af" strokeWidth="2"/></svg></div>
                </div>
                <div className="evidence-row">
                  <span className="evidence-label">Photo</span>
                  <div className="photo-placeholder">📸 2 photos attached</div>
                </div>
                <div className="evidence-row">
                  <span className="evidence-label">Location</span>
                  <span>52.3702° N, 4.8952° E</span>
                </div>
                <div className="evidence-row">
                  <span className="evidence-label">Time</span>
                  <span>2026-03-12 14:32 CET</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURE: PLANNER VISIBILITY ────────────────────── */}
      <section className="section section-dark" id="planner-dashboard">
        <div className="container">
          <div className="planner-header">
            <span className="feature-label">Planner Visibility</span>
            <h2 className="section-title">See every truck, every load, every delivery — from your desk.</h2>
            <p className="section-subtitle">
              The planner dashboard shows real-time truck locations, cargo layouts,
              and delivery statuses. No more calling drivers to ask &ldquo;where are you?&rdquo;
            </p>
          </div>

          {/* KPI strip */}
          <div className="dash-kpis">
            {[
              { value: '24', label: 'Active Trucks', trend: '+3 today', color: '#0f2a44' },
              { value: '186', label: 'Pallets In Transit', trend: '92% on time', color: '#8b5cf6' },
              { value: '12', label: 'Deliveries Done', trend: '4 remaining', color: '#f97316' },
              { value: '0', label: 'Incidents', trend: 'All clear', color: '#06b6d4' },
            ].map((kpi, i) => (
              <div key={i} className="kpi-card">
                <div className="kpi-value" style={{ color: kpi.color }}>{kpi.value}</div>
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-trend">{kpi.trend}</div>
              </div>
            ))}
          </div>

          {/* Dashboard body */}
          <div className="dash-modern">
            {/* Left — truck cards */}
            <div className="dash-left">
              <div className="dash-toolbar">
                <span className="dash-toolbar-title">Fleet Overview</span>
                <span className="dash-toolbar-date">12 Mar 2026 · Live</span>
              </div>
              <div className="dash-truck-cards">
                {[
                  { truck: 'NL-482', driver: 'J. de Vries', pallets: 18, total: 18, status: 'En Route', statusClass: 'route', route: 'Amsterdam → Rotterdam', eta: '14:45' },
                  { truck: 'NL-107', driver: 'M. Bakker', pallets: 12, total: 14, status: 'Loading', statusClass: 'loading', route: 'Utrecht Hub', eta: '—' },
                  { truck: 'NL-395', driver: 'P. Jansen', pallets: 20, total: 20, status: 'Delivered', statusClass: 'delivered', route: 'Eindhoven → Tilburg', eta: 'Done' },
                  { truck: 'NL-621', driver: 'K. Smit', pallets: 6, total: 16, status: 'En Route', statusClass: 'route', route: 'Den Haag → Leiden', eta: '15:20' },
                ].map((t, i) => (
                  <div key={i} className="truck-card">
                    <div className="truck-card-top">
                      <div className="truck-card-id">
                        <span className="truck-plate">{t.truck}</span>
                        <span className={`truck-status-badge ${t.statusClass}`}>{t.status}</span>
                      </div>
                      <span className="truck-eta">{t.eta !== '—' && t.eta !== 'Done' ? `ETA ${t.eta}` : t.eta}</span>
                    </div>
                    <div className="truck-card-driver">{t.driver} · {t.route}</div>
                    <div className="truck-card-progress">
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${(t.pallets / t.total) * 100}%` }} />
                      </div>
                      <span className="progress-label">{t.pallets}/{t.total} pallets</span>
                    </div>
                    {/* Mini cargo grid */}
                    <div className="truck-mini-grid">
                      {[...Array(t.total)].map((_, j) => (
                        <div key={j} className={`mini-cell ${j < t.pallets ? 'loaded' : ''}`} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — map + activity */}
            <div className="dash-right">
              <div className="dash-map">
                <div className="map-bg">
                  <div className="map-dot dot1"><span>NL-482</span></div>
                  <div className="map-dot dot2"><span>NL-107</span></div>
                  <div className="map-dot dot3"><span>NL-395</span></div>
                  <div className="map-dot dot4"><span>NL-621</span></div>
                  <div className="map-grid-line h1" />
                  <div className="map-grid-line h2" />
                  <div className="map-grid-line v1" />
                  <div className="map-grid-line v2" />
                </div>
              </div>
              <div className="dash-activity">
                <div className="activity-title">Activity Feed</div>
                {[
                  { time: '14:12', text: 'NL-482 departed stop 3 of 5', icon: '🚛' },
                  { time: '14:08', text: 'NL-395 delivery confirmed — 20/20 pallets', icon: '✅' },
                  { time: '13:55', text: 'NL-107 pallet scan complete — 12 detected', icon: '📷' },
                  { time: '13:41', text: 'NL-621 loaded 6/16 — in progress', icon: '📦' },
                ].map((a, i) => (
                  <div key={i} className="activity-item">
                    <span className="activity-icon">{a.icon}</span>
                    <div className="activity-body">
                      <span className="activity-text">{a.text}</span>
                      <span className="activity-time">{a.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ───────────────────────────────────── */}
      <section className="section" id="customers">
        <div className="container">
          <h2 className="section-title">Who Cargo Driver Is For</h2>
          <div className="customers-grid">
            {[
              { icon: '🚛', title: 'Transport Companies', desc: 'Full-load and LTL carriers managing daily routes.' },
              { icon: '🏢', title: 'Distribution Fleets', desc: 'Companies distributing goods to retail, wholesale, or B2B.' },
              { icon: '📊', title: 'Logistics Operators', desc: '3PL providers managing multiple clients and cargo types.' },
              { icon: '🏭', title: 'Warehouse Transport Teams', desc: 'In-house fleets moving goods between facilities.' },
            ].map((c, i) => (
              <div key={i} className="customer-card">
                <span className="customer-icon">{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUSINESS VALUE ─────────────────────────────────── */}
      <section className="section section-accent" id="value">
        <div className="container">
          <h2 className="section-title light">Operational Impact</h2>
          <div className="value-grid">
            {[
              { metric: 'Reduce pallet disputes', detail: 'AI-verified counts — no more manual discrepancies.' },
              { metric: 'Prevent loading mistakes', detail: 'Visual grid shows every position before departure.' },
              { metric: 'Track damage responsibility', detail: 'Photo evidence at load, transit, and delivery.' },
              { metric: 'Improve delivery transparency', detail: 'GPS, signature, and timestamp for every stop.' },
            ].map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-check">✓</div>
                <h3>{v.metric}</h3>
                <p>{v.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKFLOW DEMO ──────────────────────────────────── */}
      <section className="section" id="demo-video">
        <div className="container">
          <h2 className="section-title">See It In Action</h2>
          <p className="section-subtitle">Watch how a driver uses Cargo Driver on a real route.</p>
          <div className="video-wrapper">
            <div className="video-placeholder">
              <div className="play-btn">▶</div>
              <p>Product demo — 45 seconds</p>
              <div className="video-steps">
                <span>Driver opens app</span>
                <span>→</span>
                <span>Scans cargo</span>
                <span>→</span>
                <span>Views layout</span>
                <span>→</span>
                <span>Delivers & confirms</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MOBILE EXPERIENCE ──────────────────────────────── */}
      <section className="section section-dark" id="mobile">
        <div className="container">
          <h2 className="section-title">Built for Drivers, Not Office Workers</h2>
          <p className="section-subtitle">Big buttons, simple flows, works with gloves on.</p>
          <div className="mobile-screens">
            {[
              { title: 'Trip Start', items: ['Select route', 'View stops', 'Start driving'], icon: '🚀' },
              { title: 'Pallet Scanning', items: ['Point camera', 'Auto-detect pallets', 'Confirm count'], icon: '📷' },
              { title: 'Delivery Confirmation', items: ['Capture signature', 'Take photos', 'Submit proof'], icon: '✅' },
            ].map((screen, i) => (
              <div key={i} className="phone-frame">
                <div className="phone-notch" />
                <div className="phone-screen">
                  <div className="phone-icon">{screen.icon}</div>
                  <h3>{screen.title}</h3>
                  <ul>
                    {screen.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST & CREDIBILITY ────────────────────────────── */}
      <section className="section" id="trust">
        <div className="container">
          <h2 className="section-title">Trusted by Transport Professionals</h2>
          <div className="testimonials-grid">
            {[
              {
                quote: 'We reduced pallet disputes by 90% in the first month. Drivers love how simple it is.',
                name: 'Jan de Vries',
                role: 'Fleet Manager, TransNL Logistics',
              },
              {
                quote: 'Finally, I can see what every truck is carrying without calling the driver.',
                name: 'Sarah Klein',
                role: 'Operations Director, FastFreight GmbH',
              },
              {
                quote: 'The delivery proof feature saved us €40K in disputed deliveries last quarter.',
                name: 'Marco Rossi',
                role: 'CEO, Rossi Trasporti',
              },
            ].map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="quote-mark">"</div>
                <p className="quote-text">{t.quote}</p>
                <div className="quote-author">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="trust-badges">
            <span>🔒 GDPR Compliant</span>
            <span>☁️ Cloud & On-Premise</span>
            <span>📱 iOS & Android</span>
            <span>🔗 API Integrations</span>
          </div>
        </div>
      </section>

      {/* ── DEMO FORM ──────────────────────────────────────── */}
      <section className="section section-accent" id="demo-form">
        <div className="container">
          <h2 className="section-title light">Bring cargo visibility to your transport operations.</h2>
          <p className="section-subtitle light">Start a free pilot — see results in your first week.</p>

          {formSubmitted ? (
            <div className="form-success">
              <div className="success-icon">✓</div>
              <h3>Thank you!</h3>
              <p>We'll be in touch within 24 hours to schedule your demo.</p>
            </div>
          ) : (
            <form className="demo-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="company">Company Name</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    placeholder="e.g. TransNL Logistics"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="fleetSize">Fleet Size</label>
                  <select
                    id="fleetSize"
                    name="fleetSize"
                    required
                    value={formData.fleetSize}
                    onChange={handleChange}
                  >
                    <option value="">Select fleet size</option>
                    <option value="1-10">1–10 trucks</option>
                    <option value="11-50">11–50 trucks</option>
                    <option value="51-200">51–200 trucks</option>
                    <option value="200+">200+ trucks</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="email">Work Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <p className="contact-note">
                Contact: <a href="mailto:info@synergytechhub.com">info@synergytechhub.com</a>
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="logo-icon">◼</span> Cargo Driver
          </div>
          <div className="footer-links">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-of-service">Terms</Link>
            <a href="mailto:info@synergytechhub.com">info@synergytechhub.com</a>
          </div>
          <p className="footer-copy">© 2026 Zayvon. All rights reserved.</p>
        </div>
      </footer>

      {/* ── STYLES ─────────────────────────────────────────── */}
      <style jsx>{`
        /* ─── BASE ──────────────────────────────── */
        .container {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .section {
          padding: 96px 0;
        }

        .section-dark {
          background: #f8fafc;
        }

        .section-accent {
          background: linear-gradient(135deg, #1e3a5f 0%, #1e40af 100%);
          color: #fff;
        }

        .section-title {
          font-size: 2.25rem;
          font-weight: 800;
          text-align: center;
          margin-bottom: 16px;
          line-height: 1.2;
          color: #0f172a;
        }

        .section-title.light {
          color: #fff;
        }

        .section-subtitle {
          text-align: center;
          font-size: 1.125rem;
          color: #64748b;
          margin-bottom: 48px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .section-subtitle.light {
          color: #cbd5e1;
        }

        /* ─── BUTTONS ───────────────────────────── */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          border-radius: 8px;
          border: 2px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          font-size: 1rem;
          padding: 12px 28px;
        }

        .btn-lg {
          padding: 16px 36px;
          font-size: 1.125rem;
        }

        .btn-primary {
          background: #1e40af;
          color: #fff;
          border-color: #1e40af;
        }

        .btn-primary:hover {
          background: #1e3a8a;
          border-color: #1e3a8a;
        }

        .btn-white {
          background: #fff;
          color: #1e40af;
          border-color: #fff;
        }

        .btn-white:hover {
          background: #f0f4ff;
        }

        .btn-outline-white {
          background: transparent;
          color: #fff;
          border-color: #fff;
        }

        .btn-outline-white:hover {
          background: rgba(255,255,255,0.1);
        }

        .btn-ghost-white {
          background: transparent;
          color: #fff;
          border-color: transparent;
          text-decoration: underline;
        }

        .btn-ghost-white:hover {
          color: #cbd5e1;
        }

        /* ─── NAV ───────────────────────────────── */
        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 40px;
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 10;
        }

        .nav-logo {
          font-size: 1.25rem;
          font-weight: 800;
          color: #fff;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .logo-icon {
          color: #45657f;
        }

        .nav-cta {
          padding: 10px 24px;
          background: #fff;
          color: #1e40af;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.875rem;
          transition: background 0.2s;
        }

        .nav-cta:hover {
          background: #f0f4ff;
        }

        /* ─── HERO ──────────────────────────────── */
        .hero {
          position: relative;
          background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #1e40af 100%);
          color: #fff;
          padding: 140px 40px 80px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 48px;
          min-height: 600px;
        }

        .hero-content {
          flex: 1 1 460px;
          max-width: 560px;
        }

        .hero h1 {
          font-size: 3rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 24px;
        }

        .hero-sub {
          font-size: 1.25rem;
          line-height: 1.6;
          color: #cbd5e1;
          margin-bottom: 36px;
        }

        .hero-visual {
          flex: 1 1 380px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-visual-label {
          color: #94a3b8;
          font-size: 0.875rem;
          margin-top: 12px;
        }

        /* truck diagram */
        .truck-diagram {
          display: flex;
          align-items: flex-end;
        }

        .truck-body {
          background: rgba(255,255,255,0.05);
          border: 2px solid rgba(255,255,255,0.15);
          border-radius: 8px 8px 0 0;
          padding: 12px;
        }

        .truck-grid {
          display: grid;
          grid-template-columns: repeat(4, 56px);
          grid-template-rows: repeat(3, 56px);
          gap: 6px;
        }

        .pallet-cell {
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          background: rgba(255,255,255,0.04);
          border: 1px dashed rgba(255,255,255,0.1);
          color: #94a3b8;
        }

        .pallet-cell.filled {
          background: #1e40af;
          border: 1px solid #0f2a44;
          color: #fff;
        }

        .truck-cab {
          width: 28px;
          height: 80px;
          background: rgba(255,255,255,0.08);
          border: 2px solid rgba(255,255,255,0.15);
          border-left: none;
          border-radius: 0 12px 12px 0;
          margin-bottom: 0;
          align-self: flex-end;
        }

        /* ─── PROBLEMS ──────────────────────────── */
        .problems-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          margin-top: 48px;
        }

        .problem-card {
          background: #fff;
          border-radius: 12px;
          padding: 32px 24px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
          border: 1px solid #e2e8f0;
        }

        .problem-icon {
          font-size: 2rem;
          display: block;
          margin-bottom: 16px;
        }

        .problem-card h3 {
          font-size: 1.125rem;
          font-weight: 700;
          margin-bottom: 8px;
          color: #0f172a;
        }

        .problem-card p {
          color: #64748b;
          line-height: 1.6;
          font-size: 0.95rem;
        }

        /* ─── CHAOS ─────────────────────────────── */
        .chaos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          margin-top: 48px;
        }

        .chaos-card {
          text-align: center;
          padding: 32px 20px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background: #fff;
        }

        .chaos-icon {
          font-size: 3rem;
          margin-bottom: 16px;
        }

        .chaos-card h3 {
          font-size: 1rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .chaos-card p {
          color: #64748b;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        /* ─── STEPS FLOW ────────────────────────── */
        .steps-flow {
          display: flex;
          flex-direction: column;
          gap: 0;
          max-width: 640px;
          margin: 48px auto 0;
          position: relative;
        }

        .steps-flow::before {
          content: '';
          position: absolute;
          left: 23px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: #e2e8f0;
        }

        .step-item {
          display: flex;
          gap: 20px;
          align-items: flex-start;
          padding: 20px 0;
          position: relative;
        }

        .step-num {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #1e40af;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.125rem;
          flex-shrink: 0;
          z-index: 1;
        }

        .step-body h3 {
          font-size: 1.125rem;
          font-weight: 700;
          margin-bottom: 4px;
          color: #0f172a;
        }

        .step-body p {
          color: #64748b;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        /* ─── FEATURE SPLIT ─────────────────────── */
        .feature-split {
          display: flex;
          align-items: center;
          gap: 64px;
          flex-wrap: wrap;
        }

        .feature-split.reverse {
          flex-direction: row-reverse;
        }

        .feature-text {
          flex: 1 1 380px;
        }

        .feature-visual {
          flex: 1 1 380px;
          display: flex;
          justify-content: center;
        }

        .feature-label {
          display: inline-block;
          background: #eff6ff;
          color: #1e40af;
          font-weight: 700;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 6px 14px;
          border-radius: 20px;
          margin-bottom: 16px;
        }

        .section-dark .feature-label {
          background: #1e40af;
          color: #fff;
        }

        .feature-text h2 {
          font-size: 1.75rem;
          font-weight: 800;
          line-height: 1.25;
          margin-bottom: 16px;
          color: #0f172a;
        }

        .section-dark .feature-text h2 {
          color: #0f172a;
        }

        .feature-text p {
          color: #475569;
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .feature-list {
          list-style: none;
          padding: 0;
        }

        .feature-list li {
          padding: 6px 0 6px 24px;
          position: relative;
          color: #334155;
          font-size: 0.95rem;
        }

        .feature-list li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #1e40af;
          font-weight: 700;
        }

        /* ─── TRUCK LOADING DEMO ────────────────── */
        .truck-loading-demo {
          background: #fff;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.08);
          border: 1px solid #e2e8f0;
          width: 100%;
          max-width: 400px;
        }

        .demo-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          margin-bottom: 16px;
        }

        .demo-cell {
          aspect-ratio: 1;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 600;
          border: 2px dashed #e2e8f0;
          color: #94a3b8;
          gap: 2px;
        }

        .demo-cell.occupied {
          background: #eff6ff;
          border: 2px solid #0f2a44;
          color: #1e40af;
        }

        .demo-cell.highlight {
          border: 2px dashed #f59e0b;
          background: #fffbeb;
          color: #b45309;
          animation: pulse-border 1.5s ease-in-out infinite;
        }

        @keyframes pulse-border {
          0%, 100% { border-color: #f59e0b; }
          50% { border-color: #fcd34d; }
        }

        .cell-id {
          font-weight: 700;
        }

        .cell-weight {
          font-size: 0.65rem;
          opacity: 0.7;
        }

        .balance-bar {
          background: #f1f5f9;
          border-radius: 8px;
          height: 32px;
          position: relative;
          overflow: hidden;
        }

        .balance-fill {
          height: 100%;
          background: linear-gradient(90deg, #f97316, #fed7aa);
          border-radius: 8px;
          transition: width 0.5s;
        }

        .balance-label {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.75rem;
          font-weight: 700;
          color: #0f172a;
        }

        /* ─── SCAN DEMO ─────────────────────────── */
        .scan-demo {
          width: 100%;
          max-width: 400px;
          background: #0f172a;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,0.2);
        }

        .scan-viewport {
          position: relative;
          height: 240px;
          background: linear-gradient(180deg, #1e293b, #0f172a);
          overflow: hidden;
        }

        .scan-line {
          position: absolute;
          left: 0;
          right: 0;
          height: 2px;
          background: #0f2a44;
          box-shadow: 0 0 16px #0f2a44;
          animation: scan-sweep 2.5s ease-in-out infinite;
        }

        @keyframes scan-sweep {
          0% { top: 5%; }
          50% { top: 90%; }
          100% { top: 5%; }
        }

        .scan-pallet {
          position: absolute;
          width: 60px;
          height: 60px;
          border: 2px solid #f97316;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #f97316;
          font-weight: 700;
          font-size: 0.8rem;
          background: rgba(249,115,22,0.08);
        }

        .scan-result {
          padding: 16px 20px;
          display: flex;
          justify-content: space-between;
          background: #1e293b;
        }

        .scan-ok {
          color: #f97316;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .scan-match {
          color: #94a3b8;
          font-size: 0.85rem;
        }

        /* ─── EVIDENCE DEMO ─────────────────────── */
        .evidence-demo {
          width: 100%;
          max-width: 400px;
        }

        .evidence-card {
          background: #fff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 24px rgba(0,0,0,0.08);
          overflow: hidden;
        }

        .evidence-header {
          background: #f0fdf4;
          padding: 16px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 700;
          color: #0f172a;
          font-size: 0.9rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .evidence-status {
          color: #f97316;
          font-size: 0.8rem;
        }

        .evidence-row {
          padding: 14px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 0.875rem;
          color: #334155;
        }

        .evidence-row:last-child {
          border-bottom: none;
        }

        .evidence-label {
          font-weight: 700;
          color: #64748b;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          width: 80px;
          flex-shrink: 0;
        }

        .sig-box {
          flex: 1;
          height: 40px;
          background: #f8fafc;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sig-box svg {
          width: 120px;
          height: 40px;
        }

        .photo-placeholder {
          color: #64748b;
          font-size: 0.85rem;
        }

        /* ─── PLANNER DASHBOARD (MODERN) ─────── */
        .planner-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .planner-header .feature-label {
          margin-bottom: 16px;
        }

        .dash-kpis {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        .kpi-card {
          background: #fff;
          border-radius: 12px;
          padding: 20px;
          border: 1px solid #e2e8f0;
          text-align: center;
          box-shadow: 0 1px 3px rgba(0,0,0,0.04);
        }

        .kpi-value {
          font-size: 2rem;
          font-weight: 900;
          line-height: 1;
          margin-bottom: 4px;
        }

        .kpi-label {
          font-size: 0.8rem;
          font-weight: 700;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-bottom: 4px;
        }

        .kpi-trend {
          font-size: 0.75rem;
          color: #94a3b8;
        }

        .dash-modern {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 20px;
          min-height: 480px;
        }

        /* Left panel */
        .dash-left {
          background: #fff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
        }

        .dash-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          border-bottom: 1px solid #f1f5f9;
        }

        .dash-toolbar-title {
          font-weight: 800;
          font-size: 0.95rem;
          color: #0f172a;
        }

        .dash-toolbar-date {
          font-size: 0.75rem;
          color: #94a3b8;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .dash-toolbar-date::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #f97316;
          display: inline-block;
          animation: live-pulse 1.5s ease-in-out infinite;
        }

        @keyframes live-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .dash-truck-cards {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .truck-card {
          padding: 16px 20px;
          border-bottom: 1px solid #f1f5f9;
          transition: background 0.15s;
          cursor: default;
        }

        .truck-card:last-child {
          border-bottom: none;
        }

        .truck-card:hover {
          background: #f8fafc;
        }

        .truck-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }

        .truck-card-id {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .truck-plate {
          font-weight: 800;
          font-size: 0.95rem;
          color: #0f172a;
          background: #f1f5f9;
          padding: 2px 10px;
          border-radius: 6px;
          font-family: 'SF Mono', 'Fira Code', monospace;
          letter-spacing: 0.04em;
        }

        .truck-status-badge {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 20px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .truck-status-badge.route {
          background: #eff6ff;
          color: #1e40af;
        }

        .truck-status-badge.loading {
          background: #fffbeb;
          color: #b45309;
        }

        .truck-status-badge.delivered {
          background: #f0fdf4;
          color: #f97316;
        }

        .truck-eta {
          font-size: 0.75rem;
          color: #94a3b8;
          font-weight: 600;
        }

        .truck-card-driver {
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 10px;
        }

        .truck-card-progress {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
        }

        .progress-bar {
          flex: 1;
          height: 6px;
          background: #f1f5f9;
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #0f2a44, #45657f);
          border-radius: 3px;
          transition: width 0.6s ease;
        }

        .progress-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: #64748b;
          white-space: nowrap;
        }

        .truck-mini-grid {
          display: flex;
          gap: 3px;
          flex-wrap: wrap;
        }

        .mini-cell {
          width: 14px;
          height: 14px;
          border-radius: 3px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          transition: background 0.2s;
        }

        .mini-cell.loaded {
          background: #0f2a44;
          border-color: #0f2a44;
        }

        /* Right panel */
        .dash-right {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .dash-map {
          flex: 1;
          background: #fff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
          min-height: 220px;
        }

        .map-bg {
          width: 100%;
          height: 100%;
          min-height: 220px;
          background: linear-gradient(135deg, #eef2ff 0%, #f0fdf4 50%, #eff6ff 100%);
          position: relative;
          overflow: hidden;
        }

        .map-grid-line {
          position: absolute;
          background: rgba(148,163,184,0.12);
        }

        .map-grid-line.h1 { top: 33%; left: 0; right: 0; height: 1px; }
        .map-grid-line.h2 { top: 66%; left: 0; right: 0; height: 1px; }
        .map-grid-line.v1 { left: 33%; top: 0; bottom: 0; width: 1px; }
        .map-grid-line.v2 { left: 66%; top: 0; bottom: 0; width: 1px; }

        .map-dot {
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #0f2a44;
          box-shadow: 0 0 0 4px rgba(15,42,68,0.2);
          z-index: 2;
        }

        .map-dot span {
          position: absolute;
          left: 18px;
          top: -2px;
          font-size: 0.65rem;
          font-weight: 700;
          color: #1e40af;
          white-space: nowrap;
          background: rgba(255,255,255,0.9);
          padding: 1px 6px;
          border-radius: 4px;
        }

        .map-dot.dot1 { top: 30%; left: 45%; background: #0f2a44; }
        .map-dot.dot2 { top: 50%; left: 30%; background: #f59e0b; box-shadow: 0 0 0 4px rgba(245,158,11,0.2); }
        .map-dot.dot2 span { color: #b45309; }
        .map-dot.dot3 { top: 65%; left: 60%; background: #f97316; box-shadow: 0 0 0 4px rgba(249,115,22,0.18); }
        .map-dot.dot3 span { color: #f97316; }
        .map-dot.dot4 { top: 25%; left: 20%; background: #0f2a44; }

        .dot1, .dot4 {
          animation: truck-move 3s ease-in-out infinite;
        }

        @keyframes truck-move {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(4px, -3px); }
        }

        .dash-activity {
          background: #fff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
        }

        .activity-title {
          padding: 14px 18px;
          font-weight: 800;
          font-size: 0.85rem;
          color: #0f172a;
          border-bottom: 1px solid #f1f5f9;
        }

        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 18px;
          border-bottom: 1px solid #f8fafc;
        }

        .activity-item:last-child {
          border-bottom: none;
        }

        .activity-icon {
          font-size: 1rem;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .activity-body {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .activity-text {
          font-size: 0.8rem;
          color: #334155;
          line-height: 1.4;
        }

        .activity-time {
          font-size: 0.7rem;
          color: #94a3b8;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .dash-modern {
            grid-template-columns: 1fr;
          }
          .dash-kpis {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .dash-kpis {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
          .kpi-value {
            font-size: 1.5rem;
          }
        }

        /* ─── CUSTOMERS ─────────────────────────── */
        .customers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 24px;
          margin-top: 48px;
        }

        .customer-card {
          text-align: center;
          padding: 36px 20px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          transition: box-shadow 0.2s;
        }

        .customer-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .customer-icon {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 16px;
        }

        .customer-card h3 {
          font-size: 1.05rem;
          font-weight: 700;
          margin-bottom: 8px;
          color: #0f172a;
        }

        .customer-card p {
          color: #64748b;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        /* ─── VALUE ─────────────────────────────── */
        .value-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          margin-top: 48px;
        }

        .value-card {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 12px;
          padding: 28px 24px;
        }

        .value-check {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.1rem;
          margin-bottom: 16px;
        }

        .value-card h3 {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .value-card p {
          color: #cbd5e1;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        /* ─── VIDEO ─────────────────────────────── */
        .video-wrapper {
          max-width: 720px;
          margin: 0 auto;
        }

        .video-placeholder {
          background: #0f172a;
          border-radius: 12px;
          padding: 80px 40px;
          text-align: center;
          color: #fff;
        }

        .play-btn {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #1e40af;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          margin-bottom: 16px;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .play-btn:hover {
          transform: scale(1.1);
        }

        .video-placeholder p {
          color: #94a3b8;
          margin-bottom: 24px;
        }

        .video-steps {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          font-size: 0.85rem;
          color: #64748b;
        }

        /* ─── MOBILE SCREENS ────────────────────── */
        .mobile-screens {
          display: flex;
          justify-content: center;
          gap: 32px;
          margin-top: 48px;
          flex-wrap: wrap;
        }

        .phone-frame {
          width: 220px;
          background: #fff;
          border-radius: 28px;
          padding: 8px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.12);
        }

        .phone-notch {
          width: 80px;
          height: 6px;
          background: #e2e8f0;
          border-radius: 3px;
          margin: 8px auto 12px;
        }

        .phone-screen {
          background: #f8fafc;
          border-radius: 20px;
          padding: 28px 20px;
          text-align: center;
          min-height: 280px;
        }

        .phone-icon {
          font-size: 2.5rem;
          margin-bottom: 12px;
        }

        .phone-screen h3 {
          font-size: 1rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 16px;
        }

        .phone-screen ul {
          list-style: none;
          padding: 0;
          text-align: left;
        }

        .phone-screen li {
          padding: 10px 12px;
          background: #fff;
          border-radius: 8px;
          margin-bottom: 8px;
          font-size: 0.85rem;
          color: #334155;
          border: 1px solid #e2e8f0;
        }

        /* ─── TESTIMONIALS ──────────────────────── */
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          margin-top: 48px;
          margin-bottom: 48px;
        }

        .testimonial-card {
          background: #fff;
          border-radius: 12px;
          padding: 32px 28px;
          border: 1px solid #e2e8f0;
          position: relative;
        }

        .quote-mark {
          font-size: 4rem;
          line-height: 1;
          color: #fff7ed;
          font-family: Georgia, serif;
          position: absolute;
          top: 16px;
          left: 20px;
        }

        .quote-text {
          font-size: 1rem;
          line-height: 1.6;
          color: #334155;
          position: relative;
          z-index: 1;
          margin-bottom: 20px;
          font-style: italic;
        }

        .quote-author strong {
          display: block;
          font-size: 0.9rem;
          color: #0f172a;
        }

        .quote-author span {
          font-size: 0.8rem;
          color: #64748b;
        }

        .trust-badges {
          display: flex;
          justify-content: center;
          gap: 32px;
          flex-wrap: wrap;
          color: #64748b;
          font-size: 0.9rem;
          font-weight: 600;
        }

        /* ─── FORM ──────────────────────────────── */
        .demo-form {
          max-width: 800px;
          margin: 0 auto;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .form-group label {
          display: block;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-bottom: 8px;
          color: #cbd5e1;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 8px;
          background: rgba(255,255,255,0.08);
          color: #fff;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .form-group input::placeholder {
          color: #64748b;
        }

        .form-group input:focus,
        .form-group select:focus {
          border-color: #45657f;
        }

        .form-group select option {
          background: #1e3a5f;
          color: #fff;
        }

        .form-actions {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .form-success {
          text-align: center;
          padding: 48px 0;
        }

        .success-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin-bottom: 16px;
        }

        .form-success h3 {
          font-size: 1.5rem;
          margin-bottom: 8px;
        }

        .form-success p {
          color: #cbd5e1;
        }

        /* ─── FOOTER ────────────────────────────── */
        .footer {
          background: #0f172a;
          color: #94a3b8;
          padding: 40px 0;
        }

        .footer-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        .footer-brand {
          font-size: 1.1rem;
          font-weight: 800;
          color: #fff;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .footer-links {
          display: flex;
          gap: 24px;
          font-size: 0.85rem;
        }

        .footer-links a:hover {
          color: #fff;
        }

        .footer-copy {
          font-size: 0.8rem;
          width: 100%;
          text-align: center;
          margin-top: 16px;
        }

        /* ─── RESPONSIVE ────────────────────────── */
        @media (max-width: 768px) {
          .hero {
            padding: 120px 24px 60px;
          }

          .hero h1 {
            font-size: 2rem;
          }

          .section-title {
            font-size: 1.75rem;
          }

          .feature-split {
            gap: 32px;
          }

          .feature-text h2 {
            font-size: 1.5rem;
          }

          .truck-grid {
            grid-template-columns: repeat(4, 44px);
            grid-template-rows: repeat(3, 44px);
          }

          .nav {
            padding: 16px 24px;
          }

          .mobile-screens {
            gap: 20px;
          }

          .phone-frame {
            width: 180px;
          }

          .dash-row {
            grid-template-columns: 60px 1fr 50px 70px;
            font-size: 0.75rem;
            padding: 10px 12px;
          }
        }

        @media (max-width: 480px) {
          .hero h1 {
            font-size: 1.75rem;
          }

          .section {
            padding: 64px 0;
          }

          .section-title {
            font-size: 1.5rem;
          }

          .form-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .footer-inner {
            flex-direction: column;
            text-align: center;
          }

          .footer-links {
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}
