import React, { useState, useEffect } from 'react';
import Head from 'next/head';

const translations = {
  en: {
    title: "Use Cases & Integration Examples",
    subtitle: "10 real-world examples showing how organizations integrate Zayvon into their environments",
    navBack: "← Back to Home",

    // Overview section
    overviewTitle: "Platform Integration Overview",
    overviewDesc: "Zayvon provides two primary integration patterns: AI-Powered Chat for document Q&A and intelligent assistance, and Workflow Automation for complex document processing pipelines. Both can be embedded into your existing systems.",

    // Integration methods
    integrationTitle: "Integration Methods",
    int1Title: "REST API",
    int1Desc: "Full-featured JSON APIs for chat, document upload, workflow execution, and result retrieval",
    int2Title: "Webhook Callbacks",
    int2Desc: "Real-time notifications when workflows complete, documents are processed, or approvals are needed",
    int3Title: "Embedded Iframe",
    int3Desc: "Drop-in chat widget or workflow interface that embeds directly into your portal",
    int4Title: "SDK Libraries",
    int4Desc: "Python, JavaScript, and Java SDKs for seamless integration into your codebase",

    // Chat API section
    chatApiTitle: "Chat API Integration",
    chatApiDesc: "Connect to our RAG-powered AI chat to query documents, get intelligent answers with PII protection, and request specialist approvals for sensitive data.",

    // Workflow API section
    workflowApiTitle: "Workflow Automation API",
    workflowApiDesc: "Trigger automated document processing pipelines, extract structured data, and receive results via webhooks or polling.",

    // Use cases
    useCasesTitle: "10 Integration Use Cases",

    // Use Case 1
    uc1Title: "1. HR Document Portal with AI Assistant",
    uc1Industry: "Human Resources",
    uc1Scenario: "HR department needs employees to query policy documents without exposing sensitive salary data",
    uc1Solution: "Embedded chat widget with PII masking for salary/bonus information. Manager approval required to reveal compensation data.",
    uc1Integration: "Chat API with iframe embedding",

    // Use Case 2
    uc2Title: "2. Legal Contract Analysis Pipeline",
    uc2Industry: "Legal / Compliance",
    uc2Scenario: "Law firm needs to extract key clauses, dates, and parties from thousands of contracts",
    uc2Solution: "Workflow automation extracts entities, classifies contract types, and generates structured JSON. Results published to internal case management system.",
    uc2Integration: "Workflow API with webhook callbacks",

    // Use Case 3
    uc3Title: "3. Healthcare Patient Record Q&A",
    uc3Industry: "Healthcare",
    uc3Scenario: "Medical staff need quick access to patient history while maintaining HIPAA compliance",
    uc3Solution: "Role-based chat access with automatic PII tokenization. All queries logged with patient consent tracking. Sensitive diagnoses require specialist approval.",
    uc3Integration: "Chat API with SSO integration",

    // Use Case 4
    uc4Title: "4. Insurance Claims Processing",
    uc4Industry: "Insurance",
    uc4Scenario: "Process incoming claim documents, extract damage assessments, and route to appropriate adjusters",
    uc4Solution: "Workflow ingests PDFs/images, extracts claim data using AI, validates against policy database, and routes based on damage severity.",
    uc4Integration: "Workflow API with document upload",

    // Use Case 5
    uc5Title: "5. Government Citizen Services Portal",
    uc5Industry: "Government",
    uc5Scenario: "Citizens need to query regulations and submit permit applications with document validation",
    uc5Solution: "Public-facing chat for regulation questions (no PII). Authenticated workflow for permit submissions with document validation and approval routing.",
    uc5Integration: "Chat + Workflow API combination",

    // Use Case 6
    uc6Title: "6. Financial KYC Document Verification",
    uc6Industry: "Banking / Finance",
    uc6Scenario: "Verify identity documents, extract customer information, and flag suspicious submissions",
    uc6Solution: "Workflow pipeline validates ID documents, extracts PII with encryption, cross-references against watchlists, and triggers manual review for anomalies.",
    uc6Integration: "Workflow API with four-eyes approval",

    // Use Case 7
    uc7Title: "7. Manufacturing Quality Control Reporting",
    uc7Industry: "Manufacturing",
    uc7Scenario: "Operators need to query inspection reports and quality metrics across production lines",
    uc7Solution: "Chat interface connected to quality documentation. Workflow generates daily/weekly summaries. Anomaly detection triggers alerts.",
    uc7Integration: "Chat API with scheduled workflows",

    // Use Case 8
    uc8Title: "8. Real Estate Document Management",
    uc8Industry: "Real Estate",
    uc8Scenario: "Agents need quick answers from property contracts, lease agreements, and regulatory documents",
    uc8Solution: "Multi-tenant chat with document isolation per property/client. Workflow extracts lease terms and generates comparison reports.",
    uc8Integration: "Chat API with tenant isolation",

    // Use Case 9
    uc9Title: "9. Education Student Records Query",
    uc9Industry: "Education",
    uc9Scenario: "Staff query student records while protecting grades and disciplinary information",
    uc9Solution: "Role-based chat access (teachers see grades, admin sees all). PII masking for non-authorized fields. FERPA-compliant audit logging.",
    uc9Integration: "Chat API with RBAC",

    // Use Case 10
    uc10Title: "10. Supply Chain Invoice Processing",
    uc10Industry: "Logistics / Supply Chain",
    uc10Scenario: "Automate invoice data extraction, validation against POs, and payment queue routing",
    uc10Solution: "Workflow extracts invoice line items, matches to purchase orders, flags discrepancies, and integrates with ERP for payment processing.",
    uc10Integration: "Workflow API with ERP webhook",

    // Code examples section
    codeExamplesTitle: "Integration Code Examples",

    // Chat example
    chatExampleTitle: "Chat API - Ask Questions About Documents",
    chatExampleDesc: "Send questions to your document corpus and receive AI-generated answers with source citations",

    // Workflow example
    workflowExampleTitle: "Workflow API - Trigger Document Processing",
    workflowExampleDesc: "Submit documents for automated extraction, classification, and structured data output",

    // Webhook example
    webhookExampleTitle: "Webhook - Receive Processing Results",
    webhookExampleDesc: "Configure webhook endpoints to receive real-time notifications when processing completes",

    // Embedded widget
    embedExampleTitle: "Embedded Chat Widget",
    embedExampleDesc: "Add the chat interface to your portal with a single script tag",

    // Authentication section
    authTitle: "Authentication & Security",
    authDesc: "All API calls require authentication. We support multiple authentication methods to integrate with your existing identity infrastructure.",
    auth1: "API Key Authentication: Simple bearer token for server-to-server integration",
    auth2: "OAuth 2.0 / OIDC: SSO integration with your identity provider (Azure AD, Okta, Auth0)",
    auth3: "SAML 2.0: Enterprise SSO for on-premise Active Directory integration",
    auth4: "mTLS: Mutual TLS for high-security environments",

    // Getting started
    startTitle: "Getting Started",
    startStep1: "1. Request API credentials from your account manager or self-service portal",
    startStep2: "2. Upload your documents to create a knowledge base",
    startStep3: "3. Configure PII detection rules and masking policies",
    startStep4: "4. Test the Chat API or set up Workflow pipelines",
    startStep5: "5. Integrate into your application using the examples above",

    // CTA
    ctaTitle: "Ready to Integrate?",
    ctaDesc: "Contact our engineering team for a technical walkthrough and sandbox environment access.",
    ctaButton: "Request API Access",
  },
  nl: {
    title: "Gebruiksscenario's & Integratie Voorbeelden",
    subtitle: "10 praktijkvoorbeelden van hoe organisaties Zayvon integreren in hun omgeving",
    navBack: "← Terug naar Home",

    overviewTitle: "Platform Integratie Overzicht",
    overviewDesc: "Zayvon biedt twee primaire integratiepatronen: AI-Powered Chat voor document Q&A en intelligente assistentie, en Workflow Automatisering voor complexe documentverwerkingspipelines. Beide kunnen worden ingebed in uw bestaande systemen.",

    integrationTitle: "Integratie Methoden",
    int1Title: "REST API",
    int1Desc: "Uitgebreide JSON API's voor chat, document upload, workflow uitvoering en resultaat ophalen",
    int2Title: "Webhook Callbacks",
    int2Desc: "Real-time notificaties wanneer workflows voltooien, documenten verwerkt zijn, of goedkeuringen nodig zijn",
    int3Title: "Embedded Iframe",
    int3Desc: "Drop-in chat widget of workflow interface die direct in uw portaal insluit",
    int4Title: "SDK Bibliotheken",
    int4Desc: "Python, JavaScript en Java SDK's voor naadloze integratie in uw codebase",

    chatApiTitle: "Chat API Integratie",
    chatApiDesc: "Verbind met onze RAG-powered AI chat om documenten te bevragen, intelligente antwoorden te krijgen met PII-bescherming, en specialist-goedkeuringen aan te vragen voor gevoelige data.",

    workflowApiTitle: "Workflow Automatisering API",
    workflowApiDesc: "Trigger geautomatiseerde documentverwerkingspipelines, extraheer gestructureerde data, en ontvang resultaten via webhooks of polling.",

    useCasesTitle: "10 Integratie Gebruiksscenario's",

    uc1Title: "1. HR Document Portaal met AI Assistent",
    uc1Industry: "Human Resources",
    uc1Scenario: "HR-afdeling wil dat medewerkers beleidsdocumenten kunnen bevragen zonder gevoelige salarisdata bloot te stellen",
    uc1Solution: "Ingebedde chat widget met PII-masking voor salaris/bonus informatie. Manager-goedkeuring vereist om compensatiedata te onthullen.",
    uc1Integration: "Chat API met iframe embedding",

    uc2Title: "2. Juridische Contract Analyse Pipeline",
    uc2Industry: "Juridisch / Compliance",
    uc2Scenario: "Advocatenkantoor moet kernclausules, datums en partijen uit duizenden contracten extraheren",
    uc2Solution: "Workflow automatisering extraheert entiteiten, classificeert contracttypes, en genereert gestructureerde JSON. Resultaten gepubliceerd naar intern zaakbeheersysteem.",
    uc2Integration: "Workflow API met webhook callbacks",

    uc3Title: "3. Zorg Patiëntdossier Q&A",
    uc3Industry: "Gezondheidszorg",
    uc3Scenario: "Medisch personeel heeft snelle toegang nodig tot patiëntgeschiedenis met behoud van privacy compliance",
    uc3Solution: "Rolgebaseerde chat toegang met automatische PII-tokenisatie. Alle queries gelogd met patiënt consent tracking. Gevoelige diagnoses vereisen specialist-goedkeuring.",
    uc3Integration: "Chat API met SSO integratie",

    uc4Title: "4. Verzekering Claims Verwerking",
    uc4Industry: "Verzekeringen",
    uc4Scenario: "Verwerk inkomende claimdocumenten, extraheer schadebeoordelingen, en routeer naar juiste experts",
    uc4Solution: "Workflow verwerkt PDFs/afbeeldingen, extraheert claimdata met AI, valideert tegen polisdatabase, en routeert op basis van schade-ernst.",
    uc4Integration: "Workflow API met document upload",

    uc5Title: "5. Overheid Burgerservices Portaal",
    uc5Industry: "Overheid",
    uc5Scenario: "Burgers moeten regelgeving kunnen bevragen en vergunningaanvragen indienen met documentvalidatie",
    uc5Solution: "Publiek toegankelijke chat voor regelgevingvragen (geen PII). Geauthenticeerde workflow voor vergunningaanvragen met documentvalidatie en goedkeuringsrouting.",
    uc5Integration: "Chat + Workflow API combinatie",

    uc6Title: "6. Financiële KYC Document Verificatie",
    uc6Industry: "Bankwezen / Financiën",
    uc6Scenario: "Verifieer identiteitsdocumenten, extraheer klantinformatie, en markeer verdachte inzendingen",
    uc6Solution: "Workflow pipeline valideert ID-documenten, extraheert PII met encryptie, controleert tegen watchlists, en triggert handmatige review bij afwijkingen.",
    uc6Integration: "Workflow API met vier-ogen goedkeuring",

    uc7Title: "7. Productie Kwaliteitscontrole Rapportage",
    uc7Industry: "Productie",
    uc7Scenario: "Operators moeten inspectierapporten en kwaliteitsmetrieken over productielijnen kunnen bevragen",
    uc7Solution: "Chat interface gekoppeld aan kwaliteitsdocumentatie. Workflow genereert dagelijkse/wekelijkse samenvattingen. Anomalie-detectie triggert alerts.",
    uc7Integration: "Chat API met geplande workflows",

    uc8Title: "8. Vastgoed Document Management",
    uc8Industry: "Vastgoed",
    uc8Scenario: "Makelaars hebben snelle antwoorden nodig uit vastgoedcontracten, huurovereenkomsten en regelgevingdocumenten",
    uc8Solution: "Multi-tenant chat met documentisolatie per pand/klant. Workflow extraheert huurtermijnen en genereert vergelijkingsrapporten.",
    uc8Integration: "Chat API met tenant isolatie",

    uc9Title: "9. Onderwijs Leerlingdossier Bevraging",
    uc9Industry: "Onderwijs",
    uc9Scenario: "Personeel bevraagt leerlingdossiers met bescherming van cijfers en disciplinaire informatie",
    uc9Solution: "Rolgebaseerde chat toegang (docenten zien cijfers, admin ziet alles). PII-masking voor niet-geautoriseerde velden. Compliance-conforme audit logging.",
    uc9Integration: "Chat API met RBAC",

    uc10Title: "10. Supply Chain Factuurverwerking",
    uc10Industry: "Logistiek / Supply Chain",
    uc10Scenario: "Automatiseer factuurdata-extractie, validatie tegen inkooporders, en betalingswachtrij routing",
    uc10Solution: "Workflow extraheert factuurregels, matcht met inkooporders, markeert afwijkingen, en integreert met ERP voor betalingsverwerking.",
    uc10Integration: "Workflow API met ERP webhook",

    codeExamplesTitle: "Integratie Code Voorbeelden",

    chatExampleTitle: "Chat API - Stel Vragen over Documenten",
    chatExampleDesc: "Stuur vragen naar uw documentverzameling en ontvang AI-gegenereerde antwoorden met bronverwijzingen",

    workflowExampleTitle: "Workflow API - Trigger Documentverwerking",
    workflowExampleDesc: "Dien documenten in voor geautomatiseerde extractie, classificatie en gestructureerde data output",

    webhookExampleTitle: "Webhook - Ontvang Verwerkingsresultaten",
    webhookExampleDesc: "Configureer webhook endpoints om real-time notificaties te ontvangen wanneer verwerking voltooid is",

    embedExampleTitle: "Ingebedde Chat Widget",
    embedExampleDesc: "Voeg de chat interface toe aan uw portaal met een enkele script tag",

    authTitle: "Authenticatie & Beveiliging",
    authDesc: "Alle API calls vereisen authenticatie. We ondersteunen meerdere authenticatiemethoden om te integreren met uw bestaande identity infrastructuur.",
    auth1: "API Key Authenticatie: Eenvoudige bearer token voor server-to-server integratie",
    auth2: "OAuth 2.0 / OIDC: SSO integratie met uw identity provider (Azure AD, Okta, Auth0)",
    auth3: "SAML 2.0: Enterprise SSO voor on-premise Active Directory integratie",
    auth4: "mTLS: Mutual TLS voor high-security omgevingen",

    startTitle: "Aan de Slag",
    startStep1: "1. Vraag API credentials aan bij uw accountmanager of self-service portaal",
    startStep2: "2. Upload uw documenten om een kennisbank te creëren",
    startStep3: "3. Configureer PII-detectieregels en masking policies",
    startStep4: "4. Test de Chat API of stel Workflow pipelines in",
    startStep5: "5. Integreer in uw applicatie met de bovenstaande voorbeelden",

    ctaTitle: "Klaar om te Integreren?",
    ctaDesc: "Neem contact op met ons engineeringsteam voor een technische walkthrough en sandbox-omgeving toegang.",
    ctaButton: "Vraag API Toegang Aan",
  }
};

// Code examples
const codeExamples = {
  chat: `// Chat API - Query documents with AI
const response = await fetch('https://api.synergytechhub.com/api/v1/rag/ask', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json',
    'X-Tenant-ID': 'your-company-id'
  },
  body: JSON.stringify({
    question: "What is the vacation policy for senior employees?",
    collectionId: "hr-policies-2024",
    options: {
      includeSources: true,
      maxChunks: 5,
      piiMasking: true  // Automatically mask sensitive data
    }
  })
});

const data = await response.json();
console.log(data.answer);
// → "Senior employees with 5+ years receive 25 vacation days..."

console.log(data.sources);
// → [{ document: "HR-Policy-v3.pdf", page: 12, relevance: 0.94 }]

// If PII was detected and requires approval:
if (data.requiresApproval) {
  console.log("Approval needed. Request ID:", data.approvalId);
  // User can request manager approval to reveal sensitive data
}`,

  workflow: `// Workflow API - Process documents automatically
const formData = new FormData();
formData.append('file', documentFile);
formData.append('workflowId', 'invoice-extraction-v2');
formData.append('callbackUrl', 'https://your-app.com/webhooks/workflow');

const response = await fetch('https://api.synergytechhub.com/api/v1/workflow/execute', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'X-Tenant-ID': 'your-company-id'
  },
  body: formData
});

const { executionId, status } = await response.json();
console.log(\`Workflow started: \${executionId}\`);
// → "Workflow started: exec_abc123xyz"

// Poll for results or wait for webhook callback
const result = await fetch(
  \`https://api.synergytechhub.com/api/v1/workflow/execution/\${executionId}\`,
  { headers: { 'Authorization': 'Bearer YOUR_API_KEY' } }
);

const { extractedData, confidence } = await result.json();
// → { vendor: "Acme Corp", amount: 15420.00, dueDate: "2024-03-15" }`,

  webhook: `// Webhook endpoint - Receive real-time results
// Your server endpoint (e.g., Express.js)

app.post('/webhooks/workflow', (req, res) => {
  const { 
    executionId, 
    workflowId, 
    status, 
    result,
    completedAt 
  } = req.body;

  // Verify webhook signature
  const signature = req.headers['x-synergy-signature'];
  if (!verifySignature(req.body, signature, WEBHOOK_SECRET)) {
    return res.status(401).send('Invalid signature');
  }

  if (status === 'COMPLETED') {
    // Process extracted data
    console.log('Invoice extracted:', result.extractedData);
    
    // Send to your ERP system
    await erp.createPayable({
      vendor: result.extractedData.vendor,
      amount: result.extractedData.amount,
      dueDate: result.extractedData.dueDate,
      reference: executionId
    });
  } else if (status === 'REQUIRES_APPROVAL') {
    // Route to human reviewer
    await notifyReviewer(result.approvalRequest);
  } else if (status === 'FAILED') {
    // Handle errors
    console.error('Workflow failed:', result.error);
  }

  res.status(200).send('OK');
});`,

  embed: `<!-- Embedded Chat Widget - Add to your HTML -->
<script src="https://cdn.synergytechhub.com/widget/v2/chat.js"></script>
<script>
  SynergyChat.init({
    apiKey: 'YOUR_PUBLIC_API_KEY',
    tenantId: 'your-company-id',
    collectionId: 'hr-policies-2024',
    
    // Customization
    theme: {
      primaryColor: '#0066cc',
      fontFamily: 'Inter, sans-serif',
      position: 'bottom-right'
    },
    
    // Branding
    branding: {
      logo: '/your-logo.png',
      title: 'HR Assistant',
      welcomeMessage: 'Ask me anything about company policies!'
    },
    
    // Security
    requireAuth: true,
    authProvider: 'azure-ad',  // SSO integration
    
    // PII handling
    piiMasking: true,
    approvalFlow: 'manager',  // Route approvals to user's manager
    
    // Events
    onMessage: (message) => {
      analytics.track('chat_message', { question: message.question });
    },
    onApprovalRequired: (request) => {
      showNotification('Manager approval requested for sensitive data');
    }
  });
</script>

<!-- Or use as React component -->
import { SynergyChatWidget } from '@synergytechhub/react-chat';

function App() {
  return (
    <SynergyChatWidget
      apiKey={process.env.REACT_APP_SYNERGY_KEY}
      tenantId="your-company-id"
      collectionId="hr-policies-2024"
      onApprovalRequired={handleApproval}
    />
  );
}`,

  python: `# Python SDK - Full integration example
from synergytechhub import SynergyClient, Workflow

# Initialize client
client = SynergyClient(
    api_key="YOUR_API_KEY",
    tenant_id="your-company-id"
)

# Chat API - Query documents
response = client.chat.ask(
    question="What are the BSN numbers in the employee roster?",
    collection_id="hr-documents",
    options={
        "pii_masking": True,
        "include_sources": True
    }
)

print(response.answer)
# → "The employee roster contains BSN numbers: [BSN_MASKED_1], [BSN_MASKED_2]..."

# If sensitive data detected, request approval
if response.requires_approval:
    approval = client.approvals.request(
        approval_id=response.approval_id,
        justification="Required for payroll audit",
        urgency="normal"
    )
    print(f"Approval requested: {approval.status}")

# Workflow API - Process documents
workflow = client.workflows.get("invoice-extraction-v2")

# Upload and process document
with open("invoice.pdf", "rb") as f:
    execution = workflow.execute(
        file=f,
        options={
            "extract_tables": True,
            "ocr_enabled": True,
            "output_format": "json"
        }
    )

# Wait for completion (or use webhooks)
result = execution.wait(timeout=300)

print(result.extracted_data)
# → {"vendor": "Acme Corp", "amount": 15420.00, ...}

# Batch processing
documents = ["invoice1.pdf", "invoice2.pdf", "invoice3.pdf"]
executions = workflow.execute_batch(documents)

for exec in executions:
    result = exec.wait()
    print(f"{exec.filename}: {result.extracted_data['amount']}")`
};

export default function UseCasesPage() {
  const [language, setLanguage] = useState<'nl' | 'en'>('en');
  const [activeCodeTab, setActiveCodeTab] = useState<'chat' | 'workflow' | 'webhook' | 'embed' | 'python'>('chat');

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
        <title>Use Cases & Integration - Zayvon</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="10 real-world integration examples for Zayvon AI platform. Chat API, Workflow automation, webhook callbacks, and embedded widgets." />
      </Head>

      <div className="container">
        {/* NAVIGATION */}
        <nav className="navbar">
          <div className="nav-content">
            <div className="logo">
              <a href="/" className="logo-text">
                <span className="logo-title">Zayvon</span>
                <span className="logo-subtitle">Systems Engineering Practice</span>
              </a>
            </div>
            <div className="nav-links">
              <button
                onClick={() => setLanguage(language === 'en' ? 'nl' : 'en')}
                className="lang-toggle"
              >
                {language === 'en' ? 'NL' : 'EN'}
              </button>
              <a href="/">{t.navBack}</a>
              <a href="/extraction-studio">Extraction Studio</a>
              <a href="/architecture">Architecture</a>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <header className="hero">
          <div className="hero-content">
            <h1>{t.title}</h1>
            <p className="hero-subtitle">{t.subtitle}</p>
          </div>
        </header>

        <section className="studio-callout">
          <div className="studio-callout-inner">
            <div>
              <p className="studio-label">Featured Product</p>
              <h2>Extraction Studio</h2>
              <p>
                A dedicated workspace for template-based document extraction with staged validation,
                correction history, and approval control.
              </p>
            </div>
            <div className="studio-callout-actions">
              <a href="/extraction-studio" className="btn btn-primary">View Promotion Page</a>
              <p className="contact-note">
                Contact: <a href="mailto:info@synergytechhub.com">info@synergytechhub.com</a>
              </p>
            </div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="overview-section">
          <h2>{t.overviewTitle}</h2>
          <p className="section-intro">{t.overviewDesc}</p>

          <div className="integration-grid">
            <div className="integration-card">
              <div className="integration-icon">🔌</div>
              <h3>{t.int1Title}</h3>
              <p>{t.int1Desc}</p>
            </div>
            <div className="integration-card">
              <div className="integration-icon">📡</div>
              <h3>{t.int2Title}</h3>
              <p>{t.int2Desc}</p>
            </div>
            <div className="integration-card">
              <div className="integration-icon">🖼️</div>
              <h3>{t.int3Title}</h3>
              <p>{t.int3Desc}</p>
            </div>
            <div className="integration-card">
              <div className="integration-icon">📦</div>
              <h3>{t.int4Title}</h3>
              <p>{t.int4Desc}</p>
            </div>
          </div>
        </section>

        {/* API OVERVIEW */}
        <section className="api-section">
          <div className="api-grid">
            <div className="api-card chat-api">
              <div className="api-icon">💬</div>
              <h3>{t.chatApiTitle}</h3>
              <p>{t.chatApiDesc}</p>
              <ul>
                <li>Natural language document Q&A</li>
                <li>Automatic PII detection & masking</li>
                <li>Source citations with page numbers</li>
                <li>Approval workflows for sensitive data</li>
                <li>Multi-language support</li>
              </ul>
            </div>
            <div className="api-card workflow-api">
              <div className="api-icon">⚙️</div>
              <h3>{t.workflowApiTitle}</h3>
              <p>{t.workflowApiDesc}</p>
              <ul>
                <li>Document classification & routing</li>
                <li>Entity extraction (names, dates, amounts)</li>
                <li>Table extraction from PDFs</li>
                <li>Custom validation rules</li>
                <li>Batch processing support</li>
              </ul>
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section className="use-cases-section">
          <h2>{t.useCasesTitle}</h2>

          <div className="use-cases-grid">
            {/* Use Case 1 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc1Industry}</span>
                <span className="integration-type">{t.uc1Integration}</span>
              </div>
              <h3>{t.uc1Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc1Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc1Solution}
                </div>
              </div>
            </div>

            {/* Use Case 2 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc2Industry}</span>
                <span className="integration-type">{t.uc2Integration}</span>
              </div>
              <h3>{t.uc2Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc2Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc2Solution}
                </div>
              </div>
            </div>

            {/* Use Case 3 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc3Industry}</span>
                <span className="integration-type">{t.uc3Integration}</span>
              </div>
              <h3>{t.uc3Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc3Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc3Solution}
                </div>
              </div>
            </div>

            {/* Use Case 4 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc4Industry}</span>
                <span className="integration-type">{t.uc4Integration}</span>
              </div>
              <h3>{t.uc4Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc4Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc4Solution}
                </div>
              </div>
            </div>

            {/* Use Case 5 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc5Industry}</span>
                <span className="integration-type">{t.uc5Integration}</span>
              </div>
              <h3>{t.uc5Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc5Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc5Solution}
                </div>
              </div>
            </div>

            {/* Use Case 6 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc6Industry}</span>
                <span className="integration-type">{t.uc6Integration}</span>
              </div>
              <h3>{t.uc6Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc6Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc6Solution}
                </div>
              </div>
            </div>

            {/* Use Case 7 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc7Industry}</span>
                <span className="integration-type">{t.uc7Integration}</span>
              </div>
              <h3>{t.uc7Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc7Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc7Solution}
                </div>
              </div>
            </div>

            {/* Use Case 8 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc8Industry}</span>
                <span className="integration-type">{t.uc8Integration}</span>
              </div>
              <h3>{t.uc8Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc8Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc8Solution}
                </div>
              </div>
            </div>

            {/* Use Case 9 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc9Industry}</span>
                <span className="integration-type">{t.uc9Integration}</span>
              </div>
              <h3>{t.uc9Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc9Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc9Solution}
                </div>
              </div>
            </div>

            {/* Use Case 10 */}
            <div className="use-case-card">
              <div className="use-case-header">
                <span className="industry-tag">{t.uc10Industry}</span>
                <span className="integration-type">{t.uc10Integration}</span>
              </div>
              <h3>{t.uc10Title}</h3>
              <div className="use-case-content">
                <div className="scenario">
                  <strong>Scenario:</strong> {t.uc10Scenario}
                </div>
                <div className="solution">
                  <strong>Solution:</strong> {t.uc10Solution}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CODE EXAMPLES */}
        <section className="code-section">
          <h2>{t.codeExamplesTitle}</h2>

          <div className="code-tabs">
            <button 
              className={`code-tab ${activeCodeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveCodeTab('chat')}
            >
              💬 Chat API
            </button>
            <button 
              className={`code-tab ${activeCodeTab === 'workflow' ? 'active' : ''}`}
              onClick={() => setActiveCodeTab('workflow')}
            >
              ⚙️ Workflow API
            </button>
            <button 
              className={`code-tab ${activeCodeTab === 'webhook' ? 'active' : ''}`}
              onClick={() => setActiveCodeTab('webhook')}
            >
              📡 Webhooks
            </button>
            <button 
              className={`code-tab ${activeCodeTab === 'embed' ? 'active' : ''}`}
              onClick={() => setActiveCodeTab('embed')}
            >
              🖼️ Embed Widget
            </button>
            <button 
              className={`code-tab ${activeCodeTab === 'python' ? 'active' : ''}`}
              onClick={() => setActiveCodeTab('python')}
            >
              🐍 Python SDK
            </button>
          </div>

          <div className="code-content">
            <div className="code-description">
              {activeCodeTab === 'chat' && <p>{t.chatExampleDesc}</p>}
              {activeCodeTab === 'workflow' && <p>{t.workflowExampleDesc}</p>}
              {activeCodeTab === 'webhook' && <p>{t.webhookExampleDesc}</p>}
              {activeCodeTab === 'embed' && <p>{t.embedExampleDesc}</p>}
              {activeCodeTab === 'python' && <p>Full Python SDK with Chat and Workflow examples</p>}
            </div>
            <pre className="code-block">
              <code>{codeExamples[activeCodeTab]}</code>
            </pre>
          </div>
        </section>

        {/* AUTHENTICATION */}
        <section className="auth-section">
          <h2>{t.authTitle}</h2>
          <p className="section-intro">{t.authDesc}</p>
          <div className="auth-grid">
            <div className="auth-item">
              <span className="auth-icon">🔑</span>
              <span>{t.auth1}</span>
            </div>
            <div className="auth-item">
              <span className="auth-icon">🔐</span>
              <span>{t.auth2}</span>
            </div>
            <div className="auth-item">
              <span className="auth-icon">🏢</span>
              <span>{t.auth3}</span>
            </div>
            <div className="auth-item">
              <span className="auth-icon">🛡️</span>
              <span>{t.auth4}</span>
            </div>
          </div>
        </section>

        {/* GETTING STARTED */}
        <section className="start-section">
          <h2>{t.startTitle}</h2>
          <div className="steps-list">
            <div className="start-step">{t.startStep1}</div>
            <div className="start-step">{t.startStep2}</div>
            <div className="start-step">{t.startStep3}</div>
            <div className="start-step">{t.startStep4}</div>
            <div className="start-step">{t.startStep5}</div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaDesc}</p>
          <p className="contact-note">
            Contact: <a href="mailto:info@synergytechhub.com">info@synergytechhub.com</a>
          </p>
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
              <div className="footer-links">
                <a href="/terms-of-service">Terms of Service</a>
                <span>|</span>
                <a href="/privacy-policy">Privacy Policy</a>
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
            text-decoration: none;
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

          .lang-toggle {
            background: rgba(51, 65, 85, 0.5);
            border: 1px solid rgba(71, 85, 105, 0.5);
            color: #cbd5e1;
            padding: 8px 16px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.2s;
          }

          .lang-toggle:hover {
            background: rgba(71, 85, 105, 0.5);
          }

          /* HERO */
          .hero {
            padding: 100px 60px 80px;
            text-align: center;
            background: linear-gradient(180deg, rgba(30, 58, 138, 0.15) 0%, transparent 100%);
          }

          .hero h1 {
            font-size: 3rem;
            font-weight: 700;
            color: #f1f5f9;
            margin-bottom: 20px;
            letter-spacing: -0.02em;
          }

          .hero-subtitle {
            font-size: 1.3rem;
            color: #94a3b8;
            max-width: 800px;
            margin: 0 auto;
          }

          /* EXTRACTION STUDIO CALLOUT */
          .studio-callout {
            padding-top: 12px;
            padding-bottom: 10px;
          }

          .studio-callout-inner {
            background:
              radial-gradient(circle at 92% 12%, rgba(15, 42, 68, 0.2), transparent 40%),
              linear-gradient(135deg, rgba(30, 41, 59, 0.7), rgba(15, 23, 42, 0.9));
            border: 1px solid rgba(125, 211, 252, 0.35);
            border-radius: 16px;
            padding: 26px;
            display: flex;
            gap: 22px;
            justify-content: space-between;
            align-items: center;
          }

          .studio-label {
            font-size: 0.76rem;
            color: #7dd3fc;
            text-transform: uppercase;
            letter-spacing: 0.12em;
            font-weight: 700;
            margin-bottom: 8px;
          }

          .studio-callout-inner h2 {
            margin-bottom: 10px;
            font-size: 1.8rem;
          }

          .studio-callout-inner p {
            color: #cbd5e1;
            max-width: 760px;
          }

          .studio-callout-actions {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            min-width: 240px;
            justify-content: flex-end;
          }

          /* SECTIONS */
          section {
            max-width: 1400px;
            margin: 0 auto;
            padding: 80px 60px;
          }

          section h2 {
            font-size: 2rem;
            font-weight: 700;
            color: #f1f5f9;
            margin-bottom: 20px;
            letter-spacing: -0.01em;
          }

          .section-intro {
            font-size: 1.1rem;
            color: #94a3b8;
            margin-bottom: 40px;
            max-width: 900px;
          }

          /* INTEGRATION GRID */
          .integration-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
          }

          .integration-card {
            background: rgba(30, 41, 59, 0.5);
            border: 1px solid rgba(51, 65, 85, 0.5);
            border-radius: 12px;
            padding: 30px;
            text-align: center;
          }

          .integration-icon {
            font-size: 2.5rem;
            margin-bottom: 15px;
          }

          .integration-card h3 {
            font-size: 1.1rem;
            color: #f1f5f9;
            margin-bottom: 10px;
          }

          .integration-card p {
            font-size: 0.95rem;
            color: #94a3b8;
          }

          /* API SECTION */
          .api-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }

          .api-card {
            background: rgba(30, 41, 59, 0.5);
            border: 1px solid rgba(51, 65, 85, 0.5);
            border-radius: 12px;
            padding: 40px;
          }

          .api-card.chat-api {
            border-left: 4px solid #0f2a44;
          }

          .api-card.workflow-api {
            border-left: 4px solid #f97316;
          }

          .api-icon {
            font-size: 2.5rem;
            margin-bottom: 15px;
          }

          .api-card h3 {
            font-size: 1.4rem;
            color: #f1f5f9;
            margin-bottom: 15px;
          }

          .api-card p {
            color: #94a3b8;
            margin-bottom: 20px;
          }

          .api-card ul {
            list-style: none;
            padding: 0;
          }

          .api-card li {
            padding: 8px 0;
            color: #cbd5e1;
            font-size: 0.95rem;
          }

          .api-card li::before {
            content: "✓";
            color: #f97316;
            margin-right: 10px;
          }

          /* USE CASES */
          .use-cases-section {
            background: rgba(15, 23, 42, 0.5);
          }

          .use-cases-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }

          .use-case-card {
            background: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(51, 65, 85, 0.5);
            border-radius: 12px;
            padding: 30px;
            transition: transform 0.2s, border-color 0.2s;
          }

          .use-case-card:hover {
            transform: translateY(-4px);
            border-color: rgba(15, 42, 68, 0.5);
          }

          .use-case-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
          }

          .industry-tag {
            background: rgba(15, 42, 68, 0.2);
            color: #45657f;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 500;
          }

          .integration-type {
            color: #f97316;
            font-size: 0.8rem;
            font-weight: 500;
          }

          .use-case-card h3 {
            font-size: 1.15rem;
            color: #f1f5f9;
            margin-bottom: 20px;
          }

          .use-case-content {
            display: flex;
            flex-direction: column;
            gap: 15px;
          }

          .scenario, .solution {
            font-size: 0.95rem;
            color: #cbd5e1;
            line-height: 1.6;
          }

          .scenario strong, .solution strong {
            color: #94a3b8;
            display: block;
            margin-bottom: 5px;
            font-size: 0.85rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          /* CODE SECTION */
          .code-section {
            background: rgba(15, 23, 42, 0.8);
          }

          .code-tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 30px;
            flex-wrap: wrap;
          }

          .code-tab {
            background: rgba(30, 41, 59, 0.5);
            border: 1px solid rgba(51, 65, 85, 0.5);
            color: #94a3b8;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 0.95rem;
            transition: all 0.2s;
          }

          .code-tab:hover {
            background: rgba(51, 65, 85, 0.5);
            color: #f1f5f9;
          }

          .code-tab.active {
            background: rgba(15, 42, 68, 0.2);
            border-color: #0f2a44;
            color: #45657f;
          }

          .code-content {
            background: #1e293b;
            border-radius: 12px;
            overflow: hidden;
          }

          .code-description {
            padding: 20px 30px;
            border-bottom: 1px solid rgba(51, 65, 85, 0.5);
          }

          .code-description p {
            color: #94a3b8;
            margin: 0;
          }

          .code-block {
            margin: 0;
            padding: 30px;
            background: #0f172a;
            overflow-x: auto;
          }

          .code-block code {
            font-family: 'Fira Code', 'Monaco', 'Consolas', monospace;
            font-size: 0.9rem;
            color: #e2e8f0;
            line-height: 1.7;
            white-space: pre;
          }

          /* AUTH SECTION */
          .auth-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }

          .auth-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 20px;
            background: rgba(30, 41, 59, 0.5);
            border-radius: 8px;
            color: #cbd5e1;
          }

          .auth-icon {
            font-size: 1.5rem;
          }

          /* GETTING STARTED */
          .steps-list {
            display: flex;
            flex-direction: column;
            gap: 15px;
          }

          .start-step {
            padding: 20px 30px;
            background: rgba(30, 41, 59, 0.5);
            border-left: 4px solid #0f2a44;
            border-radius: 0 8px 8px 0;
            color: #e2e8f0;
            font-size: 1.05rem;
          }

          /* CTA */
          .cta-section {
            text-align: center;
            background: linear-gradient(180deg, rgba(30, 58, 138, 0.15) 0%, transparent 100%);
            border-radius: 20px;
            margin: 40px 60px;
            padding: 60px !important;
          }

          .cta-section h2 {
            margin-bottom: 15px;
          }

          .cta-section p {
            color: #94a3b8;
            margin-bottom: 30px;
          }

          .btn {
            display: inline-block;
            padding: 16px 40px;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.2s;
            cursor: pointer;
          }

          .btn-primary {
            background: linear-gradient(135deg, #0f2a44 0%, #102a43 100%);
            color: white;
            border: none;
          }

          .btn-primary:hover {
            background: linear-gradient(135deg, #45657f 0%, #0f2a44 100%);
            transform: translateY(-2px);
          }

          /* FOOTER */
          footer {
            background: rgba(15, 23, 42, 0.9);
            padding: 40px 60px;
            margin-top: 60px;
            border-top: 1px solid rgba(51, 65, 85, 0.5);
          }

          .footer-content {
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .footer-right {
            text-align: right;
          }

          .footer-right p {
            color: #64748b;
            margin-bottom: 10px;
          }

          .footer-links {
            display: flex;
            gap: 15px;
          }

          .footer-links a {
            color: #64748b;
            text-decoration: none;
          }

          .footer-links a:hover {
            color: #94a3b8;
          }

          .footer-links span {
            color: #475569;
          }

          /* RESPONSIVE */
          @media (max-width: 1200px) {
            .integration-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 900px) {
            .nav-content, .hero, section, footer {
              padding-left: 30px;
              padding-right: 30px;
            }

            .hero h1 {
              font-size: 2.2rem;
            }

            .studio-callout-inner {
              flex-direction: column;
              align-items: flex-start;
            }

            .studio-callout-actions {
              justify-content: flex-start;
            }

            .integration-grid,
            .api-grid,
            .use-cases-grid,
            .auth-grid {
              grid-template-columns: 1fr;
            }

            .code-tabs {
              flex-wrap: wrap;
            }

            .footer-content {
              flex-direction: column;
              gap: 30px;
              text-align: center;
            }

            .footer-right {
              text-align: center;
            }
          }

          @media (max-width: 600px) {
            .nav-links {
              gap: 15px;
            }

            .hero h1 {
              font-size: 1.8rem;
            }

            .code-tab {
              padding: 10px 16px;
              font-size: 0.85rem;
            }
          }
        `}</style>
      </div>
    </>
  );
}
