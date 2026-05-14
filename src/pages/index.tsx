import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import BugReport from '../components/BugReport';

// Email Modal Component for fallback when mailto doesn't work
const EmailModal = ({ isOpen, onClose, email, subject }: { isOpen: boolean; onClose: () => void; email: string; subject: string }) => {
  const [copied, setCopied] = useState(false);
  
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = email;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}`;
  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${email}&subject=${encodeURIComponent(subject)}`;

  if (!isOpen) return null;

  return (
    <div className="email-modal-overlay" onClick={onClose}>
      <div className="email-modal" onClick={e => e.stopPropagation()}>
        <button className="email-modal-close" onClick={onClose}>×</button>
        <h3>Contact Us</h3>
        <p className="email-modal-help">Choose how you'd like to reach us:</p>
        
        <div className="email-address-box">
          <span>{email}</span>
          <button onClick={copyEmail} className="copy-btn">
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        
        <div className="email-options">
          <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className="email-option gmail">
            Open in Gmail
          </a>
          <a href={outlookUrl} target="_blank" rel="noopener noreferrer" className="email-option outlook">
            Open in Outlook
          </a>
        </div>
      </div>
    </div>
  );
};

const translations = {
  en: {
    // HERO SECTION
    heroTitle: "Enterprise AI Systems Engineering & Legacy Workflow Automation",
    heroSubtitle: "We automate high-risk document and data flows with AI-driven workflows that integrate with your existing IT landscape.",
    heroCta1: "info@synergytechhub.com",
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

    // SECTION 4.5 - EU SOVEREIGNTY
    sovereigntyTitle: "EU Sovereign & Independent Platform",
    sovereigntySubtitle: "Built for European data protection requirements from the ground up",
    sov1Title: "100% EU-Based Infrastructure",
    sov1Desc: "All servers located in the European Union. No data transfers to US or other third countries. Full compliance with GDPR, NIS2, and EU data residency requirements.",
    sov2Title: "Vendor-Independent Architecture",
    sov2Desc: "Built independently without dependencies on any single cloud vendor, AI provider, or technology company. No lock-in, no external data sharing, complete autonomy.",
    sov3Title: "Bring Your Own Everything",
    sov3Desc: "Connect your own database (PostgreSQL, MySQL, Oracle). Use your own object storage (S3, Azure Blob, MinIO). Integrate any LLM (local Ollama, EU-hosted, or self-managed). All data stays in your domain.",
    sov4Title: "End-to-End Encryption & Masking",
    sov4Desc: "All documents encrypted at rest with AES-256. PII automatically detected and tokenized. Even we cannot read your data without your encryption keys. Full audit trail of all access.",
    sov5Title: "Air-Gapped Deployment Option",
    sov5Desc: "Deploy entirely on-premise with no internet connectivity required. Perfect for classified environments, critical infrastructure, and maximum security requirements.",
    sov6Title: "Open Integration Standards",
    sov6Desc: "REST APIs, webhooks, SSO via SAML/OIDC. Embed chat widgets or connect existing chatbots. No proprietary protocols. Full documentation and SDK support.",

    // SECTION 5 - PRICING
    pricingTitle: "Flexible Engagement Models",
    pricingSubtitle: "Start with a pilot, scale when ready. No long-term commitments required.",

    pilotTitle: "🚀 Pilot Program",
    pilotPrice: "€2,500",
    pilotDuration: "4 weeks",
    pilotBadge: "Try Before You Commit",
    pilotDesc: "Low-risk proof of concept to validate the platform with your real documents and workflows:",
    pilotFeature1: "Up to 500 documents indexed",
    pilotFeature2: "1 workflow or chat collection configured",
    pilotFeature3: "PII detection & masking enabled",
    pilotFeature4: "5 user accounts included",
    pilotFeature5: "Weekly progress calls",
    pilotFeature6: "Detailed ROI assessment report",
    pilotFeature7: "No commitment - pilot fee credited to full deployment",

    plan1Title: "Starter",
    plan1Price: "€1,200 / month",
    plan1Duration: "Annual commitment",
    plan1Desc: "For teams getting started with AI document intelligence:",
    plan1Feature1: "Up to 5,000 documents",
    plan1Feature2: "3 workflow pipelines",
    plan1Feature3: "10 user seats",
    plan1Feature4: "Chat & workflow APIs",
    plan1Feature5: "Standard PII masking",
    plan1Feature6: "Email support (next business day)",

    plan2Title: "Professional",
    plan2Price: "€3,500 / month",
    plan2Duration: "Annual commitment",
    plan2Badge: "Most Popular",
    plan2Desc: "For organizations with compliance requirements and legacy integrations:",
    plan2Feature1: "Up to 50,000 documents",
    plan2Feature2: "Unlimited workflows",
    plan2Feature3: "50 user seats",
    plan2Feature4: "Advanced PII tokenization with approval flows",
    plan2Feature5: "SSO integration (SAML/OIDC)",
    plan2Feature6: "Custom document types & extraction",
    plan2Feature7: "Priority support (4-hour response)",
    plan2Feature8: "Quarterly security reviews",

    plan3Title: "Enterprise",
    plan3Price: "Custom",
    plan3Duration: "Tailored agreement",
    plan3Desc: "For large organizations with specific security, compliance, or integration needs:",
    plan3Feature1: "Unlimited documents & users",
    plan3Feature2: "Dedicated infrastructure (single-tenant)",
    plan3Feature3: "On-premise or private cloud deployment",
    plan3Feature4: "Bring your own database & storage",
    plan3Feature5: "Custom AI model training",
    plan3Feature6: "Dedicated account manager",
    plan3Feature7: "24/7 support with SLA guarantees",
    plan3Feature8: "Penetration testing & compliance audits",

    plan4Title: "Implementation Services",
    plan4Price: "From €8,000",
    plan4Duration: "One-time",
    plan4Desc: "Optional professional services for complex deployments:",
    plan4Feature1: "Architecture design & integration planning",
    plan4Feature2: "Legacy system connectors",
    plan4Feature3: "Custom workflow development",
    plan4Feature4: "Data migration & indexing",
    plan4Feature5: "Team training & documentation",
    plan4Feature6: "Go-live support & handover",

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

    // EXTRACTION STUDIO SPOTLIGHT
    extractionSpotlightTitle: "Extraction Studio: Document AI You Can Operate Safely",
    extractionSpotlightIntro: "Template-driven extraction with staged validation, correction history, and approval gates for compliance-sensitive workflows.",
    extractionSpotlightPoint1: "Versioned prompts and repeatable templates per document family",
    extractionSpotlightPoint2: "Layout -> extraction -> validation -> normalization pipeline",
    extractionSpotlightPoint3: "Human approval before records are finalized or exported",
    extractionSpotlightPoint4: "PII scan and masking controls embedded into the workflow",
    extractionSpotlightCtaPrimary: "Open Extraction Studio Page",
    extractionSpotlightCtaSecondary: "info@synergytechhub.com",

    // SECTION 7 - CTA
    ctaTitle: "Get in Touch",
    ctaIntro: "Ready to discuss your automation requirements? Contact our engineering team.",
    ctaEmail: "info@synergytechhub.com",
    ctaResponseTime: "Response within 4 business hours",

    // ABOUT
    aboutTitle: "Engineering Practice",
    aboutText: "Over a decade of specialized experience delivering automation solutions for financial institutions, government agencies, and critical infrastructure operators. Core competencies include legacy system integration, AI-powered workflow orchestration, certificate lifecycle management, and compliance engineering. The practice maintains deep expertise in containerized deployments, CI/CD pipeline automation, and enterprise security implementations meeting NIS2, GDPR, and ISO27001 requirements.",

    // FOOTER
    footerRights: "© 2025 Zayvon. All rights reserved.",
    footerTerms: "Terms of Service",
    footerPrivacy: "Privacy Policy",
  },
  nl: {
    // HERO SECTION
    heroTitle: "Enterprise AI Systems Engineering & Legacy Workflow Automation",
    heroSubtitle: "Wij automatiseren hoogrisico document- en datastromen met AI-gestuurde workflows die integreren met uw bestaande IT-landschap.",
    heroCta1: "info@synergytechhub.com",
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

    // SECTION 4.5 - EU SOVEREIGNTY
    sovereigntyTitle: "EU Soeverein & Onafhankelijk Platform",
    sovereigntySubtitle: "Vanaf het begin gebouwd voor Europese gegevensbeschermingsvereisten",
    sov1Title: "100% EU-Gebaseerde Infrastructuur",
    sov1Desc: "Alle servers bevinden zich in de Europese Unie. Geen gegevensoverdracht naar de VS of andere derde landen. Volledige naleving van AVG, NIS2 en EU-vereisten voor datalocatie.",
    sov2Title: "Leverancier-Onafhankelijke Architectuur",
    sov2Desc: "Onafhankelijk gebouwd zonder afhankelijkheden van één cloudleverancier, AI-provider of technologiebedrijf. Geen lock-in, geen externe gegevensdeling, volledige autonomie.",
    sov3Title: "Bring Your Own Everything",
    sov3Desc: "Koppel uw eigen database (PostgreSQL, MySQL, Oracle). Gebruik uw eigen objectopslag (S3, Azure Blob, MinIO). Integreer elke LLM (lokale Ollama, EU-gehost of zelf beheerd). Alle data blijft in uw domein.",
    sov4Title: "End-to-End Encryptie & Maskering",
    sov4Desc: "Alle documenten versleuteld met AES-256. PII automatisch gedetecteerd en getokeniseerd. Zelfs wij kunnen uw data niet lezen zonder uw encryptiesleutels. Volledige audit trail van alle toegang.",
    sov5Title: "Air-Gapped Deployment Optie",
    sov5Desc: "Implementeer volledig on-premise zonder internetverbinding vereist. Perfect voor geclassificeerde omgevingen, kritieke infrastructuur en maximale beveiligingsvereisten.",
    sov6Title: "Open Integratie Standaarden",
    sov6Desc: "REST API's, webhooks, SSO via SAML/OIDC. Embed chat widgets of koppel bestaande chatbots. Geen propriëtaire protocollen. Volledige documentatie en SDK-ondersteuning.",

    // SECTION 5 - PRICING
    pricingTitle: "Flexibele Samenwerkingsmodellen",
    pricingSubtitle: "Begin met een pilot, schaal wanneer u klaar bent. Geen langetermijnverplichtingen vereist.",

    pilotTitle: "🚀 Pilot Programma",
    pilotPrice: "€2.500",
    pilotDuration: "4 weken",
    pilotBadge: "Probeer Voordat U Beslist",
    pilotDesc: "Laag-risico proof of concept om het platform te valideren met uw echte documenten en workflows:",
    pilotFeature1: "Tot 500 documenten geïndexeerd",
    pilotFeature2: "1 workflow of chat collectie geconfigureerd",
    pilotFeature3: "PII-detectie & maskering ingeschakeld",
    pilotFeature4: "5 gebruikersaccounts inbegrepen",
    pilotFeature5: "Wekelijkse voortgangsgesprekken",
    pilotFeature6: "Gedetailleerd ROI-beoordelingsrapport",
    pilotFeature7: "Geen verplichting - pilot fee wordt verrekend bij volledige implementatie",

    plan1Title: "Starter",
    plan1Price: "€1.200 / maand",
    plan1Duration: "Jaarlijkse commitment",
    plan1Desc: "Voor teams die starten met AI document intelligence:",
    plan1Feature1: "Tot 5.000 documenten",
    plan1Feature2: "3 workflow pipelines",
    plan1Feature3: "10 gebruikersplaatsen",
    plan1Feature4: "Chat & workflow API's",
    plan1Feature5: "Standaard PII-maskering",
    plan1Feature6: "E-mailondersteuning (volgende werkdag)",

    plan2Title: "Professional",
    plan2Price: "€3.500 / maand",
    plan2Duration: "Jaarlijkse commitment",
    plan2Badge: "Meest Populair",
    plan2Desc: "Voor organisaties met compliance-vereisten en legacy integraties:",
    plan2Feature1: "Tot 50.000 documenten",
    plan2Feature2: "Onbeperkte workflows",
    plan2Feature3: "50 gebruikersplaatsen",
    plan2Feature4: "Geavanceerde PII-tokenisatie met goedkeuringsflows",
    plan2Feature5: "SSO-integratie (SAML/OIDC)",
    plan2Feature6: "Aangepaste documenttypen & extractie",
    plan2Feature7: "Prioriteitsondersteuning (4 uur responstijd)",
    plan2Feature8: "Kwartaallijkse security reviews",

    plan3Title: "Enterprise",
    plan3Price: "Op Maat",
    plan3Duration: "Aangepaste overeenkomst",
    plan3Desc: "Voor grote organisaties met specifieke beveiligings-, compliance- of integratiebehoeften:",
    plan3Feature1: "Onbeperkte documenten & gebruikers",
    plan3Feature2: "Dedicated infrastructuur (single-tenant)",
    plan3Feature3: "On-premise of private cloud deployment",
    plan3Feature4: "Bring your own database & storage",
    plan3Feature5: "Aangepaste AI-modeltraining",
    plan3Feature6: "Toegewezen accountmanager",
    plan3Feature7: "24/7 ondersteuning met SLA-garanties",
    plan3Feature8: "Penetratietesten & compliance audits",

    plan4Title: "Implementatie Services",
    plan4Price: "Vanaf €8.000",
    plan4Duration: "Eenmalig",
    plan4Desc: "Optionele professionele diensten voor complexe implementaties:",
    plan4Feature1: "Architectuurontwerp & integratieplanning",
    plan4Feature2: "Legacy systeem connectoren",
    plan4Feature3: "Custom workflow ontwikkeling",
    plan4Feature4: "Datamigratie & indexering",
    plan4Feature5: "Teamtraining & documentatie",
    plan4Feature6: "Go-live ondersteuning & overdracht",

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

    // EXTRACTION STUDIO SPOTLIGHT
    extractionSpotlightTitle: "Extraction Studio: Document AI Die Veilig Te Opereren Is",
    extractionSpotlightIntro: "Template-gestuurde extractie met gefaseerde validatie, correctiegeschiedenis en goedkeuringspoorten voor compliance-gevoelige workflows.",
    extractionSpotlightPoint1: "Versiebeheer voor prompts en herbruikbare templates per documenttype",
    extractionSpotlightPoint2: "Layout -> extractie -> validatie -> normalisatie pipeline",
    extractionSpotlightPoint3: "Menselijke goedkeuring voordat records definitief of geëxporteerd worden",
    extractionSpotlightPoint4: "PII-scan en masking controls direct in de workflow",
    extractionSpotlightCtaPrimary: "Open Extraction Studio Pagina",
    extractionSpotlightCtaSecondary: "info@synergytechhub.com",

    // SECTION 7 - CTA
    ctaTitle: "Neem Contact Op",
    ctaIntro: "Klaar om uw automatiseringsvereisten te bespreken? Neem contact op met ons engineeringsteam.",
    ctaEmail: "info@synergytechhub.com",
    ctaResponseTime: "Reactie binnen 4 werkuren",

    // ABOUT
    aboutTitle: "Engineering Practice",
    aboutText: "Meer dan een decennium gespecialiseerde ervaring in het leveren van automatiseringsoplossingen voor financiële instellingen, overheidsinstanties en kritieke infrastructuur operators. Kerncompetenties omvatten legacy systeem integratie, AI-gestuurde workflow orchestratie, certificaat lifecycle management, en compliance engineering. De practice onderhoudt diepe expertise in gecontaineriseerde deployments, CI/CD pipeline automatisering, en enterprise security implementaties die voldoen aan NIS2, AVG, en ISO27001 vereisten.",

    // FOOTER
    footerRights: "© 2025 Zayvon. Alle rechten voorbehouden.",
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
        <title>Zayvon - Enterprise AI Systems Engineering</title>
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
                <span className="logo-title">Zayvon</span>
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
              <a href="/story">Our Story</a>
              <a href="#sovereignty">EU Sovereign</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#case-studies">Case Studies</a>
              <a href="/use-cases">Use Cases</a>
              <a href="/medicines">Medicines</a>
              <a href="/medical-documents">Health Promo</a>
              <a href="/patient-integration">Health Integration</a>
              <a href="/extraction-studio">Extraction Studio</a>
              <a href="/cargo-assistant">Cargo Assistant</a>
              <a href="/cargo-driver">Cargo Driver</a>
              <a href="/cargo-loading">Cargo Loading</a>
              <a href="/architecture">Architecture</a>
              <a href="#engagement">Pricing</a>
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
              <a href="#engagement" className="btn btn-primary">{t.heroCta1}</a>
              <a href="#engagement" className="btn btn-secondary">{t.heroCta2}</a>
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

        {/* SECTION 4.5 - EU SOVEREIGNTY */}
        <section id="sovereignty" className="sovereignty-section">
          <div className="sovereignty-header">
            <div className="eu-flag">🇪🇺</div>
            <h2>{t.sovereigntyTitle}</h2>
            <p className="section-intro">{t.sovereigntySubtitle}</p>
          </div>
          <div className="sovereignty-grid">
            <div className="sovereignty-card">
              <div className="sov-icon">🏛️</div>
              <h3>{t.sov1Title}</h3>
              <p>{t.sov1Desc}</p>
            </div>
            <div className="sovereignty-card">
              <div className="sov-icon">🔓</div>
              <h3>{t.sov2Title}</h3>
              <p>{t.sov2Desc}</p>
            </div>
            <div className="sovereignty-card">
              <div className="sov-icon">🔌</div>
              <h3>{t.sov3Title}</h3>
              <p>{t.sov3Desc}</p>
            </div>
            <div className="sovereignty-card">
              <div className="sov-icon">🔐</div>
              <h3>{t.sov4Title}</h3>
              <p>{t.sov4Desc}</p>
            </div>
            <div className="sovereignty-card">
              <div className="sov-icon">🛡️</div>
              <h3>{t.sov5Title}</h3>
              <p>{t.sov5Desc}</p>
            </div>
            <div className="sovereignty-card">
              <div className="sov-icon">🔗</div>
              <h3>{t.sov6Title}</h3>
              <p>{t.sov6Desc}</p>
            </div>
          </div>
        </section>

        {/* SECTION 5 - PRICING */}
        <section id="engagement" className="pricing-section">
          <h2>{t.pricingTitle}</h2>
          <p className="section-intro pricing-subtitle">{t.pricingSubtitle}</p>

          {/* Pilot Program - Featured */}
          <div className="pilot-section">
            <div className="pilot-card">
              <div className="pilot-badge">{t.pilotBadge}</div>
              <div className="pilot-content">
                <div className="pilot-header">
                  <h3>{t.pilotTitle}</h3>
                  <div className="pilot-pricing">
                    <div className="price">{t.pilotPrice}</div>
                    <div className="duration">{t.pilotDuration}</div>
                  </div>
                </div>
                <p className="pilot-desc">{t.pilotDesc}</p>
                <ul className="pilot-features">
                  <li>{t.pilotFeature1}</li>
                  <li>{t.pilotFeature2}</li>
                  <li>{t.pilotFeature3}</li>
                  <li>{t.pilotFeature4}</li>
                  <li>{t.pilotFeature5}</li>
                  <li>{t.pilotFeature6}</li>
                  <li className="highlight">{t.pilotFeature7}</li>
                </ul>
                <a 
                  href="mailto:info@synergytechhub.com?subject=Pilot%20Program%20Inquiry" 
                  className="btn btn-pilot"
                >
                  info@synergytechhub.com
                </a>
              </div>
            </div>
          </div>

          {/* Subscription Plans */}
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>{t.plan1Title}</h3>
              <div className="price">{t.plan1Price}</div>
              <div className="duration">{t.plan1Duration}</div>
              <p>{t.plan1Desc}</p>
              <ul>
                <li>{t.plan1Feature1}</li>
                <li>{t.plan1Feature2}</li>
                <li>{t.plan1Feature3}</li>
                <li>{t.plan1Feature4}</li>
                <li>{t.plan1Feature5}</li>
                <li>{t.plan1Feature6}</li>
              </ul>
            </div>

            <div className="pricing-card featured">
              <div className="badge">{t.plan2Badge}</div>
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
                <li>{t.plan2Feature7}</li>
                <li>{t.plan2Feature8}</li>
              </ul>
            </div>

            <div className="pricing-card enterprise">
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
                <li>{t.plan3Feature7}</li>
                <li>{t.plan3Feature8}</li>
              </ul>
            </div>
          </div>

          {/* Implementation Services */}
          <div className="services-section">
            <div className="services-card">
              <h3>{t.plan4Title}</h3>
              <div className="price">{t.plan4Price}</div>
              <div className="duration">{t.plan4Duration}</div>
              <p>{t.plan4Desc}</p>
              <ul className="services-features">
                <li>{t.plan4Feature1}</li>
                <li>{t.plan4Feature2}</li>
                <li>{t.plan4Feature3}</li>
                <li>{t.plan4Feature4}</li>
                <li>{t.plan4Feature5}</li>
                <li>{t.plan4Feature6}</li>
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

        <section className="extraction-spotlight-section">
          <div className="extraction-spotlight-content">
            <div className="spotlight-left">
              <p className="spotlight-eyebrow">PRODUCT SPOTLIGHT</p>
              <h2>{t.extractionSpotlightTitle}</h2>
              <p className="section-intro">{t.extractionSpotlightIntro}</p>
              <div className="spotlight-actions">
                <a href="/extraction-studio" className="btn btn-primary">{t.extractionSpotlightCtaPrimary}</a>
                <a
                  href="mailto:info@synergytechhub.com?subject=Extraction%20Studio%20Technical%20Demo"
                  className="btn btn-secondary"
                >
                  {t.extractionSpotlightCtaSecondary}
                </a>
              </div>
            </div>
            <div className="spotlight-right">
              <div className="spotlight-point">{t.extractionSpotlightPoint1}</div>
              <div className="spotlight-point">{t.extractionSpotlightPoint2}</div>
              <div className="spotlight-point">{t.extractionSpotlightPoint3}</div>
              <div className="spotlight-point">{t.extractionSpotlightPoint4}</div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - CTA */}
        <section className="cta-section">
          <h2>{t.ctaTitle}</h2>
          <p className="section-intro">{t.ctaIntro}</p>

          <div className="cta-simple">
            <a 
              href={`mailto:${t.ctaEmail}`} 
              className="cta-email-btn"
            >
              <span>{t.ctaEmail}</span>
            </a>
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
                <span className="logo-title">Zayvon</span>
                <span className="logo-subtitle">Systems Engineering Practice</span>
              </div>
            </div>
            <div className="footer-right">
              <p>{t.footerRights}</p>
              <div className="footer-links">
                <a href="/medicines">Medicines</a>
                <span>|</span>
                <a href="/medical-documents">Health Promo</a>
                <span>|</span>
                <a href="/patient-integration">Health Integration</a>
                <span>|</span>
                <a href="/cargo-assistant">Cargo Assistant</a>
                <span>|</span>
                <a href="/cargo-driver">Cargo Driver</a>
                <span>|</span>
                <a href="/cargo-loading">Cargo Loading</a>
                <span>|</span>
                <a href="/extraction-studio">Extraction Studio</a>
                <span>|</span>
                <a href="/terms-of-service">{t.footerTerms}</a>
                <span>|</span>
                <a href="/privacy-policy">{t.footerPrivacy}</a>
              </div>
            </div>
          </div>
        </footer>

        <style jsx>{`
          .container {
            --ink: #172026;
            --muted: #56616b;
            --paper: #f6f7f4;
            --panel: #ffffff;
            --border: #d9ded8;
            --teal: #f97316;
            --rust: #a33a2a;
            --gold: #b8860b;
            --deep: #243139;
            background: let(--paper);
            color: let(--ink);
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            line-height: 1.6;
          }

          .container::before,
          .hero::before,
          .step::before,
          .pilot-card::before,
          .sovereignty-section::before {
            content: none;
          }

          .container > * {
            position: relative;
            z-index: auto;
          }

          .navbar {
            position: sticky;
            top: 0;
            z-index: 100;
            background: rgba(255, 255, 255, 0.96);
            border-bottom: 1px solid let(--border);
            padding: 0;
            backdrop-filter: blur(14px);
          }

          .nav-content {
            max-width: 1280px;
            margin: 0 auto;
            padding: 14px 24px;
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 24px;
          }

          .logo-title,
          .logo-subtitle,
          h1,
          h2,
          h3,
          h4,
          p,
          li,
          a,
          button,
          span {
            letter-spacing: 0;
          }

          .logo-title {
            color: let(--ink);
            background: none;
            -webkit-text-fill-color: currentColor;
            font-size: 1.35rem;
            line-height: 1.15;
          }

          .logo-subtitle {
            color: let(--muted);
            font-size: 0.78rem;
            text-transform: none;
          }

          .nav-links {
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-end;
            gap: 8px;
            max-width: 920px;
          }

          .nav-links a,
          .lang-toggle,
          .report-btn {
            display: inline-flex;
            align-items: center;
            min-height: 34px;
            border: 1px solid let(--border);
            border-radius: 6px;
            background: #ffffff;
            color: let(--deep);
            padding: 7px 10px;
            font-size: 0.84rem;
            font-weight: 700;
            line-height: 1.1;
            text-decoration: none;
            box-shadow: none;
            backdrop-filter: none;
            transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
          }

          .nav-links a::after {
            content: none;
          }

          .nav-links a:hover,
          .lang-toggle:hover,
          .report-btn:hover {
            background: #eef5f2;
            border-color: #9cc6bd;
            color: let(--teal);
            transform: none;
          }

          .hero {
            max-width: none;
            min-height: 72vh;
            margin: 0 0 72px;
            padding: 112px max(24px, calc((100vw - 1280px) / 2 + 24px)) 84px;
            display: flex;
            align-items: center;
            text-align: left;
            background-image:
              linear-gradient(90deg, rgba(246, 247, 244, 0.96) 0%, rgba(246, 247, 244, 0.9) 46%, rgba(246, 247, 244, 0.48) 100%),
              url('/screenshots/dashboard.png');
            background-size: cover;
            background-position: center right;
            border-bottom: 1px solid let(--border);
          }

          .hero-content {
            max-width: 720px;
          }

          .hero h1 {
            color: let(--ink);
            background: none;
            -webkit-text-fill-color: currentColor;
            font-size: 3.6rem;
            font-weight: 800;
            line-height: 1.08;
            margin-bottom: 24px;
          }

          .hero-subtitle {
            color: let(--muted);
            max-width: 660px;
            margin: 0 0 36px;
            font-size: 1.22rem;
            line-height: 1.65;
          }

          .hero-cta {
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-start;
            gap: 12px;
          }

          .btn,
          .btn-pilot,
          .cta-email-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 6px;
            padding: 13px 20px;
            min-height: 46px;
            font-size: 0.94rem;
            font-weight: 800;
            text-decoration: none;
            border: 1px solid transparent;
            box-shadow: none;
            transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
          }

          .btn-primary,
          .btn-pilot {
            background: let(--teal);
            color: #ffffff;
            border-color: #0b5f59;
          }

          .btn-secondary,
          .cta-email-btn {
            background: #ffffff;
            color: let(--deep);
            border-color: let(--border);
          }

          .btn:hover,
          .btn-pilot:hover,
          .cta-email-btn:hover {
            transform: translateY(-1px);
            box-shadow: none;
          }

          section {
            max-width: 1280px;
            margin: 0 auto 76px;
            padding: 0 24px;
          }

          h2 {
            color: let(--ink);
            background: none;
            -webkit-text-fill-color: currentColor;
            font-size: 2.35rem;
            line-height: 1.15;
            margin-bottom: 14px;
          }

          .section-intro {
            color: let(--muted);
            max-width: 760px;
            margin-bottom: 32px;
            font-size: 1.04rem;
            line-height: 1.7;
          }

          .problem-grid,
          .capabilities-grid,
          .security-grid,
          .sovereignty-grid,
          .pricing-grid,
          .services-features,
          .pilot-features,
          .steps-container {
            display: grid;
            gap: 16px;
          }

          .problem-grid,
          .capabilities-grid,
          .security-grid {
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          }

          .steps-container,
          .sovereignty-grid {
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          }

          .pricing-grid {
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            align-items: stretch;
          }

          .problem-card,
          .step,
          .capability-item,
          .case-study,
          .case-block,
          .sovereignty-card,
          .pricing-card,
          .security-item,
          .services-card,
          .spotlight-point {
            background: let(--panel);
            border: 1px solid let(--border);
            border-radius: 8px;
            color: let(--ink);
            box-shadow: 0 12px 28px rgba(23, 32, 38, 0.06);
            backdrop-filter: none;
            transition: border-color 0.2s ease, transform 0.2s ease;
          }

          .problem-card,
          .step,
          .capability-item,
          .security-item,
          .sovereignty-card {
            padding: 24px;
          }

          .problem-card {
            border-left: 4px solid let(--rust);
          }

          .capability-item {
            border-left: 4px solid let(--teal);
          }

          .security-item {
            border-left: 4px solid let(--gold);
          }

          .problem-card:hover,
          .step:hover,
          .capability-item:hover,
          .case-study:hover,
          .sovereignty-card:hover,
          .pricing-card:hover,
          .security-item:hover {
            border-color: #9cc6bd;
            transform: translateY(-2px);
            background: #ffffff;
            box-shadow: 0 16px 34px rgba(23, 32, 38, 0.08);
          }

          .problem-card h3,
          .step h3,
          .case-study h3,
          .sovereignty-card h3,
          .pricing-card h3,
          .services-card h3 {
            color: let(--ink);
            font-size: 1.08rem;
            line-height: 1.3;
            margin-bottom: 10px;
          }

          .problem-card p,
          .step p,
          .case-block p,
          .sovereignty-card p,
          .pricing-card p,
          .services-card p,
          .about-section p {
            color: let(--muted);
            font-size: 0.94rem;
            line-height: 1.68;
          }

          .approach-section,
          .sovereignty-section,
          .about-section {
            background: transparent;
            border: 0;
            border-radius: 0;
            padding: 0 24px;
            overflow: visible;
            text-align: left;
          }

          .step {
            position: relative;
            overflow: visible;
            padding-top: 24px;
          }

          .step-number {
            position: static;
            width: 38px;
            height: 38px;
            border-radius: 6px;
            background: let(--teal);
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1rem;
            font-weight: 800;
            margin: 0 0 16px;
            box-shadow: none;
          }

          .case-study {
            padding: 28px;
            margin-bottom: 18px;
          }

          .case-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 16px;
          }

          .case-block {
            padding: 18px;
            border-left: 4px solid let(--teal);
            box-shadow: none;
          }

          .case-block h4 {
            color: let(--rust);
            font-size: 0.84rem;
            font-weight: 800;
            text-transform: none;
            margin-bottom: 8px;
          }

          .sovereignty-header {
            text-align: left;
            margin-bottom: 28px;
          }

          .eu-flag {
            font-size: 2.4rem;
            margin-bottom: 12px;
            filter: none;
          }

          .sov-icon {
            font-size: 2rem;
            margin-bottom: 12px;
            filter: none;
          }

          .pricing-subtitle {
            text-align: left;
            margin: 0 0 32px;
          }

          .pilot-section {
            margin-bottom: 28px;
          }

          .pilot-card {
            background: #172026;
            border: 1px solid #243139;
            border-radius: 8px;
            padding: 34px;
            color: #ffffff;
            overflow: hidden;
            box-shadow: 0 18px 36px rgba(23, 32, 38, 0.18);
          }

          .pilot-badge,
          .badge {
            position: static;
            transform: none;
            display: inline-flex;
            width: fit-content;
            border-radius: 6px;
            background: #e8f4ef;
            color: let(--teal);
            padding: 7px 10px;
            font-size: 0.82rem;
            font-weight: 800;
            margin-bottom: 16px;
            box-shadow: none;
            text-transform: none;
          }

          .pilot-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 20px;
            margin-bottom: 18px;
          }

          .pilot-header h3,
          .pilot-pricing .price {
            color: #ffffff;
            background: none;
            -webkit-text-fill-color: currentColor;
          }

          .pilot-desc,
          .pilot-features li,
          .pilot-pricing .duration {
            color: #dbe5df;
          }

          .pilot-features,
          .services-features {
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            list-style: none;
            padding: 0;
          }

          .pilot-features li,
          .pricing-card li,
          .services-features li {
            color: let(--muted);
            border-bottom: 1px solid #edf0ed;
            padding: 10px 0;
            font-size: 0.9rem;
          }

          .pilot-card .pilot-features li {
            color: #e4ede9;
            border-bottom-color: rgba(255, 255, 255, 0.14);
          }

          .pilot-features li::before,
          .pricing-card li::before {
            color: let(--teal);
          }

          .services-features li::before {
            color: let(--rust);
          }

          .pricing-card {
            padding: 28px;
            position: relative;
            transform: none;
          }

          .pricing-card.featured,
          .pricing-card.enterprise {
            background: let(--panel);
            border-color: let(--border);
            transform: none;
          }

          .pricing-card.featured:hover {
            transform: translateY(-2px);
          }

          .price,
          .pricing-card.enterprise .price {
            color: let(--teal);
            background: none;
            -webkit-text-fill-color: currentColor;
            font-size: 1.8rem;
            line-height: 1.2;
          }

          .duration {
            color: let(--muted);
            font-size: 0.82rem;
            text-transform: none;
            margin-bottom: 18px;
          }

          .services-section {
            margin-top: 28px;
          }

          .services-card {
            padding: 28px;
          }

          .extraction-spotlight-section,
          .cta-section {
            max-width: none;
            margin: 0 0 76px;
            border-radius: 0;
            border: 0;
            box-shadow: none;
            backdrop-filter: none;
          }

          .extraction-spotlight-section {
            background: #172026;
            color: #ffffff;
            padding: 72px max(24px, calc((100vw - 1280px) / 2 + 24px));
          }

          .extraction-spotlight-content {
            max-width: 1280px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: 28px;
            align-items: start;
          }

          .extraction-spotlight-section h2,
          .extraction-spotlight-section .section-intro,
          .spotlight-eyebrow {
            color: #f7fbf8;
            background: none;
            -webkit-text-fill-color: currentColor;
          }

          .spotlight-point {
            background: rgba(255, 255, 255, 0.07);
            border-color: rgba(255, 255, 255, 0.16);
            color: #e8f0ec;
            box-shadow: none;
          }

          .spotlight-point::before {
            color: #9fd3c9;
          }

          .cta-section {
            background: #e8f4ef;
            padding: 70px max(24px, calc((100vw - 980px) / 2 + 24px));
            text-align: center;
          }

          .cta-section .section-intro {
            margin-left: auto;
            margin-right: auto;
          }

          .cta-simple {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
            margin-top: 24px;
          }

          .cta-email-btn {
            gap: 10px;
            color: let(--teal);
          }

          .response-time {
            color: let(--muted);
            font-style: normal;
          }

          .about-section {
            text-align: center;
          }

          .about-section p {
            max-width: 920px;
            margin: 0 auto;
          }

          footer {
            margin-top: 0;
            padding: 42px 24px;
            background: #172026;
            border-top: 0;
            color: #f7fbf8;
          }

          .footer-content {
            max-width: 1280px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 24px;
          }

          footer .logo-title,
          footer .footer-right p {
            color: #f7fbf8;
            -webkit-text-fill-color: currentColor;
          }

          footer .logo-subtitle,
          .footer-links span {
            color: #aebbb5;
          }

          .footer-links {
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-end;
            gap: 8px 12px;
          }

          .footer-links a {
            color: #dbe5df;
            font-size: 0.85rem;
          }

          .footer-links a:hover {
            color: #9fd3c9;
          }

          @media (max-width: 960px) {
            .nav-content {
              flex-direction: column;
              align-items: stretch;
            }

            .nav-links {
              justify-content: flex-start;
              max-width: none;
            }

            .hero {
              min-height: 66vh;
              padding-top: 82px;
              padding-bottom: 68px;
            }

            .hero h1 {
              font-size: 2.7rem;
            }

            .hero-subtitle {
              font-size: 1.08rem;
            }

            .pilot-header,
            .footer-content {
              flex-direction: column;
              align-items: flex-start;
            }

            .pilot-pricing,
            .footer-right {
              text-align: left;
            }

            .extraction-spotlight-content {
              grid-template-columns: 1fr;
            }

            .footer-links {
              justify-content: flex-start;
            }
          }

          @media (max-width: 640px) {
            .nav-content,
            section,
            .approach-section,
            .sovereignty-section,
            .about-section {
              padding-left: 18px;
              padding-right: 18px;
            }

            .nav-links a,
            .lang-toggle,
            .report-btn {
              font-size: 0.8rem;
            }

            .hero {
              min-height: auto;
              padding: 64px 18px 54px;
              margin-bottom: 54px;
            }

            .hero h1 {
              font-size: 2.25rem;
            }

            .hero-cta,
            .spotlight-actions {
              flex-direction: column;
              align-items: stretch;
            }

            .btn,
            .btn-pilot,
            .cta-email-btn {
              width: 100%;
            }

            h2 {
              font-size: 1.9rem;
            }

            .pilot-card,
            .case-study,
            .services-card,
            .pricing-card {
              padding: 22px;
            }

            .extraction-spotlight-section,
            .cta-section {
              padding: 54px 18px;
            }
          }
        `}</style>

        <style jsx global>{`
          /* Email Modal Styles */
          .email-modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(23, 32, 38, 0.46);
            backdrop-filter: blur(6px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            padding: 20px;
          }

          .email-modal {
            background: #fbfcfb;
            border-radius: 8px;
            padding: 30px;
            max-width: 400px;
            width: 90%;
            position: relative;
            border: 1px solid #d9ded8;
            box-shadow: 0 24px 54px rgba(23, 32, 38, 0.18);
          }

          .email-modal-close {
            position: absolute;
            top: 10px;
            right: 15px;
            background: #ffffff;
            border: 1px solid #d9ded8;
            border-radius: 8px;
            color: #56616b;
            font-size: 28px;
            cursor: pointer;
            transition: background 0.2s, color 0.2s, border-color 0.2s;
            width: 38px;
            height: 38px;
            line-height: 1;
          }

          .email-modal-close:hover {
            background: #eef5f2;
            border-color: #9cc6bd;
            color: #172026;
          }

          .email-modal h3 {
            color: #172026;
            margin-bottom: 10px;
            font-size: 1.5rem;
            letter-spacing: 0;
          }

          .email-modal-help {
            color: #56616b;
            line-height: 1.55;
            margin: 0 0 15px;
          }

          .email-address-box {
            background: #ffffff;
            border-radius: 8px;
            padding: 12px 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            border: 1px solid #d9ded8;
            gap: 12px;
          }

          .email-address-box span {
            color: #f97316;
            font-weight: 700;
            font-size: 0.95rem;
            overflow-wrap: anywhere;
          }

          .copy-btn {
            background: #f97316;
            color: #ffffff;
            border: 1px solid #0b5d57;
            padding: 8px 14px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 13px;
            font-weight: 800;
            transition: background 0.2s, border-color 0.2s;
            flex: 0 0 auto;
          }

          .copy-btn:hover {
            background: #0b5d57;
            border-color: #083f3b;
          }

          .email-options {
            display: flex;
            gap: 10px;
          }

          .email-option {
            flex: 1;
            padding: 14px;
            border-radius: 8px;
            text-align: center;
            text-decoration: none;
            font-weight: 800;
            transition: transform 0.2s, box-shadow 0.2s;
            font-size: 0.9rem;
          }

          .email-option.gmail {
            background: #ea4335;
            color: white;
          }

          .email-option.outlook {
            background: #0078d4;
            color: white;
          }

          .email-option:hover {
            transform: translateY(-1px);
            box-shadow: 0 10px 20px rgba(23, 32, 38, 0.12);
          }
        `}</style>
      </div>
    </>
  );
}
