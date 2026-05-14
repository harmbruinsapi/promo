import React, { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

type Language = 'en' | 'nl';

const contactEmail = 'info@synergytechhub.com';

const translations = {
  en: {
    metaTitle: 'Medicines Safety Flow | Zayvon',
    metaDescription: 'Zayvon medicines workflow for controlled intake, validation, reviewer approval, publishing, and audit evidence.',
    backToHome: 'Back to Home',
    directContact: 'Direct contact:',
    userStartEyebrow: 'Ask real users first',
    userStartTitle: 'The real problem is the medicine handoff, not the screen',
    userStartText: 'Zayvon starts by asking the people doing the work where the medicine story begins, where safety checks break down, and who needs proof before a record can move.',
    userQuestionsLabel: 'Questions for real medicine users',
    userQuestions: [
      'Where do medicine changes enter today: scan, PDF, export, handover, or phone note?',
      'Which risky interaction, missing dosage, or unclear instruction must be blocked automatically?',
      'Who may approve, correct, hand over, and publish the medicine record?',
    ],
    brandSubtitle: 'Medicines workflow automation',
    heroEyebrow: 'Operational medicine data flow',
    heroTitle: 'Safer Medicine Management With Zayvon',
    heroLead: 'Zayvon turns medicine information from scans, documents, handovers, and system exports into a controlled flow: scan, safety gate, reviewer approval, structured handover, and audit-ready publish.',
    flowButton: 'View Medicine Flow',
    controlsButton: 'Safety Controls',
    reviewQueue: 'Safety Review Queue',
    sourceLinked: 'RVG/source linked',
    boardRows: [
      { label: 'Paracetamol 500 mg', status: 'Ready for reviewer', tone: 'review' },
      { label: 'Metformin 850 mg', status: 'Safety Gate blocked', tone: 'warning' },
      { label: 'Amoxicillin 250 mg', status: 'Approved for handover', tone: 'approved' },
      { label: 'Insulin glargine', status: 'Needs source check', tone: 'warning' },
    ],
    workEyebrow: 'How the medicines flow works',
    workTitle: 'Scan, block risk, hand over with proof',
    workText: 'The flow is intentionally practical. It follows the work real teams already do, then adds the safety gate, structured administration, and audit trail they need.',
    workPanels: [
      {
        title: 'Automated Safety Gate',
        label: 'Safety control',
        text: 'Zayvon stops unsafe or incomplete medicine rows before they can move forward.',
        bullets: ['Risky interaction flags', 'Missing dosage stop', 'Duplicate medicine check'],
      },
      {
        title: 'Efficient Scanning & Administration',
        label: 'Daily work',
        text: 'Teams scan or import the source and Zayvon prepares the structured medicine row for review.',
        bullets: ['RVG, barcode, label, PDF, or export', 'Dosage and route fields', 'Source evidence always attached'],
      },
      {
        title: 'Structured Handover & Audit Trail',
        label: 'Accountability',
        text: 'Every approval, correction, handover, and publish action is visible later.',
        bullets: ['Who did what and when', 'Assigned action points', 'Export and rollback history'],
      },
    ],
    realEyebrow: 'Real situation',
    realTitle: 'The real problem: medicine data breaks when the handoff is unclear',
    realText: 'The risk is usually not one bad screen. It is the gap between source documents, scans, human review, approvals, shift handovers, and system updates. Zayvon makes that handoff visible before it becomes patient risk.',
    challenges: [
      { index: 'A', title: 'Mixed Sources', text: 'Medicine lists arrive from scans, PDFs, notes, exports, and late care updates.' },
      { index: 'B', title: 'Unsafe Gaps', text: 'Risky combinations, missing dosage, and unclear instructions can pass by email.' },
      { index: 'C', title: 'Unclear Ownership', text: 'It is hard to see who checked, approved, handed over, or changed a record.' },
    ],
    zayvonFlowEyebrow: 'Zayvon flow',
    zayvonFlowTitle: 'From user question to approved medicine record',
    flowSteps: [
      { number: '01', title: 'Ask Real Users', text: 'Start with nurses, pharmacists, care coordinators, and operations teams to understand where medicine work fails today.' },
      { number: '02', title: 'Scan & Intake', text: 'Scan RVG, barcode, label, PDF, or export data and attach the source to each medicine row.' },
      { number: '03', title: 'Safety Gate', text: 'Block risky combinations, duplicate rows, missing dosage, unclear instructions, or expired source evidence.' },
      { number: '04', title: 'Administration', text: 'Record dosage, frequency, route, timing, owner, and status once the row passes required checks.' },
      { number: '05', title: 'Handover', text: 'Send the structured handover with assigned action points so the next role knows exactly what changed.' },
      { number: '06', title: 'Audit Publish', text: 'Publish approved records with who-did-what logs, timestamps, source links, and rollback context.' },
    ],
    controlsEyebrow: 'Safety controls',
    controlsTitle: 'Built for review, not blind automation',
    controlsText: 'Zayvon does not turn medicine data into an unchecked black box. It creates a structured workflow where every value has a source, the Safety Gate blocks risky records, every change is visible, and approval remains a human responsibility.',
    controls: [
      'Source document, scan, or export attached to every medicine row',
      'Safety Gate blocks missing dosage, duplicates, and risky combinations',
      'Human approval before publishing or downstream sync',
      'Role-based permissions for reviewer, handover owner, and publisher',
      'Correction history per medicine field',
      'Export log and rollback context for every downstream update',
    ],
    outcomes: [
      { metric: '1', title: 'Single review queue', text: 'Operators see medicine records, scan evidence, Safety Gate status, and approval state together.' },
      { metric: '0', title: 'No silent publish', text: 'Records cannot move downstream until required review and handover gates are complete.' },
      { metric: 'Full', title: 'Audit trace', text: 'Each scan, correction, approval, handover, and export is logged for later reconstruction.' },
    ],
    ctaEyebrow: 'Bring your medicine handoff into Zayvon',
    ctaTitle: 'Discuss Your Medicines Flow',
    ctaText: 'Share your current intake sources and approval steps. Zayvon can map the flow into a controlled pilot without replacing your whole system landscape.',
  },
  nl: {
    metaTitle: 'Medicatieveiligheid Flow | Zayvon',
    metaDescription: 'Zayvon medicatieflow voor gecontroleerde intake, validatie, reviewer-goedkeuring, publicatie en auditbewijs.',
    backToHome: 'Terug naar Home',
    directContact: 'Direct contact:',
    userStartEyebrow: 'Vraag echte gebruikers eerst',
    userStartTitle: 'Het echte probleem is de medicatie-overdracht, niet het scherm',
    userStartText: 'Zayvon begint bij de mensen die het werk doen: waar start het medicatieverhaal, waar breken veiligheidscontroles, en wie heeft bewijs nodig voordat een record verder mag?',
    userQuestionsLabel: 'Vragen voor echte medicatiegebruikers',
    userQuestions: [
      'Waar komen medicatiewijzigingen vandaag binnen: scan, PDF, export, overdracht of telefoontje?',
      'Welke risicovolle interactie, ontbrekende dosering of onduidelijke instructie moet automatisch worden geblokkeerd?',
      'Wie mag het medicatierecord goedkeuren, corrigeren, overdragen en publiceren?',
    ],
    brandSubtitle: 'Medicatie workflow automatisering',
    heroEyebrow: 'Operationele medicatiedata-flow',
    heroTitle: 'Veiliger Medicatiebeheer Met Zayvon',
    heroLead: 'Zayvon zet medicatie-informatie uit scans, documenten, overdrachten en systeemexports om naar een gecontroleerde flow: scannen, Safety Gate, reviewer-goedkeuring, gestructureerde overdracht en auditklare publicatie.',
    flowButton: 'Bekijk Medicatieflow',
    controlsButton: 'Veiligheidscontroles',
    reviewQueue: 'Veiligheidsreview Wachtrij',
    sourceLinked: 'RVG/bron gekoppeld',
    boardRows: [
      { label: 'Paracetamol 500 mg', status: 'Klaar voor reviewer', tone: 'review' },
      { label: 'Metformin 850 mg', status: 'Safety Gate geblokkeerd', tone: 'warning' },
      { label: 'Amoxicillin 250 mg', status: 'Goedgekeurd voor overdracht', tone: 'approved' },
      { label: 'Insulin glargine', status: 'Broncontrole nodig', tone: 'warning' },
    ],
    workEyebrow: 'Hoe de medicatieflow werkt',
    workTitle: 'Scan, blokkeer risico, draag over met bewijs',
    workText: 'De flow is praktisch bedoeld. Hij volgt het werk dat echte teams al doen en voegt de Safety Gate, gestructureerde administratie en audittrail toe die ze nodig hebben.',
    workPanels: [
      {
        title: 'Automatische Safety Gate',
        label: 'Veiligheidscontrole',
        text: 'Zayvon stopt onveilige of incomplete medicatieregels voordat ze verder kunnen.',
        bullets: ['Risicovolle interacties', 'Ontbrekende dosering stopt', 'Dubbele medicatiecontrole'],
      },
      {
        title: 'Efficient Scannen & Administreren',
        label: 'Dagelijks werk',
        text: 'Teams scannen of importeren de bron en Zayvon bereidt de gestructureerde medicatieregel voor review voor.',
        bullets: ['RVG, barcode, label, PDF of export', 'Dosering en toedieningsroute', 'Bronbewijs altijd gekoppeld'],
      },
      {
        title: 'Gestructureerde Overdracht & Audittrail',
        label: 'Verantwoording',
        text: 'Elke goedkeuring, correctie, overdracht en publicatieactie blijft later zichtbaar.',
        bullets: ['Wie deed wat en wanneer', 'Toegewezen actiepunten', 'Export- en rollbackhistorie'],
      },
    ],
    realEyebrow: 'Echte situatie',
    realTitle: 'Het echte probleem: medicatiedata breekt wanneer de overdracht onduidelijk is',
    realText: 'Het risico zit meestal niet in een slecht scherm. Het zit in de kloof tussen brondocumenten, scans, menselijke controle, goedkeuringen, dienstoverdrachten en systeemupdates. Zayvon maakt die overdracht zichtbaar voordat het patientrisico wordt.',
    challenges: [
      { index: 'A', title: 'Gemengde Bronnen', text: 'Medicatielijsten komen binnen via scans, PDFs, notities, exports en late zorgupdates.' },
      { index: 'B', title: 'Onveilige Gaten', text: 'Risicovolle combinaties, ontbrekende dosering en onduidelijke instructies kunnen via email passeren.' },
      { index: 'C', title: 'Onduidelijk Eigenaarschap', text: 'Het is lastig te zien wie controleerde, goedkeurde, overdroeg of een record wijzigde.' },
    ],
    zayvonFlowEyebrow: 'Zayvon flow',
    zayvonFlowTitle: 'Van gebruikersvraag naar goedgekeurd medicatierecord',
    flowSteps: [
      { number: '01', title: 'Vraag Echte Gebruikers', text: 'Start met verpleegkundigen, apothekers, zorgcoordinatoren en operationele teams om te begrijpen waar medicatiewerk vandaag faalt.' },
      { number: '02', title: 'Scan & Intake', text: 'Scan RVG, barcode, label, PDF of exportdata en koppel de bron aan elke medicatieregel.' },
      { number: '03', title: 'Safety Gate', text: 'Blokkeer risicovolle combinaties, dubbele regels, ontbrekende dosering, onduidelijke instructies of verlopen bronbewijs.' },
      { number: '04', title: 'Administratie', text: 'Leg dosering, frequentie, route, timing, eigenaar en status vast zodra de regel door de controles is.' },
      { number: '05', title: 'Overdracht', text: 'Stuur de gestructureerde overdracht met toegewezen actiepunten zodat de volgende rol precies weet wat veranderde.' },
      { number: '06', title: 'Audit Publicatie', text: 'Publiceer goedgekeurde records met wie-deed-wat logs, tijdstempels, bronlinks en rollback-context.' },
    ],
    controlsEyebrow: 'Veiligheidscontroles',
    controlsTitle: 'Gebouwd voor review, niet voor blinde automatisering',
    controlsText: 'Zayvon maakt van medicatiedata geen ongecontroleerde black box. Het maakt een gestructureerde workflow waarin elke waarde een bron heeft, de Safety Gate risicorecords blokkeert, elke wijziging zichtbaar is en goedkeuring een menselijke verantwoordelijkheid blijft.',
    controls: [
      'Brondocument, scan of export gekoppeld aan elke medicatieregel',
      'Safety Gate blokkeert ontbrekende dosering, duplicaten en risicovolle combinaties',
      'Menselijke goedkeuring voor publicatie of downstream sync',
      'Rolgebaseerde rechten voor reviewer, overdrachtseigenaar en publisher',
      'Correctiehistorie per medicatieveld',
      'Exportlog en rollback-context voor elke downstream update',
    ],
    outcomes: [
      { metric: '1', title: 'Een reviewwachtrij', text: 'Operators zien medicatierecords, scanbewijs, Safety Gate-status en goedkeuringsstatus samen.' },
      { metric: '0', title: 'Geen stille publicatie', text: 'Records kunnen niet downstream voordat verplichte review- en overdrachtspoorten compleet zijn.' },
      { metric: 'Volledig', title: 'Auditspoor', text: 'Elke scan, correctie, goedkeuring, overdracht en export wordt gelogd voor latere reconstructie.' },
    ],
    ctaEyebrow: 'Breng je medicatie-overdracht naar Zayvon',
    ctaTitle: 'Bespreek Je Medicatieflow',
    ctaText: 'Deel je huidige intakebronnen en goedkeuringsstappen. Zayvon kan de flow mappen naar een gecontroleerde pilot zonder je hele systeemlandschap te vervangen.',
  },
} as const;

export default function MedicinesPage() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('promo-language') : null;
    if (stored === 'en' || stored === 'nl') {
      setLanguage(stored);
    } else if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('nl')) {
      setLanguage('nl');
    }

    const handleLanguageChange = (event: Event) => {
      const next = (event as CustomEvent<Language>).detail;
      if (next === 'en' || next === 'nl') {
        setLanguage(next);
      }
    };

    window.addEventListener('promo-language-change', handleLanguageChange);
    return () => window.removeEventListener('promo-language-change', handleLanguageChange);
  }, []);

  const t = useMemo(() => translations[language], [language]);

  return (
    <>
      <Head>
        <title>{t.metaTitle}</title>
        <meta name="description" content={t.metaDescription} />
        <meta name="theme-color" content="#f97316" />
      </Head>

      <main className="medicines-page">
        <nav className="nav-top" aria-label="Medicines navigation">
          <Link href="/" className="back-link">{t.backToHome}</Link>
          <p className="email-direct">
            <span>{t.directContact}</span>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
        </nav>

        <section className="user-start" aria-labelledby="user-start-title">
          <div>
            <p className="eyebrow">{t.userStartEyebrow}</p>
            <h2 id="user-start-title">{t.userStartTitle}</h2>
            <p>{t.userStartText}</p>
          </div>
          <div className="question-stack" aria-label={t.userQuestionsLabel}>
            {t.userQuestions.map((question) => (
              <div className="question-item" key={question}>{question}</div>
            ))}
          </div>
        </section>

        <section className="hero-workflow">
          <div className="hero-copy">
            <div className="brand-mark">
              <img src="/images/zayvon-logo.svg" alt="Zayvon" />
              <div>
                <span>Zayvon</span>
                <small>{t.brandSubtitle}</small>
              </div>
            </div>
            <p className="eyebrow">{t.heroEyebrow}</p>
            <h1>{t.heroTitle}</h1>
            <p className="hero-lead">{t.heroLead}</p>
            <div className="hero-actions">
              <a href="#flow" className="btn primary">{t.flowButton}</a>
              <a href="#controls" className="btn secondary">{t.controlsButton}</a>
            </div>
          </div>

          <div className="review-board" aria-label="Medicine review board preview">
            <div className="board-header">
              <span>{t.reviewQueue}</span>
              <strong>Zayvon</strong>
            </div>
            {t.boardRows.map((row) => (
              <div className="board-row" key={row.label}>
                <div>
                  <strong>{row.label}</strong>
                  <span>{t.sourceLinked}</span>
                </div>
                <em className={row.tone}>{row.status}</em>
              </div>
            ))}
          </div>
        </section>

        <section className="workflow-section work-like-section">
          <div className="section-heading">
            <p className="eyebrow">{t.workEyebrow}</p>
            <h2>{t.workTitle}</h2>
            <p>{t.workText}</p>
          </div>
          <div className="work-grid">
            {t.workPanels.map((panel) => (
              <article className="work-card" key={panel.title}>
                <span>{panel.label}</span>
                <h3>{panel.title}</h3>
                <p>{panel.text}</p>
                <ul>
                  {panel.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section">
          <div className="section-heading">
            <p className="eyebrow">{t.realEyebrow}</p>
            <h2>{t.realTitle}</h2>
            <p>{t.realText}</p>
          </div>
          <div className="challenge-grid">
            {t.challenges.map((challenge) => (
              <article className="challenge-card" key={challenge.index}>
                <span className="card-index">{challenge.index}</span>
                <h3>{challenge.title}</h3>
                <p>{challenge.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="flow" className="workflow-section flow-section">
          <div className="section-heading">
            <p className="eyebrow">{t.zayvonFlowEyebrow}</p>
            <h2>{t.zayvonFlowTitle}</h2>
          </div>
          <div className="flow-track">
            {t.flowSteps.map((step) => (
              <article className="flow-step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="controls" className="workflow-section controls-section">
          <div className="control-copy">
            <p className="eyebrow">{t.controlsEyebrow}</p>
            <h2>{t.controlsTitle}</h2>
            <p>{t.controlsText}</p>
          </div>
          <div className="control-list">
            {t.controls.map((control) => (
              <div className="control-item" key={control}>
                <span />
                <p>{control}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workflow-section outcomes-section">
          {t.outcomes.map((outcome) => (
            <article key={outcome.title}>
              <span className="metric">{outcome.metric}</span>
              <h3>{outcome.title}</h3>
              <p>{outcome.text}</p>
            </article>
          ))}
        </section>

        <section className="workflow-section cta-section">
          <div>
            <p className="eyebrow">{t.ctaEyebrow}</p>
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
          </div>
          <p className="email-direct cta-email">
            <span>{t.directContact}</span>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
        </section>
      </main>

      <style jsx>{`
        .medicines-page {
          --orange: #f97316;
          --orange-dark: #c2410c;
          --orange-soft: #fff7ed;
          --ink: #1f2933;
          --muted: #5f6975;
          --panel: #ffffff;
          --paper: #fffaf4;
          --border: #f1d7bf;
          background: let(--paper);
          color: let(--ink);
          min-height: 100vh;
        }

        .nav-top,
        .user-start,
        .hero-workflow,
        .workflow-section {
          width: min(1180px, calc(100vw - 40px));
          margin-left: auto;
          margin-right: auto;
        }

        .nav-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 24px 0;
        }

        .user-start {
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(340px, 1.08fr);
          gap: 28px;
          align-items: start;
          padding: 34px 0 18px;
          border-top: 1px solid let(--border);
          border-bottom: 1px solid let(--border);
        }

        .user-start h2 {
          margin-bottom: 12px;
        }

        .user-start p {
          color: let(--muted);
          font-size: 1.04rem;
          line-height: 1.7;
          margin: 0;
        }

        .question-stack {
          display: grid;
          gap: 12px;
        }

        .question-item {
          background: #ffffff;
          border: 1px solid let(--border);
          border-left: 5px solid let(--orange);
          border-radius: 8px;
          color: let(--ink);
          font-weight: 800;
          line-height: 1.45;
          padding: 15px 16px;
          box-shadow: 0 14px 28px rgba(194, 65, 12, 0.07);
        }

        .back-link,
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          min-height: 42px;
          padding: 10px 16px;
          font-weight: 800;
          text-decoration: none;
          letter-spacing: 0;
        }

        .back-link {
          color: let(--orange-dark);
        }

        .email-direct {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: flex-end;
          gap: 6px 10px;
          margin: 0;
          color: let(--muted);
          font-weight: 800;
          line-height: 1.35;
        }

        .email-direct span {
          color: let(--muted);
          font-size: 0.92rem;
        }

        .email-direct a {
          color: let(--orange-dark);
          font-weight: 900;
          text-decoration: underline;
          overflow-wrap: anywhere;
        }

        .btn.secondary {
          border: 1px solid let(--border);
          background: #ffffff;
          color: let(--ink);
        }

        .hero-workflow {
          display: grid;
          grid-template-columns: minmax(0, 1.04fr) minmax(320px, 0.76fr);
          gap: 28px;
          align-items: stretch;
          padding: 54px 0 72px;
        }

        .hero-copy,
        .review-board,
        .challenge-card,
        .work-card,
        .flow-step,
        .controls-section,
        .outcomes-section article,
        .cta-section {
          background: let(--panel);
          border: 1px solid let(--border);
          border-radius: 8px;
          box-shadow: 0 18px 38px rgba(194, 65, 12, 0.08);
        }

        .hero-copy {
          padding: 54px;
          position: relative;
          overflow: hidden;
        }

        .hero-copy::after {
          content: '';
          position: absolute;
          right: 36px;
          top: 34px;
          width: 150px;
          height: 8px;
          background: let(--orange);
          border-radius: 6px;
          opacity: 0.18;
        }

        .brand-mark {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 30px;
          position: relative;
          z-index: 1;
        }

        .brand-mark img {
          width: 52px;
          height: 52px;
          border-radius: 8px;
          box-shadow: 0 12px 24px rgba(249, 115, 22, 0.2);
        }

        .brand-mark span,
        .board-header strong {
          display: block;
          color: let(--ink);
          font-size: 1.08rem;
          font-weight: 900;
          line-height: 1;
        }

        .brand-mark small {
          display: block;
          color: let(--muted);
          font-size: 0.82rem;
          margin-top: 4px;
        }

        .eyebrow {
          color: let(--orange-dark);
          font-size: 0.82rem;
          font-weight: 900;
          margin: 0 0 10px;
        }

        h1,
        h2,
        h3,
        p {
          letter-spacing: 0;
        }

        h1 {
          color: let(--ink);
          font-size: 4.4rem;
          line-height: 0.98;
          margin: 0 0 22px;
          max-width: 760px;
          position: relative;
          z-index: 1;
        }

        h2 {
          color: let(--ink);
          font-size: 2.65rem;
          line-height: 1.08;
          margin: 0 0 14px;
        }

        h3 {
          color: let(--ink);
          font-size: 1.08rem;
          margin: 0 0 8px;
        }

        .hero-lead,
        .section-heading p,
        .control-copy p,
        .cta-section p {
          color: let(--muted);
          font-size: 1.06rem;
          line-height: 1.7;
          margin: 0;
          max-width: 720px;
          position: relative;
          z-index: 1;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
          position: relative;
          z-index: 1;
        }

        .btn.primary {
          background: let(--orange);
          border: 1px solid let(--orange-dark);
          color: #ffffff;
        }

        .review-board {
          padding: 22px;
          align-self: stretch;
        }

        .board-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid let(--border);
          padding-bottom: 14px;
          margin-bottom: 12px;
        }

        .board-header span {
          color: let(--orange-dark);
          font-weight: 900;
        }

        .board-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px solid #f7eadc;
        }

        .board-row:last-child {
          border-bottom: 0;
        }

        .board-row strong,
        .board-row span,
        .board-row em {
          display: block;
          font-style: normal;
        }

        .board-row span {
          color: let(--muted);
          font-size: 0.84rem;
          margin-top: 4px;
        }

        .board-row em {
          border-radius: 999px;
          flex: 0 0 auto;
          font-size: 0.76rem;
          font-weight: 900;
          padding: 6px 9px;
          text-align: right;
        }

        .board-row em.review {
          background: #eff6ff;
          color: #102a43;
        }

        .board-row em.warning {
          background: let(--orange-soft);
          color: let(--orange-dark);
        }

        .board-row em.approved {
          background: #ecfdf5;
          color: #c2410c;
        }

        .workflow-section {
          margin-bottom: 78px;
        }

        .section-heading {
          max-width: 840px;
          margin-bottom: 26px;
        }

        .challenge-grid,
        .work-grid,
        .flow-track,
        .outcomes-section {
          display: grid;
          gap: 16px;
        }

        .challenge-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .challenge-card,
        .work-card,
        .flow-step,
        .outcomes-section article {
          padding: 24px;
        }

        .card-index,
        .flow-step span,
        .metric {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          background: let(--orange-soft);
          color: let(--orange-dark);
          font-weight: 900;
          min-width: 38px;
          height: 38px;
          margin-bottom: 16px;
        }

        .challenge-card p,
        .work-card p,
        .flow-step p,
        .outcomes-section p,
        .control-item p {
          color: let(--muted);
          line-height: 1.65;
          margin: 0;
        }

        .work-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .work-card span {
          color: let(--orange-dark);
          display: block;
          font-size: 0.78rem;
          font-weight: 900;
          margin-bottom: 12px;
        }

        .work-card ul {
          list-style: none;
          margin: 18px 0 0;
          padding: 0;
          display: grid;
          gap: 9px;
        }

        .work-card li {
          color: let(--muted);
          font-size: 0.92rem;
          line-height: 1.42;
          padding-left: 18px;
          position: relative;
        }

        .work-card li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          width: 8px;
          height: 8px;
          border-radius: 2px;
          background: let(--orange);
        }

        .flow-track {
          grid-template-columns: repeat(6, minmax(0, 1fr));
        }

        .flow-step {
          position: relative;
        }

        .flow-step:not(:last-child)::after {
          content: '';
          position: absolute;
          top: 42px;
          right: -18px;
          width: 20px;
          height: 2px;
          background: let(--orange);
        }

        .controls-section {
          display: grid;
          grid-template-columns: minmax(0, 0.88fr) minmax(320px, 1.12fr);
          gap: 28px;
          padding: 34px;
          align-items: start;
        }

        .control-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .control-item {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          background: let(--orange-soft);
          border: 1px solid #fed7aa;
          border-radius: 8px;
          padding: 14px;
        }

        .control-item span {
          flex: 0 0 auto;
          width: 10px;
          height: 10px;
          margin-top: 8px;
          border-radius: 2px;
          background: let(--orange);
        }

        .outcomes-section {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .metric {
          width: auto;
          padding: 0 12px;
        }

        .cta-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 34px;
        }

        .cta-section div {
          max-width: 760px;
        }

        .cta-email {
          justify-content: flex-start;
          flex: 0 0 auto;
        }

        @media (max-width: 980px) {
          .hero-workflow,
          .user-start,
          .controls-section {
            grid-template-columns: 1fr;
          }

          .challenge-grid,
          .work-grid,
          .flow-track,
          .outcomes-section {
            grid-template-columns: 1fr;
          }

          h1 {
            font-size: 3.35rem;
          }

          h2 {
            font-size: 2.28rem;
          }

          .flow-step:not(:last-child)::after {
            left: 42px;
            right: auto;
            top: auto;
            bottom: -18px;
            width: 2px;
            height: 20px;
          }

          .cta-section {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 640px) {
          .nav-top,
          .user-start,
          .hero-workflow,
          .workflow-section {
            width: min(100vw - 28px, 1180px);
          }

          .nav-top,
          .hero-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .hero-workflow {
            padding-top: 32px;
          }

          .user-start {
            padding-top: 24px;
          }

          .hero-copy,
          .review-board,
          .controls-section,
          .cta-section {
            padding: 22px;
          }

          .control-list {
            grid-template-columns: 1fr;
          }

          .board-row {
            align-items: flex-start;
            flex-direction: column;
          }

          h1 {
            font-size: 2.45rem;
            line-height: 1.03;
          }

          h2 {
            font-size: 2rem;
          }

          .btn {
            width: 100%;
          }

          .email-direct {
            justify-content: flex-start;
          }
        }
      `}</style>
    </>
  );
}
