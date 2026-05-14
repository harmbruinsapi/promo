import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import LanguageSelector from '../components/LanguageSelector';
import { detectLanguage } from '../i18n/translations';

type PageCopy = {
  title: string;
  subtitle: string;
  tag: string;
  back: string;
  highlight1: string;
  highlight2: string;
  highlight3: string;
  sectionPainTitle: string;
  pain1Title: string;
  pain1Desc: string;
  pain2Title: string;
  pain2Desc: string;
  pain3Title: string;
  pain3Desc: string;
  sectionFlowTitle: string;
  flow1Title: string;
  flow1Desc: string;
  flow2Title: string;
  flow2Desc: string;
  flow3Title: string;
  flow3Desc: string;
  flow4Title: string;
  flow4Desc: string;
  sectionFeaturesTitle: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  feature4Title: string;
  feature4Desc: string;
  sectionTableTitle: string;
  tableHead1: string;
  tableHead2: string;
  tableHead3: string;
  tableHead4: string;
  tableHead5: string;
  tableBanner: string;
  tableRow1: string;
  tableRow2: string;
  tableRow3: string;
  sectionScreensTitle: string;
  screen1: string;
  screen2: string;
  screen3: string;
  sectionSecurityTitle: string;
  security1: string;
  security2: string;
  security3: string;
  security4: string;
  sectionCtaTitle: string;
  sectionCtaDesc: string;
  ctaPrimary: string;
  ctaSecondary: string;
  ctaTertiary: string;
};

const copy: Record<string, PageCopy> = {
  en: {
    title: 'Cargo Driver Assistant',
    subtitle: 'Real-time photo intake, auto-organized cargo, and instant planner updates in one simple flow.',
    tag: 'AI logistics workflow for drivers',
    back: '← Back to Home',
    highlight1: 'Instant workspace assignment',
    highlight2: 'Auto cargo ordering',
    highlight3: 'Planner notified on completion',
    sectionPainTitle: 'Why teams switch',
    pain1Title: 'Photo chaos on the dock',
    pain1Desc: 'Images live on phones with no clear customer or workspace mapping.',
    pain2Title: 'Manual cargo ordering',
    pain2Desc: 'Drivers spend time reorganizing instead of loading and leaving.',
    pain3Title: 'Planner blind spots',
    pain3Desc: 'No immediate signal that a load is ready and verified.',
    sectionFlowTitle: 'One clean driver flow',
    flow1Title: 'Drop or capture photos',
    flow1Desc: 'Drag photos or take a live shot. Every image is linked to the workspace/customer.',
    flow2Title: 'Cargo auto-organizes',
    flow2Desc: 'The edit view becomes a fast preview, not a manual reordering task.',
    flow3Title: 'Load plan shows essentials',
    flow3Desc: 'Simple table view with item, description, customer, amount, size.',
    flow4Title: 'Planner gets the signal',
    flow4Desc: 'A workspace message confirms the load and prompts next action.',
    sectionFeaturesTitle: 'Built for hands-on logistics',
    feature1Title: 'Quick photo intake zone',
    feature1Desc: 'Drop or shoot. The system attaches photos to the active workspace/customer automatically.',
    feature2Title: 'Auto cargo layout',
    feature2Desc: 'No dragging. The system organizes cargo and shows a clean preview.',
    feature3Title: 'Simplified load plan',
    feature3Desc: 'Remove the complex list. Keep the table your team actually uses.',
    feature4Title: 'Planner-ready update',
    feature4Desc: 'Auto message with counts and customer context when cargo edit completes.',
    sectionTableTitle: 'Load plan table preview',
    tableHead1: 'Item',
    tableHead2: 'Description',
    tableHead3: 'Customer',
    tableHead4: 'Amount',
    tableHead5: 'Size',
    tableBanner: 'AI Cloud Act compliant on EU-only servers',
    tableRow1: 'Europallet',
    tableRow2: 'H1 Pallet',
    tableRow3: 'Crate',
    sectionScreensTitle: 'Screens your team already understands',
    screen1: 'Photo intake with workspace assignment',
    screen2: 'Cargo preview with auto layout',
    screen3: 'Map view + planner message',
    sectionSecurityTitle: 'Operational confidence',
    security1: 'Workspace and customer mapping at the point of capture.',
    security2: 'Audit-friendly messaging from driver to planner.',
    security3: 'Clean tables for quick verification on any device.',
    security4: 'AI Cloud Act compliant processing on EU-only servers.',
    sectionCtaTitle: 'Ready to streamline the dock?',
    sectionCtaDesc: 'See a live walkthrough of the cargo driver assistant for your operation.',
    ctaPrimary: 'info@synergytechhub.com',
    ctaSecondary: 'View Technical Details',
    ctaTertiary: 'Read Our Story'
  },
  nl: {
    title: 'Cargo Driver Assistant',
    subtitle: 'Realtime foto intake, automatische indeling en directe updates naar de planner.',
    tag: 'AI logistieke workflow voor chauffeurs',
    back: '← Terug naar Home',
    highlight1: 'Directe workspace toewijzing',
    highlight2: 'Automatische cargo indeling',
    highlight3: 'Planner krijgt direct bericht',
    sectionPainTitle: 'Waarom teams overstappen',
    pain1Title: 'Foto\'s zonder context',
    pain1Desc: 'Beelden blijven op telefoons zonder duidelijke klant of workspace.',
    pain2Title: 'Handmatige herindeling',
    pain2Desc: 'Chauffeurs verliezen tijd aan slepen in plaats van laden.',
    pain3Title: 'Planner mist signaal',
    pain3Desc: 'Geen directe melding dat een laadronde klaar is.',
    sectionFlowTitle: 'Een heldere workflow',
    flow1Title: 'Drop of maak foto\'s',
    flow1Desc: 'Sleep of fotografeer. Alles wordt gekoppeld aan de juiste workspace/klant.',
    flow2Title: 'Cargo ordent zichzelf',
    flow2Desc: 'Bewerken wordt een snelle preview, geen handmatig werk.',
    flow3Title: 'Laadplan met alleen essentials',
    flow3Desc: 'Tabel met item, beschrijving, klant, aantal, grootte.',
    flow4Title: 'Planner krijgt het signaal',
    flow4Desc: 'Werkruimte bericht met bevestiging en volgende stap.',
    sectionFeaturesTitle: 'Gemaakt voor de werkvloer',
    feature1Title: 'Snelle foto intake zone',
    feature1Desc: 'Drop of foto. Automatisch gekoppeld aan workspace en klant.',
    feature2Title: 'Auto cargo layout',
    feature2Desc: 'Geen slepen. Het systeem toont een automatische indeling.',
    feature3Title: 'Vereenvoudigd laadplan',
    feature3Desc: 'Geen complexe lijst, alleen de tabel die nodig is.',
    feature4Title: 'Planner-update klaar',
    feature4Desc: 'Automatisch bericht met aantallen en klantcontext.',
    sectionTableTitle: 'Laadplan tabel voorbeeld',
    tableHead1: 'Item',
    tableHead2: 'Omschrijving',
    tableHead3: 'Klant',
    tableHead4: 'Aantal',
    tableHead5: 'Grootte',
    tableBanner: 'AI Cloud Act compliant op EU-servers',
    tableRow1: 'Europallet',
    tableRow2: 'H1 Pallet',
    tableRow3: 'Krat',
    sectionScreensTitle: 'Schermen die je team direct snapt',
    screen1: 'Foto intake met workspace toewijzing',
    screen2: 'Cargo preview met automatische indeling',
    screen3: 'Kaartweergave + planner bericht',
    sectionSecurityTitle: 'Operationele zekerheid',
    security1: 'Workspace en klant koppeling bij het maken van foto\'s.',
    security2: 'Auditvriendelijke berichten van chauffeur naar planner.',
    security3: 'Heldere tabellen voor snelle controle op elk device.',
    security4: 'AI Cloud Act compliant verwerking op EU-servers.',
    sectionCtaTitle: 'Dock versnellen?',
    sectionCtaDesc: 'Vraag een live walkthrough van de cargo driver assistant.',
    ctaPrimary: 'info@synergytechhub.com',
    ctaSecondary: 'Bekijk Technische Details',
    ctaTertiary: 'Lees Ons Verhaal'
  }
};

export default function CargoAssistantPage() {
  const language = detectLanguage();
  const t = copy[language] || copy.en;

  return (
    <>
      <Head>
        <title>Cargo Driver Assistant | Zayvon</title>
        <meta
          name="description"
          content="Real-time cargo photo intake, automatic load organization, and planner-ready updates."
        />
      </Head>

      <LanguageSelector />

      <div className="page">
        <nav className="nav">
          <Link href="/">{t.back}</Link>
        </nav>

        <header className="hero">
          <div className="hero-eyebrow">{t.tag}</div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
          <div className="hero-highlights">
            <div>{t.highlight1}</div>
            <div>{t.highlight2}</div>
            <div>{t.highlight3}</div>
          </div>
          <div className="hero-cta">
            <a href="mailto:info@synergytechhub.com" className="btn primary">{t.ctaPrimary}</a>
            <Link href="/story" className="btn ghost">{t.ctaTertiary}</Link>
            <a href="/architecture" className="btn ghost">{t.ctaSecondary}</a>
          </div>
        </header>

        <section className="section">
          <h2>{t.sectionPainTitle}</h2>
          <div className="grid pain">
            <article>
              <h3>{t.pain1Title}</h3>
              <p>{t.pain1Desc}</p>
            </article>
            <article>
              <h3>{t.pain2Title}</h3>
              <p>{t.pain2Desc}</p>
            </article>
            <article>
              <h3>{t.pain3Title}</h3>
              <p>{t.pain3Desc}</p>
            </article>
          </div>
        </section>

        <section className="section flow">
          <h2>{t.sectionFlowTitle}</h2>
          <div className="flow-steps">
            <div className="flow-card">
              <span>01</span>
              <h3>{t.flow1Title}</h3>
              <p>{t.flow1Desc}</p>
            </div>
            <div className="flow-card">
              <span>02</span>
              <h3>{t.flow2Title}</h3>
              <p>{t.flow2Desc}</p>
            </div>
            <div className="flow-card">
              <span>03</span>
              <h3>{t.flow3Title}</h3>
              <p>{t.flow3Desc}</p>
            </div>
            <div className="flow-card">
              <span>04</span>
              <h3>{t.flow4Title}</h3>
              <p>{t.flow4Desc}</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2>{t.sectionFeaturesTitle}</h2>
          <div className="grid features">
            <article>
              <h3>{t.feature1Title}</h3>
              <p>{t.feature1Desc}</p>
            </article>
            <article>
              <h3>{t.feature2Title}</h3>
              <p>{t.feature2Desc}</p>
            </article>
            <article>
              <h3>{t.feature3Title}</h3>
              <p>{t.feature3Desc}</p>
            </article>
            <article>
              <h3>{t.feature4Title}</h3>
              <p>{t.feature4Desc}</p>
            </article>
          </div>
        </section>

        <section className="section table-section">
          <div className="table-header">
            <h2>{t.sectionTableTitle}</h2>
            <div className="table-meta">
              <span className="table-badge">Live in Cargo Edit</span>
              <span className="table-banner">{t.tableBanner}</span>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{t.tableHead1}</th>
                  <th>{t.tableHead2}</th>
                  <th>{t.tableHead3}</th>
                  <th>{t.tableHead4}</th>
                  <th>{t.tableHead5}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t.tableRow1}</td>
                  <td>Standard pallet load</td>
                  <td>Customer 1</td>
                  <td>12</td>
                  <td>1200x800x144</td>
                </tr>
                <tr>
                  <td>{t.tableRow2}</td>
                  <td>Heavy pallet stack</td>
                  <td>Customer 1</td>
                  <td>6</td>
                  <td>1200x1000x160</td>
                </tr>
                <tr>
                  <td>{t.tableRow3}</td>
                  <td>Fragile goods</td>
                  <td>Customer 1</td>
                  <td>18</td>
                  <td>600x400x400</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="section screens">
          <h2>{t.sectionScreensTitle}</h2>
          <div className="grid screens-grid">
            <figure>
              <img src="/images/cargo-left.png" alt={t.screen1} />
              <figcaption>{t.screen1}</figcaption>
            </figure>
            <figure>
              <img src="/images/cargo-middle.png" alt={t.screen2} />
              <figcaption>{t.screen2}</figcaption>
            </figure>
            <figure>
              <img src="/images/cargo-right.png" alt={t.screen3} />
              <figcaption>{t.screen3}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section security">
          <h2>{t.sectionSecurityTitle}</h2>
          <div className="grid security-grid">
            <div>{t.security1}</div>
            <div>{t.security2}</div>
            <div>{t.security3}</div>
            <div>{t.security4}</div>
          </div>
        </section>

        <section className="cta">
          <h2>{t.sectionCtaTitle}</h2>
          <p>{t.sectionCtaDesc}</p>
          <div className="hero-cta">
            <a href="mailto:info@synergytechhub.com" className="btn primary">{t.ctaPrimary}</a>
            <Link href="/story" className="btn ghost">{t.ctaTertiary}</Link>
            <a href="/architecture" className="btn ghost">{t.ctaSecondary}</a>
          </div>
        </section>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;600&display=swap');

        :global(body) {
          background: #f7f6f3;
        }

        .page {
          font-family: 'Space Grotesk', system-ui, -apple-system, sans-serif;
          color: #0f172a;
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px 20px 80px;
        }

        .nav {
          margin: 20px 0 40px;
          font-weight: 600;
        }

        .nav a {
          color: #f97316;
          text-decoration: none;
        }

        .hero {
          background: radial-gradient(circle at top left, #ccfbf1 0%, #e2e8f0 45%, #ffedd5 100%);
          border-radius: 24px;
          padding: 64px 48px;
          box-shadow: 0 24px 50px rgba(15, 23, 42, 0.12);
          border: 1px solid rgba(15, 118, 110, 0.2);
        }

        .hero-eyebrow {
          text-transform: uppercase;
          font-size: 12px;
          letter-spacing: 0.2em;
          color: #f97316;
          font-weight: 700;
          margin-bottom: 18px;
        }

        .hero h1 {
          font-size: clamp(2.6rem, 3.5vw, 4rem);
          margin: 0 0 16px;
          font-weight: 700;
        }

        .hero p {
          font-size: 1.1rem;
          max-width: 720px;
          color: #334155;
        }

        .hero-highlights {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 16px;
          margin: 30px 0 34px;
        }

        .hero-highlights div {
          background: rgba(255, 255, 255, 0.6);
          border-radius: 14px;
          padding: 16px 18px;
          font-weight: 600;
          color: #0f172a;
        }

        .hero-cta {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .btn {
          padding: 14px 26px;
          border-radius: 999px;
          text-decoration: none;
          font-weight: 600;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn.primary {
          background: #f97316;
          color: #ffffff;
          box-shadow: 0 12px 24px rgba(15, 118, 110, 0.25);
        }

        .btn.ghost {
          border: 2px solid #f97316;
          color: #f97316;
        }

        .btn:hover {
          transform: translateY(-2px);
        }

        .section {
          margin: 80px 0;
        }

        .section h2 {
          font-size: 2.2rem;
          margin-bottom: 28px;
        }

        .grid {
          display: grid;
          gap: 20px;
        }

        .grid article,
        .grid > div {
          background: #ffffff;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
          border: 1px solid rgba(15, 118, 110, 0.1);
        }

        .grid article h3 {
          margin-top: 0;
          font-size: 1.2rem;
        }

        .pain {
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        }

        .flow {
          background: #0f172a;
          color: #e2e8f0;
          padding: 60px 50px;
          border-radius: 22px;
        }

        .flow h2 {
          color: #f8fafc;
        }

        .flow-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .flow-card {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 22px;
        }

        .flow-card span {
          font-family: 'IBM Plex Mono', monospace;
          color: #fbbf24;
          font-weight: 600;
        }

        .features {
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        }

        .table-section {
          background: #fff7ed;
          border-radius: 22px;
          padding: 40px;
          border: 1px solid #fdba74;
        }

        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .table-meta {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .table-badge {
          background: #f97316;
          color: #ffffff;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 12px;
        }

        .table-banner {
          background: linear-gradient(90deg, rgba(15, 118, 110, 0.18), rgba(34, 197, 94, 0.18));
          border: 1px solid rgba(15, 118, 110, 0.4);
          color: #0f172a;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .table-wrap {
          margin-top: 20px;
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: #ffffff;
          border-radius: 14px;
          overflow: hidden;
          font-size: 14px;
        }

        th,
        td {
          padding: 14px 16px;
          text-align: left;
        }

        th {
          background: #0f172a;
          color: #f8fafc;
          font-weight: 600;
        }

        tbody tr:nth-child(even) {
          background: #f8fafc;
        }

        .screens-grid {
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        }

        .screens figure {
          margin: 0;
          background: #ffffff;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 14px 26px rgba(15, 23, 42, 0.12);
        }

        .screens img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .screens figcaption {
          padding: 16px;
          font-weight: 600;
        }

        .security {
          background: #f0fdfa;
          padding: 40px;
          border-radius: 22px;
        }

        .security-grid {
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        }

        .cta {
          text-align: center;
          background: #0f172a;
          color: #f8fafc;
          padding: 60px 40px;
          border-radius: 24px;
        }

        .cta p {
          color: #cbd5f5;
          margin-bottom: 30px;
        }

        @media (max-width: 768px) {
          .hero {
            padding: 42px 24px;
          }

          .section {
            margin: 60px 0;
          }

          .flow {
            padding: 40px 24px;
          }

          .table-section {
            padding: 28px;
          }
        }
      `}</style>
    </>
  );
}
