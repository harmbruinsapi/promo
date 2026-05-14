import React, { useState } from 'react';
import Head from 'next/head';

const translations = {
    en: {
        title: "Enterprise Architecture & Technical Infrastructure",
        subtitle: "Production-grade, compliance-ready architecture designed for financial institutions, government agencies, and critical infrastructure operators",

        // Architecture Overview
        overviewTitle: "Multi-Tenant Enterprise Architecture",
        overviewDesc: "Horizontally scalable, zero-trust security model with comprehensive audit trails and four-eyes validation at every critical decision point.",

        // Deployment Options
        deploymentTitle: "Flexible Deployment Models",
        deployment1Title: "Dual-Server High Availability",
        deployment1Desc: "Production and staging environments with automated failover. Both servers maintain identical configurations with synchronized state management.",
        deployment2Title: "Direct Pipeline Deployment",
        deployment2Desc: "CI/CD pipeline deploys directly to customer infrastructure. No intermediate staging required. Full build verification on target environment.",
        deployment3Title: "Customer Infrastructure Integration",
        deployment3Desc: "Connect to customer PostgreSQL databases, existing cloud storage (S3, Azure Blob, GCS), or on-premise encrypted storage solutions.",

        // Security & Compliance
        securityTitle: "Zero-Trust Security Architecture",
        securityDesc: "Enterprise-grade security with comprehensive vulnerability management and compliance frameworks.",

        sec1Title: "Role-Based Access Control (RBAC)",
        sec1Desc: "Predefined roles: Admin, Operator, Auditor, Developer, Viewer. Granular permissions with least-privilege enforcement. Four-eyes principle for critical operations (deployments, configuration changes, user provisioning).",

        sec2Title: "Authentication & SSO Integration",
        sec2Desc: "SAML 2.0, OAuth 2.0, OpenID Connect support. Active Directory / LDAP integration. Multi-factor authentication (MFA) enforcement. API token lifecycle management with automatic rotation.",

        sec3Title: "Vulnerability Management Dashboard",
        sec3Desc: "Real-time CVE monitoring for all dependencies. Automated security scanning in CI/CD pipeline. Customer-accessible vulnerability dashboard with severity classification (Critical/High/Medium/Low). Remediation tracking with SLA compliance.",

        sec4Title: "Encryption & Data Protection",
        sec4Desc: "AES-256 encryption at rest. TLS 1.3 for data in transit. Customer-managed encryption keys (CMEK) support. Encrypted document storage with secure key management (HashiCorp Vault integration).",

        // Database & Storage
        storageTitle: "Flexible Database & Storage Architecture",
        storage1Title: "PostgreSQL Integration",
        storage1Desc: "Connect to customer-managed PostgreSQL instances (RDS, Cloud SQL, on-premise). Support for read replicas and connection pooling. Automated schema migrations with rollback capability.",

        storage2Title: "Multi-Cloud Storage Support",
        storage2Desc: "AWS S3, Azure Blob Storage, Google Cloud Storage. On-premise object storage (MinIO, Ceph). Encrypted document storage with lifecycle policies. Configurable retention and archival rules.",

        // Mini Websites
        miniWebsitesTitle: "Embeddable Mini-Website Architecture",
        miniWebsitesDesc: "Workflow results delivered as standalone, embeddable web applications with full white-label customization.",

        mini1Title: "Dockerized Deployment",
        mini1Desc: "Each workflow result generates an isolated Docker container. Automatic SSL certificate provisioning. Independent scaling and resource management. Subdomain routing (customer.synergytechhub.com).",

        mini2Title: "Static File Generation",
        mini2Desc: "Alternative: Generate standalone HTML/CSS/JS bundles. No server-side dependencies required. Embeddable in customer portals, intranets, or documentation systems. Full white-label support: custom logos, colors, fonts, branding.",

        mini3Title: "Integration Patterns",
        mini3Desc: "Iframe embedding with postMessage API. Direct link sharing with access control. API-based content retrieval for custom frontends. Webhook notifications for workflow completion.",

        // Four-Eyes Validation
        fourEyesTitle: "Four-Eyes Validation Framework",
        fourEyesDesc: "Critical operations require approval from two authorized users with appropriate roles.",

        fourEyes1: "Workflow Deployment: Developer initiates → Operator/Admin approves",
        fourEyes2: "User Provisioning: Admin creates → Second Admin approves",
        fourEyes3: "Configuration Changes: Operator proposes → Admin approves",
        fourEyes4: "Security Policy Updates: Admin proposes → Auditor reviews and approves",
        fourEyes5: "Database Migrations: Developer submits → DBA and Admin approve",
        fourEyes6: "Access Grant Requests: User requests → Manager and Admin approve",

        // Technical Stack
        stackTitle: "Enterprise Technology Stack",
        stackFrontend: "Frontend: React TypeScript, Next.js, ReactFlow workflow designer",
        stackBackend: "Backend: Java Spring Boot, RESTful APIs, WebSocket for real-time updates",
        stackDatabase: "Database: PostgreSQL with pgvector for AI embeddings, Redis for caching",
        stackStorage: "Storage: Multi-cloud object storage, encrypted document repository",
        stackAI: "AI/ML: Ollama (local), Qwen (OVH EU), OpenAI, Claude - configurable per workflow",
        stackOrchestration: "Orchestration: Docker Compose, Kubernetes-ready, CI/CD via GitHub Actions",
        stackMonitoring: "Monitoring: Prometheus metrics, Grafana dashboards, structured logging (ELK/Loki)",
        stackSecurity: "Security: HashiCorp Vault, OWASP compliance, automated CVE scanning",

        // Compliance
        complianceTitle: "Compliance & Audit Framework",
        compliance1: "GDPR: Data subject rights automation, consent management, right-to-erasure",
        compliance2: "NIS2: Incident detection, structured logging, security documentation",
        compliance3: "ISO27001: Information security management, risk assessment, continuous monitoring",
        compliance4: "SOC2: Access controls, encryption, audit trails, change management",
        compliance5: "Audit Trails: Immutable logs with tamper detection, 7-year retention, compliance reporting",

        navBack: "← Back to Home",
    },
    nl: {
        title: "Enterprise Architectuur & Technische Infrastructuur",
        subtitle: "Productie-klare, compliance-gereed architectuur ontworpen voor financiële instellingen, overheidsinstanties en kritieke infrastructuur operators",

        overviewTitle: "Multi-Tenant Enterprise Architectuur",
        overviewDesc: "Horizontaal schaalbaar, zero-trust security model met uitgebreide audit trails en vier-ogen validatie bij elk kritiek beslispunt.",

        deploymentTitle: "Flexibele Deployment Modellen",
        deployment1Title: "Dual-Server High Availability",
        deployment1Desc: "Productie en staging omgevingen met geautomatiseerde failover. Beide servers behouden identieke configuraties met gesynchroniseerd state management.",
        deployment2Title: "Directe Pipeline Deployment",
        deployment2Desc: "CI/CD pipeline deployt direct naar klant infrastructuur. Geen tussenliggende staging vereist. Volledige build verificatie op doelomgeving.",
        deployment3Title: "Klant Infrastructuur Integratie",
        deployment3Desc: "Verbind met klant PostgreSQL databases, bestaande cloud storage (S3, Azure Blob, GCS), of on-premise encrypted storage oplossingen.",

        securityTitle: "Zero-Trust Security Architectuur",
        securityDesc: "Enterprise-grade security met uitgebreid vulnerability management en compliance frameworks.",

        sec1Title: "Role-Based Access Control (RBAC)",
        sec1Desc: "Voorgedefinieerde rollen: Admin, Operator, Auditor, Developer, Viewer. Granulaire permissies met least-privilege enforcement. Vier-ogen principe voor kritieke operaties (deployments, configuratiewijzigingen, user provisioning).",

        sec2Title: "Authenticatie & SSO Integratie",
        sec2Desc: "SAML 2.0, OAuth 2.0, OpenID Connect support. Active Directory / LDAP integratie. Multi-factor authentication (MFA) enforcement. API token lifecycle management met automatische rotatie.",

        sec3Title: "Vulnerability Management Dashboard",
        sec3Desc: "Real-time CVE monitoring voor alle dependencies. Geautomatiseerde security scanning in CI/CD pipeline. Klant-toegankelijk vulnerability dashboard met severity classificatie (Critical/High/Medium/Low). Remediatie tracking met SLA compliance.",

        sec4Title: "Encryptie & Data Bescherming",
        sec4Desc: "AES-256 encryptie at rest. TLS 1.3 voor data in transit. Customer-managed encryption keys (CMEK) support. Encrypted document storage met secure key management (HashiCorp Vault integratie).",

        storageTitle: "Flexibele Database & Storage Architectuur",
        storage1Title: "PostgreSQL Integratie",
        storage1Desc: "Verbind met klant-beheerde PostgreSQL instances (RDS, Cloud SQL, on-premise). Support voor read replicas en connection pooling. Geautomatiseerde schema migraties met rollback capaciteit.",

        storage2Title: "Multi-Cloud Storage Support",
        storage2Desc: "AWS S3, Azure Blob Storage, Google Cloud Storage. On-premise object storage (MinIO, Ceph). Encrypted document storage met lifecycle policies. Configureerbare retentie en archival regels.",

        miniWebsitesTitle: "Inbedbare Mini-Website Architectuur",
        miniWebsitesDesc: "Workflow resultaten geleverd als standalone, inbedbare web applicaties met volledige white-label aanpassing.",

        mini1Title: "Dockerized Deployment",
        mini1Desc: "Elke workflow resultaat genereert een geïsoleerde Docker container. Automatische SSL certificaat provisioning. Onafhankelijke schaling en resource management. Subdomain routing (customer.synergytechhub.com).",

        mini2Title: "Statische Bestand Generatie",
        mini2Desc: "Alternatief: Genereer standalone HTML/CSS/JS bundles. Geen server-side dependencies vereist. Inbedbaar in klant portals, intranets, of documentatie systemen. Volledige white-label support: custom logo's, kleuren, fonts, branding.",

        mini3Title: "Integratie Patronen",
        mini3Desc: "Iframe embedding met postMessage API. Directe link sharing met access control. API-gebaseerde content retrieval voor custom frontends. Webhook notificaties voor workflow completion.",

        fourEyesTitle: "Vier-Ogen Validatie Framework",
        fourEyesDesc: "Kritieke operaties vereisen goedkeuring van twee geautoriseerde gebruikers met geschikte rollen.",

        fourEyes1: "Workflow Deployment: Developer initieert → Operator/Admin keurt goed",
        fourEyes2: "User Provisioning: Admin creëert → Tweede Admin keurt goed",
        fourEyes3: "Configuratie Wijzigingen: Operator stelt voor → Admin keurt goed",
        fourEyes4: "Security Policy Updates: Admin stelt voor → Auditor beoordeelt en keurt goed",
        fourEyes5: "Database Migraties: Developer dient in → DBA en Admin keuren goed",
        fourEyes6: "Access Grant Requests: User vraagt aan → Manager en Admin keuren goed",

        stackTitle: "Enterprise Technology Stack",
        stackFrontend: "Frontend: React TypeScript, Next.js, ReactFlow workflow designer",
        stackBackend: "Backend: Java Spring Boot, RESTful APIs, WebSocket voor real-time updates",
        stackDatabase: "Database: PostgreSQL met pgvector voor AI embeddings, Redis voor caching",
        stackStorage: "Storage: Multi-cloud object storage, encrypted document repository",
        stackAI: "AI/ML: Ollama (local), Qwen (OVH EU), OpenAI, Claude - configureerbaar per workflow",
        stackOrchestration: "Orchestration: Docker Compose, Kubernetes-ready, CI/CD via GitHub Actions",
        stackMonitoring: "Monitoring: Prometheus metrics, Grafana dashboards, gestructureerde logging (ELK/Loki)",
        stackSecurity: "Security: HashiCorp Vault, OWASP compliance, geautomatiseerde CVE scanning",

        complianceTitle: "Compliance & Audit Framework",
        compliance1: "AVG: Data subject rights automatisering, consent management, right-to-erasure",
        compliance2: "NIS2: Incident detectie, gestructureerde logging, security documentatie",
        compliance3: "ISO27001: Information security management, risk assessment, continue monitoring",
        compliance4: "SOC2: Access controls, encryptie, audit trails, change management",
        compliance5: "Audit Trails: Onveranderlijke logs met tamper detectie, 7-jaar retentie, compliance rapportage",

        navBack: "← Terug naar Home",
    }
};

export default function Architecture() {
    const [language, setLanguage] = useState<'nl' | 'en'>('en');
    const t = translations[language];

    return (
        <>
            <Head>
                <title>Architecture - Zayvon</title>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="description" content="Enterprise architecture for AI systems engineering - deployment models, security framework, and compliance infrastructure" />
            </Head>

            <div className="container">
                {/* NAVIGATION */}
                <nav className="navbar">
                    <div className="nav-content">
                        <a href="/" className="logo-link">
                            <div className="logo-text">
                                <span className="logo-title">Zayvon</span>
                                <span className="logo-subtitle">Systems Engineering Practice</span>
                            </div>
                        </a>
                        <div className="nav-links">
                            <button
                                onClick={() => setLanguage(language === 'en' ? 'nl' : 'en')}
                                className="lang-toggle"
                            >
                                {language === 'en' ? 'NL' : 'EN'}
                            </button>
                            <a href="/">{t.navBack}</a>
                        </div>
                    </div>
                </nav>

                {/* HERO */}
                <header className="hero">
                    <h1>{t.title}</h1>
                    <p className="subtitle">{t.subtitle}</p>
                </header>

                {/* ARCHITECTURE OVERVIEW */}
                <section className="overview-section">
                    <h2>{t.overviewTitle}</h2>
                    <p className="section-intro">{t.overviewDesc}</p>

                    {/* Architecture Diagram */}
                    <div className="architecture-diagram">
                        <svg viewBox="0 0 1200 800" className="arch-svg">
                            <defs>
                                <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#0f2a44" />
                                    <stop offset="100%" stopColor="#1e40af" />
                                </linearGradient>
                                <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#f97316" />
                                    <stop offset="100%" stopColor="#c2410c" />
                                </linearGradient>
                                <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#8b5cf6" />
                                    <stop offset="100%" stopColor="#6d28d9" />
                                </linearGradient>
                                <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#f59e0b" />
                                    <stop offset="100%" stopColor="#d97706" />
                                </linearGradient>
                                <filter id="shadow">
                                    <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                                    <feOffset dx="0" dy="2" result="offsetblur" />
                                    <feComponentTransfer>
                                        <feFuncA type="linear" slope="0.3" />
                                    </feComponentTransfer>
                                    <feMerge>
                                        <feMergeNode />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>

                            {/* Customer Infrastructure Layer */}
                            <g>
                                <rect x="50" y="50" width="300" height="200" fill="rgba(15, 42, 68, 0.1)" stroke="url(#blueGrad)" strokeWidth="2" rx="8" filter="url(#shadow)" />
                                <text x="200" y="80" textAnchor="middle" fill="#0f2a44" fontSize="16" fontWeight="700">Customer Infrastructure</text>

                                <rect x="70" y="100" width="120" height="60" fill="url(#blueGrad)" rx="6" />
                                <text x="130" y="130" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">PostgreSQL</text>
                                <text x="130" y="145" textAnchor="middle" fill="white" fontSize="10">Customer DB</text>

                                <rect x="210" y="100" width="120" height="60" fill="url(#blueGrad)" rx="6" />
                                <text x="270" y="125" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">S3 / Azure</text>
                                <text x="270" y="140" textAnchor="middle" fill="white" fontSize="10">Encrypted</text>
                                <text x="270" y="152" textAnchor="middle" fill="white" fontSize="10">Storage</text>

                                <rect x="70" y="175" width="120" height="60" fill="url(#blueGrad)" rx="6" />
                                <text x="130" y="200" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">SAML / OAuth</text>
                                <text x="130" y="215" textAnchor="middle" fill="white" fontSize="10">SSO Provider</text>

                                <rect x="210" y="175" width="120" height="60" fill="url(#blueGrad)" rx="6" />
                                <text x="270" y="200" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Vault</text>
                                <text x="270" y="215" textAnchor="middle" fill="white" fontSize="10">Key Management</text>
                            </g>

                            {/* Zayvon Infrastructure */}
                            <g>
                                <rect x="450" y="50" width="700" height="700" fill="rgba(16, 185, 129, 0.1)" stroke="url(#greenGrad)" strokeWidth="2" rx="8" filter="url(#shadow)" />
                                <text x="800" y="80" textAnchor="middle" fill="#f97316" fontSize="16" fontWeight="700">Zayvon Platform</text>

                                {/* Server 1 - Production */}
                                <g>
                                    <rect x="480" y="110" width="300" height="320" fill="rgba(139, 92, 246, 0.1)" stroke="url(#purpleGrad)" strokeWidth="2" rx="6" />
                                    <text x="630" y="135" textAnchor="middle" fill="#8b5cf6" fontSize="14" fontWeight="700">Production Server</text>

                                    <rect x="500" y="150" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="560" y="175" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Frontend</text>
                                    <text x="560" y="188" textAnchor="middle" fill="white" fontSize="9">React + Next.js</text>

                                    <rect x="640" y="150" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="700" y="175" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Backend API</text>
                                    <text x="700" y="188" textAnchor="middle" fill="white" fontSize="9">Spring Boot</text>

                                    <rect x="500" y="215" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="560" y="235" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Workflow</text>
                                    <text x="560" y="248" textAnchor="middle" fill="white" fontSize="9">Engine</text>

                                    <rect x="640" y="215" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="700" y="235" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">AI Services</text>
                                    <text x="700" y="248" textAnchor="middle" fill="white" fontSize="9">Ollama/Qwen</text>

                                    <rect x="500" y="280" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="560" y="300" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">PostgreSQL</text>
                                    <text x="560" y="313" textAnchor="middle" fill="white" fontSize="9">Primary DB</text>

                                    <rect x="640" y="280" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="700" y="300" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Redis Cache</text>
                                    <text x="700" y="313" textAnchor="middle" fill="white" fontSize="9">Session Store</text>

                                    <rect x="500" y="345" width="260" height="70" fill="url(#purpleGrad)" rx="4" />
                                    <text x="630" y="370" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Mini-Website Containers</text>
                                    <text x="630" y="385" textAnchor="middle" fill="white" fontSize="9">Docker: customer1.domain.com</text>
                                    <text x="630" y="398" textAnchor="middle" fill="white" fontSize="9">Docker: customer2.domain.com</text>
                                </g>

                                {/* Server 2 - Staging/DR */}
                                <g>
                                    <rect x="820" y="110" width="300" height="320" fill="rgba(139, 92, 246, 0.1)" stroke="url(#purpleGrad)" strokeWidth="2" rx="6" />
                                    <text x="970" y="135" textAnchor="middle" fill="#8b5cf6" fontSize="14" fontWeight="700">Staging / DR Server</text>

                                    <rect x="840" y="150" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="900" y="175" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Frontend</text>
                                    <text x="900" y="188" textAnchor="middle" fill="white" fontSize="9">React + Next.js</text>

                                    <rect x="980" y="150" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="1040" y="175" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Backend API</text>
                                    <text x="1040" y="188" textAnchor="middle" fill="white" fontSize="9">Spring Boot</text>

                                    <rect x="840" y="215" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="900" y="235" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Workflow</text>
                                    <text x="900" y="248" textAnchor="middle" fill="white" fontSize="9">Engine</text>

                                    <rect x="980" y="215" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="1040" y="235" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">AI Services</text>
                                    <text x="1040" y="248" textAnchor="middle" fill="white" fontSize="9">Ollama/Qwen</text>

                                    <rect x="840" y="280" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="900" y="300" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">PostgreSQL</text>
                                    <text x="900" y="313" textAnchor="middle" fill="white" fontSize="9">Replica DB</text>

                                    <rect x="980" y="280" width="120" height="50" fill="url(#purpleGrad)" rx="4" />
                                    <text x="1040" y="300" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Redis Cache</text>
                                    <text x="1040" y="313" textAnchor="middle" fill="white" fontSize="9">Session Store</text>

                                    <rect x="840" y="345" width="260" height="70" fill="url(#purpleGrad)" rx="4" />
                                    <text x="970" y="370" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Mini-Website Containers</text>
                                    <text x="970" y="385" textAnchor="middle" fill="white" fontSize="9">Docker: staging-customer1.domain</text>
                                    <text x="970" y="398" textAnchor="middle" fill="white" fontSize="9">Docker: staging-customer2.domain</text>
                                </g>

                                {/* Shared Services */}
                                <g>
                                    <rect x="480" y="460" width="640" height="140" fill="rgba(245, 158, 11, 0.1)" stroke="url(#orangeGrad)" strokeWidth="2" rx="6" />
                                    <text x="800" y="485" textAnchor="middle" fill="#f59e0b" fontSize="14" fontWeight="700">Shared Services</text>

                                    <rect x="500" y="500" width="150" height="50" fill="url(#orangeGrad)" rx="4" />
                                    <text x="575" y="520" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">CI/CD Pipeline</text>
                                    <text x="575" y="533" textAnchor="middle" fill="white" fontSize="9">GitHub Actions</text>

                                    <rect x="670" y="500" width="150" height="50" fill="url(#orangeGrad)" rx="4" />
                                    <text x="745" y="520" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">CVE Dashboard</text>
                                    <text x="745" y="533" textAnchor="middle" fill="white" fontSize="9">Vulnerability Scan</text>

                                    <rect x="840" y="500" width="150" height="50" fill="url(#orangeGrad)" rx="4" />
                                    <text x="915" y="520" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Monitoring</text>
                                    <text x="915" y="533" textAnchor="middle" fill="white" fontSize="9">Prometheus/Grafana</text>

                                    <rect x="1010" y="500" width="100" height="50" fill="url(#orangeGrad)" rx="4" />
                                    <text x="1060" y="520" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Logging</text>
                                    <text x="1060" y="533" textAnchor="middle" fill="white" fontSize="9">ELK Stack</text>
                                </g>

                                {/* Four-Eyes Validation Layer */}
                                <g>
                                    <rect x="480" y="630" width="640" height="100" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" strokeWidth="2" rx="6" />
                                    <text x="800" y="655" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="700">Four-Eyes Validation Framework</text>

                                    <rect x="500" y="670" width="180" height="45" fill="#ef4444" rx="4" />
                                    <text x="590" y="688" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Deployment Approval</text>
                                    <text x="590" y="702" textAnchor="middle" fill="white" fontSize="9">Developer → Admin</text>

                                    <rect x="700" y="670" width="180" height="45" fill="#ef4444" rx="4" />
                                    <text x="790" y="688" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Config Changes</text>
                                    <text x="790" y="702" textAnchor="middle" fill="white" fontSize="9">Operator → Admin</text>

                                    <rect x="900" y="670" width="210" height="45" fill="#ef4444" rx="4" />
                                    <text x="1005" y="688" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">User Provisioning</text>
                                    <text x="1005" y="702" textAnchor="middle" fill="white" fontSize="9">Admin → Second Admin</text>
                                </g>
                            </g>

                            {/* Connection Lines */}
                            <line x1="350" y1="130" x2="450" y2="200" stroke="#0f2a44" strokeWidth="2" strokeDasharray="5,5" />
                            <line x1="350" y1="205" x2="450" y2="250" stroke="#0f2a44" strokeWidth="2" strokeDasharray="5,5" />
                            <line x1="350" y1="130" x2="450" y2="310" stroke="#0f2a44" strokeWidth="2" strokeDasharray="5,5" />

                            {/* Sync between servers */}
                            <line x1="780" y1="270" x2="820" y2="270" stroke="#8b5cf6" strokeWidth="3" markerEnd="url(#arrowhead)" />
                            <text x="800" y="265" textAnchor="middle" fill="#8b5cf6" fontSize="10" fontWeight="600">Sync</text>

                            <defs>
                                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                    <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
                                </marker>
                            </defs>
                        </svg>
                    </div>
                </section>

                {/* DEPLOYMENT OPTIONS */}
                <section className="deployment-section">
                    <h2>{t.deploymentTitle}</h2>
                    <div className="deployment-grid">
                        <div className="deployment-card">
                            <div className="icon">🔄</div>
                            <h3>{t.deployment1Title}</h3>
                            <p>{t.deployment1Desc}</p>
                        </div>
                        <div className="deployment-card">
                            <div className="icon">🚀</div>
                            <h3>{t.deployment2Title}</h3>
                            <p>{t.deployment2Desc}</p>
                        </div>
                        <div className="deployment-card">
                            <div className="icon">🔌</div>
                            <h3>{t.deployment3Title}</h3>
                            <p>{t.deployment3Desc}</p>
                        </div>
                    </div>
                </section>

                {/* SECURITY & COMPLIANCE */}
                <section className="security-section">
                    <h2>{t.securityTitle}</h2>
                    <p className="section-intro">{t.securityDesc}</p>
                    <div className="security-grid">
                        <div className="security-card">
                            <h3>{t.sec1Title}</h3>
                            <p>{t.sec1Desc}</p>
                        </div>
                        <div className="security-card">
                            <h3>{t.sec2Title}</h3>
                            <p>{t.sec2Desc}</p>
                        </div>
                        <div className="security-card">
                            <h3>{t.sec3Title}</h3>
                            <p>{t.sec3Desc}</p>
                        </div>
                        <div className="security-card">
                            <h3>{t.sec4Title}</h3>
                            <p>{t.sec4Desc}</p>
                        </div>
                    </div>
                </section>

                {/* DATABASE & STORAGE */}
                <section className="storage-section">
                    <h2>{t.storageTitle}</h2>
                    <div className="storage-grid">
                        <div className="storage-card">
                            <div className="icon">🗄️</div>
                            <h3>{t.storage1Title}</h3>
                            <p>{t.storage1Desc}</p>
                        </div>
                        <div className="storage-card">
                            <div className="icon">☁️</div>
                            <h3>{t.storage2Title}</h3>
                            <p>{t.storage2Desc}</p>
                        </div>
                    </div>
                </section>

                {/* MINI WEBSITES */}
                <section className="mini-websites-section">
                    <h2>{t.miniWebsitesTitle}</h2>
                    <p className="section-intro">{t.miniWebsitesDesc}</p>

                    {/* Mini Website Architecture Diagram */}
                    <div className="mini-diagram">
                        <svg viewBox="0 0 1000 500" className="mini-svg">
                            <defs>
                                <linearGradient id="dockerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#2496ed" />
                                    <stop offset="100%" stopColor="#1d7abf" />
                                </linearGradient>
                                <linearGradient id="htmlGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#e34c26" />
                                    <stop offset="100%" stopColor="#f06529" />
                                </linearGradient>
                            </defs>

                            {/* Workflow Engine */}
                            <g>
                                <rect x="50" y="200" width="200" height="100" fill="url(#purpleGrad)" rx="8" filter="url(#shadow)" />
                                <text x="150" y="240" textAnchor="middle" fill="white" fontSize="16" fontWeight="700">Workflow Engine</text>
                                <text x="150" y="260" textAnchor="middle" fill="white" fontSize="12">Execution Complete</text>
                            </g>

                            {/* Arrow */}
                            <line x1="250" y1="250" x2="320" y2="250" stroke="#cbd5e1" strokeWidth="3" markerEnd="url(#arrow2)" />

                            {/* Decision Diamond */}
                            <g>
                                <polygon points="370,200 420,250 370,300 320,250" fill="#f59e0b" filter="url(#shadow)" />
                                <text x="370" y="255" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Deploy?</text>
                            </g>

                            {/* Docker Path */}
                            <g>
                                <line x1="420" y1="220" x2="500" y2="150" stroke="#cbd5e1" strokeWidth="3" markerEnd="url(#arrow2)" />
                                <text x="460" y="175" fill="#2496ed" fontSize="11" fontWeight="600">Dockerized</text>

                                <rect x="500" y="100" width="180" height="100" fill="url(#dockerGrad)" rx="8" filter="url(#shadow)" />
                                <text x="590" y="130" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">🐳 Docker Container</text>
                                <text x="590" y="150" textAnchor="middle" fill="white" fontSize="10">Isolated Environment</text>
                                <text x="590" y="165" textAnchor="middle" fill="white" fontSize="10">Auto SSL</text>
                                <text x="590" y="180" textAnchor="middle" fill="white" fontSize="10">customer.domain.com</text>
                            </g>

                            {/* Static Files Path */}
                            <g>
                                <line x1="420" y1="280" x2="500" y2="350" stroke="#cbd5e1" strokeWidth="3" markerEnd="url(#arrow2)" />
                                <text x="460" y="325" fill="#e34c26" fontSize="11" fontWeight="600">Static Files</text>

                                <rect x="500" y="300" width="180" height="100" fill="url(#htmlGrad)" rx="8" filter="url(#shadow)" />
                                <text x="590" y="330" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">📦 HTML Bundle</text>
                                <text x="590" y="350" textAnchor="middle" fill="white" fontSize="10">No Dependencies</text>
                                <text x="590" y="365" textAnchor="middle" fill="white" fontSize="10">Embeddable</text>
                                <text x="590" y="380" textAnchor="middle" fill="white" fontSize="10">White-label Ready</text>
                            </g>

                            {/* Integration Options */}
                            <g>
                                <line x1="680" y1="150" x2="750" y2="150" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrow2)" />
                                <line x1="680" y1="350" x2="750" y2="350" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrow2)" />

                                <rect x="750" y="100" width="200" height="300" fill="rgba(16, 185, 129, 0.1)" stroke="#f97316" strokeWidth="2" rx="8" />
                                <text x="850" y="130" textAnchor="middle" fill="#f97316" fontSize="14" fontWeight="700">Integration Options</text>

                                <rect x="770" y="150" width="160" height="40" fill="#f97316" rx="4" />
                                <text x="850" y="175" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Iframe Embed</text>

                                <rect x="770" y="205" width="160" height="40" fill="#f97316" rx="4" />
                                <text x="850" y="230" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Direct Link + Auth</text>

                                <rect x="770" y="260" width="160" height="40" fill="#f97316" rx="4" />
                                <text x="850" y="285" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">API Integration</text>

                                <rect x="770" y="315" width="160" height="40" fill="#f97316" rx="4" />
                                <text x="850" y="340" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Webhook Notify</text>
                            </g>

                            <defs>
                                <marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                                    <polygon points="0 0, 10 3, 0 6" fill="#cbd5e1" />
                                </marker>
                            </defs>
                        </svg>
                    </div>

                    <div className="mini-grid">
                        <div className="mini-card">
                            <h3>{t.mini1Title}</h3>
                            <p>{t.mini1Desc}</p>
                        </div>
                        <div className="mini-card">
                            <h3>{t.mini2Title}</h3>
                            <p>{t.mini2Desc}</p>
                        </div>
                        <div className="mini-card">
                            <h3>{t.mini3Title}</h3>
                            <p>{t.mini3Desc}</p>
                        </div>
                    </div>
                </section>

                {/* FOUR-EYES VALIDATION */}
                <section className="four-eyes-section">
                    <h2>{t.fourEyesTitle}</h2>
                    <p className="section-intro">{t.fourEyesDesc}</p>
                    <div className="four-eyes-grid">
                        <div className="four-eyes-item">{t.fourEyes1}</div>
                        <div className="four-eyes-item">{t.fourEyes2}</div>
                        <div className="four-eyes-item">{t.fourEyes3}</div>
                        <div className="four-eyes-item">{t.fourEyes4}</div>
                        <div className="four-eyes-item">{t.fourEyes5}</div>
                        <div className="four-eyes-item">{t.fourEyes6}</div>
                    </div>
                </section>

                {/* TECH STACK */}
                <section className="stack-section">
                    <h2>{t.stackTitle}</h2>
                    <div className="stack-grid">
                        <div className="stack-item">
                            <div className="stack-icon">⚛️</div>
                            <p>{t.stackFrontend}</p>
                        </div>
                        <div className="stack-item">
                            <div className="stack-icon">☕</div>
                            <p>{t.stackBackend}</p>
                        </div>
                        <div className="stack-item">
                            <div className="stack-icon">🗄️</div>
                            <p>{t.stackDatabase}</p>
                        </div>
                        <div className="stack-item">
                            <div className="stack-icon">☁️</div>
                            <p>{t.stackStorage}</p>
                        </div>
                        <div className="stack-item">
                            <div className="stack-icon">🤖</div>
                            <p>{t.stackAI}</p>
                        </div>
                        <div className="stack-item">
                            <div className="stack-icon">🐳</div>
                            <p>{t.stackOrchestration}</p>
                        </div>
                        <div className="stack-item">
                            <div className="stack-icon">📊</div>
                            <p>{t.stackMonitoring}</p>
                        </div>
                        <div className="stack-item">
                            <div className="stack-icon">🔒</div>
                            <p>{t.stackSecurity}</p>
                        </div>
                    </div>
                </section>

                {/* COMPLIANCE */}
                <section className="compliance-section">
                    <h2>{t.complianceTitle}</h2>
                    <div className="compliance-grid">
                        <div className="compliance-item">{t.compliance1}</div>
                        <div className="compliance-item">{t.compliance2}</div>
                        <div className="compliance-item">{t.compliance3}</div>
                        <div className="compliance-item">{t.compliance4}</div>
                        <div className="compliance-item">{t.compliance5}</div>
                    </div>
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
                            <p>© 2025 Zayvon. All rights reserved.</p>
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
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', sans-serif;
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

          .logo-link {
            text-decoration: none;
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
            gap: 25px;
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

          .lang-toggle {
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

          .lang-toggle:hover {
            background: rgba(51, 65, 85, 0.8);
          }

          /* HERO */
          .hero {
            max-width: 1200px;
            margin: 0 auto;
            padding: 80px 60px 60px;
            text-align: center;
          }

          .hero h1 {
            font-size: 3rem;
            font-weight: 700;
            line-height: 1.2;
            letter-spacing: -0.03em;
            margin-bottom: 20px;
            color: #f1f5f9;
          }

          .subtitle {
            font-size: 1.2rem;
            color: #94a3b8;
            max-width: 900px;
            margin: 0 auto;
            line-height: 1.7;
          }

          /* SECTIONS */
          section {
            max-width: 1400px;
            margin: 0 auto 100px;
            padding: 0 60px;
          }

          h2 {
            font-size: 2.3rem;
            font-weight: 700;
            margin-bottom: 15px;
            color: #f1f5f9;
            letter-spacing: -0.02em;
          }

          .section-intro {
            font-size: 1.1rem;
            color: #94a3b8;
            margin-bottom: 40px;
            line-height: 1.7;
          }

          /* ARCHITECTURE DIAGRAM */
          .architecture-diagram {
            background: rgba(15, 23, 42, 0.5);
            border: 1px solid rgba(51, 65, 85, 0.5);
            border-radius: 12px;
            padding: 40px;
            margin: 40px 0;
          }

          .arch-svg {
            width: 100%;
            height: auto;
          }

          /* DEPLOYMENT */
          .deployment-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
          }

          .deployment-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 30px;
            border-radius: 8px;
            border-left: 3px solid #0f2a44;
            transition: all 0.3s;
          }

          .deployment-card:hover {
            transform: translateY(-3px);
            border-color: #0f2a44;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
          }

          .deployment-card .icon {
            font-size: 2.5rem;
            margin-bottom: 15px;
          }

          .deployment-card h3 {
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 12px;
            color: #f1f5f9;
          }

          .deployment-card p {
            font-size: 0.95rem;
            color: #94a3b8;
            line-height: 1.6;
          }

          /* SECURITY */
          .security-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
          }

          .security-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 30px;
            border-radius: 8px;
            border-left: 3px solid #f97316;
          }

          .security-card h3 {
            font-size: 1.15rem;
            font-weight: 600;
            margin-bottom: 12px;
            color: #f97316;
          }

          .security-card p {
            font-size: 0.93rem;
            color: #94a3b8;
            line-height: 1.7;
          }

          /* STORAGE */
          .storage-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 30px;
          }

          .storage-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 35px;
            border-radius: 8px;
            border-left: 3px solid #8b5cf6;
          }

          .storage-card .icon {
            font-size: 2.5rem;
            margin-bottom: 15px;
          }

          .storage-card h3 {
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 12px;
            color: #f1f5f9;
          }

          .storage-card p {
            font-size: 0.95rem;
            color: #94a3b8;
            line-height: 1.7;
          }

          /* MINI WEBSITES */
          .mini-diagram {
            background: rgba(15, 23, 42, 0.5);
            border: 1px solid rgba(51, 65, 85, 0.5);
            border-radius: 12px;
            padding: 40px;
            margin: 40px 0;
          }

          .mini-svg {
            width: 100%;
            height: auto;
          }

          .mini-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
            margin-top: 40px;
          }

          .mini-card {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 30px;
            border-radius: 8px;
            border-left: 3px solid #f59e0b;
          }

          .mini-card h3 {
            font-size: 1.15rem;
            font-weight: 600;
            margin-bottom: 12px;
            color: #f59e0b;
          }

          .mini-card p {
            font-size: 0.93rem;
            color: #94a3b8;
            line-height: 1.7;
          }

          /* FOUR-EYES */
          .four-eyes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 20px;
          }

          .four-eyes-item {
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 25px;
            border-radius: 8px;
            font-size: 0.95rem;
            color: #cbd5e1;
            border-left: 3px solid #ef4444;
            line-height: 1.6;
          }

          /* TECH STACK */
          .stack-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 20px;
          }

          .stack-item {
            background: rgba(15, 23, 42, 0.4);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 25px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 15px;
            border-left: 3px solid #0f2a44;
          }

          .stack-icon {
            font-size: 2rem;
            flex-shrink: 0;
          }

          .stack-item p {
            font-size: 0.93rem;
            color: #cbd5e1;
            line-height: 1.6;
          }

          /* COMPLIANCE */
          .compliance-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
          }

          .compliance-item {
            background: rgba(15, 23, 42, 0.4);
            border: 1px solid rgba(51, 65, 85, 0.5);
            padding: 25px;
            border-radius: 8px;
            font-size: 0.95rem;
            color: #cbd5e1;
            border-left: 3px solid #f97316;
            line-height: 1.6;
          }

          /* FOOTER */
          footer {
            padding: 50px 60px;
            background: rgba(10, 14, 26, 0.8);
            border-top: 1px solid rgba(51, 65, 85, 0.5);
            margin-top: 80px;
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
          }

          /* RESPONSIVE */
          @media (max-width: 768px) {
            .nav-content {
              flex-direction: column;
              padding: 0 30px;
              gap: 20px;
            }
            .hero {
              padding: 60px 30px 40px;
            }
            .hero h1 {
              font-size: 2rem;
            }
            section {
              padding: 0 30px;
              margin-bottom: 60px;
            }
            h2 {
              font-size: 1.8rem;
            }
            .architecture-diagram,
            .mini-diagram {
              padding: 20px;
            }
            .footer-content {
              flex-direction: column;
              gap: 20px;
              text-align: center;
            }
            .footer-right {
              text-align: center;
            }
          }
        `}</style>
            </div>
        </>
    );
}
