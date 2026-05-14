import React from 'react';
import Head from 'next/head';

export default function ExtractionStudioPromoPage() {
  return (
    <>
      <Head>
        <title>Extraction Studio | Zayvon</title>
        <meta
          name="description"
          content="Extraction Studio turns complex documents into reliable, review-ready structured data with template-driven extraction, staged validation, and human approval control."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0b1320" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="studio-page">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <header className="topbar">
          <a href="/" className="brand">Zayvon</a>
          <nav className="top-links">
            <a href="/use-cases">Use Cases</a>
            <a href="/architecture">Architecture</a>
            <a href="mailto:info@synergytechhub.com" className="cta-link">info@synergytechhub.com</a>
          </nav>
        </header>

        <main>
          <section className="hero">
            <p className="eyebrow">DOCUMENT AI PLATFORM</p>
            <h1>Extraction Studio</h1>
            <p className="lead">
              Convert transport forms, invoices, claims, healthcare records, and compliance PDFs into clean
              structured outputs with template-driven AI and review checkpoints your operations team can trust.
            </p>
            <p className="hero-contact">
              Contact us directly at <a href="mailto:info@synergytechhub.com">info@synergytechhub.com</a>
            </p>
          </section>

          <section id="how" className="section">
            <h2>How it works in production</h2>
            <div className="steps-grid">
              <article className="step-card">
                <span className="step-no">01</span>
                <h3>Design templates</h3>
                <p>Define sections, extraction regions, and field mappings once for each document family.</p>
              </article>
              <article className="step-card">
                <span className="step-no">02</span>
                <h3>Run staged extraction</h3>
                <p>Layout detection, field extraction, validation, and normalization run as controlled stages.</p>
              </article>
              <article className="step-card">
                <span className="step-no">03</span>
                <h3>Review with confidence</h3>
                <p>Analysts can correct values, approve records, and push only trusted data downstream.</p>
              </article>
              <article className="step-card">
                <span className="step-no">04</span>
                <h3>Improve continuously</h3>
                <p>Prompt versions, test runs, and correction history create a measurable feedback loop.</p>
              </article>
            </div>
          </section>

          <section className="section features">
            <h2>Built for compliance-sensitive operations</h2>
            <div className="feature-grid">
              <div className="feature-item">
                <h3>Template + Prompt Versioning</h3>
                <p>Track every prompt evolution, keep last-known-good versions, and rollback safely.</p>
              </div>
              <div className="feature-item">
                <h3>Human-in-the-loop Approval</h3>
                <p>Operators approve or reject records before they hit ERP, TMS, or case systems.</p>
              </div>
              <div className="feature-item">
                <h3>PII Scan and Masking Rules</h3>
                <p>Detect and mask sensitive values in extraction sessions to support privacy programs.</p>
              </div>
              <div className="feature-item">
                <h3>API-First Integration</h3>
                <p>Connect to your existing backend with session, results, and template endpoints.</p>
              </div>
            </div>
          </section>

          <section className="section use-cases">
            <h2>Common deployment scenarios</h2>
            <div className="chip-wrap">
              <span className="chip">Transport and CMR extraction</span>
              <span className="chip">Invoice and PO reconciliation</span>
              <span className="chip">Insurance claim intake</span>
              <span className="chip">Medical document triage</span>
              <span className="chip">Government permit workflows</span>
              <span className="chip">Legal contract data capture</span>
            </div>
          </section>

          <section className="section final-cta">
            <h2>Want this running on your stack?</h2>
            <p>
              We can deploy Extraction Studio with your data boundaries, your AI routing policy,
              and your operational controls.
            </p>
            <p className="hero-contact">
              Contact: <a href="mailto:info@synergytechhub.com">info@synergytechhub.com</a>
            </p>
          </section>
        </main>
      </div>

      <style jsx>{`
        .studio-page {
          position: relative;
          min-height: 100vh;
          background:
            radial-gradient(circle at 82% 8%, rgba(21, 195, 255, 0.28), transparent 36%),
            radial-gradient(circle at 12% 88%, rgba(81, 255, 148, 0.18), transparent 42%),
            linear-gradient(155deg, #06101b 0%, #0b1527 48%, #0e1b32 100%);
          color: #e6edf7;
          overflow: hidden;
          font-family: 'IBM Plex Sans', system-ui, sans-serif;
        }

        .ambient {
          position: absolute;
          border-radius: 999px;
          filter: blur(70px);
          opacity: 0.45;
          pointer-events: none;
          animation: drift 13s ease-in-out infinite;
        }

        .ambient-one {
          width: 340px;
          height: 340px;
          background: #1dd3ff;
          top: -120px;
          right: -70px;
        }

        .ambient-two {
          width: 420px;
          height: 420px;
          background: #49ff93;
          bottom: -200px;
          left: -110px;
          animation-delay: 1.8s;
        }

        .topbar {
          width: min(1140px, calc(100% - 2rem));
          margin: 1.2rem auto 0;
          padding: 0.9rem 1.1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 999px;
          backdrop-filter: blur(8px);
          background: rgba(6, 13, 24, 0.56);
          position: relative;
          z-index: 5;
        }

        .brand {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          letter-spacing: 0.02em;
          color: #f8fbff;
        }

        .top-links {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 0.92rem;
          color: #c7d6eb;
        }

        .top-links a:hover {
          color: #ffffff;
        }

        .cta-link {
          padding: 0.46rem 0.9rem;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.07);
        }

        main {
          width: min(1140px, calc(100% - 2rem));
          margin: 0 auto;
          padding: 3.6rem 0 4.5rem;
          position: relative;
          z-index: 4;
        }

        .hero {
          max-width: 760px;
          animation: reveal 0.75s ease forwards;
        }

        .eyebrow {
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #7fd9f8;
          margin-bottom: 1rem;
        }

        h1,
        h2,
        h3 {
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1.06;
          letter-spacing: -0.01em;
        }

        h1 {
          font-size: clamp(2.1rem, 8vw, 4.5rem);
          color: #f7fbff;
          margin-bottom: 1rem;
        }

        .lead {
          color: #bfd0e6;
          font-size: clamp(1rem, 2.2vw, 1.24rem);
          line-height: 1.62;
          max-width: 680px;
        }

        .hero-contact {
          margin-top: 1rem;
          color: #d6e4f8;
          font-size: 0.98rem;
        }

        .hero-contact a {
          color: #7ee7ff;
          text-decoration: underline;
        }

        .hero-actions {
          margin-top: 1.7rem;
          display: flex;
          gap: 0.8rem;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.76rem 1.18rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.96rem;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }

        .btn:hover {
          transform: translateY(-2px);
        }

        .btn-primary {
          background: linear-gradient(95deg, #16b6f6, #1ae28f);
          color: #04101b;
          box-shadow: 0 10px 22px rgba(18, 196, 231, 0.28);
        }

        .btn-ghost {
          border: 1px solid rgba(255, 255, 255, 0.24);
          color: #e8f1fb;
          background: rgba(255, 255, 255, 0.03);
        }

        .section {
          margin-top: 4rem;
        }

        h2 {
          font-size: clamp(1.6rem, 4vw, 2.4rem);
          margin-bottom: 1.1rem;
          color: #f4fbff;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.95rem;
          margin-top: 1.2rem;
        }

        .step-card,
        .feature-item {
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 16px;
          padding: 1.1rem;
          background: rgba(8, 18, 32, 0.75);
        }

        .step-no {
          display: inline-block;
          color: #6fd7f8;
          font-size: 0.77rem;
          letter-spacing: 0.14em;
          margin-bottom: 0.55rem;
          font-weight: 700;
        }

        .step-card p,
        .feature-item p,
        .final-cta p {
          color: #c2d2e6;
          line-height: 1.55;
          margin-top: 0.45rem;
          font-size: 0.95rem;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.95rem;
        }

        .chip-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 0.62rem;
          margin-top: 1.1rem;
        }

        .chip {
          padding: 0.52rem 0.9rem;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.05);
          color: #e0ecfb;
          font-size: 0.9rem;
        }

        .final-cta {
          border: 1px solid rgba(102, 240, 196, 0.26);
          border-radius: 20px;
          padding: clamp(1rem, 4vw, 2rem);
          background:
            linear-gradient(145deg, rgba(11, 28, 47, 0.78), rgba(8, 20, 36, 0.85)),
            radial-gradient(circle at 90% 5%, rgba(35, 208, 255, 0.24), transparent 36%);
          display: grid;
          gap: 0.9rem;
        }

        .final-cta .btn {
          width: fit-content;
        }

        @keyframes drift {
          0% { transform: translate(0px, 0px); }
          50% { transform: translate(-22px, 16px); }
          100% { transform: translate(0px, 0px); }
        }

        @keyframes reveal {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .topbar {
            border-radius: 16px;
            align-items: flex-start;
            gap: 0.8rem;
            flex-direction: column;
          }

          .top-links {
            width: 100%;
            flex-wrap: wrap;
            gap: 0.6rem 0.9rem;
          }

          .steps-grid,
          .feature-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
