import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import BugReport from '../components/BugReport';

const translations = {
    en: {
        // HERO SECTION
        heroTitle: "Enterprise AI Systems Engineering & Legacy Workflow Automation",
        heroSubtitle: "We automate high-risk document and data flows with AI-driven workflows that integrate with your existing IT landscape.",
        heroCta1: "Contact: info@synergytechhub.com",
        heroCta2: "info@synergytechhub.com",

        // SECTION 1 - PROBLEM FRAMING
        problemTitle: "Critical Infrastructure Requires Specialized Automation Engineering",
        problemIntro: "Financial institutions, government agencies, and utilities operate fragmented systems where manual validation creates compliance exposure and operational risk.",
        problem1Title: "Legacy System Fragmentation",
        problem1Desc: "SOAP endpoints, MQ-based messaging, XML/PDF pipelines operating in isolation. No unified orchestration layer. Manual bridge points introduce error rates above acceptable thresholds.",
        problem2Title: "Compliance & Audit Pressure",
        problem2Desc: "NIS2, GDPR, sector-specific frameworks require comprehensive audit trails. Existing systems lack structured logging. Retroactive compliance documentation is cost-prohibitive.",
        problem3Title: "High-Risk Manual Validation",
        problem3Desc: "Critical document workflows require human verification at multiple stages. Certificate expiration, API token rotation, and approval chains handled via email and spreadsheets.",
        problem4Title: "Release Instability",
        problem4Desc: "CI/CD pipelines coupled to legacy infrastructure. Certificate management failures cause production incidents. Four-eyes validation requires manual coordination.",

        // SECTION 2 - SAWF FRAMEWORK
        approachTitle: "Systems-Level Automation Engineering (SAWF Framework)",
        approachIntro: "Our methodology integrates AI capabilities above existing infrastructure without replacement or migration requirements.",

        step1Title: "Discovery & Technical Mapping",
        step1Desc: "Architecture review, API inventory, authentication flows, message queue topology, certificate lifecycles, existing monitoring infrastructure.",

        step2Title: "Integration Architecture Design",
        step2Desc: "Orchestration layer specifications, API bridge design, event-driven workflow mapping, secrets management strategy, rollback procedures.",

        step3Title: "AI Extraction & Validation Layer",
        step3Desc: "OCR pipeline configuration, document classification models, PII masking implementation, cross-document correlation prevention, structured data extraction with confidence scoring.",

        step4Title: "Workflow Orchestration Implementation",
        step4Desc: "Automated decision trees, approval routing, escalation logic, retry mechanisms, circuit breakers, dead letter queue management.",

        step5Title: "Compliance & Governance Integration",
        step5Desc: "Structured audit logging, access control integration, four-eyes validation automation, compliance reporting pipelines, retention policy enforcement.",

        step6Title: "Containerized Deployment",
        step6Desc: "Docker orchestration, environment-specific configurations, secrets injection, health check endpoints, blue-green deployment preparation.",

        step7Title: "Monitoring & Operational Handover",
        step7Desc: "Performance dashboards, alert threshold configuration, runbook documentation, operations team training, on-call support transition.",

        // SECTION 3 - CAPABILITIES
        capabilitiesTitle: "Core Technical Capabilities",
        cap1: "API Engineering: REST, SOAP, GraphQL integration with legacy MQ systems",
        cap2: "AI Document Processing: OCR, entity extraction, confidence-based validation, PII masking",
        cap3: "Workflow Orchestration: Event-driven architecture, compensating transactions, saga patterns",
        cap4: "Legacy Integration: XML/PDF pipelines, SOAP endpoint modernization, MQ bridge implementation",
        cap5: "Compliance Engineering: Structured audit logging, GDPR data flows, NIS2 incident detection",
        cap6: "Certificate Lifecycle Management: Automated renewal, expiration monitoring, deployment validation",
        cap7: "Container Orchestration: Docker Compose, environment management, secrets handling",
        cap8: "CI/CD Pipeline Design: Four-eyes validation, automated testing, rollback procedures",

        // SECTION 4 - CASE STUDIES
        caseStudiesTitle: "Enterprise Implementation Outcomes",

        case1Client: "International Financial Institution",
        case1Challenge: "Secure message routing to partner institutions with strict privacy compliance. Manual email generation exposed sensitive data. Certificate management caused production incidents.",
        case1Solution: "Custom routing middleware with embedded keystore. Regex-based partner identification. Automated PII filtering before transmission. Four-eyes validation integrated into Azure DevOps pipeline.",
        case1Results: "Zero privacy incidents over 18 months. 100% automated routing. Full audit trail with deployment validation. Secure key management eliminating certificate-related outages.",

        case2Client: "Government Infrastructure Agency",
        case2Challenge: "Legacy document approval workflows spanning multiple departments. Manual PDF routing via email. No structured audit trail. Compliance reporting required days of manual effort.",
        case2Solution: "Workflow orchestration layer above existing systems. AI-powered document classification. Automated routing with escalation logic. Comprehensive audit logging with compliance reporting pipeline.",
        case2Results: "14-day approval cycles reduced to 3 days. Compliance reporting automated. 89% reduction in manual routing errors. Full audit trail for regulatory reviews.",

        case3Client: "Critical Utilities Provider",
        case3Challenge: "Certificate management across 200+ endpoints. Manual tracking in spreadsheets. Expiration-related incidents causing service disruption. No automated renewal process.",
        case3Solution: "Certificate lifecycle automation with 60-day advance alerts. Automated renewal via Let's Encrypt integration. Deployment validation with rollback capability. Real-time monitoring dashboard.",
        case3Results: "Zero certificate-related incidents in 12 months. 92% reduction in manual certificate management effort. Automated compliance documentation. Predictive expiration alerting.",

        // SECTION 5 - PRICING
        pricingTitle: "Engagement Models",

        plan1Title: "Strategic Automation Assessment",
        plan1Price: "€4,500",
        plan1Duration: "3-5 days",
        plan1Desc: "Comprehensive technical discovery including architecture review, integration point mapping, compliance gap analysis, risk assessment, and detailed implementation roadmap with effort estimates.",

        plan2Title: "7-Day Implementation Sprint",
        plan2Price: "€18,000 - €35,000",
        plan2Duration: "7 working days",
        plan2Desc: "Production-ready automation of one critical workflow:",
        plan2Feature1: "Requirements analysis and architecture design",
        plan2Feature2: "AI extraction pipeline implementation",
        plan2Feature3: "Legacy system integration",
        plan2Feature4: "Compliance logging and audit trail",
        plan2Feature5: "Containerized deployment with rollback",
        plan2Feature6: "Operations documentation and team handover",

        plan3Title: "Enterprise Automation Partnership",
        plan3Price: "€12,000 - €25,000 / month",
        plan3Duration: "Ongoing retainer",
        plan3Desc: "Long-term engagement for complex automation programs:",
        plan3Feature1: "Dedicated engineering capacity (80-160 hours/month)",
        plan3Feature2: "Priority incident response (4-hour SLA)",
        plan3Feature3: "Quarterly security assessments",
        plan3Feature4: "Continuous workflow optimization",
        plan3Feature5: "Architecture evolution and technology updates",
        plan3Feature6: "Compliance framework maintenance",

        // SECTION 6 - SECURITY & COMPLIANCE
        securityTitle: "Security & Compliance Engineering",
        securityIntro: "Enterprise-grade security implementation with comprehensive audit capabilities.",
        sec1: "NIS2 Compliance: Incident detection, structured logging, security documentation",
        sec2: "GDPR Data Flows: PII masking, consent management, right-to-erasure automation",
        sec3: "End-to-End Encryption: Data at rest, in transit, and in use protection",
        sec4: "Comprehensive Audit Trails: Structured logging with tamper detection",
        sec5: "Identity & Access Management: Role-based access, MFA integration, session management",
        sec6: "On-Premise / VPC Deployment: Air-gapped options, private cloud, hybrid architectures",
        sec7: "Penetration Testing: OWASP Top 10, AI-specific attack vectors, remediation planning",
        sec8: "Secret Management: Vault integration, certificate rotation, API token lifecycle",

        // SECTION 7 - CTA
        ctaTitle: "Strategic Intake & Technical Demonstration",
        ctaIntro: "Engage our engineering team to assess automation opportunities and integration requirements.",

        ctaOption1: "Strategic Intake Session",
        ctaOption1Time: "90 minutes",
        ctaOption1Desc: "Technical architecture review, integration point mapping, risk assessment, compliance requirements, implementation roadmap",

        ctaOption2: "Workflow Demonstration",
        ctaOption2Time: "45 minutes",
        ctaOption2Desc: "Live demonstration of workflow orchestration, AI extraction capabilities, legacy integration patterns, compliance logging",

        ctaContactTitle: "Direct Engineering Contact",
        ctaEmail: "info@synergytechhub.com",
        ctaPhone: "+31 (0) 6 123 135 19",
        ctaResponseTime: "Response within 4 business hours",

        // ABOUT
        aboutTitle: "Engineering Practice",
        aboutText: "Over a decade of specialized experience delivering automation solutions for financial institutions, government agencies, and critical infrastructure operators. Core competencies include legacy system integration, AI-powered workflow orchestration, certificate lifecycle management, and compliance engineering. The practice maintains deep expertise in containerized deployments, CI/CD pipeline automation, and enterprise security implementations meeting NIS2, GDPR, and ISO27001 requirements.",

        // FOOTER
        footerRights: "© 2025 SynergyTechHub. All rights reserved.",
        footerTerms: "Terms of Service",
        footerPrivacy: "Privacy Policy",
    },
    nl: {
        // HERO SECTION
        heroTitle: "Enterprise AI Systems Engineering & Legacy Workflow Automation",
        heroSubtitle: "Wij automatiseren hoogrisico document- en datastromen met AI-gestuurde workflows die integreren met uw bestaande IT-landschap.",
        heroCta1: "Contact: info@synergytechhub.com",
        heroCta2: "info@synergytechhub.com",

        // SECTION 1 - PROBLEM FRAMING
        problemTitle: "Kritieke Infrastructuur Vereist Gespecialiseerde Automatiseringstechniek",
        problemIntro: "Financiële instellingen, overheidsinstanties en nutsbedrijven werken met gefragmenteerde systemen waarbij handmatige validatie compliance-risico's en operationele risico's creëert.",
        problem1Title: "Legacy Systeem Fragmentatie",
        problem1Desc: "SOAP endpoints, MQ-gebaseerde messaging, XML/PDF pipelines werken geïsoleerd. Geen uniforme orchestratielaag. Handmatige brugpunten introduceren foutpercentages boven acceptabele drempels.",
        problem2Title: "Compliance & Audit Druk",
        problem2Desc: "NIS2, AVG, sectorspecifieke frameworks vereisen uitgebreide audit trails. Bestaande systemen missen gestructureerde logging. Retrospectieve compliance documentatie is niet kosteneffectief.",
        problem3Title: "Hoogrisico Handmatige Validatie",
        problem3Desc: "Kritieke documentworkflows vereisen menselijke verificatie in meerdere fasen. Certificaatverlopen, API token rotatie en goedkeuringsketens worden afgehandeld via e-mail en spreadsheets.",
        problem4Title: "Release Instabiliteit",
        problem4Desc: "CI/CD pipelines gekoppeld aan legacy infrastructuur. Certificaatbeheerproblemen veroorzaken productie-incidenten. Vier-ogen validatie vereist handmatige coördinatie.",

        // SECTION 2 - SAWF FRAMEWORK
        approachTitle: "Systeem-niveau Automatiseringstechniek (SAWF Framework)",
        approachIntro: "Onze methodologie integreert AI-capaciteiten boven bestaande infrastructuur zonder vervangings- of migratievereisten.",

        step1Title: "Discovery & Technische Mapping",
        step1Desc: "Architectuurreview, API inventaris, authenticatiestromen, message queue topologie, certificaatlevenscycli, bestaande monitoring infrastructuur.",

        step2Title: "Integratie Architectuur Ontwerp",
        step2Desc: "Orchestratielaag specificaties, API bridge ontwerp, event-driven workflow mapping, secrets management strategie, rollback procedures.",

        step3Title: "AI Extractie & Validatie Laag",
        step3Desc: "OCR pipeline configuratie, documentclassificatiemodellen, PII masking implementatie, preventie van cross-document correlatie, gestructureerde data-extractie met confidence scoring.",

        step4Title: "Workflow Orchestratie Implementatie",
        step4Desc: "Geautomatiseerde beslisbomen, goedkeuringsrouting, escalatielogica, retry mechanismen, circuit breakers, dead letter queue management.",

        step5Title: "Compliance & Governance Integratie",
        step5Desc: "Gestructureerde audit logging, access control integratie, vier-ogen validatie automatisering, compliance rapportage pipelines, retentiebeleid handhaving.",

        step6Title: "Gecontaineriseerde Deployment",
        step6Desc: "Docker orchestratie, omgevingsspecifieke configuraties, secrets injectie, health check endpoints, blue-green deployment voorbereiding.",

        step7Title: "Monitoring & Operationele Overdracht",
        step7Desc: "Performance dashboards, alert drempel configuratie, runbook documentatie, operations team training, on-call support transitie.",

        // SECTION 3 - CAPABILITIES
        capabilitiesTitle: "Kern Technische Capaciteiten",
        cap1: "API Engineering: REST, SOAP, GraphQL integratie met legacy MQ systemen",
        cap2: "AI Documentverwerking: OCR, entiteit extractie, confidence-gebaseerde validatie, PII masking",
        cap3: "Workflow Orchestratie: Event-driven architectuur, compenserende transacties, saga patterns",
        cap4: "Legacy Integratie: XML/PDF pipelines, SOAP endpoint modernisering, MQ bridge implementatie",
        cap5: "Compliance Engineering: Gestructureerde audit logging, AVG datastromen, NIS2 incident detectie",
        cap6: "Certificaat Lifecycle Management: Geautomatiseerde vernieuwing, expiratiemonitoring, deployment validatie",
        cap7: "Container Orchestratie: Docker Compose, omgevingsbeheer, secrets handling",
        cap8: "CI/CD Pipeline Ontwerp: Vier-ogen validatie, geautomatiseerd testen, rollback procedures",

        // SECTION 4 - CASE STUDIES
        caseStudiesTitle: "Enterprise Implementatie Resultaten",

        case1Client: "Internationale Financiële Instelling",
        case1Challenge: "Beveiligde berichtenrouting naar partnerinstellingen met strikte privacy compliance. Handmatige e-mailgeneratie stelde gevoelige data bloot. Certificaatbeheer veroorzaakte productie-incidenten.",
        case1Solution: "Custom routing middleware met embedded keystore. Regex-gebaseerde partneridentificatie. Geautomatiseerde PII filtering voor transmissie. Vier-ogen validatie geïntegreerd in Azure DevOps pipeline.",
        case1Results: "Nul privacy-incidenten gedurende 18 maanden. 100% geautomatiseerde routing. Volledige audit trail met deployment validatie. Veilig key management waardoor certificaat-gerelateerde uitval is geëlimineerd.",

        case2Client: "Overheids Infrastructuur Agentschap",
        case2Challenge: "Legacy documentgoedkeuringsworkflows over meerdere afdelingen. Handmatige PDF routing via e-mail. Geen gestructureerde audit trail. Compliance rapportage vergde dagen handmatig werk.",
        case2Solution: "Workflow orchestratielaag boven bestaande systemen. AI-gestuurde documentclassificatie. Geautomatiseerde routing met escalatielogica. Uitgebreide audit logging met compliance rapportage pipeline.",
        case2Results: "14-daagse goedkeuringscycli teruggebracht tot 3 dagen. Compliance rapportage geautomatiseerd. 89% reductie in handmatige routingfouten. Volledige audit trail voor regelgevende reviews.",

        case3Client: "Kritieke Nutsbedrijf",
        case3Challenge: "Certificaatbeheer over 200+ endpoints. Handmatige tracking in spreadsheets. Expiratie-gerelateerde incidenten veroorzaakten dienstverstoring. Geen geautomatiseerd vernieuwingsproces.",
        case3Solution: "Certificaat lifecycle automatisering met 60-daagse voorwaarschuwingen. Geautomatiseerde vernieuwing via Let's Encrypt integratie. Deployment validatie met rollback capaciteit. Real-time monitoring dashboard.",
        case3Results: "Nul certificaat-gerelateerde incidenten in 12 maanden. 92% reductie in handmatige certificaatbeheerinspanning. Geautomatiseerde compliance documentatie. Predictieve expiratie alerting.",

        // SECTION 5 - PRICING
        pricingTitle: "Samenwerkingsmodellen",

        plan1Title: "Strategische Automatisering Assessment",
        plan1Price: "€4.500",
        plan1Duration: "3-5 dagen",
        plan1Desc: "Uitgebreide technische discovery inclusief architectuurreview, integrationpoint mapping, compliance gap analyse, risicobeoordeling, en gedetailleerde implementatie roadmap met inspanningsschattingen.",

        plan2Title: "7-Daagse Implementatie Sprint",
        plan2Price: "€18.000 - €35.000",
        plan2Duration: "7 werkdagen",
        plan2Desc: "Productie-klare automatisering van één kritieke workflow:",
        plan2Feature1: "Requirements analyse en architectuur ontwerp",
        plan2Feature2: "AI extractie pipeline implementatie",
        plan2Feature3: "Legacy systeem integratie",
        plan2Feature4: "Compliance logging en audit trail",
        plan2Feature5: "Gecontaineriseerde deployment met rollback",
        plan2Feature6: "Operations documentatie en team overdracht",

        plan3Title: "Enterprise Automatisering Partnerschap",
        plan3Price: "€12.000 - €25.000 / maand",
        plan3Duration: "Continue retainer",
        plan3Desc: "Langetermijn engagement voor complexe automatiseringsprogramma's:",
        plan3Feature1: "Toegewezen engineering capaciteit (80-160 uur/maand)",
        plan3Feature2: "Prioriteit incident response (4-uur SLA)",
        plan3Feature3: "Kwartaallijkse security assessments",
        plan3Feature4: "Continue workflow optimalisatie",
        plan3Feature5: "Architectuur evolutie en technologie updates",
        plan3Feature6: "Compliance framework onderhoud",

        // SECTION 6 - SECURITY & COMPLIANCE
        securityTitle: "Security & Compliance Engineering",
        securityIntro: "Enterprise-grade security implementatie met uitgebreide audit capaciteiten.",
        sec1: "NIS2 Compliance: Incident detectie, gestructureerde logging, security documentatie",
        sec2: "AVG Datastromen: PII masking, consent management, recht-op-vergetelheid automatisering",
        sec3: "End-to-End Encryptie: Data at rest, in transit, en in use bescherming",
        sec4: "Uitgebreide Audit Trails: Gestructureerde logging met tamper detectie",
        sec5: "Identity & Access Management: Role-based access, MFA integratie, sessie management",
        sec6: "On-Premise / VPC Deployment: Air-gapped opties, private cloud, hybride architecturen",
        sec7: "Penetratietesten: OWASP Top 10, AI-specifieke attack vectors, remediatie planning",
        sec8: "Secret Management: Vault integratie, certificaat rotatie, API token lifecycle",

        // SECTION 7 - CTA
        ctaTitle: "Strategische Intake & Technische Demonstratie",
        ctaIntro: "Betrek ons engineeringsteam om automatiseringsmogelijkheden en integratievereisten te beoordelen.",

        ctaOption1: "Strategische Intake Sessie",
        ctaOption1Time: "90 minuten",
        ctaOption1Desc: "Technische architectuurreview, integrationpoint mapping, risicobeoordeling, compliance vereisten, implementatie roadmap",

        ctaOption2: "Workflow Demonstratie",
        ctaOption2Time: "45 minuten",
        ctaOption2Desc: "Live demonstratie van workflow orchestratie, AI extractie capaciteiten, legacy integratie patronen, compliance logging",

        ctaContactTitle: "Direct Engineering Contact",
        ctaEmail: "info@synergytechhub.com",
        ctaPhone: "+31 (0) 6 123 135 19",
        ctaResponseTime: "Response binnen 4 werkuren",

        // ABOUT
        aboutTitle: "Engineering Practice",
        aboutText: "Meer dan een decennium gespecialiseerde ervaring in het leveren van automatiseringsoplossingen voor financiële instellingen, overheidsinstanties en kritieke infrastructuur operators. Kerncompetenties omvatten legacy systeem integratie, AI-gestuurde workflow orchestratie, certificaat lifecycle management, en compliance engineering. De practice onderhoudt diepe expertise in gecontaineriseerde deployments, CI/CD pipeline automatisering, en enterprise security implementaties die voldoen aan NIS2, AVG, en ISO27001 vereisten.",

        // FOOTER
        footerRights: "© 2025 SynergyTechHub. Alle rechten voorbehouden.",
        footerTerms: "Servicevoorwaarden",
        footerPrivacy: "Privacybeleid",
    }
};

export default function EnterpriseHome() {
    const [language, setLanguage] = useState<'nl' | 'en'>('en');
    const [showBugReport, setShowBugReport] = useState(false);

    useEffect(() => {
        const userLang = navigator.language.toLowerCase();
        if (userLang.startsWith('nl')) {
            setLanguage('nl');
        }
    }, []);

    const t = translations[language];

    return (
        <>
            <Head>
                <title>SynergyTechHub - Enterprise AI Systems Engineering</title>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="description" content="Enterprise AI systems engineering for financial institutions, government, and critical infrastructure. Legacy workflow automation with compliance-first architecture." />
                <meta name="theme-color" content="#0f172a" />
            </Head>

            <div className="container">
                {/* NAVIGATION */}
                <nav className="navbar">
                    <div className="nav-content">
                        <div className="logo">
                            <div className="logo-text">
                                <span className="logo-title">SynergyTechHub</span>
                                <span className="logo-subtitle">Systems Engineering Practice</span>
                            </div>
                        </div>
                        <div className="nav-links">
                            <button
                                onClick={() => setLanguage(language === 'en' ? 'nl' : 'en')}
                                className="lang-toggle"
                            >
                                {language === 'en' ? 'NL' : 'EN'}
                            </button>
                            <a href="#approach">Approach</a>
                            <a href="#capabilities">Capabilities</a>
                            <a href="#case-studies">Case Studies</a>
                            <a href="#engagement">Engagement</a>
                            <button onClick={() => setShowBugReport(true)} className="report-btn">
                                Report Issue
                            </button>
                        </div>
                    </div>
                </nav>

                {showBugReport && <BugReport onClose={() => setShowBugReport(false)} />}

                {/* HERO SECTION */}
                <header className="hero">
                    <div className="hero-content">
                        <h1>{t.heroTitle}</h1>
                        <p className="hero-subtitle">{t.heroSubtitle}</p>
                        <div className="hero-cta">
                            <span className="direct-contact">Contact: <a href={`mailto:${t.ctaEmail}`}>{t.ctaEmail}</a></span>
                        </div>
                    </div>
                </header>

                {/* SECTION 1 - PROBLEM FRAMING */}
                <section className="problem-section">
                    <h2>{t.problemTitle}</h2>
                    <p className="section-intro">{t.problemIntro}</p>
                    <div className="problem-grid">
                        <div className="problem-card">
                            <h3>{t.problem1Title}</h3>
                            <p>{t.problem1Desc}</p>
                        </div>
                        <div className="problem-card">
                            <h3>{t.problem2Title}</h3>
                            <p>{t.problem2Desc}</p>
                        </div>
                        <div className="problem-card">
                            <h3>{t.problem3Title}</h3>
                            <p>{t.problem3Desc}</p>
                        </div>
                        <div className="problem-card">
                            <h3>{t.problem4Title}</h3>
                            <p>{t.problem4Desc}</p>
                        </div>
                    </div>
                </section>

                {/* SECTION 2 - SAWF FRAMEWORK */}
                <section id="approach" className="approach-section">
                    <h2>{t.approachTitle}</h2>
                    <p className="section-intro">{t.approachIntro}</p>
                    <div className="steps-container">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h3>{t.step1Title}</h3>
                            <p>{t.step1Desc}</p>
                        </div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <h3>{t.step2Title}</h3>
                            <p>{t.step2Desc}</p>
                        </div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <h3>{t.step3Title}</h3>
                            <p>{t.step3Desc}</p>
                        </div>
                        <div className="step">
                            <div className="step-number">4</div>
                            <h3>{t.step4Title}</h3>
                            <p>{t.step4Desc}</p>
                        </div>
                        <div className="step">
                            <div className="step-number">5</div>
                            <h3>{t.step5Title}</h3>
                            <p>{t.step5Desc}</p>
                        </div>
                        <div className="step">
                            <div className="step-number">6</div>
                            <h3>{t.step6Title}</h3>
                            <p>{t.step6Desc}</p>
                        </div>
                        <div className="step">
                            <div className="step-number">7</div>
                            <h3>{t.step7Title}</h3>
                            <p>{t.step7Desc}</p>
                        </div>
                    </div>
                </section>

                {/* SECTION 3 - CAPABILITIES */}
                <section id="capabilities" className="capabilities-section">
                    <h2>{t.capabilitiesTitle}</h2>
                    <div className="capabilities-grid">
                        <div className="capability-item">{t.cap1}</div>
                        <div className="capability-item">{t.cap2}</div>
                        <div className="capability-item">{t.cap3}</div>
                        <div className="capability-item">{t.cap4}</div>
                        <div className="capability-item">{t.cap5}</div>
                        <div className="capability-item">{t.cap6}</div>
                        <div className="capability-item">{t.cap7}</div>
                        <div className="capability-item">{t.cap8}</div>
                    </div>
                </section>

                {/* SECTION 4 - CASE STUDIES */}
                <section id="case-studies" className="case-studies-section">
                    <h2>{t.caseStudiesTitle}</h2>

                    <div className="case-study">
                        <h3>{t.case1Client}</h3>
                        <div className="case-content">
                            <div className="case-block">
                                <h4>Challenge</h4>
                                <p>{t.case1Challenge}</p>
                            </div>
                            <div className="case-block">
                                <h4>Solution</h4>
                                <p>{t.case1Solution}</p>
                            </div>
                            <div className="case-block">
                                <h4>Results</h4>
                                <p>{t.case1Results}</p>
                            </div>
                        </div>
                    </div>

                    <div className="case-study">
                        <h3>{t.case2Client}</h3>
                        <div className="case-content">
                            <div className="case-block">
                                <h4>Challenge</h4>
                                <p>{t.case2Challenge}</p>
                            </div>
                            <div className="case-block">
                                <h4>Solution</h4>
                                <p>{t.case2Solution}</p>
                            </div>
                            <div className="case-block">
                                <h4>Results</h4>
                                <p>{t.case2Results}</p>
                            </div>
                        </div>
                    </div>

                    <div className="case-study">
                        <h3>{t.case3Client}</h3>
                        <div className="case-content">
                            <div className="case-block">
                                <h4>Challenge</h4>
                                <p>{t.case3Challenge}</p>
                            </div>
                            <div className="case-block">
                                <h4>Solution</h4>
                                <p>{t.case3Solution}</p>
                            </div>
                            <div className="case-block">
                                <h4>Results</h4>
                                <p>{t.case3Results}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5 - PRICING */}
                <section id="engagement" className="pricing-section">
                    <h2>{t.pricingTitle}</h2>
                    <div className="pricing-grid">
                        <div className="pricing-card">
                            <h3>{t.plan1Title}</h3>
                            <div className="price">{t.plan1Price}</div>
                            <div className="duration">{t.plan1Duration}</div>
                            <p>{t.plan1Desc}</p>
                        </div>

                        <div className="pricing-card featured">
                            <div className="badge">Most Common</div>
                            <h3>{t.plan2Title}</h3>
                            <div className="price">{t.plan2Price}</div>
                            <div className="duration">{t.plan2Duration}</div>
                            <p>{t.plan2Desc}</p>
                            <ul>
                                <li>{t.plan2Feature1}</li>
                                <li>{t.plan2Feature2}</li>
                                <li>{t.plan2Feature3}</li>
                                <li>{t.plan2Feature4}</li>
                                <li>{t.plan2Feature5}</li>
                                <li>{t.plan2Feature6}</li>
                            </ul>
                        </div>

                        <div className="pricing-card">
                            <h3>{t.plan3Title}</h3>
                            <div className="price">{t.plan3Price}</div>
                            <div className="duration">{t.plan3Duration}</div>
                            <p>{t.plan3Desc}</p>
                            <ul>
                                <li>{t.plan3Feature1}</li>
                                <li>{t.plan3Feature2}</li>
                                <li>{t.plan3Feature3}</li>
                                <li>{t.plan3Feature4}</li>
                                <li>{t.plan3Feature5}</li>
                                <li>{t.plan3Feature6}</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* SECTION 6 - SECURITY & COMPLIANCE */}
                <section className="security-section">
                    <h2>{t.securityTitle}</h2>
                    <p className="section-intro">{t.securityIntro}</p>
                    <div className="security-grid">
                        <div className="security-item">{t.sec1}</div>
                        <div className="security-item">{t.sec2}</div>
                        <div className="security-item">{t.sec3}</div>
                        <div className="security-item">{t.sec4}</div>
                        <div className="security-item">{t.sec5}</div>
                        <div className="security-item">{t.sec6}</div>
                        <div className="security-item">{t.sec7}</div>
                        <div className="security-item">{t.sec8}</div>
                    </div>
                </section>

                {/* SECTION 7 - CTA */}
                <section className="cta-section">
                    <h2>{t.ctaTitle}</h2>
                    <p className="section-intro">{t.ctaIntro}</p>

                    <div className="cta-grid">
                        <div className="cta-card">
                            <h3>{t.ctaOption1}</h3>
                            <div className="cta-time">{t.ctaOption1Time}</div>
                            <p>{t.ctaOption1Desc}</p>
                            <p className="direct-contact">Contact: <a href={`mailto:${t.ctaEmail}`}>{t.ctaEmail}</a></p>
                        </div>

                        <div className="cta-card">
                            <h3>{t.ctaOption2}</h3>
                            <div className="cta-time">{t.ctaOption2Time}</div>
                            <p>{t.ctaOption2Desc}</p>
                            <p className="direct-contact">Contact: <a href={`mailto:${t.ctaEmail}`}>{t.ctaEmail}</a></p>
                        </div>
                    </div>

                    <div className="contact-info">
                        <h3>{t.ctaContactTitle}</h3>
                        <div className="contact-grid">
                            <div className="contact-item">
                                <strong>Email</strong>
                                <a href={`mailto:${t.ctaEmail}`}>{t.ctaEmail}</a>
                            </div>
                            <div className="contact-item">
                                <strong>Phone</strong>
                                <a href={`tel:${t.ctaPhone}`}>{t.ctaPhone}</a>
                            </div>
                        </div>
                        <p className="response-time">{t.ctaResponseTime}</p>
                    </div>
                </section>

                {/* ABOUT */}
                <section className="about-section">
                    <h2>{t.aboutTitle}</h2>
                    <p>{t.aboutText}</p>
                </section>

                {/* FOOTER */}
                <footer>
                    <div className="footer-content">
                        <div className="footer-left">
                            <div className="logo-text">
                                <span className="logo-title">SynergyTechHub</span>
                                <span className="logo-subtitle">Systems Engineering Practice</span>
                            </div>
                        </div>
                        <div className="footer-right">
                            <p>{t.footerRights}</p>
                            <div className="footer-links">
                                <a href="/terms-of-service">{t.footerTerms}</a>
                                <span>|</span>
                                <a href="/privacy-policy">{t.footerPrivacy}</a>
                            </div>
                        </div>
                    </div>
                </footer>

                <style jsx>{`
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }

          .container {
            background: #0a0e1a;
            min-height: 100vh;
            color: #e2e8f0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
          }

          /* NAVIGATION */
          .navbar {
            background: rgba(10, 14, 26, 0.98);
            padding: 20px 0;
            border-bottom: 1px solid rgba(51, 65, 85, 0.5);
            position: sticky;
            top: 0;
            z-index: 100;
            backdrop-filter: blur(10px);
          }

          .nav-content {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 60px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .logo-text {
            display: flex;
            flex-direction: column;
          }

          .logo-title {
            font-size: 1.3rem;
            font-weight: 700;
            color: #f1f5f9;
            letter-spacing: -0.02em;
          }

          .logo-subtitle {
            font-size: 0.8rem;
            color: #64748b;
            font-weight: 400;
            letter-spacing: 0.05em;
            text-transform: uppercase;
          }

          .nav-links {
            display: flex;
            gap: 35px;
            align-items: center;
          }

          .nav-links a {
            color: #cbd5e1;
            text-decoration: none;
            font-size: 0.95rem;
            font-weight: 500;
            transition: color 0.2s;
          }

          .nav-links a:hover {
            color: #f1f5f9;
          }

          .lang-toggle, .report-btn {
            background: rgba(51, 65, 85, 0.5);
            border: 1px solid rgba(71, 85, 105, 0.5);
            color: #cbd5e1;
            padding: 8px 16px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.9rem;
            font-weight: 500;
            transition: all 0.2s;
          }

          .lang-toggle:hover, .report-btn:hover {
            background: rgba(51, 65, 85, 0.8);
            border-color: rgba(71, 85, 105, 0.8);
          }

          /* HERO */
          .hero {
            max-width: 1200px;
            margin: 0 auto;
            padding: 120px 60px 100px;
            text-align: center;
          }

          .hero h1 {
            font-size: 3.5rem;
            font-weight: 700;
            line-height: 1.15;
            letter-spacing: -0.03em;
            margin-bottom: 30px;
            color: #f1f5f9;
          }

          .hero-subtitle {
            font-size: 1.35rem;
            color: #94a3b8;
            max-width: 900px;
            margin: 0 auto 50px;
            line-height: 1.7;
          }

          .hero-cta {
            display: flex;
            gap: 20px;
            justify-content: center;
          }

          .btn {
            display: inline-block;
            padding: 16px 40px;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s;
            border: 2px solid transparent;
          }

          .btn-primary {
            background: #1e40af;
            color: white;
            border-color: #1e40af;
          }

          .btn-primary:hover {
            background: #1e3a8a;
            border-color: #1e3a8a;
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(30, 64, 175, 0.3);
          }

          .btn-secondary {
            background: transparent;
            color: #cbd5e1;
            border-color: #475569;
          }

          .btn-secondary:hover {
            background: rgba(51, 65, 85, 0.5);
            border-color: #64748b;
          }

          /* SECTIONS */
          section {
            max-width: 1200px;
            margin: 0 auto 120px;
            padding: 0 60px;
          }

          h2 {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 20px;
            color: #f1f5f9;
            letter-spacing: -0.02em;
          }

          .section-intro {
            font-size: 1.15rem;
            color: #94a3b8;
            margin-bottom: 50px;
            line-height: 1.7;
          }

          /* PROBLEM SECTION */
          .problem-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 25px;
          }

          .problem-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 30px;
            border-radius: 8px;
            border-left: 3px solid #ef4444;
          }

          .problem-card h3 {
            font-size: 1.15rem;
            font-weight: 600;
            margin-bottom: 12px;
            color: #f1f5f9;
          }

          .problem-card p {
            font-size: 0.95rem;
            color: #94a3b8;
            line-height: 1.7;
          }

          /* APPROACH SECTION */
          .approach-section {
            background: rgba(15, 23, 42, 0.3);
            border-radius: 12px;
            padding: 60px;
            border: 1px solid rgba(51, 65, 85, 0.5);
          }

          .steps-container {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 30px;
          }

          .step {
            background: rgba(30, 41, 59, 0.5);
            padding: 30px;
            border-radius: 8px;
            border: 1px solid rgba(71, 85, 105, 0.5);
            position: relative;
            padding-top: 60px;
          }

          .step-number {
            position: absolute;
            top: 20px;
            left: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #1e40af, #1e3a8a);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.4rem;
            font-weight: 700;
            color: white;
          }

          .step h3 {
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 12px;
            color: #f1f5f9;
          }

          .step p {
            font-size: 0.9rem;
            color: #94a3b8;
            line-height: 1.6;
          }

          /* CAPABILITIES */
          .capabilities-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
          }

          .capability-item {
            background: rgba(15, 23, 42, 0.4);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 25px;
            border-radius: 8px;
            font-size: 0.95rem;
            color: #cbd5e1;
            border-left: 3px solid #0f2a44;
          }

          /* CASE STUDIES */
          .case-study {
            background: rgba(15, 23, 42, 0.5);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 40px;
            border-radius: 8px;
            margin-bottom: 30px;
          }

          .case-study h3 {
            font-size: 1.4rem;
            font-weight: 600;
            margin-bottom: 25px;
            color: #f1f5f9;
          }

          .case-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 25px;
          }

          .case-block {
            background: rgba(30, 41, 59, 0.5);
            padding: 20px;
            border-radius: 6px;
            border-left: 3px solid #f97316;
          }

          .case-block h4 {
            font-size: 1rem;
            font-weight: 600;
            margin-bottom: 10px;
            color: #f1f5f9;
            text-transform: uppercase;
            font-size: 0.85rem;
            letter-spacing: 0.05em;
          }

          .case-block p {
            font-size: 0.92rem;
            color: #94a3b8;
            line-height: 1.7;
          }

          /* PRICING */
          .pricing-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 30px;
          }

          .pricing-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 40px 30px;
            border-radius: 8px;
            position: relative;
            transition: all 0.3s;
          }

          .pricing-card.featured {
            border-color: #1e40af;
            border-width: 2px;
            transform: scale(1.02);
          }

          .badge {
            position: absolute;
            top: -12px;
            left: 50%;
            transform: translateX(-50%);
            background: #1e40af;
            color: white;
            padding: 5px 15px;
            border-radius: 4px;
            font-size: 0.8rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          .pricing-card h3 {
            font-size: 1.3rem;
            font-weight: 600;
            margin-bottom: 15px;
            color: #f1f5f9;
          }

          .price {
            font-size: 2.2rem;
            font-weight: 700;
            color: #0f2a44;
            margin-bottom: 8px;
          }

          .duration {
            font-size: 0.9rem;
            color: #64748b;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          .pricing-card p {
            font-size: 0.95rem;
            color: #94a3b8;
            line-height: 1.6;
            margin-bottom: 20px;
          }

          .pricing-card ul {
            list-style: none;
            padding: 0;
          }

          .pricing-card li {
            padding: 10px 0;
            color: #cbd5e1;
            border-bottom: 1px solid rgba(51, 65, 85, 0.5);
            font-size: 0.92rem;
          }

          .pricing-card li:last-child {
            border-bottom: none;
          }

          /* SECURITY */
          .security-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 20px;
          }

          .security-item {
            background: rgba(15, 23, 42, 0.4);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 25px;
            border-radius: 8px;
            font-size: 0.95rem;
            color: #cbd5e1;
            border-left: 3px solid #f97316;
          }

          /* CTA */
          .cta-section {
            background: rgba(15, 23, 42, 0.5);
            border-radius: 12px;
            padding: 60px;
            border: 1px solid rgba(51, 65, 85, 0.5);
          }

          .cta-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            margin-bottom: 50px;
          }

          .cta-card {
            background: rgba(30, 41, 59, 0.5);
            padding: 35px;
            border-radius: 8px;
            border: 1px solid rgba(71, 85, 105, 0.5);
            text-align: center;
          }

          .cta-card h3 {
            font-size: 1.3rem;
            font-weight: 600;
            margin-bottom: 10px;
            color: #f1f5f9;
          }

          .cta-time {
            display: inline-block;
            background: rgba(15, 42, 68, 0.2);
            color: #45657f;
            padding: 5px 12px;
            border-radius: 4px;
            font-size: 0.85rem;
            margin-bottom: 20px;
          }

          .cta-card p {
            font-size: 0.95rem;
            color: #94a3b8;
            margin-bottom: 25px;
            line-height: 1.6;
          }

          .contact-info {
            text-align: center;
            padding-top: 50px;
            border-top: 1px solid rgba(51, 65, 85, 0.5);
          }

          .contact-info h3 {
            font-size: 1.5rem;
            margin-bottom: 30px;
            color: #f1f5f9;
          }

          .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 25px;
            margin-bottom: 25px;
          }

          .contact-item {
            background: rgba(30, 41, 59, 0.5);
            padding: 25px;
            border-radius: 8px;
            border: 1px solid rgba(71, 85, 105, 0.5);
          }

          .contact-item strong {
            display: block;
            font-size: 0.85rem;
            color: #64748b;
            margin-bottom: 8px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          .contact-item a {
            color: #45657f;
            text-decoration: none;
            font-size: 1.05rem;
            font-weight: 500;
          }

          .contact-item a:hover {
            color: #0f2a44;
            text-decoration: underline;
          }

          .response-time {
            font-size: 0.9rem;
            color: #64748b;
            font-style: italic;
          }

          /* ABOUT */
          .about-section {
            text-align: center;
            background: rgba(15, 23, 42, 0.3);
            border-radius: 12px;
            padding: 60px;
            border: 1px solid rgba(51, 65, 85, 0.5);
          }

          .about-section p {
            font-size: 1.05rem;
            color: #94a3b8;
            line-height: 1.8;
            max-width: 900px;
            margin: 0 auto;
          }

          /* FOOTER */
          footer {
            padding: 50px 60px;
            background: rgba(10, 14, 26, 0.8);
            border-top: 1px solid rgba(51, 65, 85, 0.5);
            margin-top: 100px;
          }

          .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .footer-right {
            text-align: right;
          }

          .footer-right p {
            font-size: 0.9rem;
            color: #64748b;
            margin-bottom: 10px;
          }

          .footer-links {
            display: flex;
            gap: 12px;
            align-items: center;
          }

          .footer-links a {
            color: #45657f;
            text-decoration: none;
            font-size: 0.9rem;
          }

          .footer-links a:hover {
            color: #0f2a44;
            text-decoration: underline;
          }

          .footer-links span {
            color: #475569;
          }

          /* RESPONSIVE */
          @media (max-width: 1024px) {
            .hero h1 {
              font-size: 2.8rem;
            }
            section {
              padding: 0 40px;
            }
          }

          @media (max-width: 768px) {
            .nav-content {
              flex-direction: column;
              padding: 0 30px;
              gap: 20px;
            }
            .nav-links {
              flex-direction: column;
              gap: 15px;
            }
            .hero {
              padding: 80px 30px 60px;
            }
            .hero h1 {
              font-size: 2.2rem;
            }
            .hero-cta {
              flex-direction: column;
            }
            section {
              padding: 0 30px;
              margin-bottom: 80px;
            }
            h2 {
              font-size: 2rem;
            }
            .approach-section, .cta-section, .about-section {
              padding: 40px 30px;
            }
            .footer-content {
              flex-direction: column;
              gap: 30px;
              text-align: center;
            }
            .footer-right {
              text-align: center;
            }
            .footer-links {
              justify-content: center;
            }
          }
        `}</style>
            </div>
        </>
    );
}
