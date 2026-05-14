import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';
import BugReport from '../components/BugReport';
import '../styles/globals.css';

type Language = 'en' | 'nl';

type LiveStory = {
  en: string;
  nl: string;
  whyEn: string;
  whyNl: string;
};

type ProcessStep = {
  enTitle: string;
  nlTitle: string;
  enDesc: string;
  nlDesc: string;
};

type UserQuestionSet = {
  en: string[];
  nl: string[];
};

type PageProfile = {
  enTitle: string;
  nlTitle: string;
  enSubtitle: string;
  nlSubtitle: string;
  enDomain: string;
  nlDomain: string;
  enAudience: string;
  nlAudience: string;
  enOutcome: string;
  nlOutcome: string;
  enHumanDecision: string;
  nlHumanDecision: string;
  enEvidence: string;
  nlEvidence: string;
  enTags: string[];
  nlTags: string[];
};

const routeStories: Record<string, LiveStory> = {
  '/extraction-studio': {
    en: 'Teams were manually reading transport PDFs, claims, and medical forms, causing delays and extraction mistakes.',
    nl: 'Teams lazen transport-PDFs, claims en medische formulieren handmatig, wat vertraging en extractiefouten veroorzaakte.',
    whyEn: 'Created to deliver controlled AI extraction with human approval before business systems are updated.',
    whyNl: 'Gemaakt om gecontroleerde AI-extractie te leveren met menselijke goedkeuring voordat bedrijfssystemen worden bijgewerkt.'
  },
  '/medical-documents': {
    en: 'Hospitals had a growing backlog of paper records and slow patient data availability after discharge.',
    nl: 'Ziekenhuizen hadden een groeiende achterstand van papieren dossiers en trage beschikbaarheid van patiëntgegevens na ontslag.',
    whyEn: 'Created to digitize and validate records faster while keeping clinical review in the loop.',
    whyNl: 'Gemaakt om dossiers sneller te digitaliseren en te valideren met klinische controle in de workflow.'
  },
  '/patient-integration': {
    en: 'Patient records were fragmented across systems, creating duplicate entries and care continuity risk.',
    nl: 'Patiëntgegevens waren versnipperd over systemen, wat dubbele dossiers en risico op onderbroken zorg veroorzaakte.',
    whyEn: 'Created to unify data flows with AI-assisted matching and safer operational decisions.',
    whyNl: 'Gemaakt om datastromen te verenigen met AI-ondersteunde matching en veiligere operationele beslissingen.'
  },
  '/medicines': {
    en: 'Medicine updates arrived from documents, exports, and handovers without one reliable review trail.',
    nl: 'Medicatie-updates kwamen uit documenten, exports en overdrachten zonder één betrouwbaar controlespoor.',
    whyEn: 'Created to show how Zayvon structures medicine data for review, approval, publishing, and audit evidence.',
    whyNl: 'Gemaakt om te tonen hoe Zayvon medicatiegegevens structureert voor controle, goedkeuring, publicatie en auditbewijs.'
  },
  '/cargo-assistant': {
    en: 'Cargo teams were losing time on repetitive planning messages, dispatch updates, and manual checks.',
    nl: 'Cargo-teams verloren tijd aan repetitieve planningsberichten, dispatch-updates en handmatige controles.',
    whyEn: 'Created to speed daily operations with reliable, auditable assistant workflows.',
    whyNl: 'Gemaakt om dagelijkse operaties te versnellen met betrouwbare en controleerbare assistent-workflows.'
  },
  '/cargo-driver': {
    en: 'Drivers and planners struggled with fragmented instructions and delayed handovers in busy shifts.',
    nl: 'Chauffeurs en planners hadden moeite met gefragmenteerde instructies en vertraagde overdrachten in drukke diensten.',
    whyEn: 'Created to centralize dispatch communication and reduce avoidable route and timing errors.',
    whyNl: 'Gemaakt om dispatch-communicatie te centraliseren en vermijdbare route- en timingfouten te verminderen.'
  },
  '/cargo-loading': {
    en: 'Loading operations faced recurring mismatch issues between manifests, photos, and gate checks.',
    nl: 'Laadoperaties hadden terugkerende mismatchproblemen tussen manifesten, foto\'s en gate-controles.',
    whyEn: 'Created to enforce step-by-step loading validation with better traceability.',
    whyNl: 'Gemaakt om stapsgewijze laadvalidatie af te dwingen met betere traceerbaarheid.'
  },
  '/use-cases': {
    en: 'Teams needed examples that connect real operational problems to practical workflow designs.',
    nl: 'Teams hadden voorbeelden nodig die echte operationele problemen koppelen aan praktische workflow-ontwerpen.',
    whyEn: 'Created to help visitors choose the right workflow pattern before building or buying a tool.',
    whyNl: 'Gemaakt om bezoekers te helpen het juiste workflowpatroon te kiezen voordat ze een tool bouwen of kopen.'
  },
  '/architecture': {
    en: 'Technical teams needed clarity on deployment, data boundaries, approvals, and audit controls before trusting automation.',
    nl: 'Technische teams hadden duidelijkheid nodig over deployment, datagrenzen, goedkeuringen en auditcontroles voordat ze automatisering vertrouwen.',
    whyEn: 'Created to show how Zayvon can be deployed with production controls and integration boundaries.',
    whyNl: 'Gemaakt om te tonen hoe Zayvon met productiecontroles en integratiegrenzen kan worden gedeployed.'
  },
  '/loan-approval': {
    en: 'Loan teams were waiting on manual document checks, fragmented approvals, and slow applicant feedback.',
    nl: 'Kredietteams wachtten op handmatige documentcontroles, gefragmenteerde goedkeuringen en trage terugkoppeling aan aanvragers.',
    whyEn: 'Created to show a controlled approval flow from applicant documents to auditable decision.',
    whyNl: 'Gemaakt om een gecontroleerde goedkeuringsflow te tonen van aanvragerdocumenten naar auditbaar besluit.'
  },
  '/claims-automation': {
    en: 'Claims teams were comparing forms, photos, policy details, and messages by hand under time pressure.',
    nl: 'Schadeteams vergeleken formulieren, foto\'s, polisdetails en berichten handmatig onder tijdsdruk.',
    whyEn: 'Created to show how claim evidence can be structured, reviewed, and settled with traceability.',
    whyNl: 'Gemaakt om te tonen hoe schadebewijs gestructureerd, gecontroleerd en afgehandeld kan worden met traceerbaarheid.'
  },
  '/contract-analysis': {
    en: 'Legal and commercial teams were losing time finding obligations, risks, and deviations across long contracts.',
    nl: 'Juridische en commerciële teams verloren tijd met het vinden van verplichtingen, risico\'s en afwijkingen in lange contracten.',
    whyEn: 'Created to turn contract review into a guided workflow with human approval and evidence.',
    whyNl: 'Gemaakt om contractcontrole om te zetten in een begeleide workflow met menselijke goedkeuring en bewijs.'
  },
  '/tax-processing': {
    en: 'Tax teams were collecting mixed documents, checking fields manually, and racing filing deadlines.',
    nl: 'Fiscale teams verzamelden gemengde documenten, controleerden velden handmatig en werkten richting aangiftedeadlines.',
    whyEn: 'Created to show a structured tax document workflow with validation, review, and audit history.',
    whyNl: 'Gemaakt om een gestructureerde fiscale documentworkflow te tonen met validatie, controle en auditgeschiedenis.'
  },
  '/review-moderation': {
    en: 'Moderation teams needed consistent decisions for user content without losing context or accountability.',
    nl: 'Moderatieteams hadden consistente beslissingen nodig voor gebruikerscontent zonder context of verantwoordelijkheid te verliezen.',
    whyEn: 'Created to show how policy screening and human moderation can work together.',
    whyNl: 'Gemaakt om te tonen hoe beleidscontrole en menselijke moderatie samen kunnen werken.'
  },
  '/technical-docs': {
    en: 'Engineering teams were shipping changes faster than documentation could be updated and checked.',
    nl: 'Engineeringteams leverden wijzigingen sneller op dan documentatie bijgewerkt en gecontroleerd kon worden.',
    whyEn: 'Created to show a documentation workflow that turns source changes into reviewed technical content.',
    whyNl: 'Gemaakt om een documentatieworkflow te tonen die bronwijzigingen omzet naar gecontroleerde technische content.'
  },
  '/provision': {
    en: 'Operations teams were provisioning environments, access, and services through scattered tickets and manual checks.',
    nl: 'Operationele teams provisionden omgevingen, toegang en services via losse tickets en handmatige controles.',
    whyEn: 'Created to show a controlled provisioning workflow with approvals, deployment, and handover.',
    whyNl: 'Gemaakt om een gecontroleerde provisioning-workflow te tonen met goedkeuringen, deployment en overdracht.'
  },
  '/story': {
    en: 'Visitors needed to understand the human story behind Zayvon before looking at features.',
    nl: 'Bezoekers moesten het menselijke verhaal achter Zayvon begrijpen voordat ze naar features kijken.',
    whyEn: 'Created to explain why each workflow starts with real user questions and operational pain.',
    whyNl: 'Gemaakt om uit te leggen waarom elke workflow start met vragen aan echte gebruikers en operationele pijn.'
  },
  '/privacy-policy': {
    en: 'Visitors needed clear information about how data is handled, protected, and requested.',
    nl: 'Bezoekers hadden duidelijke informatie nodig over hoe data wordt verwerkt, beschermd en opgevraagd.',
    whyEn: 'Created to make privacy responsibilities visible before any engagement begins.',
    whyNl: 'Gemaakt om privacyverantwoordelijkheden zichtbaar te maken voordat een samenwerking begint.'
  },
  '/terms-of-service': {
    en: 'Visitors needed clear service boundaries, responsibilities, and contact routes before working with Zayvon.',
    nl: 'Bezoekers hadden duidelijke servicegrenzen, verantwoordelijkheden en contactroutes nodig voordat ze met Zayvon werken.',
    whyEn: 'Created to explain the basic rules and responsibilities behind the service relationship.',
    whyNl: 'Gemaakt om de basisregels en verantwoordelijkheden achter de servicerelatie uit te leggen.'
  }
};

const defaultStory: LiveStory = {
  en: 'Real customer teams needed faster, safer, and clearer operations under compliance and delivery pressure.',
  nl: 'Echte klantteams hadden snellere, veiligere en duidelijkere operaties nodig onder compliance- en leveringsdruk.',
  whyEn: 'This page was created to show a practical AI workflow that solves a real operational bottleneck.',
  whyNl: 'Deze pagina is gemaakt om een praktische AI-workflow te tonen die een echte operationele bottleneck oplost.'
};

const defaultQuestions: UserQuestionSet = {
  en: [
    'Where does the work slow down for real users today?',
    'Which manual handoff creates the most risk or rework?',
    'What decision must still stay with a person?'
  ],
  nl: [
    'Waar loopt het werk vandaag vast voor echte gebruikers?',
    'Welke handmatige overdracht veroorzaakt het meeste risico of herstelwerk?',
    'Welke beslissing moet nog steeds bij een mens blijven?'
  ]
};

const routeQuestions: Record<string, UserQuestionSet> = {
  '/medicines': {
    en: [
      'Where do medicine changes enter today: scan, PDF, export, or handover?',
      'Which risky combination or missing field must stop the workflow automatically?',
      'Who may approve, correct, hand over, and publish each medicine record?'
    ],
    nl: [
      'Waar komen medicatiewijzigingen vandaag binnen: scan, PDF, export of overdracht?',
      'Welke risicovolle combinatie of ontbrekend veld moet de workflow automatisch stoppen?',
      'Wie mag elk medicatierecord goedkeuren, corrigeren, overdragen en publiceren?'
    ]
  },
  '/extraction-studio': {
    en: [
      'Which document fields do operators correct every day?',
      'Where does confidence need a human decision before sync?',
      'What proof is needed when a value is challenged later?'
    ],
    nl: [
      'Welke documentvelden corrigeren operators elke dag?',
      'Waar heeft confidence een menselijke beslissing nodig voor synchronisatie?',
      'Welk bewijs is nodig wanneer een waarde later wordt betwist?'
    ]
  },
  '/medical-documents': {
    en: [
      'Which patient record is unavailable when care teams need it?',
      'Which clinical fields must be validated before use?',
      'Who signs off before the data reaches the care workflow?'
    ],
    nl: [
      'Welk patiëntdossier is niet beschikbaar wanneer zorgteams het nodig hebben?',
      'Welke klinische velden moeten worden gevalideerd voor gebruik?',
      'Wie tekent af voordat de data de zorgworkflow bereikt?'
    ]
  },
  '/cargo-assistant': {
    en: [
      'Which dispatch question repeats during every busy shift?',
      'Where do planners lose visibility after instructions are sent?',
      'Which update must be logged for the next handover?'
    ],
    nl: [
      'Welke dispatch-vraag komt elke drukke dienst terug?',
      'Waar verliezen planners zicht nadat instructies zijn verzonden?',
      'Welke update moet worden vastgelegd voor de volgende overdracht?'
    ]
  },
  '/cargo-driver': {
    en: [
      'Which instruction is unclear for drivers at the start of a route?',
      'Where do delivery proofs get delayed or lost?',
      'What should planners see before they call the driver?'
    ],
    nl: [
      'Welke instructie is onduidelijk voor chauffeurs bij de start van een route?',
      'Waar raken leveringsbewijzen vertraagd of kwijt?',
      'Wat moeten planners zien voordat ze de chauffeur bellen?'
    ]
  },
  '/loan-approval': {
    en: [
      'Which applicant documents slow down approval today?',
      'Where does a loan officer still need to make the decision?',
      'What evidence must be available if the decision is challenged?'
    ],
    nl: [
      'Welke aanvragerdocumenten vertragen de goedkeuring vandaag?',
      'Waar moet een kredietbeoordelaar nog steeds de beslissing nemen?',
      'Welk bewijs moet beschikbaar zijn als het besluit wordt betwist?'
    ]
  },
  '/claims-automation': {
    en: [
      'Which claim evidence is hardest to compare during busy days?',
      'Where does coverage need human judgment?',
      'What should be logged before settlement is sent?'
    ],
    nl: [
      'Welk schadebewijs is het moeilijkst te vergelijken op drukke dagen?',
      'Waar heeft dekking menselijke beoordeling nodig?',
      'Wat moet worden gelogd voordat de afhandeling wordt verzonden?'
    ]
  },
  '/contract-analysis': {
    en: [
      'Which clauses do reviewers search for every time?',
      'Where do obligations or deviations create the biggest risk?',
      'Who approves a contract summary before it is shared?'
    ],
    nl: [
      'Welke clausules zoeken reviewers elke keer opnieuw?',
      'Waar veroorzaken verplichtingen of afwijkingen het grootste risico?',
      'Wie keurt een contractsamenvatting goed voordat die wordt gedeeld?'
    ]
  },
  '/tax-processing': {
    en: [
      'Which tax documents arrive incomplete or inconsistent?',
      'Which fields require review before filing?',
      'What proof is needed for later audit questions?'
    ],
    nl: [
      'Welke fiscale documenten komen onvolledig of inconsistent binnen?',
      'Welke velden vereisen controle vóór aangifte?',
      'Welk bewijs is nodig voor latere auditvragen?'
    ]
  },
  '/review-moderation': {
    en: [
      'Which content creates unclear moderation decisions?',
      'Where should policy rules support a human reviewer?',
      'What action history is needed for appeals?'
    ],
    nl: [
      'Welke content veroorzaakt onduidelijke moderatiebesluiten?',
      'Waar moeten beleidsregels een menselijke reviewer ondersteunen?',
      'Welke actiehistorie is nodig voor bezwaar of herziening?'
    ]
  },
  '/technical-docs': {
    en: [
      'Which source changes are missed in documentation today?',
      'Who reviews technical accuracy before publish?',
      'Where should docs be synced after approval?'
    ],
    nl: [
      'Welke bronwijzigingen worden vandaag gemist in documentatie?',
      'Wie controleert technische juistheid vóór publicatie?',
      'Waar moeten docs na goedkeuring worden gesynchroniseerd?'
    ]
  },
  '/provision': {
    en: [
      'Which provisioning request repeats most often?',
      'Where is approval required before resources are created?',
      'What handover does the operator need after deployment?'
    ],
    nl: [
      'Welke provisioning-aanvraag komt het vaakst terug?',
      'Waar is goedkeuring nodig voordat resources worden aangemaakt?',
      'Welke overdracht heeft de operator nodig na deployment?'
    ]
  },
  '/story': {
    en: [
      'Which real user pain started the workflow?',
      'What did people need before any tool existed?',
      'Which proof showed the story was worth building?'
    ],
    nl: [
      'Welke echte gebruikerspijn startte de workflow?',
      'Wat hadden mensen nodig voordat er een tool bestond?',
      'Welk bewijs liet zien dat het verhaal gebouwd moest worden?'
    ]
  }
};

const defaultProcess: ProcessStep[] = [
  {
    enTitle: 'Intake',
    nlTitle: 'Intake',
    enDesc: 'Capture documents and operational context in one controlled input flow.',
    nlDesc: 'Leg documenten en operationele context vast in een gecontroleerde invoerstroom.'
  },
  {
    enTitle: 'AI Processing',
    nlTitle: 'AI Verwerking',
    enDesc: 'Run extraction, classification, and validation checks with traceable outputs.',
    nlDesc: 'Voer extractie, classificatie en validatiecontroles uit met traceerbare output.'
  },
  {
    enTitle: 'Human Approval',
    nlTitle: 'Menselijke Goedkeuring',
    enDesc: 'Review and approve results before data is accepted into operations.',
    nlDesc: 'Controleer en keur resultaten goed voordat data operationeel wordt geaccepteerd.'
  },
  {
    enTitle: 'Publish & Audit',
    nlTitle: 'Publiceren & Audit',
    enDesc: 'Publish to business systems with logs, status tracking, and compliance history.',
    nlDesc: 'Publiceer naar bedrijfssystemen met logs, status-tracking en compliancehistorie.'
  }
];

const routeProcesses: Record<string, ProcessStep[]> = {
  '/': [
    {
      enTitle: 'Assess',
      nlTitle: 'Analyse',
      enDesc: 'Map the operational bottleneck, compliance constraints, and system landscape.',
      nlDesc: 'Breng de operationele bottleneck, compliance-eisen en systeemlandschap in kaart.'
    },
    {
      enTitle: 'Design',
      nlTitle: 'Ontwerp',
      enDesc: 'Define a practical AI workflow with clear handoffs and control points.',
      nlDesc: 'Definieer een praktische AI-workflow met duidelijke overdrachten en controlepunten.'
    },
    {
      enTitle: 'Implement',
      nlTitle: 'Implementeer',
      enDesc: 'Integrate with existing systems and deploy with measurable operational checks.',
      nlDesc: 'Integreer met bestaande systemen en deploy met meetbare operationele controles.'
    },
    {
      enTitle: 'Operate',
      nlTitle: 'Operateer',
      enDesc: 'Run with monitoring, approvals, and auditability for daily production use.',
      nlDesc: 'Draai met monitoring, goedkeuringen en auditability voor dagelijks productiegebruik.'
    }
  ],
  '/extraction-studio': [
    {
      enTitle: 'Template Setup',
      nlTitle: 'Template Setup',
      enDesc: 'Configure document templates, fields, and extraction boundaries per format.',
      nlDesc: 'Configureer documenttemplates, velden en extractiegrenzen per formaat.'
    },
    {
      enTitle: 'Document Run',
      nlTitle: 'Document Run',
      enDesc: 'Process incoming documents with OCR, extraction, and structured validation.',
      nlDesc: 'Verwerk inkomende documenten met OCR, extractie en gestructureerde validatie.'
    },
    {
      enTitle: 'Operator Review',
      nlTitle: 'Operator Controle',
      enDesc: 'Analysts review confidence flags, correct values, and approve final output.',
      nlDesc: 'Analisten controleren confidence-signalen, corrigeren waarden en keuren output goed.'
    },
    {
      enTitle: 'System Sync',
      nlTitle: 'Systeem Sync',
      enDesc: 'Publish approved data to ERP/TMS/CRM with full traceability and logs.',
      nlDesc: 'Publiceer goedgekeurde data naar ERP/TMS/CRM met volledige traceerbaarheid en logs.'
    }
  ],
  '/medical-documents': [
    {
      enTitle: 'Clinical Intake',
      nlTitle: 'Klinische Intake',
      enDesc: 'Collect medical files from referral, discharge, and intake channels.',
      nlDesc: 'Verzamel medische dossiers uit verwijzing-, ontslag- en intakekanalen.'
    },
    {
      enTitle: 'Data Structuring',
      nlTitle: 'Data Structurering',
      enDesc: 'Extract diagnoses, medication, and care details into consistent structures.',
      nlDesc: 'Extraheer diagnosen, medicatie en zorgdetails naar consistente structuren.'
    },
    {
      enTitle: 'Clinical Validation',
      nlTitle: 'Klinische Validatie',
      enDesc: 'Medical staff verify critical fields before records are accepted.',
      nlDesc: 'Medisch personeel verifieert kritieke velden voordat dossiers worden geaccepteerd.'
    },
    {
      enTitle: 'Care Availability',
      nlTitle: 'Zorg Beschikbaarheid',
      enDesc: 'Approved records are available faster in care and planning systems.',
      nlDesc: 'Goedgekeurde dossiers zijn sneller beschikbaar in zorg- en planningssystemen.'
    }
  ],
  '/patient-integration': [
    {
      enTitle: 'Source Mapping',
      nlTitle: 'Bron Mapping',
      enDesc: 'Map patient identifiers and data fields across connected systems.',
      nlDesc: 'Map patiëntidentificatie en datavelden over gekoppelde systemen.'
    },
    {
      enTitle: 'Record Matching',
      nlTitle: 'Dossier Matching',
      enDesc: 'Match fragmented records and detect duplicates or inconsistencies.',
      nlDesc: 'Match gefragmenteerde dossiers en detecteer duplicaten of inconsistenties.'
    },
    {
      enTitle: 'Conflict Resolution',
      nlTitle: 'Conflict Oplossing',
      enDesc: 'Resolve field-level conflicts with controlled human decisions.',
      nlDesc: 'Los veldconflicten op met gecontroleerde menselijke beslissingen.'
    },
    {
      enTitle: 'Unified View',
      nlTitle: 'Eenduidig Beeld',
      enDesc: 'Publish one trustworthy patient view to downstream care applications.',
      nlDesc: 'Publiceer één betrouwbaar patiëntbeeld naar downstream zorgapplicaties.'
    }
  ],
  '/cargo-assistant': [
    {
      enTitle: 'Dispatch Input',
      nlTitle: 'Dispatch Input',
      enDesc: 'Capture day planning, stop constraints, and operational exceptions.',
      nlDesc: 'Leg dagplanning, stoprestricties en operationele uitzonderingen vast.'
    },
    {
      enTitle: 'Assistant Guidance',
      nlTitle: 'Assistent Sturing',
      enDesc: 'Generate structured instructions for planners and operations teams.',
      nlDesc: 'Genereer gestructureerde instructies voor planners en operationele teams.'
    },
    {
      enTitle: 'Execution Tracking',
      nlTitle: 'Uitvoering Tracking',
      enDesc: 'Track plan changes, updates, and delivery progress in one flow.',
      nlDesc: 'Volg planwijzigingen, updates en leveringsvoortgang in één flow.'
    },
    {
      enTitle: 'Operational Feedback',
      nlTitle: 'Operationele Feedback',
      enDesc: 'Feed outcomes back into planning to reduce recurring daily friction.',
      nlDesc: 'Voer uitkomsten terug in planning om dagelijkse frictie te verminderen.'
    }
  ],
  '/cargo-driver': [
    {
      enTitle: 'Load Planning',
      nlTitle: 'Laadplanning',
      enDesc: 'Build truck load plans with clear stop and pallet structure.',
      nlDesc: 'Stel laadplannen op met een duidelijke stop- en palletstructuur.'
    },
    {
      enTitle: 'Cargo Scan',
      nlTitle: 'Cargo Scan',
      enDesc: 'Scan and verify cargo counts against the expected manifest.',
      nlDesc: 'Scan en verifieer ladingaantallen tegen de verwachte manifestgegevens.'
    },
    {
      enTitle: 'Delivery Proof',
      nlTitle: 'Leveringsbewijs',
      enDesc: 'Capture signature, photos, and GPS timestamp at each delivery.',
      nlDesc: 'Leg handtekening, foto\'s en GPS-tijdstip vast bij elke levering.'
    },
    {
      enTitle: 'Planner Visibility',
      nlTitle: 'Planner Zichtbaarheid',
      enDesc: 'Share real-time route and load status with dispatch and planning teams.',
      nlDesc: 'Deel realtime route- en laadstatus met dispatch- en planningteams.'
    }
  ],
  '/cargo-loading': [
    {
      enTitle: 'Dock Preparation',
      nlTitle: 'Dock Voorbereiding',
      enDesc: 'Loaders receive plan, sequence, and vehicle constraints before start.',
      nlDesc: 'Loaders ontvangen plan, volgorde en voertuigrestricties voor de start.'
    },
    {
      enTitle: 'Placement Validation',
      nlTitle: 'Plaatsing Validatie',
      enDesc: 'Validate load positions, footprint, and count during loading.',
      nlDesc: 'Valideer laadposities, footprint en aantallen tijdens het laden.'
    },
    {
      enTitle: 'Exception Handling',
      nlTitle: 'Exception Afhandeling',
      enDesc: 'Resolve mismatches immediately with guided corrections on the floor.',
      nlDesc: 'Los mismatches direct op met begeleide correcties op de werkvloer.'
    },
    {
      enTitle: 'Release to Route',
      nlTitle: 'Vrijgave voor Route',
      enDesc: 'Release only verified loads to route execution and delivery teams.',
      nlDesc: 'Geef alleen geverifieerde ladingen vrij voor route-uitvoering en delivery teams.'
    }
  ],
  '/medicines': [
    {
      enTitle: 'Ask Users First',
      nlTitle: 'Vraag Gebruikers Eerst',
      enDesc: 'Start with nurses, pharmacists, and care coordinators to name the real medicine handoff problem.',
      nlDesc: 'Start met verpleegkundigen, apothekers en zorgcoördinatoren om het echte overdrachtsprobleem te benoemen.'
    },
    {
      enTitle: 'Scan & Record',
      nlTitle: 'Scannen & Vastleggen',
      enDesc: 'Scan RVG, barcode, label, or source document and structure dosage, route, and timing.',
      nlDesc: 'Scan RVG, barcode, label of brondocument en structureer dosering, route en timing.'
    },
    {
      enTitle: 'Safety Gate',
      nlTitle: 'Safety Gate',
      enDesc: 'Block risky combinations, missing fields, duplicates, or unclear instructions before approval.',
      nlDesc: 'Blokkeer risicovolle combinaties, ontbrekende velden, duplicaten of onduidelijke instructies vóór goedkeuring.'
    },
    {
      enTitle: 'Handover & Audit',
      nlTitle: 'Overdracht & Audit',
      enDesc: 'Publish only approved records with who-did-what logs and assigned action points.',
      nlDesc: 'Publiceer alleen goedgekeurde regels met wie-deed-wat logs en toegewezen actiepunten.'
    }
  ],
  '/use-cases': [
    {
      enTitle: 'Scenario Selection',
      nlTitle: 'Scenario Selectie',
      enDesc: 'Choose a real operational scenario that matches your environment.',
      nlDesc: 'Kies een reëel operationeel scenario dat past bij jouw omgeving.'
    },
    {
      enTitle: 'Integration Pattern',
      nlTitle: 'Integratiepatroon',
      enDesc: 'Apply API, workflow, or embedded pattern for your system stack.',
      nlDesc: 'Pas API-, workflow- of embedded-patroon toe op jouw systeemstack.'
    },
    {
      enTitle: 'Validation Run',
      nlTitle: 'Validatie Run',
      enDesc: 'Run a practical pilot flow with measurable outcomes and controls.',
      nlDesc: 'Draai een praktische pilotflow met meetbare uitkomsten en controles.'
    },
    {
      enTitle: 'Scale Decision',
      nlTitle: 'Opschaalbesluit',
      enDesc: 'Decide scale-up based on evidence, fit, and operational impact.',
      nlDesc: 'Beslis over opschaling op basis van bewijs, fit en operationele impact.'
    }
  ],
  '/architecture': [
    {
      enTitle: 'Landscape Review',
      nlTitle: 'Landschap Review',
      enDesc: 'Review current systems, interfaces, and security boundaries.',
      nlDesc: 'Beoordeel huidige systemen, interfaces en security-grenzen.'
    },
    {
      enTitle: 'Target Design',
      nlTitle: 'Target Design',
      enDesc: 'Design compute, data, and integration components for production.',
      nlDesc: 'Ontwerp compute-, data- en integratiecomponenten voor productie.'
    },
    {
      enTitle: 'Deployment Model',
      nlTitle: 'Deploymentmodel',
      enDesc: 'Implement deployment topology with environment and release controls.',
      nlDesc: 'Implementeer deploymenttopologie met environment- en releasecontroles.'
    },
    {
      enTitle: 'Operations Guardrails',
      nlTitle: 'Operations Guardrails',
      enDesc: 'Operate with observability, audit, and incident response patterns.',
      nlDesc: 'Operateer met observability-, audit- en incident response-patronen.'
    }
  ],
  '/loan-approval': [
    {
      enTitle: 'Applicant Intake',
      nlTitle: 'Aanvraag Intake',
      enDesc: 'Collect loan files, applicant details, and missing-document signals in one queue.',
      nlDesc: 'Verzamel kredietdossiers, aanvragergegevens en signalen voor ontbrekende documenten in één wachtrij.'
    },
    {
      enTitle: 'Document Check',
      nlTitle: 'Document Controle',
      enDesc: 'Validate income, identity, bank statements, and policy fields against the application.',
      nlDesc: 'Valideer inkomen, identiteit, bankafschriften en beleidsvelden tegen de aanvraag.'
    },
    {
      enTitle: 'Officer Review',
      nlTitle: 'Beoordelaar Controle',
      enDesc: 'Route exceptions, risk flags, and confidence gaps to the right reviewer.',
      nlDesc: 'Routeer uitzonderingen, risicosignalen en confidence-gaten naar de juiste beoordelaar.'
    },
    {
      enTitle: 'Decision & Audit',
      nlTitle: 'Besluit & Audit',
      enDesc: 'Send the decision with source evidence, approval history, and audit trail.',
      nlDesc: 'Verzend het besluit met bronbewijs, goedkeuringshistorie en audittrail.'
    }
  ],
  '/claims-automation': [
    {
      enTitle: 'Claim Intake',
      nlTitle: 'Schadeclaim Intake',
      enDesc: 'Capture forms, photos, messages, and policy context for each claim.',
      nlDesc: 'Leg formulieren, foto\'s, berichten en poliscontext vast voor elke claim.'
    },
    {
      enTitle: 'Evidence Extraction',
      nlTitle: 'Bewijs Extractie',
      enDesc: 'Extract dates, parties, amounts, damage details, and missing information.',
      nlDesc: 'Extraheer datums, partijen, bedragen, schadedetails en ontbrekende informatie.'
    },
    {
      enTitle: 'Coverage Review',
      nlTitle: 'Dekking Controle',
      enDesc: 'Review policy fit, exception flags, and claim confidence before settlement.',
      nlDesc: 'Controleer polisdekking, uitzonderingssignalen en claim-confidence vóór afhandeling.'
    },
    {
      enTitle: 'Settlement Sync',
      nlTitle: 'Afhandeling Sync',
      enDesc: 'Publish approved claim outcomes with full evidence and decision logs.',
      nlDesc: 'Publiceer goedgekeurde claimuitkomsten met volledig bewijs en besluitlogs.'
    }
  ],
  '/contract-analysis': [
    {
      enTitle: 'Contract Intake',
      nlTitle: 'Contract Intake',
      enDesc: 'Upload agreements, amendments, exhibits, and review instructions together.',
      nlDesc: 'Upload overeenkomsten, addenda, bijlagen en review-instructies samen.'
    },
    {
      enTitle: 'Clause Extraction',
      nlTitle: 'Clausule Extractie',
      enDesc: 'Find obligations, dates, liabilities, renewal terms, and non-standard language.',
      nlDesc: 'Vind verplichtingen, datums, aansprakelijkheden, verlengingen en afwijkende taal.'
    },
    {
      enTitle: 'Risk Review',
      nlTitle: 'Risico Controle',
      enDesc: 'Route flagged clauses to legal or commercial reviewers with source excerpts.',
      nlDesc: 'Routeer gemarkeerde clausules naar juridische of commerciële reviewers met bronfragmenten.'
    },
    {
      enTitle: 'Approval Pack',
      nlTitle: 'Goedkeuringspakket',
      enDesc: 'Create an approved summary with decisions, evidence, and follow-up actions.',
      nlDesc: 'Maak een goedgekeurde samenvatting met besluiten, bewijs en vervolgacties.'
    }
  ],
  '/tax-processing': [
    {
      enTitle: 'Tax Intake',
      nlTitle: 'Fiscale Intake',
      enDesc: 'Collect forms, receipts, statements, and taxpayer context in one flow.',
      nlDesc: 'Verzamel formulieren, bonnetjes, overzichten en belastingplichtige context in één flow.'
    },
    {
      enTitle: 'Field Extraction',
      nlTitle: 'Veld Extractie',
      enDesc: 'Structure amounts, dates, categories, identities, and missing evidence.',
      nlDesc: 'Structureer bedragen, datums, categorieën, identiteiten en ontbrekend bewijs.'
    },
    {
      enTitle: 'Compliance Review',
      nlTitle: 'Compliance Controle',
      enDesc: 'Review exceptions, thresholds, and unclear entries before filing.',
      nlDesc: 'Controleer uitzonderingen, drempels en onduidelijke invoer vóór aangifte.'
    },
    {
      enTitle: 'Filing & Audit',
      nlTitle: 'Aangifte & Audit',
      enDesc: 'Publish approved outputs with retained evidence and audit history.',
      nlDesc: 'Publiceer goedgekeurde output met bewaard bewijs en auditgeschiedenis.'
    }
  ],
  '/review-moderation': [
    {
      enTitle: 'Content Intake',
      nlTitle: 'Content Intake',
      enDesc: 'Capture reviews, comments, reports, and context in a moderation queue.',
      nlDesc: 'Leg reviews, reacties, meldingen en context vast in een moderatiewachtrij.'
    },
    {
      enTitle: 'Policy Screening',
      nlTitle: 'Beleidscontrole',
      enDesc: 'Screen content against policy rules, sentiment, abuse signals, and duplicates.',
      nlDesc: 'Controleer content op beleidsregels, sentiment, misbruiksignalen en duplicaten.'
    },
    {
      enTitle: 'Moderator Review',
      nlTitle: 'Moderator Controle',
      enDesc: 'Route uncertain cases to moderators with evidence and recommended actions.',
      nlDesc: 'Routeer onzekere gevallen naar moderators met bewijs en voorgestelde acties.'
    },
    {
      enTitle: 'Action Log',
      nlTitle: 'Actielog',
      enDesc: 'Apply approved actions with reason codes, appeal context, and audit logs.',
      nlDesc: 'Voer goedgekeurde acties uit met redencodes, bezwaarcontext en auditlogs.'
    }
  ],
  '/technical-docs': [
    {
      enTitle: 'Source Intake',
      nlTitle: 'Bron Intake',
      enDesc: 'Collect code changes, tickets, release notes, and existing documentation.',
      nlDesc: 'Verzamel codewijzigingen, tickets, release notes en bestaande documentatie.'
    },
    {
      enTitle: 'Change Detection',
      nlTitle: 'Wijzigingsdetectie',
      enDesc: 'Identify changed APIs, configuration, workflows, and user-facing behavior.',
      nlDesc: 'Detecteer gewijzigde API\'s, configuratie, workflows en gebruikersgedrag.'
    },
    {
      enTitle: 'Writer Review',
      nlTitle: 'Redactie Controle',
      enDesc: 'Technical writers verify accuracy, examples, and audience fit.',
      nlDesc: 'Technische redacteuren controleren juistheid, voorbeelden en doelgroepfit.'
    },
    {
      enTitle: 'Docs Publish',
      nlTitle: 'Docs Publiceren',
      enDesc: 'Publish approved documentation with version history and source links.',
      nlDesc: 'Publiceer goedgekeurde documentatie met versiehistorie en bronlinks.'
    }
  ],
  '/provision': [
    {
      enTitle: 'Request Intake',
      nlTitle: 'Aanvraag Intake',
      enDesc: 'Capture service requests, access needs, environment targets, and urgency.',
      nlDesc: 'Leg serviceaanvragen, toegangsbehoeften, omgevingstargets en urgentie vast.'
    },
    {
      enTitle: 'Resource Plan',
      nlTitle: 'Resources Plannen',
      enDesc: 'Prepare infrastructure, permissions, secrets, and deployment requirements.',
      nlDesc: 'Bereid infrastructuur, rechten, secrets en deploymentvereisten voor.'
    },
    {
      enTitle: 'Approval Gate',
      nlTitle: 'Goedkeuringspoort',
      enDesc: 'Confirm policy, cost, security, and owner approval before provisioning.',
      nlDesc: 'Bevestig beleid, kosten, security en eigenaar-goedkeuring vóór provisioning.'
    },
    {
      enTitle: 'Deploy & Handover',
      nlTitle: 'Deploy & Overdracht',
      enDesc: 'Provision approved resources and hand over access, logs, and next actions.',
      nlDesc: 'Provision goedgekeurde resources en draag toegang, logs en vervolgstappen over.'
    }
  ],
  '/story': [
    {
      enTitle: 'Listen First',
      nlTitle: 'Eerst Luisteren',
      enDesc: 'Start with the person doing the work and the pain they can name.',
      nlDesc: 'Start bij de persoon die het werk doet en de pijn die die kan benoemen.'
    },
    {
      enTitle: 'Find the Pattern',
      nlTitle: 'Patroon Vinden',
      enDesc: 'Turn repeated friction into a clear operational story and workflow.',
      nlDesc: 'Zet terugkerende frictie om in een helder operationeel verhaal en workflow.'
    },
    {
      enTitle: 'Build the Flow',
      nlTitle: 'Flow Bouwen',
      enDesc: 'Design controls, handoffs, and human decisions around the real problem.',
      nlDesc: 'Ontwerp controles, overdrachten en menselijke beslissingen rond het echte probleem.'
    },
    {
      enTitle: 'Show the Proof',
      nlTitle: 'Bewijs Tonen',
      enDesc: 'Measure the outcome and show why the work is useful to people.',
      nlDesc: 'Meet de uitkomst en toon waarom het werk nuttig is voor mensen.'
    }
  ],
  '/privacy-policy': [
    {
      enTitle: 'Data Scope',
      nlTitle: 'Gegevensscope',
      enDesc: 'Explain which personal or operational data may be processed.',
      nlDesc: 'Leg uit welke persoonlijke of operationele gegevens verwerkt kunnen worden.'
    },
    {
      enTitle: 'Protection',
      nlTitle: 'Bescherming',
      enDesc: 'Describe security, retention, access, and processing safeguards.',
      nlDesc: 'Beschrijf beveiliging, bewaartermijnen, toegang en verwerkingswaarborgen.'
    },
    {
      enTitle: 'User Rights',
      nlTitle: 'Gebruikersrechten',
      enDesc: 'Show how people can request access, correction, or deletion.',
      nlDesc: 'Toon hoe mensen toegang, correctie of verwijdering kunnen aanvragen.'
    },
    {
      enTitle: 'Contact Route',
      nlTitle: 'Contactroute',
      enDesc: 'Provide a clear route for privacy questions and governance requests.',
      nlDesc: 'Geef een duidelijke route voor privacyvragen en governanceverzoeken.'
    }
  ],
  '/terms-of-service': [
    {
      enTitle: 'Service Scope',
      nlTitle: 'Diensten Scope',
      enDesc: 'Explain what the service covers and which use cases it supports.',
      nlDesc: 'Leg uit wat de dienst omvat en welke use cases worden ondersteund.'
    },
    {
      enTitle: 'Responsibilities',
      nlTitle: 'Verantwoordelijkheden',
      enDesc: 'Clarify customer, user, and provider responsibilities.',
      nlDesc: 'Verduidelijk verantwoordelijkheden van klant, gebruiker en aanbieder.'
    },
    {
      enTitle: 'Boundaries',
      nlTitle: 'Grenzen',
      enDesc: 'Define usage, delivery, compliance, and support boundaries.',
      nlDesc: 'Definieer grenzen voor gebruik, levering, compliance en support.'
    },
    {
      enTitle: 'Updates & Contact',
      nlTitle: 'Updates & Contact',
      enDesc: 'Show how terms may change and where questions should go.',
      nlDesc: 'Toon hoe voorwaarden kunnen wijzigen en waar vragen terechtkunnen.'
    }
  ]
};

const routesWithoutSharedPromoChrome = new Set<string>([
  '/admin',
  '/modern-admin'
]);

const contactEmail = 'info@synergytechhub.com';

const defaultProfile: PageProfile = {
  enTitle: 'Operational AI Workflow Design',
  nlTitle: 'Operationeel AI Workflow Ontwerp',
  enSubtitle: 'A controlled Zayvon workflow that starts with real user questions, keeps human approval in the loop, and publishes only traceable results.',
  nlSubtitle: 'Een gecontroleerde Zayvon-workflow die start met echte gebruikersvragen, menselijke goedkeuring behoudt en alleen traceerbare resultaten publiceert.',
  enDomain: 'Zayvon Platform',
  nlDomain: 'Zayvon Platform',
  enAudience: 'Operations teams that need dependable automation without losing control.',
  nlAudience: 'Operationele teams die betrouwbare automatisering nodig hebben zonder controle te verliezen.',
  enOutcome: 'Less manual rework, clearer handoffs, and audit-ready decisions.',
  nlOutcome: 'Minder handmatig herstelwerk, duidelijkere overdrachten en auditklare beslissingen.',
  enHumanDecision: 'Approval remains with the person responsible for business risk.',
  nlHumanDecision: 'Goedkeuring blijft bij de persoon die verantwoordelijk is voor bedrijfsrisico.',
  enEvidence: 'Every step records source, confidence, reviewer, status, and publish history.',
  nlEvidence: 'Elke stap legt bron, confidence, reviewer, status en publicatiehistorie vast.',
  enTags: ['Real users first', 'Human approval', 'Audit trail'],
  nlTags: ['Echte gebruikers eerst', 'Menselijke goedkeuring', 'Audittrail']
};

const pageProfiles: Record<string, PageProfile> = {
  '/': {
    enTitle: 'Zayvon Operational AI Platform',
    nlTitle: 'Zayvon Operationeel AI Platform',
    enSubtitle: 'Design, validate, and operate AI workflows for documents, cargo, healthcare, and enterprise approvals with production controls.',
    nlSubtitle: 'Ontwerp, valideer en beheer AI-workflows voor documenten, cargo, zorg en enterprise-goedkeuringen met productiecontroles.',
    enDomain: 'Platform Overview',
    nlDomain: 'Platformoverzicht',
    enAudience: 'Leaders and technical teams deciding where AI automation is safe enough for production.',
    nlAudience: 'Leiders en technische teams die bepalen waar AI-automatisering veilig genoeg is voor productie.',
    enOutcome: 'One operating model for intake, AI processing, human review, publishing, and audit.',
    nlOutcome: 'Een operationeel model voor intake, AI-verwerking, menselijke controle, publicatie en audit.',
    enHumanDecision: 'Teams choose which decisions stay human and which checks can be automated.',
    nlHumanDecision: 'Teams bepalen welke beslissingen menselijk blijven en welke controles geautomatiseerd worden.',
    enEvidence: 'The platform keeps deployment, approval, and integration evidence visible.',
    nlEvidence: 'Het platform houdt deployment-, goedkeurings- en integratiebewijs zichtbaar.',
    enTags: ['Platform', 'Controls', 'Production AI'],
    nlTags: ['Platform', 'Controles', 'Productie-AI']
  },
  '/story': {
    enTitle: 'The Zayvon Story',
    nlTitle: 'Het Zayvon Verhaal',
    enSubtitle: 'A product philosophy built around real operational pain, not generic automation demos.',
    nlSubtitle: 'Een productfilosofie rond echte operationele pijn, niet rond generieke automatiseringsdemo’s.',
    enDomain: 'Company Story',
    nlDomain: 'Bedrijfsverhaal',
    enAudience: 'Visitors who want to understand why Zayvon starts with user interviews and operational evidence.',
    nlAudience: 'Bezoekers die willen begrijpen waarom Zayvon start met gebruikersinterviews en operationeel bewijs.',
    enOutcome: 'Clearer product choices rooted in daily work, risk, and accountability.',
    nlOutcome: 'Duidelijkere productkeuzes geworteld in dagelijks werk, risico en verantwoordelijkheid.',
    enHumanDecision: 'The team decides what problem deserves a workflow before anything is built.',
    nlHumanDecision: 'Het team bepaalt welk probleem een workflow verdient voordat er iets wordt gebouwd.',
    enEvidence: 'Stories are backed by user questions, workflow observations, and handoff risks.',
    nlEvidence: 'Stories worden onderbouwd met gebruikersvragen, workflow-observaties en overdrachtsrisico’s.',
    enTags: ['Story', 'User research', 'Product judgment'],
    nlTags: ['Verhaal', 'Gebruikersonderzoek', 'Productkeuzes']
  },
  '/use-cases': {
    enTitle: 'Zayvon Use Cases',
    nlTitle: 'Zayvon Use Cases',
    enSubtitle: 'Explore repeatable workflow patterns for document extraction, health operations, cargo planning, approvals, moderation, and compliance.',
    nlSubtitle: 'Ontdek herbruikbare workflowpatronen voor documentextractie, zorgoperaties, cargo-planning, goedkeuringen, moderatie en compliance.',
    enDomain: 'Use Case Library',
    nlDomain: 'Usecasebibliotheek',
    enAudience: 'Teams comparing which workflow pattern fits their real operational bottleneck.',
    nlAudience: 'Teams die vergelijken welk workflowpatroon past bij hun echte operationele bottleneck.',
    enOutcome: 'A faster path from problem framing to the right controlled workflow design.',
    nlOutcome: 'Een sneller pad van probleemkadering naar het juiste gecontroleerde workflowontwerp.',
    enHumanDecision: 'Owners choose the process boundary, risk owner, and review policy.',
    nlHumanDecision: 'Eigenaars kiezen procesgrens, risico-eigenaar en reviewbeleid.',
    enEvidence: 'Each use case is mapped to user questions, required evidence, and publish controls.',
    nlEvidence: 'Elke usecase wordt gekoppeld aan gebruikersvragen, vereist bewijs en publicatiecontroles.',
    enTags: ['Patterns', 'Selection', 'Workflow fit'],
    nlTags: ['Patronen', 'Selectie', 'Workflow-fit']
  },
  '/architecture': {
    enTitle: 'Zayvon Architecture',
    nlTitle: 'Zayvon Architectuur',
    enSubtitle: 'A production architecture for deployment boundaries, integrations, approvals, observability, and auditability.',
    nlSubtitle: 'Een productiearchitectuur voor deploymentgrenzen, integraties, goedkeuringen, observability en auditbaarheid.',
    enDomain: 'Technical Architecture',
    nlDomain: 'Technische Architectuur',
    enAudience: 'Architects and platform teams validating whether automation can operate inside their environment.',
    nlAudience: 'Architecten en platformteams die valideren of automatisering binnen hun omgeving kan draaien.',
    enOutcome: 'A clear deployment model with known data flows, controls, and operations guardrails.',
    nlOutcome: 'Een helder deploymentmodel met bekende datastromen, controles en operations-guardrails.',
    enHumanDecision: 'Technical owners approve environment boundaries, release gates, and integration rules.',
    nlHumanDecision: 'Technische eigenaren keuren omgevingsgrenzen, release gates en integratieregels goed.',
    enEvidence: 'Logs, deployment records, reviewer actions, and system sync events stay traceable.',
    nlEvidence: 'Logs, deploymentrecords, revieweracties en systeemsync-events blijven traceerbaar.',
    enTags: ['Deployment', 'Integration', 'Audit'],
    nlTags: ['Deployment', 'Integratie', 'Audit']
  },
  '/medicines': {
    enTitle: 'Safer Medicine Management With Zayvon',
    nlTitle: 'Veiliger Medicatiebeheer Met Zayvon',
    enSubtitle: 'Structure medicine updates from scans, documents, handovers, and exports into one controlled review and audit flow.',
    nlSubtitle: 'Structureer medicatie-updates uit scans, documenten, overdrachten en exports in een gecontroleerde review- en auditflow.',
    enDomain: 'Medicines',
    nlDomain: 'Medicatie',
    enAudience: 'Care teams, pharmacy operations, and administrators handling medicine changes under safety pressure.',
    nlAudience: 'Zorgteams, apotheekoperaties en beheerders die medicatiewijzigingen onder veiligheidsdruk verwerken.',
    enOutcome: 'A safer path from medicine intake to reviewer approval, structured handover, and publish.',
    nlOutcome: 'Een veiliger pad van medicatie-intake naar reviewer-goedkeuring, gestructureerde overdracht en publicatie.',
    enHumanDecision: 'Clinical or operational reviewers approve high-risk changes before sync.',
    nlHumanDecision: 'Klinische of operationele reviewers keuren risicovolle wijzigingen goed voor sync.',
    enEvidence: 'Safety gate result, source document, reviewer, correction, and publish log are retained.',
    nlEvidence: 'Safety Gate-resultaat, brondocument, reviewer, correctie en publicatielog blijven bewaard.',
    enTags: ['Safety Gate', 'Medicine review', 'Audit-ready'],
    nlTags: ['Safety Gate', 'Medicatiecontrole', 'Auditklaar']
  },
  '/medical-documents': {
    enTitle: 'Health Document Processing',
    nlTitle: 'Zorgdocumentverwerking',
    enSubtitle: 'Digitize clinical documents with validation, review, and safer handoff into patient operations.',
    nlSubtitle: 'Digitaliseer klinische documenten met validatie, review en veiligere overdracht naar patiëntoperaties.',
    enDomain: 'Health Promo',
    nlDomain: 'Zorg Promo',
    enAudience: 'Hospitals and health administration teams dealing with paper, scans, and slow record availability.',
    nlAudience: 'Ziekenhuizen en zorgadministraties met papier, scans en trage dossierbeschikbaarheid.',
    enOutcome: 'Faster document availability with review checkpoints and traceable extraction.',
    nlOutcome: 'Snellere documentbeschikbaarheid met reviewmomenten en traceerbare extractie.',
    enHumanDecision: 'Clinical reviewers approve uncertain extraction and record updates.',
    nlHumanDecision: 'Klinische reviewers keuren onzekere extractie en dossierupdates goed.',
    enEvidence: 'Original document, extracted fields, corrections, and reviewer approval are logged.',
    nlEvidence: 'Origineel document, geëxtraheerde velden, correcties en reviewgoedkeuring worden gelogd.',
    enTags: ['OCR', 'Clinical review', 'Records'],
    nlTags: ['OCR', 'Klinische review', 'Dossiers']
  },
  '/patient-integration': {
    enTitle: 'Patient Data Integration',
    nlTitle: 'Patiëntdata Integratie',
    enSubtitle: 'Connect fragmented patient data with safer matching, review decisions, and clear operational handoffs.',
    nlSubtitle: 'Verbind gefragmenteerde patiëntdata met veiligere matching, reviewbeslissingen en duidelijke overdrachten.',
    enDomain: 'Health Integration',
    nlDomain: 'Zorg Integratie',
    enAudience: 'Care coordination and IT teams trying to reduce duplicate records and missing context.',
    nlAudience: 'Zorgcoördinatie- en IT-teams die dubbele dossiers en ontbrekende context willen verminderen.',
    enOutcome: 'Unified patient data flow with controlled matching and review before operational use.',
    nlOutcome: 'Een verenigde patiëntdataflow met gecontroleerde matching en review voor operationeel gebruik.',
    enHumanDecision: 'Staff decide uncertain identity matches and care-critical updates.',
    nlHumanDecision: 'Medewerkers beslissen onzekere identiteitsmatches en zorgkritische updates.',
    enEvidence: 'Match confidence, source systems, reviewer notes, and sync history remain available.',
    nlEvidence: 'Match-confidence, bronsystemen, reviewnotities en synchistorie blijven beschikbaar.',
    enTags: ['Matching', 'Continuity', 'Integration'],
    nlTags: ['Matching', 'Continuïteit', 'Integratie']
  },
  '/extraction-studio': {
    enTitle: 'Extraction Studio',
    nlTitle: 'Extraction Studio',
    enSubtitle: 'Turn incoming documents into structured data with OCR, confidence signals, operator review, and controlled sync.',
    nlSubtitle: 'Zet inkomende documenten om naar gestructureerde data met OCR, confidence-signalen, operatorcontrole en gecontroleerde sync.',
    enDomain: 'Document Extraction',
    nlDomain: 'Documentextractie',
    enAudience: 'Operations teams processing PDFs, forms, transport documents, claims, and mixed source files.',
    nlAudience: 'Operationele teams die PDF’s, formulieren, transportdocumenten, claims en gemengde bronnen verwerken.',
    enOutcome: 'Reliable structured output that is reviewed before it touches ERP, TMS, CRM, or case systems.',
    nlOutcome: 'Betrouwbare gestructureerde output die wordt gecontroleerd voordat ERP, TMS, CRM of zaaksystemen worden geraakt.',
    enHumanDecision: 'Operators correct low-confidence fields and approve final output.',
    nlHumanDecision: 'Operators corrigeren lage-confidence velden en keuren output goed.',
    enEvidence: 'OCR source, field confidence, correction history, and sync logs are preserved.',
    nlEvidence: 'OCR-bron, field-confidence, correctiehistorie en sync-logs blijven bewaard.',
    enTags: ['OCR', 'Validation', 'Operator review'],
    nlTags: ['OCR', 'Validatie', 'Operatorcontrole']
  },
  '/cargo-assistant': {
    enTitle: 'Cargo Assistant',
    nlTitle: 'Cargo Assistant',
    enSubtitle: 'Support planners with AI-assisted dispatch messages, checks, summaries, and operational follow-up.',
    nlSubtitle: 'Ondersteun planners met AI-ondersteunde dispatchberichten, controles, samenvattingen en operationele opvolging.',
    enDomain: 'Cargo Operations',
    nlDomain: 'Cargo Operaties',
    enAudience: 'Cargo planners and dispatch teams handling repeated messages, manual checks, and shift pressure.',
    nlAudience: 'Cargo-planners en dispatchteams met repetitieve berichten, handmatige checks en dienstdruk.',
    enOutcome: 'Fewer repetitive planning tasks and clearer operational communication.',
    nlOutcome: 'Minder repetitieve planningstaken en duidelijkere operationele communicatie.',
    enHumanDecision: 'Dispatchers approve messages and exceptions before they are sent.',
    nlHumanDecision: 'Dispatchers keuren berichten en uitzonderingen goed voordat ze worden verzonden.',
    enEvidence: 'Message source, AI draft, human edit, send status, and follow-up log are kept.',
    nlEvidence: 'Berichtbron, AI-concept, menselijke edit, verzendstatus en opvolglog worden bewaard.',
    enTags: ['Dispatch', 'Assistant', 'Shift work'],
    nlTags: ['Dispatch', 'Assistent', 'Dienstwerk']
  },
  '/cargo-driver': {
    enTitle: 'Cargo Driver',
    nlTitle: 'Cargo Driver',
    enSubtitle: 'Give drivers and planners a clearer loading, proof, route, and delivery evidence workflow.',
    nlSubtitle: 'Geef chauffeurs en planners een duidelijkere workflow voor laden, bewijs, route en afleverinformatie.',
    enDomain: 'Driver Flow',
    nlDomain: 'Chauffeursflow',
    enAudience: 'Drivers, dispatchers, and transport teams managing busy routes and proof of delivery.',
    nlAudience: 'Chauffeurs, dispatchers en transportteams die drukke routes en afleveringsbewijs beheren.',
    enOutcome: 'Better cargo visibility, fewer disputes, and stronger delivery proof.',
    nlOutcome: 'Betere cargozichtbaarheid, minder discussies en sterker afleveringsbewijs.',
    enHumanDecision: 'Drivers confirm counts, exceptions, photos, and signatures in the flow.',
    nlHumanDecision: 'Chauffeurs bevestigen aantallen, uitzonderingen, foto’s en handtekeningen in de flow.',
    enEvidence: 'Timestamped scans, photos, signatures, route events, and planner actions are retained.',
    nlEvidence: 'Tijdstempel-scans, foto’s, handtekeningen, route-events en planneracties blijven bewaard.',
    enTags: ['Driver UX', 'Proof', 'Visibility'],
    nlTags: ['Driver UX', 'Bewijs', 'Zichtbaarheid']
  },
  '/cargo-loading': {
    enTitle: 'Cargo Loading Validation',
    nlTitle: 'Cargo Laadvalidatie',
    enSubtitle: 'Validate manifests, photos, load steps, and gate checks before cargo leaves the dock.',
    nlSubtitle: 'Valideer manifesten, foto’s, laadstappen en gatechecks voordat cargo het dock verlaat.',
    enDomain: 'Cargo Loading',
    nlDomain: 'Cargo Laden',
    enAudience: 'Warehouse and loading teams preventing mismatch, damage, and route errors.',
    nlAudience: 'Warehouse- en laadteams die mismatch, schade en routefouten willen voorkomen.',
    enOutcome: 'Step-by-step loading confirmation with traceable exceptions.',
    nlOutcome: 'Stapsgewijze laadbevestiging met traceerbare uitzonderingen.',
    enHumanDecision: 'Supervisors resolve mismatches and approve exceptions before departure.',
    nlHumanDecision: 'Supervisors lossen mismatches op en keuren uitzonderingen goed voor vertrek.',
    enEvidence: 'Manifest match, image evidence, checklist completion, and gate status are logged.',
    nlEvidence: 'Manifestmatch, beeldbewijs, checklistafronding en gatestatus worden gelogd.',
    enTags: ['Manifest', 'Gate check', 'Loading proof'],
    nlTags: ['Manifest', 'Gatecheck', 'Laadbewijs']
  },
  '/loan-approval': {
    enTitle: 'Loan Approval Workflow',
    nlTitle: 'Kredietgoedkeuringsflow',
    enSubtitle: 'Structure applicant documents, checks, review decisions, and approval evidence into a controlled flow.',
    nlSubtitle: 'Structureer aanvragerdocumenten, controles, reviewbeslissingen en goedkeuringsbewijs in een gecontroleerde flow.',
    enDomain: 'Financial Operations',
    nlDomain: 'Financiële Operaties',
    enAudience: 'Loan teams balancing speed, risk, and regulatory traceability.',
    nlAudience: 'Kredietteams die snelheid, risico en regulatorische traceerbaarheid moeten balanceren.',
    enOutcome: 'Faster review cycles with human approval and complete decision history.',
    nlOutcome: 'Snellere reviewcycli met menselijke goedkeuring en volledige beslissingshistorie.',
    enHumanDecision: 'Credit officers approve risk decisions and exceptions.',
    nlHumanDecision: 'Kredietbeoordelaars keuren risicobeslissingen en uitzonderingen goed.',
    enEvidence: 'Document checks, extracted values, reviewer notes, and decision timestamps are preserved.',
    nlEvidence: 'Documentchecks, geëxtraheerde waarden, reviewnotities en beslissingstijden blijven bewaard.',
    enTags: ['Loan review', 'Risk', 'Approval'],
    nlTags: ['Kredietreview', 'Risico', 'Goedkeuring']
  },
  '/claims-automation': {
    enTitle: 'Claims Evidence Workflow',
    nlTitle: 'Schadebewijs Workflow',
    enSubtitle: 'Structure claim forms, photos, policy data, and reviewer decisions into an auditable settlement flow.',
    nlSubtitle: 'Structureer schadeformulieren, foto’s, polisdata en reviewbeslissingen in een auditbare afhandelingsflow.',
    enDomain: 'Claims',
    nlDomain: 'Schade',
    enAudience: 'Claims teams comparing evidence under time pressure.',
    nlAudience: 'Schadeteams die bewijs onder tijdsdruk vergelijken.',
    enOutcome: 'Clearer claim triage, fewer missing details, and traceable settlement steps.',
    nlOutcome: 'Duidelijkere schadetriage, minder ontbrekende details en traceerbare afhandelstappen.',
    enHumanDecision: 'Adjusters approve liability, exceptions, and final settlement.',
    nlHumanDecision: 'Schadebehandelaars keuren aansprakelijkheid, uitzonderingen en eindafhandeling goed.',
    enEvidence: 'Evidence source, policy check, reviewer decision, and settlement status are logged.',
    nlEvidence: 'Bewijsbron, polischeck, reviewbeslissing en afhandelstatus worden gelogd.',
    enTags: ['Evidence', 'Triage', 'Settlement'],
    nlTags: ['Bewijs', 'Triage', 'Afhandeling']
  },
  '/contract-analysis': {
    enTitle: 'Contract Analysis Workflow',
    nlTitle: 'Contractanalyse Workflow',
    enSubtitle: 'Find obligations, risks, deviations, and review actions across long contracts with human approval.',
    nlSubtitle: 'Vind verplichtingen, risico’s, afwijkingen en reviewacties in lange contracten met menselijke goedkeuring.',
    enDomain: 'Legal Operations',
    nlDomain: 'Legal Operations',
    enAudience: 'Legal and commercial teams reviewing contracts repeatedly under deadline pressure.',
    nlAudience: 'Juridische en commerciële teams die contracten herhaaldelijk onder deadline controleren.',
    enOutcome: 'Faster review preparation with risk highlights and a clean approval record.',
    nlOutcome: 'Snellere reviewvoorbereiding met risico-highlights en een helder goedkeuringsrecord.',
    enHumanDecision: 'Legal owners approve obligations, deviations, and negotiation positions.',
    nlHumanDecision: 'Juridische eigenaren keuren verplichtingen, afwijkingen en onderhandelingsposities goed.',
    enEvidence: 'Clause source, extracted risk, reviewer comment, and final status are stored.',
    nlEvidence: 'Clausulebron, geëxtraheerd risico, reviewercommentaar en eindstatus worden opgeslagen.',
    enTags: ['Contracts', 'Risk', 'Review'],
    nlTags: ['Contracten', 'Risico', 'Review']
  },
  '/tax-processing': {
    enTitle: 'Tax Document Processing',
    nlTitle: 'Fiscale Documentverwerking',
    enSubtitle: 'Collect, extract, validate, and review tax documents before filing deadlines.',
    nlSubtitle: 'Verzamel, extraheer, valideer en controleer fiscale documenten vóór aangiftedeadlines.',
    enDomain: 'Tax Operations',
    nlDomain: 'Fiscale Operaties',
    enAudience: 'Tax teams processing mixed documents and time-sensitive field validation.',
    nlAudience: 'Fiscale teams die gemengde documenten en tijdgevoelige veldvalidatie verwerken.',
    enOutcome: 'Cleaner tax packs with validation status and review history.',
    nlOutcome: 'Schonere fiscale dossiers met validatiestatus en reviewhistorie.',
    enHumanDecision: 'Tax specialists approve uncertain fields and filing-critical values.',
    nlHumanDecision: 'Fiscalisten keuren onzekere velden en aangiftekritische waarden goed.',
    enEvidence: 'Source document, extracted field, validation result, and review decision are retained.',
    nlEvidence: 'Brondocument, geëxtraheerd veld, validatieresultaat en reviewbeslissing blijven bewaard.',
    enTags: ['Tax', 'Validation', 'Deadline'],
    nlTags: ['Fiscaal', 'Validatie', 'Deadline']
  },
  '/review-moderation': {
    enTitle: 'Review Moderation Workflow',
    nlTitle: 'Reviewmoderatie Workflow',
    enSubtitle: 'Screen content against policy with context, consistency, escalation, and accountable human decisions.',
    nlSubtitle: 'Screen content tegen beleid met context, consistentie, escalatie en verantwoordelijke menselijke beslissingen.',
    enDomain: 'Moderation',
    nlDomain: 'Moderatie',
    enAudience: 'Moderation teams handling high-volume reviews without losing context.',
    nlAudience: 'Moderatieteams die grote volumes reviews behandelen zonder context te verliezen.',
    enOutcome: 'More consistent moderation decisions with policy evidence and escalation paths.',
    nlOutcome: 'Consistentere moderatiebeslissingen met beleidsbewijs en escalatiepaden.',
    enHumanDecision: 'Moderators approve removals, escalations, and edge cases.',
    nlHumanDecision: 'Moderators keuren verwijderingen, escalaties en randgevallen goed.',
    enEvidence: 'Policy match, content source, moderator decision, and appeal status are logged.',
    nlEvidence: 'Beleidsmatch, contentbron, moderatorbeslissing en bezwaarstatus worden gelogd.',
    enTags: ['Policy', 'Moderation', 'Escalation'],
    nlTags: ['Beleid', 'Moderatie', 'Escalatie']
  },
  '/technical-docs': {
    enTitle: 'Technical Documentation Workflow',
    nlTitle: 'Technische Documentatie Workflow',
    enSubtitle: 'Convert engineering changes into reviewed documentation with source evidence and approval.',
    nlSubtitle: 'Zet engineeringwijzigingen om in gecontroleerde documentatie met bronbewijs en goedkeuring.',
    enDomain: 'Documentation',
    nlDomain: 'Documentatie',
    enAudience: 'Engineering teams shipping faster than documentation can be maintained manually.',
    nlAudience: 'Engineeringteams die sneller leveren dan documentatie handmatig bijgewerkt kan worden.',
    enOutcome: 'More current docs with traceable source changes and review status.',
    nlOutcome: 'Actuelere docs met traceerbare bronwijzigingen en reviewstatus.',
    enHumanDecision: 'Technical owners approve generated content and release notes.',
    nlHumanDecision: 'Technische eigenaren keuren gegenereerde content en release notes goed.',
    enEvidence: 'Source diff, generated draft, reviewer edit, and publish status are tracked.',
    nlEvidence: 'Bron-diff, gegenereerd concept, review-edit en publicatiestatus worden gevolgd.',
    enTags: ['Docs', 'Engineering', 'Review'],
    nlTags: ['Docs', 'Engineering', 'Review']
  },
  '/provision': {
    enTitle: 'Provisioning Workflow',
    nlTitle: 'Provisioning Workflow',
    enSubtitle: 'Create environments, access, and services through a guided request, approval, and operations flow.',
    nlSubtitle: 'Maak omgevingen, toegang en services via een begeleide aanvraag-, goedkeurings- en operationsflow.',
    enDomain: 'Operations',
    nlDomain: 'Operations',
    enAudience: 'Operations teams provisioning systems through scattered tickets and manual checks.',
    nlAudience: 'Operationele teams die systemen provisionen via losse tickets en handmatige checks.',
    enOutcome: 'Cleaner provisioning with request context, approval, and release evidence.',
    nlOutcome: 'Schonere provisioning met aanvraagcontext, goedkeuring en releasebewijs.',
    enHumanDecision: 'Service owners approve access, environment, and release boundaries.',
    nlHumanDecision: 'Service-eigenaren keuren toegang, omgeving en releasegrenzen goed.',
    enEvidence: 'Request, approver, environment values, deployment result, and incident notes are recorded.',
    nlEvidence: 'Aanvraag, goedkeurder, omgevingswaarden, deploymentresultaat en incidentnotities worden vastgelegd.',
    enTags: ['Provisioning', 'Access', 'Release'],
    nlTags: ['Provisioning', 'Toegang', 'Release']
  },
  '/privacy-policy': {
    enTitle: 'Privacy And Data Boundaries',
    nlTitle: 'Privacy En Datagrenzen',
    enSubtitle: 'Explain how data responsibilities, contact routes, and privacy expectations are handled.',
    nlSubtitle: 'Leg uit hoe dataverantwoordelijkheden, contactroutes en privacyverwachtingen worden behandeld.',
    enDomain: 'Trust',
    nlDomain: 'Vertrouwen',
    enAudience: 'Visitors and customer teams reviewing privacy expectations before using Zayvon.',
    nlAudience: 'Bezoekers en klantteams die privacyverwachtingen bekijken voordat ze Zayvon gebruiken.',
    enOutcome: 'Clearer expectations around data processing, security, and contact routes.',
    nlOutcome: 'Duidelijkere verwachtingen rond dataverwerking, beveiliging en contactroutes.',
    enHumanDecision: 'Privacy owners answer requests and approve policy changes.',
    nlHumanDecision: 'Privacy-eigenaren beantwoorden verzoeken en keuren beleidswijzigingen goed.',
    enEvidence: 'Policy version, contact channels, and accountability notes are published.',
    nlEvidence: 'Beleidsversie, contactkanalen en accountability-notities worden gepubliceerd.',
    enTags: ['Privacy', 'GDPR', 'Trust'],
    nlTags: ['Privacy', 'AVG', 'Vertrouwen']
  },
  '/terms-of-service': {
    enTitle: 'Service Boundaries',
    nlTitle: 'Servicegrenzen',
    enSubtitle: 'Clarify responsibilities, usage boundaries, support expectations, and contact routes.',
    nlSubtitle: 'Verduidelijk verantwoordelijkheden, gebruiksgrenzen, supportverwachtingen en contactroutes.',
    enDomain: 'Trust',
    nlDomain: 'Vertrouwen',
    enAudience: 'Customers and internal owners aligning on service responsibilities.',
    nlAudience: 'Klanten en interne eigenaren die serviceverantwoordelijkheden afstemmen.',
    enOutcome: 'Clear terms around usage, delivery, support, and change communication.',
    nlOutcome: 'Heldere voorwaarden rond gebruik, levering, support en wijzigingscommunicatie.',
    enHumanDecision: 'Service owners approve changes and handle complaints or exceptions.',
    nlHumanDecision: 'Service-eigenaren keuren wijzigingen goed en behandelen klachten of uitzonderingen.',
    enEvidence: 'Terms version, contact details, responsibilities, and complaint route are visible.',
    nlEvidence: 'Voorwaardenversie, contactgegevens, verantwoordelijkheden en klachtenroute zijn zichtbaar.',
    enTags: ['Terms', 'Support', 'Boundaries'],
    nlTags: ['Voorwaarden', 'Support', 'Grenzen']
  },
  '/index_enterprise': defaultProfile,
  '/index_original_backup': defaultProfile
};

function UnifiedPromoPage({
  language,
  pathname,
  story,
  process,
  questionSet
}: {
  language: Language;
  pathname: string;
  story: LiveStory;
  process: ProcessStep[];
  questionSet: UserQuestionSet;
}) {
  const profile = pageProfiles[pathname] || defaultProfile;
  const title = language === 'en' ? profile.enTitle : profile.nlTitle;
  const subtitle = language === 'en' ? profile.enSubtitle : profile.nlSubtitle;
  const domain = language === 'en' ? profile.enDomain : profile.nlDomain;
  const audience = language === 'en' ? profile.enAudience : profile.nlAudience;
  const outcome = language === 'en' ? profile.enOutcome : profile.nlOutcome;
  const humanDecision = language === 'en' ? profile.enHumanDecision : profile.nlHumanDecision;
  const evidence = language === 'en' ? profile.enEvidence : profile.nlEvidence;
  const tags = language === 'en' ? profile.enTags : profile.nlTags;
  const questions = language === 'en' ? questionSet.en : questionSet.nl;
  const storyText = language === 'en' ? story.en : story.nl;
  const whyText = language === 'en' ? story.whyEn : story.whyNl;
  const mailSubject = encodeURIComponent(`Zayvon workflow: ${title}`);

  const operatingCards = [
    {
      label: language === 'en' ? 'For real users' : 'Voor echte gebruikers',
      title: language === 'en' ? 'Who this helps' : 'Wie dit helpt',
      body: audience
    },
    {
      label: language === 'en' ? 'Operational change' : 'Operationele verandering',
      title: language === 'en' ? 'What improves' : 'Wat verbetert',
      body: outcome
    },
    {
      label: language === 'en' ? 'Human guardrail' : 'Menselijke guardrail',
      title: language === 'en' ? 'What stays human' : 'Wat menselijk blijft',
      body: humanDecision
    },
    {
      label: language === 'en' ? 'Audit evidence' : 'Auditbewijs',
      title: language === 'en' ? 'What gets recorded' : 'Wat wordt vastgelegd',
      body: evidence
    }
  ];

  const impactStats = [
    {
      value: '01',
      label: language === 'en' ? 'real user problem' : 'echt gebruikersprobleem'
    },
    {
      value: '04',
      label: language === 'en' ? 'controlled workflow steps' : 'gecontroleerde workflowstappen'
    },
    {
      value: '100%',
      label: language === 'en' ? 'traceable handoff' : 'traceerbare overdracht'
    }
  ];

  const commandSteps = process.slice(0, 4).map((step, index) => ({
    title: language === 'en' ? step.enTitle : step.nlTitle,
    status:
      index === 2
        ? language === 'en'
          ? 'Human gate'
          : 'Menselijke controle'
        : language === 'en'
          ? 'Ready'
          : 'Gereed'
  }));

  const signalCards = [
    {
      label: language === 'en' ? 'Confidence' : 'Confidence',
      value: '92%',
      body: language === 'en' ? 'Low-confidence values stay visible for review.' : 'Lage confidence-waarden blijven zichtbaar voor controle.'
    },
    {
      label: language === 'en' ? 'Decision owner' : 'Besliseigenaar',
      value: language === 'en' ? 'Human' : 'Mens',
      body: humanDecision
    },
    {
      label: language === 'en' ? 'Evidence' : 'Bewijs',
      value: language === 'en' ? 'Logged' : 'Gelogd',
      body: evidence
    }
  ];

  const auditFeed = [
    language === 'en' ? 'Real user question captured' : 'Vraag van echte gebruiker vastgelegd',
    language === 'en' ? 'Source data checked against boundary' : 'Brondata gecontroleerd tegen datagrens',
    language === 'en' ? 'Human review required before sync' : 'Menselijke controle nodig voor sync'
  ];

  const comparisonCards = [
    {
      label: language === 'en' ? 'Before Zayvon' : 'Voor Zayvon',
      title: language === 'en' ? 'Work lived in fragments.' : 'Werk leefde in fragmenten.',
      body:
        language === 'en'
          ? 'Documents, messages, decisions, and system updates were separated, so teams could not see risk until late.'
          : 'Documenten, berichten, beslissingen en systeemupdates stonden los van elkaar, waardoor teams risico pas laat zagen.'
    },
    {
      label: language === 'en' ? 'With Zayvon' : 'Met Zayvon',
      title: language === 'en' ? 'The workflow becomes visible.' : 'De workflow wordt zichtbaar.',
      body:
        language === 'en'
          ? 'Each case shows the problem, the source, the AI signal, the human decision, and the system handoff in one place.'
          : 'Elke case toont het probleem, de bron, het AI-signaal, de menselijke beslissing en de systeemoverdracht op één plek.'
    }
  ];

  const trustSignals = [
    language === 'en' ? 'User problem before feature list' : 'Gebruikersprobleem voor featurelijst',
    language === 'en' ? 'Data boundary before automation' : 'Datagrens voor automatisering',
    language === 'en' ? 'Human decision before sync' : 'Menselijke beslissing voor sync',
    language === 'en' ? 'Audit trail before scale' : 'Audittrail voor schaal'
  ];

  return (
    <>
      <Head>
        <title>{title} - Zayvon</title>
        <meta name="description" content={subtitle} />
        <meta name="theme-color" content="#071a2d" />
      </Head>

      <main className="unified-public-page">
        <section className="unified-hero" aria-labelledby="unified-page-title">
          <div className="unified-hero-copy">
            <p className="unified-kicker">{domain}</p>
            <h1 id="unified-page-title">{title}</h1>
            <p className="unified-lead">{subtitle}</p>
            <div className="unified-tag-row" aria-label="Page tags">
              {tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="unified-hero-metrics" aria-label="Workflow impact">
              {impactStats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="unified-actions">
              <a className="unified-action primary" href={`mailto:${contactEmail}?subject=${mailSubject}`}>
                {language === 'en' ? 'Contact Zayvon' : 'Contact Zayvon'}
              </a>
              <a className="unified-action secondary" href="#how-it-works">
                {language === 'en' ? 'See how it works' : 'Bekijk hoe het werkt'}
              </a>
            </div>
          </div>

          <aside className="unified-command-board" aria-label="Zayvon workflow control room">
            <div className="unified-board-top">
              <img src="/images/zayvon-logo.svg" alt="" aria-hidden="true" />
              <div>
                <span>Zayvon Control Room</span>
                <strong>{domain}</strong>
              </div>
              <em>{language === 'en' ? 'Live blueprint' : 'Live blueprint'}</em>
            </div>

            <div className="unified-flow-line">
              {commandSteps.map((step, index) => (
                <div key={`${step.title}-${index}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{step.title}</strong>
                  <small>{step.status}</small>
                </div>
              ))}
            </div>

            <div className="unified-board-story">
              <div>
                <span>{language === 'en' ? 'Real problem' : 'Echt probleem'}</span>
                <p>{storyText}</p>
              </div>
              <div>
                <span>{language === 'en' ? 'Why this page exists' : 'Waarom deze pagina bestaat'}</span>
                <p>{whyText}</p>
              </div>
            </div>

            <div className="unified-signal-grid">
              {signalCards.map((card) => (
                <div key={card.label}>
                  <span>{card.label}</span>
                  <strong>{card.value}</strong>
                  <p>{card.body}</p>
                </div>
              ))}
            </div>

            <div className="unified-audit-feed">
              <p>{language === 'en' ? 'Audit stream' : 'Auditstream'}</p>
              {auditFeed.map((item, index) => (
                <div key={item}>
                  <span>{`0${index + 1}`}</span>
                  <strong>{item}</strong>
                </div>
              ))}
            </div>

            <a className="unified-board-contact" href={`mailto:${contactEmail}?subject=${mailSubject}`}>
              {contactEmail}
            </a>
          </aside>
        </section>

        <section className="unified-section unified-showcase" aria-label="Zayvon workflow transformation">
          <div className="unified-showcase-copy">
            <p className="unified-kicker">{language === 'en' ? 'Problem-led design' : 'Probleemgestuurd ontwerp'}</p>
            <h2>{language === 'en' ? 'The page shows the work, not just the tool.' : 'De pagina toont het werk, niet alleen de tool.'}</h2>
            <p>
              {language === 'en'
                ? 'Every Zayvon promotion page now explains the real user problem first, then shows the controlled path from messy input to accountable operation.'
                : 'Elke Zayvon-promotiepagina legt nu eerst het echte gebruikersprobleem uit en toont daarna het gecontroleerde pad van rommelige input naar verantwoordelijke operatie.'}
            </p>
            <div className="unified-trust-list" aria-label="Zayvon design principles">
              {trustSignals.map((signal) => (
                <span key={signal}>{signal}</span>
              ))}
            </div>
          </div>

          <div className="unified-comparison-grid">
            {comparisonCards.map((card) => (
              <article className="unified-comparison-card" key={card.label}>
                <p>{card.label}</p>
                <h3>{card.title}</h3>
                <span>{card.body}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="unified-section unified-split">
          <div className="unified-section-copy">
            <p className="unified-kicker">{language === 'en' ? 'Questions before tools' : 'Vragen voor tools'}</p>
            <h2>{language === 'en' ? 'Every workflow starts with people doing the work.' : 'Elke workflow start bij mensen die het werk doen.'}</h2>
            <p>
              {language === 'en'
                ? 'Zayvon only becomes useful when the real bottleneck, the risky handoff, and the human decision boundary are explicit.'
                : 'Zayvon wordt pas nuttig wanneer de echte bottleneck, de risicovolle overdracht en de menselijke beslissingsgrens expliciet zijn.'}
            </p>
          </div>
          <div className="unified-question-panel">
            {questions.map((question, index) => (
              <div className="unified-question" key={question}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{question}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="unified-section" id="how-it-works">
          <div className="unified-section-heading">
            <p className="unified-kicker">{language === 'en' ? 'How it works' : 'Hoe het werkt'}</p>
            <h2>{language === 'en' ? 'One controlled path from intake to operations.' : 'Een gecontroleerd pad van intake naar operatie.'}</h2>
          </div>
          <div className="unified-process-grid">
            {process.map((step, index) => (
              <article className="unified-process-card" key={`${step.enTitle}-${index}`}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{language === 'en' ? step.enTitle : step.nlTitle}</h3>
                <p>{language === 'en' ? step.enDesc : step.nlDesc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="unified-section unified-trust-section">
          <div className="unified-section-heading">
            <p className="unified-kicker">{language === 'en' ? 'Proof stack' : 'Bewijslaag'}</p>
            <h2>{language === 'en' ? 'Classy does not mean vague.' : 'Stijlvol betekent niet vaag.'}</h2>
          </div>
          <div className="unified-proof-stack">
            {trustSignals.map((signal, index) => (
              <div key={signal}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{signal}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="unified-section" id="operating-model">
          <div className="unified-section-heading">
            <p className="unified-kicker">{language === 'en' ? 'Operating model' : 'Operationeel model'}</p>
            <h2>{language === 'en' ? 'Designed for accountable automation.' : 'Ontworpen voor verantwoordelijke automatisering.'}</h2>
          </div>
          <div className="unified-card-grid">
            {operatingCards.map((card) => (
              <article className="unified-info-card" key={card.title}>
                <p>{card.label}</p>
                <h3>{card.title}</h3>
                <span>{card.body}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="unified-closing">
          <div>
            <p className="unified-kicker">{language === 'en' ? 'Next step' : 'Volgende stap'}</p>
            <h2>{language === 'en' ? 'Map the real workflow before building the tool.' : 'Map de echte workflow voordat je de tool bouwt.'}</h2>
            <p>
              {language === 'en'
                ? 'Send the current handoff, documents, systems, and review steps. Zayvon can turn them into a controlled workflow blueprint.'
                : 'Stuur de huidige overdracht, documenten, systemen en reviewstappen. Zayvon kan ze omzetten naar een gecontroleerde workflowblueprint.'}
            </p>
          </div>
          <a href={`mailto:${contactEmail}?subject=${mailSubject}`}>{contactEmail}</a>
        </section>
      </main>
    </>
  );
}

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>('en');
  const [showBugReport, setShowBugReport] = useState(false);

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('promo-language') : null;
    if (stored === 'en' || stored === 'nl') {
      setLanguage(stored);
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('nl')) {
      setLanguage('nl');
    }
  }, []);

  const story = useMemo(() => routeStories[router.pathname] || defaultStory, [router.pathname]);
  const process = useMemo(() => routeProcesses[router.pathname] || defaultProcess, [router.pathname]);
  const questionSet = useMemo(() => routeQuestions[router.pathname] || defaultQuestions, [router.pathname]);
  const showSharedPromoChrome = !router.pathname.startsWith('/api/') && !routesWithoutSharedPromoChrome.has(router.pathname);
  const isActive = (paths: string[]) => paths.includes(router.pathname);

  const applyLanguage = (next: Language) => {
    setLanguage(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('promo-language', next);
      window.dispatchEvent(new CustomEvent('promo-language-change', { detail: next }));
    }
  };

  return (
    <>
      {showSharedPromoChrome && (
        <>
          <nav className="promo-global-menu" aria-label="Global promo menu">
            <div className="promo-global-menu-inner">
              <a href="/" className="promo-menu-brand" aria-label="Zayvon home">
                <span className="promo-menu-brand-title">Zayvon</span>
                <span className="promo-menu-brand-subtitle">Systems Engineering Practice</span>
              </a>
              <div className="promo-menu-links">
                <div className="promo-menu-lang" role="group" aria-label="Language selection">
                  <button type="button" className={language === 'en' ? 'active' : ''} onClick={() => applyLanguage('en')}>EN</button>
                  <button type="button" className={language === 'nl' ? 'active' : ''} onClick={() => applyLanguage('nl')}>NL</button>
                </div>
                <a href="/story" className={isActive(['/story']) ? 'active' : ''}>Story</a>
                <a href="/use-cases" className={isActive(['/use-cases']) ? 'active' : ''}>Use Cases</a>
                <details className={`promo-nav-group ${isActive(['/architecture']) ? 'active' : ''}`}>
                  <summary>Platform</summary>
                  <div className="promo-nav-dropdown">
                    <a href="/#sovereignty">EU Sovereign</a>
                    <a href="/#capabilities">Capabilities</a>
                    <a href="/#case-studies">Case Studies</a>
                    <a href="/architecture">Architecture</a>
                    <a href="/#engagement">Pricing</a>
                  </div>
                </details>
                <details className={`promo-nav-group ${isActive(['/medicines', '/medical-documents', '/patient-integration']) ? 'active' : ''}`}>
                  <summary>Health</summary>
                  <div className="promo-nav-dropdown">
                    <a href="/medicines">Medicines</a>
                    <a href="/medical-documents">Health Promo</a>
                    <a href="/patient-integration">Health Integration</a>
                  </div>
                </details>
                <details className={`promo-nav-group ${isActive(['/extraction-studio']) ? 'active' : ''}`}>
                  <summary>Extraction</summary>
                  <div className="promo-nav-dropdown">
                    <a href="/extraction-studio">Extraction Studio</a>
                    <a href="/technical-docs">Technical Docs</a>
                  </div>
                </details>
                <details className={`promo-nav-group ${isActive(['/cargo-assistant', '/cargo-driver', '/cargo-loading']) ? 'active' : ''}`}>
                  <summary>Cargo</summary>
                  <div className="promo-nav-dropdown">
                    <a href="/cargo-assistant">Cargo Assistant</a>
                    <a href="/cargo-driver">Cargo Driver</a>
                    <a href="/cargo-loading">Cargo Loading</a>
                  </div>
                </details>
                <a href="mailto:info@synergytechhub.com" className="promo-menu-contact">info@synergytechhub.com</a>
                <button type="button" className="promo-menu-report" onClick={() => setShowBugReport(true)}>Report Issue</button>
              </div>
            </div>
          </nav>
          {showBugReport && <BugReport onClose={() => setShowBugReport(false)} />}
        </>
      )}

      <div className={showSharedPromoChrome ? 'promo-page-body' : undefined}>
        {showSharedPromoChrome ? (
          <UnifiedPromoPage
            language={language}
            pathname={router.pathname}
            story={story}
            process={process}
            questionSet={questionSet}
          />
        ) : (
          <Component {...pageProps} />
        )}
      </div>

      <style jsx global>{`
        :root {
          --promo-ink: #102033;
          --promo-muted: #5b6775;
          --promo-bg: #ffffff;
          --promo-panel: #ffffff;
          --promo-border: #d7dde4;
          --promo-blue: #071a2d;
          --promo-blue-2: #0f2a44;
          --promo-blue-3: #153b5c;
          --promo-blue-soft: #e8f0f7;
          --promo-blue-line: #244762;
          --promo-teal: #071a2d;
          --promo-orange: #f97316;
          --promo-orange-dark: #c2410c;
          --promo-orange-soft: #fff7ed;
          --promo-rust: #a33a2a;
          --promo-gold: #b8860b;
        }

        body {
          background: let(--promo-bg);
          color: let(--promo-ink);
          font-family: 'Inter', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
          letter-spacing: 0;
        }

        html,
        body,
        #__next {
          width: 100%;
          max-width: 100%;
          overflow-x: hidden;
        }

        .promo-unified-banner {
          position: relative;
          z-index: 160;
          background: #fffaf4;
          border-bottom: 1px solid #f1d7bf;
          color: let(--promo-ink);
        }

        .promo-unified-inner {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0.78rem 1.25rem;
          display: grid;
          grid-template-columns: 230px minmax(0, 1fr) minmax(260px, 0.95fr);
          gap: 1rem;
          align-items: center;
        }

        .brand-block {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          min-width: 0;
        }

        .zayvon-logo {
          width: 42px;
          height: 42px;
          border-radius: 6px;
          background: #ffffff;
          padding: 5px;
          border: 1px solid #fed7aa;
          flex: 0 0 auto;
        }

        .brand-title,
        .brand-subtitle,
        .story-label,
        .story-text,
        .story-why {
          margin: 0;
          letter-spacing: 0;
        }

        .brand-title {
          font-weight: 700;
          font-size: 0.95rem;
          line-height: 1.2;
          color: let(--promo-ink);
        }

        .brand-subtitle {
          color: let(--promo-muted);
          font-size: 0.76rem;
          line-height: 1.25;
        }

        .story-label {
          color: let(--promo-orange-dark);
          font-size: 0.72rem;
          font-weight: 700;
          margin-bottom: 0.2rem;
        }

        .story-text {
          color: let(--promo-ink);
          font-size: 0.9rem;
          line-height: 1.35;
          margin-bottom: 0.18rem;
        }

        .story-why {
          color: let(--promo-muted);
          font-size: 0.8rem;
          line-height: 1.35;
        }

        .questions-block {
          background: #ffffff;
          border: 1px solid #f1d7bf;
          border-radius: 8px;
          padding: 0.62rem 0.75rem;
        }

        .questions-label {
          color: let(--promo-orange-dark);
          font-size: 0.72rem;
          font-weight: 800;
          margin: 0 0 0.38rem;
          letter-spacing: 0;
        }

        .questions-block ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: 0.32rem;
        }

        .questions-block li {
          color: let(--promo-muted);
          font-size: 0.78rem;
          line-height: 1.32;
          padding-left: 0.72rem;
          position: relative;
        }

        .questions-block li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.48rem;
          width: 0.34rem;
          height: 0.34rem;
          border-radius: 2px;
          background: let(--promo-orange);
        }

        .controls-block {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          align-items: flex-end;
        }

        .lang-toggle {
          display: inline-flex;
          border: 1px solid #fed7aa;
          border-radius: 6px;
          overflow: hidden;
          background: #ffffff;
        }

        .lang-toggle button {
          border: 0;
          background: transparent;
          color: let(--promo-orange-dark);
          padding: 0.32rem 0.68rem;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          letter-spacing: 0;
        }

        .lang-toggle button.active {
          background: let(--promo-orange);
          color: #ffffff;
        }

        .quick-links {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .quick-links a {
          color: let(--promo-orange-dark);
          font-size: 0.74rem;
          font-weight: 700;
          background: #ffffff;
          border: 1px solid #fed7aa;
          border-radius: 6px;
          padding: 0.22rem 0.52rem;
        }

        .quick-links a:hover {
          background: let(--promo-orange-soft);
        }

        .promo-global-menu {
          position: sticky;
          top: 0;
          z-index: 240;
          background: rgba(7, 26, 45, 0.97);
          border-bottom: 1px solid rgba(249, 115, 22, 0.32);
          box-shadow: 0 12px 28px rgba(7, 26, 45, 0.18);
          backdrop-filter: blur(16px);
        }

        .promo-global-menu-inner {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0.55rem 1.25rem;
          display: flex;
          gap: 0.75rem;
          flex-wrap: nowrap;
          align-items: center;
        }

        .promo-menu-brand {
          flex: 0 0 auto;
          display: inline-flex !important;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          min-width: 150px;
          border: 0 !important;
          background: transparent !important;
          padding: 0 !important;
          text-decoration: none;
          box-shadow: none !important;
        }

        .promo-menu-brand-title {
          color: #ffffff;
          font-size: 1.02rem;
          font-weight: 900;
          line-height: 1.05;
        }

        .promo-menu-brand-subtitle {
          color: #fed7aa;
          font-size: 0.68rem;
          font-weight: 700;
          line-height: 1.15;
          white-space: nowrap;
        }

        .promo-menu-links {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          flex: 1 1 auto;
          min-width: 0;
          justify-content: flex-end;
          overflow: visible;
          scrollbar-width: thin;
          padding-bottom: 0.05rem;
        }

        .promo-global-menu a:not(.promo-menu-brand),
        .promo-menu-report,
        .promo-menu-contact,
        .promo-nav-group summary,
        .promo-menu-lang button {
          color: #dbe7f3;
          font-size: 0.78rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.06);
          padding: 0.28rem 0.55rem;
          border-radius: 6px;
          letter-spacing: 0;
          white-space: nowrap;
        }

        .promo-nav-group {
          position: relative;
          flex: 0 0 auto;
        }

        .promo-nav-group summary {
          list-style: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.34rem;
          user-select: none;
        }

        .promo-nav-group summary::-webkit-details-marker {
          display: none;
        }

        .promo-nav-group summary::after {
          content: '';
          width: 0.42rem;
          height: 0.42rem;
          border-right: 2px solid currentColor;
          border-bottom: 2px solid currentColor;
          transform: rotate(45deg) translateY(-1px);
          transition: transform 0.16s ease;
          opacity: 0.8;
        }

        .promo-nav-group[open] summary::after,
        .promo-nav-group:hover summary::after {
          transform: rotate(225deg) translateY(-1px);
        }

        .promo-nav-dropdown {
          position: absolute;
          top: calc(100% + 0.55rem);
          left: 0;
          z-index: 280;
          min-width: 220px;
          display: grid;
          gap: 0.34rem;
          padding: 0.52rem;
          background: #ffffff;
          border: 1px solid rgba(249, 115, 22, 0.35);
          border-radius: 8px;
          box-shadow: 0 18px 36px rgba(7, 26, 45, 0.22);
          opacity: 0;
          pointer-events: none;
          transform: translateY(-4px);
          transition: opacity 0.16s ease, transform 0.16s ease;
        }

        .promo-nav-group[open] .promo-nav-dropdown,
        .promo-nav-group:hover .promo-nav-dropdown,
        .promo-nav-group:focus-within .promo-nav-dropdown {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
        }

        .promo-nav-dropdown a {
          display: flex !important;
          width: 100%;
          border-color: transparent !important;
          background: transparent !important;
          color: let(--promo-blue) !important;
          padding: 0.45rem 0.55rem !important;
        }

        .promo-nav-dropdown a:hover {
          background: let(--promo-orange-soft) !important;
          border-color: #fed7aa !important;
          color: let(--promo-orange-dark) !important;
        }

        .promo-global-menu a.active,
        .promo-nav-group.active summary {
          border-color: rgba(249, 115, 22, 0.9) !important;
          background: let(--promo-orange) !important;
          color: #ffffff !important;
        }

        .promo-menu-lang {
          display: inline-flex;
          flex: 0 0 auto;
          border: 1px solid rgba(249, 115, 22, 0.58);
          border-radius: 6px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.06);
        }

        .promo-menu-lang button {
          border: 0;
          border-radius: 0;
          cursor: pointer;
        }

        .promo-menu-lang button.active {
          background: let(--promo-orange);
          color: #ffffff;
        }

        .promo-menu-report {
          cursor: pointer;
          color: #ffffff;
          background: let(--promo-orange);
          border-color: let(--promo-orange);
        }

        .promo-menu-contact {
          color: #fed7aa !important;
          border-color: rgba(249, 115, 22, 0.58) !important;
          background: rgba(249, 115, 22, 0.12) !important;
          text-decoration: none !important;
        }

        .promo-global-menu a:not(.promo-menu-brand):hover,
        .promo-nav-group summary:hover,
        .promo-menu-lang button:hover {
          background: rgba(249, 115, 22, 0.18);
          border-color: rgba(249, 115, 22, 0.7);
          color: #ffffff;
        }

        .promo-menu-report:hover {
          background: let(--promo-orange-dark);
          border-color: let(--promo-orange-dark);
          color: #ffffff;
        }

        .promo-mail-note {
          background: #ffffff;
          border-bottom: 1px solid #f1d7bf;
          color: let(--promo-muted);
          font-size: 0.9rem;
          font-weight: 500;
          padding: 0.55rem 1rem;
          text-align: center;
        }

        .promo-mail-note a {
          color: let(--promo-orange-dark);
          text-decoration: underline;
          font-weight: 700;
        }

        .promo-process-strip {
          background: #ffffff;
          border-bottom: 1px solid let(--promo-border);
          padding: 0.95rem 1.25rem 1.1rem;
        }

        .promo-process-inner {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
        }

        .promo-process-label {
          color: let(--promo-orange-dark);
          font-size: 0.78rem;
          font-weight: 800;
          margin: 0 0 0.55rem;
          letter-spacing: 0;
        }

        .promo-process-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.65rem;
        }

        .promo-process-card {
          border: 1px solid let(--promo-border);
          background: #fbfcfb;
          border-radius: 8px;
          padding: 0.72rem 0.8rem;
        }

        .promo-process-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1.7rem;
          height: 1.7rem;
          border-radius: 6px;
          background: let(--promo-orange);
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 800;
          margin-bottom: 0.4rem;
        }

        .promo-process-card h3 {
          color: let(--promo-ink);
          font-size: 0.88rem;
          line-height: 1.2;
          margin: 0 0 0.22rem;
          letter-spacing: 0;
        }

        .promo-process-card p {
          color: let(--promo-muted);
          font-size: 0.79rem;
          line-height: 1.35;
          margin: 0;
        }

        .workflow-container,
        .studio-page,
        .page {
          background: let(--promo-bg) !important;
          color: let(--promo-ink) !important;
        }

        .workflow-container .nav-top,
        .studio-page .topbar,
        .page > .nav,
        .container > .navbar,
        #__next > header.hero .nav {
          display: none !important;
        }

        .workflow-container .hero-workflow,
        .studio-page .hero,
        .page .hero,
        #__next > header.hero {
          background: #fffaf4 !important;
          border: 1px solid #f1d7bf !important;
          border-radius: 8px !important;
          box-shadow: 0 18px 38px rgba(194, 65, 12, 0.08) !important;
          color: let(--promo-ink) !important;
        }

        .workflow-container .hero-workflow h1,
        .studio-page .hero h1,
        .page .hero h1,
        #__next > header.hero h1,
        .workflow-container .workflow-section h2,
        .studio-page .section h2,
        .page .section h2,
        .page .cta h2,
        #__next > section.section h2 {
          color: let(--promo-ink) !important;
          background: none !important;
          -webkit-text-fill-color: currentColor !important;
          letter-spacing: 0 !important;
        }

        .workflow-container .hero-workflow p,
        .studio-page .hero p,
        .page .hero p,
        #__next > header.hero p,
        .workflow-container .workflow-section p,
        .studio-page .section p,
        .page .section p,
        .page .cta p,
        #__next > section.section p {
          color: let(--promo-muted) !important;
        }

        .workflow-container .solution-section,
        .workflow-container .cta-section,
        .workflow-container .challenge-card,
        .workflow-container .metric-card,
        .workflow-container .roi-box,
        .workflow-container .step-accordion,
        .studio-page .section,
        .studio-page .final-cta,
        .studio-page .feature-card,
        .page .section,
        .page .cta,
        .page article,
        #__next > section.section,
        #__next > section.section-dark,
        #__next .problem-card,
        #__next .feature-card,
        #__next .demo-card {
          background: #ffffff !important;
          border: 1px solid let(--promo-border) !important;
          border-radius: 8px !important;
          box-shadow: 0 14px 28px rgba(23, 32, 38, 0.06) !important;
          color: let(--promo-ink) !important;
          backdrop-filter: none !important;
        }

        .workflow-container .challenge-card,
        .workflow-container .metric-card,
        .workflow-container .roi-box,
        .workflow-container .step-accordion,
        .studio-page .feature-card,
        .page article,
        #__next .problem-card,
        #__next .feature-card,
        #__next .demo-card {
          border-left: 4px solid let(--promo-orange) !important;
        }

        .workflow-container .step-number,
        .workflow-container .stat strong,
        .studio-page .step-number,
        .page .hero-eyebrow,
        #__next .section-eyebrow {
          color: let(--promo-orange-dark) !important;
        }

        .workflow-container .step-number {
          background: let(--promo-orange) !important;
          color: #ffffff !important;
          border-radius: 6px !important;
        }

        .workflow-container .flow-arrow {
          color: let(--promo-orange) !important;
        }

        .hero-cta,
        .cta-buttons,
        .cta-simple,
        .nav-links,
        .page .hero-actions,
        .studio-page .hero-actions,
        .workflow-container .hero-actions,
        .workflow-container .cta-actions,
        #__next > header.hero .hero-cta {
          display: flex !important;
          flex-wrap: wrap !important;
          gap: 0.85rem !important;
          align-items: center !important;
        }

        .btn:not([href^='mailto']),
        .btn-primary:not([href^='mailto']),
        .btn-pilot:not([href^='mailto']),
        .cta-button:not([href^='mailto']),
        .report-btn,
        .copy-btn,
        .submit-button,
        .nav-cta:not([href^='mailto']),
        button.cta-button,
        button.btn,
        .workflow-container .btn-primary,
        .studio-page .btn-primary,
        .page .btn-primary {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 0.48rem !important;
          margin: 0.15rem 0.15rem 0.15rem 0 !important;
          background: let(--promo-orange) !important;
          border: 2px solid let(--promo-orange) !important;
          color: #ffffff !important;
          border-radius: 8px !important;
          box-shadow: 0 12px 24px rgba(249, 115, 22, 0.18) !important;
        }

        .btn:not([href^='mailto']):hover,
        .btn-primary:not([href^='mailto']):hover,
        .btn-pilot:not([href^='mailto']):hover,
        .cta-button:not([href^='mailto']):hover,
        .report-btn:hover,
        .copy-btn:hover,
        .submit-button:hover,
        .nav-cta:not([href^='mailto']):hover,
        button.cta-button:hover,
        button.btn:hover {
          background: let(--promo-orange-dark) !important;
          border-color: let(--promo-orange-dark) !important;
          color: #ffffff !important;
          transform: translateY(-1px) !important;
        }

        .btn-secondary:not([href^='mailto']),
        .btn-white:not([href^='mailto']),
        .btn-outline-white:not([href^='mailto']),
        .btn-ghost:not([href^='mailto']),
        .btn-ghost-white:not([href^='mailto']),
        .cta-button-secondary:not([href^='mailto']),
        .secondary:not([href^='mailto']),
        .cancel-button {
          background: #ffffff !important;
          border: 2px solid let(--promo-blue) !important;
          color: let(--promo-blue) !important;
          box-shadow: none !important;
        }

        .btn-secondary:not([href^='mailto']):hover,
        .btn-white:not([href^='mailto']):hover,
        .btn-outline-white:not([href^='mailto']):hover,
        .btn-ghost:not([href^='mailto']):hover,
        .btn-ghost-white:not([href^='mailto']):hover,
        .cta-button-secondary:not([href^='mailto']):hover,
        .secondary:not([href^='mailto']):hover,
        .cancel-button:hover {
          background: let(--promo-blue) !important;
          border-color: let(--promo-blue) !important;
          color: #ffffff !important;
        }

        .logo-icon,
        .problem-icon,
        .chaos-icon,
        .activity-icon,
        .customer-icon,
        .phone-icon,
        .sov-icon,
        .integration-icon,
        .api-icon,
        .auth-icon,
        .cta-card-icon,
        .success-icon,
        .play-btn,
        [class*='-icon'] {
          color: let(--promo-orange-dark) !important;
          border-color: #fed7aa !important;
        }

        .problem-icon,
        .chaos-icon,
        .activity-icon,
        .customer-icon,
        .phone-icon,
        .sov-icon,
        .integration-icon,
        .api-icon,
        .auth-icon,
        .cta-card-icon,
        .play-btn {
          background: let(--promo-orange-soft) !important;
        }

        .flow-step,
        .metric-card,
        .roi-box.summary,
        .screenshot-card img {
          border-color: let(--promo-orange) !important;
        }

        .big-number,
        .highlight,
        .roi-total,
        .stat strong {
          color: let(--promo-orange-dark) !important;
        }

        .progress-fill,
        .balance-fill,
        .map-dot,
        .pallet-cell.filled {
          background: linear-gradient(90deg, let(--promo-orange), let(--promo-orange-dark)) !important;
          box-shadow: 0 0 14px rgba(249, 115, 22, 0.25) !important;
        }

        svg [stroke='#10b981'],
        svg [stroke='#059669'],
        svg [stroke='#047857'],
        svg [stroke='#0f766e'],
        svg [stroke='#16a34a'],
        svg [stroke='#22c55e'],
        svg [stroke='#0ea5e9'],
        svg [stroke='#0284c7'] {
          stroke: let(--promo-orange) !important;
        }

        svg [fill='#10b981'],
        svg [fill='#059669'],
        svg [fill='#047857'],
        svg [fill='#0f766e'],
        svg [fill='#16a34a'],
        svg [fill='#22c55e'],
        svg [fill='#0ea5e9'],
        svg [fill='#0284c7'] {
          fill: let(--promo-orange) !important;
        }

        svg [stroke='#3b82f6'],
        svg [stroke='#2563eb'],
        svg [stroke='#1d4ed8'],
        svg [stroke='#1e40af'],
        svg [stroke='#1e3a8a'] {
          stroke: let(--promo-blue) !important;
        }

        svg [fill='#3b82f6'],
        svg [fill='#2563eb'],
        svg [fill='#1d4ed8'],
        svg [fill='#1e40af'],
        svg [fill='#1e3a8a'] {
          fill: let(--promo-blue) !important;
        }

        svg stop[stop-color='#10b981'],
        svg stop[stop-color='#059669'],
        svg stop[stop-color='#047857'],
        svg stop[stop-color='#0f766e'],
        svg stop[stop-color='#16a34a'],
        svg stop[stop-color='#22c55e'],
        svg stop[stop-color='#0ea5e9'],
        svg stop[stop-color='#0284c7'] {
          stop-color: let(--promo-orange) !important;
        }

        svg stop[stop-color='#3b82f6'],
        svg stop[stop-color='#2563eb'],
        svg stop[stop-color='#1d4ed8'],
        svg stop[stop-color='#1e40af'],
        svg stop[stop-color='#1e3a8a'] {
          stop-color: let(--promo-blue) !important;
        }

        a[href^='mailto:'].btn,
        a[href^='mailto:'].cta-link,
        a[href^='mailto:'].cta-email-btn,
        a[href^='mailto:'].nav-cta,
        .workflow-container a[href^='mailto:'],
        .studio-page a[href^='mailto:'],
        .page a[href^='mailto:'],
        #__next > header.hero a[href^='mailto:'],
        #__next > section a[href^='mailto:'] {
          background: transparent !important;
          border: 0 !important;
          box-shadow: none !important;
          color: let(--promo-orange-dark) !important;
          display: inline !important;
          font-weight: 900 !important;
          min-height: 0 !important;
          padding: 0 !important;
          text-decoration: underline !important;
          transform: none !important;
        }

        .promo-page-body {
          background: #ffffff !important;
          color: let(--promo-ink) !important;
        }

        .promo-page-body .container,
        .promo-page-body .workflow-container,
        .promo-page-body .studio-page,
        .promo-page-body .page {
          background: #ffffff !important;
          background-image: none !important;
          color: let(--promo-ink) !important;
          font-family: 'Inter', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif !important;
          letter-spacing: 0 !important;
          min-height: auto !important;
        }

        .promo-page-body .container::before,
        .promo-page-body .container::after,
        .promo-page-body .hero::before,
        .promo-page-body .hero::after,
        .promo-page-body .section::before,
        .promo-page-body .section::after,
        .promo-page-body [class*='gradient']::before,
        .promo-page-body [class*='gradient']::after {
          content: none !important;
          display: none !important;
        }

        .promo-page-body .navbar,
        .promo-page-body .nav-top,
        .promo-page-body .topbar,
        .promo-page-body .page > .nav {
          display: none !important;
        }

        .promo-page-body header.hero,
        .promo-page-body .hero,
        .promo-page-body .hero-workflow {
          background: #fffaf4 !important;
          background-image: none !important;
          border: 1px solid #f1d7bf !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          color: let(--promo-ink) !important;
          margin: 0 !important;
          min-height: auto !important;
          padding: clamp(2.6rem, 6vw, 5.2rem) max(1rem, calc((100vw - 1280px) / 2 + 1.25rem)) !important;
          text-align: left !important;
        }

        .promo-page-body .hero-content,
        .promo-page-body .section-content,
        .promo-page-body .footer-content,
        .promo-page-body .container > section,
        .promo-page-body .container > footer {
          max-width: 1280px !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }

        .promo-page-body section,
        .promo-page-body .section,
        .promo-page-body .section-dark,
        .promo-page-body .section-accent,
        .promo-page-body .problem-section,
        .promo-page-body .approach-section,
        .promo-page-body .capabilities-section,
        .promo-page-body .case-studies-section,
        .promo-page-body .sovereignty-section,
        .promo-page-body .pricing-section,
        .promo-page-body .security-section,
        .promo-page-body .about-section,
        .promo-page-body .overview-section,
        .promo-page-body .deployment-section,
        .promo-page-body .storage-section,
        .promo-page-body .mini-websites-section,
        .promo-page-body .four-eyes-section,
        .promo-page-body .stack-section,
        .promo-page-body .compliance-section,
        .promo-page-body .studio-callout,
        .promo-page-body .api-section,
        .promo-page-body .auth-section,
        .promo-page-body .start-section,
        .promo-page-body .why-me,
        .promo-page-body .services,
        .promo-page-body .case-study,
        .promo-page-body .pricing,
        .promo-page-body .contact-cta,
        .promo-page-body footer,
        .promo-page-body .footer {
          background: #ffffff !important;
          background-image: none !important;
          border: 0 !important;
          border-bottom: 1px solid #eef1ee !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          color: let(--promo-ink) !important;
          margin: 0 !important;
          padding: clamp(2.2rem, 5vw, 4.4rem) max(1rem, calc((100vw - 1280px) / 2 + 1.25rem)) !important;
          text-align: left !important;
        }

        .promo-page-body .cta-section,
        .promo-page-body .cta,
        .promo-page-body .final-cta,
        .promo-page-body .extraction-spotlight-section,
        .promo-page-body .pilot-card {
          background: #fffaf4 !important;
          background-image: none !important;
          border: 1px solid #f1d7bf !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          color: let(--promo-ink) !important;
        }

        .promo-page-body h1,
        .promo-page-body h2,
        .promo-page-body h3,
        .promo-page-body h4,
        .promo-page-body .section-title,
        .promo-page-body .logo-title,
        .promo-page-body .footer-logo-title,
        .promo-page-body .price {
          background: none !important;
          color: let(--promo-blue) !important;
          -webkit-text-fill-color: currentColor !important;
          letter-spacing: 0 !important;
          text-shadow: none !important;
        }

        .promo-page-body p,
        .promo-page-body li,
        .promo-page-body .section-intro,
        .promo-page-body .section-subtitle,
        .promo-page-body .hero-subtitle,
        .promo-page-body .hero-description,
        .promo-page-body .hero-sub,
        .promo-page-body .hero-lead,
        .promo-page-body .footer-copy,
        .promo-page-body .footer-info {
          color: let(--promo-muted) !important;
          letter-spacing: 0 !important;
          text-shadow: none !important;
        }

        .promo-page-body a:not([href^='mailto']),
        .promo-page-body .footer a {
          color: let(--promo-blue) !important;
          text-decoration-color: rgba(249, 115, 22, 0.45) !important;
        }

        .promo-page-body .problem-card,
        .promo-page-body .feature-card,
        .promo-page-body .demo-card,
        .promo-page-body .capability-item,
        .promo-page-body .security-item,
        .promo-page-body .sovereignty-card,
        .promo-page-body .pricing-card,
        .promo-page-body .services-card,
        .promo-page-body .cta-card,
        .promo-page-body .metric-card,
        .promo-page-body .roi-box,
        .promo-page-body .step,
        .promo-page-body .step-accordion,
        .promo-page-body .flow-step,
        .promo-page-body .case-block,
        .promo-page-body .integration-card,
        .promo-page-body .api-card,
        .promo-page-body .use-case-card,
        .promo-page-body .auth-card,
        .promo-page-body .story-section,
        .promo-page-body .proof-card,
        .promo-page-body .challenge-card,
        .promo-page-body .outcome-card,
        .promo-page-body .dashboard-card,
        .promo-page-body .phone-screen,
        .promo-page-body .testimonial-card,
        .promo-page-body .customer-card {
          background: #ffffff !important;
          background-image: none !important;
          border: 1px solid let(--promo-border) !important;
          border-left: 4px solid let(--promo-orange) !important;
          border-radius: 8px !important;
          box-shadow: 0 12px 26px rgba(23, 32, 38, 0.06) !important;
          color: let(--promo-ink) !important;
          overflow: hidden !important;
          text-shadow: none !important;
        }

        .promo-page-body .problem-card:hover,
        .promo-page-body .feature-card:hover,
        .promo-page-body .capability-item:hover,
        .promo-page-body .pricing-card:hover,
        .promo-page-body .cta-card:hover,
        .promo-page-body .step:hover,
        .promo-page-body .case-study:hover,
        .promo-page-body .story-section:hover {
          background: #ffffff !important;
          border-color: #fed7aa !important;
          border-left-color: let(--promo-orange) !important;
          box-shadow: 0 16px 32px rgba(249, 115, 22, 0.12) !important;
          transform: translateY(-1px) !important;
        }

        .promo-page-body .badge,
        .promo-page-body .pilot-badge,
        .promo-page-body .hero-eyebrow,
        .promo-page-body .eyebrow,
        .promo-page-body .tag,
        .promo-page-body .step-number,
        .promo-page-body .card-index,
        .promo-page-body .cta-time {
          background: let(--promo-orange-soft) !important;
          border: 1px solid #fed7aa !important;
          border-radius: 6px !important;
          color: let(--promo-orange-dark) !important;
          -webkit-text-fill-color: currentColor !important;
          box-shadow: none !important;
        }

        .promo-page-body .step-number,
        .promo-page-body .card-index {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          min-width: 2rem !important;
          min-height: 2rem !important;
        }

        .promo-page-body [class*='icon'],
        .promo-page-body .sov-icon,
        .promo-page-body .integration-icon,
        .promo-page-body .api-icon,
        .promo-page-body .auth-icon,
        .promo-page-body .problem-icon,
        .promo-page-body .chaos-icon,
        .promo-page-body .customer-icon,
        .promo-page-body .activity-icon,
        .promo-page-body .success-icon,
        .promo-page-body .play-btn {
          color: let(--promo-orange-dark) !important;
          text-shadow: none !important;
        }

        .promo-page-body .btn span,
        .promo-page-body button span,
        .promo-page-body .cta-button span {
          color: inherit !important;
        }

        .promo-page-body img,
        .promo-page-body video,
        .promo-page-body canvas,
        .promo-page-body svg {
          max-width: 100% !important;
        }

        /* Final public skin: classier dark-blue Zayvon system across legacy pages. */
        .promo-global-menu {
          background: linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 100%) !important;
          border-bottom: 2px solid let(--promo-orange) !important;
          box-shadow: 0 16px 34px rgba(7, 26, 45, 0.22) !important;
        }

        .promo-menu-brand-title {
          color: #ffffff !important;
        }

        .promo-menu-brand-subtitle {
          color: #fed7aa !important;
        }

        .promo-global-menu a:not(.promo-menu-brand),
        .promo-nav-group summary,
        .promo-menu-contact,
        .promo-menu-lang button {
          background: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(255, 255, 255, 0.16) !important;
          color: #eff6ff !important;
        }

        .promo-global-menu a:not(.promo-menu-brand):hover,
        .promo-nav-group summary:hover,
        .promo-menu-lang button:hover {
          background: rgba(255, 255, 255, 0.16) !important;
          border-color: rgba(249, 115, 22, 0.75) !important;
          color: #ffffff !important;
        }

        .promo-menu-lang {
          background: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(255, 255, 255, 0.16) !important;
        }

        .promo-menu-lang button.active,
        .promo-global-menu a.active,
        .promo-nav-group.active summary,
        .promo-menu-report {
          background: let(--promo-orange) !important;
          border-color: let(--promo-orange) !important;
          color: #ffffff !important;
        }

        .promo-menu-contact {
          color: #fed7aa !important;
          border-color: rgba(254, 215, 170, 0.4) !important;
        }

        .promo-nav-dropdown {
          background: #ffffff !important;
          border: 1px solid rgba(249, 115, 22, 0.38) !important;
          box-shadow: 0 22px 44px rgba(7, 26, 45, 0.28) !important;
        }

        .promo-global-menu .promo-nav-dropdown a {
          background: transparent !important;
          border-color: transparent !important;
          color: let(--promo-blue) !important;
        }

        .promo-global-menu .promo-nav-dropdown a:hover {
          background: let(--promo-orange-soft) !important;
          border-color: #fed7aa !important;
          color: let(--promo-orange-dark) !important;
        }

        .promo-unified-banner {
          background: linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 62%, let(--promo-blue-3) 100%) !important;
          border-bottom: 1px solid rgba(249, 115, 22, 0.5) !important;
          color: #ffffff !important;
        }

        .brand-block,
        .questions-block {
          background: rgba(255, 255, 255, 0.94) !important;
          border: 1px solid rgba(254, 215, 170, 0.9) !important;
          box-shadow: 0 14px 28px rgba(7, 26, 45, 0.18) !important;
        }

        .story-label,
        .questions-label {
          color: #fed7aa !important;
        }

        .questions-block .questions-label {
          color: let(--promo-orange-dark) !important;
        }

        .story-text {
          color: #ffffff !important;
        }

        .story-why {
          color: #dbe7f3 !important;
        }

        .story-why strong {
          color: #fed7aa !important;
        }

        .promo-mail-note {
          background: let(--promo-blue) !important;
          border-bottom: 1px solid rgba(249, 115, 22, 0.5) !important;
          color: #dbe7f3 !important;
        }

        .promo-mail-note a {
          color: #fed7aa !important;
        }

        .promo-process-strip {
          background: #ffffff !important;
          border-bottom: 1px solid #d7dde4 !important;
        }

        .promo-process-label {
          color: let(--promo-blue) !important;
        }

        .promo-process-card {
          background: linear-gradient(145deg, let(--promo-blue) 0%, let(--promo-blue-2) 100%) !important;
          border-color: rgba(249, 115, 22, 0.36) !important;
          box-shadow: 0 14px 30px rgba(7, 26, 45, 0.16) !important;
        }

        .promo-process-card h3 {
          color: #ffffff !important;
        }

        .promo-process-card p {
          color: #dbe7f3 !important;
        }

        .promo-page-body {
          background: #ffffff !important;
        }

        .promo-page-body header.hero,
        .promo-page-body .hero,
        .promo-page-body .hero-workflow,
        .promo-page-body [class*='legalHeader'] {
          background: linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 62%, let(--promo-blue-3) 100%) !important;
          background-image: linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 62%, let(--promo-blue-3) 100%) !important;
          border: 0 !important;
          border-bottom: 4px solid let(--promo-orange) !important;
          color: #ffffff !important;
          box-shadow: 0 18px 38px rgba(7, 26, 45, 0.18) !important;
        }

        .promo-page-body header.hero h1,
        .promo-page-body .hero h1,
        .promo-page-body .hero-workflow h1,
        .promo-page-body [class*='legalHeader'] h1,
        .promo-page-body .section-accent h2,
        .promo-page-body .section-dark h2,
        .promo-page-body .cta-section h2,
        .promo-page-body .cta h2,
        .promo-page-body .final-cta h2,
        .promo-page-body .extraction-spotlight-section h2,
        .promo-page-body .pilot-card h2,
        .promo-page-body .pilot-card h3 {
          color: #ffffff !important;
          -webkit-text-fill-color: currentColor !important;
        }

        .promo-page-body header.hero p,
        .promo-page-body .hero p,
        .promo-page-body .hero-workflow p,
        .promo-page-body [class*='legalHeader'] p,
        .promo-page-body .section-accent p,
        .promo-page-body .section-dark p,
        .promo-page-body .cta-section p,
        .promo-page-body .cta p,
        .promo-page-body .final-cta p,
        .promo-page-body .extraction-spotlight-section p,
        .promo-page-body .pilot-card p,
        .promo-page-body .pilot-card li {
          color: #dbe7f3 !important;
        }

        .promo-page-body .section-dark,
        .promo-page-body .section-accent,
        .promo-page-body .cta-section,
        .promo-page-body .cta,
        .promo-page-body .final-cta,
        .promo-page-body .extraction-spotlight-section,
        .promo-page-body .pilot-card,
        .promo-page-body [class*='acceptance'] {
          background: linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 100%) !important;
          background-image: linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 100%) !important;
          border: 0 !important;
          border-top: 4px solid let(--promo-orange) !important;
          color: #ffffff !important;
          box-shadow: 0 14px 34px rgba(7, 26, 45, 0.16) !important;
        }

        .promo-page-body section,
        .promo-page-body .section,
        .promo-page-body .problem-section,
        .promo-page-body .approach-section,
        .promo-page-body .capabilities-section,
        .promo-page-body .case-studies-section,
        .promo-page-body .sovereignty-section,
        .promo-page-body .pricing-section,
        .promo-page-body .security-section,
        .promo-page-body .about-section,
        .promo-page-body .overview-section,
        .promo-page-body .deployment-section,
        .promo-page-body .storage-section,
        .promo-page-body .mini-websites-section,
        .promo-page-body .four-eyes-section,
        .promo-page-body .stack-section,
        .promo-page-body .compliance-section,
        .promo-page-body .studio-callout,
        .promo-page-body .api-section,
        .promo-page-body .auth-section,
        .promo-page-body .start-section,
        .promo-page-body .why-me,
        .promo-page-body .services,
        .promo-page-body .pricing,
        .promo-page-body .contact-cta,
        .promo-page-body [class*='legalContent'] {
          background: #ffffff !important;
          color: let(--promo-ink) !important;
        }

        .promo-page-body h1,
        .promo-page-body h2,
        .promo-page-body h3,
        .promo-page-body h4,
        .promo-page-body .section-title,
        .promo-page-body .price,
        .promo-page-body [class*='legalContent'] h2,
        .promo-page-body [class*='legalContent'] h3,
        .promo-page-body [class*='legalContent'] h4 {
          color: let(--promo-blue) !important;
          -webkit-text-fill-color: currentColor !important;
        }

        .promo-page-body [class*='legalContainer'] {
          background: #ffffff !important;
          color: let(--promo-ink) !important;
          padding: 0 !important;
        }

        .promo-page-body [class*='legalHeader'] {
          max-width: none !important;
          margin: 0 !important;
          padding: clamp(2.6rem, 6vw, 5.2rem) max(1rem, calc((100vw - 900px) / 2 + 1.25rem)) !important;
          text-align: left !important;
        }

        .promo-page-body [class*='legalContent'] {
          max-width: 980px !important;
          margin: 0 auto !important;
          border: 0 !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
          padding: clamp(2.2rem, 5vw, 4.4rem) 1.25rem !important;
        }

        .promo-page-body [class*='legalFooter'] {
          max-width: 980px !important;
          background: #ffffff !important;
          border-top: 1px solid let(--promo-border) !important;
          color: let(--promo-blue) !important;
          margin: 0 auto !important;
          padding: 1.5rem 1.25rem 2rem !important;
        }

        .promo-page-body [class*='contactInfo'],
        .promo-page-body [class*='dataTable'],
        .promo-page-body [class*='acceptance'] {
          border-radius: 8px !important;
        }

        .promo-page-body [class*='acceptance'] p {
          color: #dbe7f3 !important;
        }

        .promo-page-body [class*='gdprBadge'],
        .promo-page-body [class*='lastUpdated'] {
          color: #fed7aa !important;
        }

        .promo-page-body [class*='-card'],
        .promo-page-body [class*='Card'],
        .promo-page-body [class*='-item'],
        .promo-page-body [class*='Item'],
        .promo-page-body [class*='-box'],
        .promo-page-body [class*='Box'],
        .promo-page-body [class*='diagram'],
        .promo-page-body [class*='Diagram'],
        .promo-page-body [class*='panel'],
        .promo-page-body [class*='Panel'],
        .promo-page-body [class*='screen'],
        .promo-page-body [class*='Screen'],
        .promo-page-body [class*='table'],
        .promo-page-body [class*='Table'],
        .promo-page-body .stat,
        .promo-page-body .before,
        .promo-page-body .after,
        .promo-page-body .value-box {
          background: #ffffff !important;
          background-image: none !important;
          border: 1px solid let(--promo-border) !important;
          border-top: 3px solid let(--promo-blue) !important;
          border-left: 4px solid let(--promo-orange) !important;
          border-radius: 8px !important;
          box-shadow: 0 12px 26px rgba(7, 26, 45, 0.07) !important;
          color: let(--promo-ink) !important;
          text-shadow: none !important;
        }

        .promo-page-body .section-dark [class*='-card'],
        .promo-page-body .section-dark [class*='-item'],
        .promo-page-body .section-dark [class*='-box'],
        .promo-page-body .section-accent [class*='-card'],
        .promo-page-body .section-accent [class*='-item'],
        .promo-page-body .section-accent [class*='-box'],
        .promo-page-body .cta-section [class*='-card'],
        .promo-page-body .cta [class*='-card'],
        .promo-page-body .final-cta [class*='-card'] {
          background: rgba(255, 255, 255, 0.96) !important;
          border-top-color: let(--promo-orange) !important;
        }

        .promo-page-body [class*='-card'] h3,
        .promo-page-body [class*='Card'] h3,
        .promo-page-body [class*='-item'] h3,
        .promo-page-body [class*='Item'] h3,
        .promo-page-body [class*='-box'] h3,
        .promo-page-body [class*='Box'] h3 {
          color: let(--promo-blue) !important;
        }

        .promo-page-body .value,
        .promo-page-body .metric,
        .promo-page-body .big-number,
        .promo-page-body .stat strong,
        .promo-page-body .price {
          color: let(--promo-blue) !important;
        }

        .promo-page-body .highlight,
        .promo-page-body .roi-total,
        .promo-page-body .flow-arrow,
        .promo-page-body [class*='icon'],
        .promo-page-body [class*='Icon'] {
          color: let(--promo-orange-dark) !important;
        }

        .promo-page-body .btn:not([href^='mailto']),
        .promo-page-body .btn-primary:not([href^='mailto']),
        .promo-page-body .btn-pilot:not([href^='mailto']),
        .promo-page-body .cta-button:not([href^='mailto']),
        .promo-page-body button.cta-button,
        .promo-page-body button.btn {
          background: let(--promo-orange) !important;
          border-color: let(--promo-orange) !important;
          color: #ffffff !important;
        }

        .promo-page-body .btn-secondary:not([href^='mailto']),
        .promo-page-body .btn-white:not([href^='mailto']),
        .promo-page-body .btn-outline-white:not([href^='mailto']),
        .promo-page-body .btn-ghost:not([href^='mailto']),
        .promo-page-body .cta-button-secondary:not([href^='mailto']) {
          background: #ffffff !important;
          border-color: let(--promo-blue) !important;
          color: let(--promo-blue) !important;
        }

        .promo-page-body .section-dark .btn-secondary:not([href^='mailto']),
        .promo-page-body .section-accent .btn-secondary:not([href^='mailto']),
        .promo-page-body .cta-section .btn-secondary:not([href^='mailto']) {
          border-color: #fed7aa !important;
          color: #fed7aa !important;
        }

        .promo-page-body footer,
        .promo-page-body .footer {
          background: let(--promo-blue) !important;
          color: #dbe7f3 !important;
          border-top: 4px solid let(--promo-orange) !important;
        }

        .promo-page-body footer h3,
        .promo-page-body footer .logo-title,
        .promo-page-body footer .footer-logo-title,
        .promo-page-body .footer h3,
        .promo-page-body .footer .logo-title {
          color: #ffffff !important;
        }

        .promo-page-body footer p,
        .promo-page-body footer li,
        .promo-page-body footer span,
        .promo-page-body .footer p,
        .promo-page-body .footer li,
        .promo-page-body .footer span {
          color: #dbe7f3 !important;
        }

        .promo-page-body footer a,
        .promo-page-body .footer a {
          color: #fed7aa !important;
        }

        .promo-page-body .unified-public-page {
          background: #ffffff !important;
          color: let(--promo-ink) !important;
          font-family: 'Inter', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif !important;
        }

        .promo-page-body .unified-public-page section {
          margin: 0 !important;
          border: 0 !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          text-align: left !important;
        }

        .unified-hero {
          position: relative;
          display: grid !important;
          grid-template-columns: minmax(0, 0.95fr) minmax(380px, 0.86fr) !important;
          gap: clamp(1.4rem, 4vw, 3rem) !important;
          align-items: stretch !important;
          padding: clamp(3.4rem, 7vw, 6.2rem) max(1rem, calc((100vw - 1280px) / 2 + 1.25rem)) !important;
          background:
            linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 55%, let(--promo-blue-3) 100%) !important;
          background-size: 42px 42px, 42px 42px, auto !important;
          color: #ffffff !important;
          border-bottom: 4px solid let(--promo-orange) !important;
        }

        .unified-hero-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          max-width: 860px;
        }

        .unified-kicker {
          width: fit-content;
          margin: 0 0 1rem !important;
          padding: 0.36rem 0.64rem;
          border: 1px solid rgba(254, 215, 170, 0.45);
          border-radius: 6px;
          background: rgba(249, 115, 22, 0.14);
          color: #fed7aa !important;
          font-size: 0.78rem;
          font-weight: 900;
          line-height: 1;
          letter-spacing: 0 !important;
        }

        .unified-hero h1 {
          margin: 0 !important;
          color: #ffffff !important;
          -webkit-text-fill-color: currentColor !important;
          font-size: clamp(2.4rem, 6vw, 5rem) !important;
          line-height: 0.98 !important;
          letter-spacing: 0 !important;
          max-width: 980px;
        }

        .unified-lead {
          max-width: 780px;
          margin: 1.25rem 0 0 !important;
          color: #dbe7f3 !important;
          font-size: clamp(1rem, 2vw, 1.28rem) !important;
          line-height: 1.65 !important;
        }

        .unified-tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
          margin-top: 1.35rem;
        }

        .unified-tag-row span {
          display: inline-flex;
          align-items: center;
          min-height: 2rem;
          padding: 0.38rem 0.68rem;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: #ffffff !important;
          background: rgba(255, 255, 255, 0.08);
          font-size: 0.82rem;
          font-weight: 800;
        }

        .unified-hero-metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.75rem;
          max-width: 760px;
          margin-top: 1.45rem;
        }

        .unified-hero-metrics div {
          min-height: 5rem;
          padding: 0.85rem 0.9rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.07);
        }

        .unified-hero-metrics strong {
          display: block;
          color: #ffffff;
          font-size: clamp(1.45rem, 3vw, 2.2rem);
          line-height: 1;
        }

        .unified-hero-metrics span {
          display: block;
          margin-top: 0.4rem;
          color: #dbe7f3;
          font-size: 0.78rem;
          font-weight: 800;
          line-height: 1.35;
          text-transform: uppercase;
        }

        .unified-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 1.7rem;
        }

        .unified-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 2.75rem;
          padding: 0.72rem 1rem;
          border-radius: 8px;
          font-size: 0.94rem;
          font-weight: 900;
          text-decoration: none !important;
        }

        .unified-action.primary {
          background: let(--promo-orange) !important;
          color: #ffffff !important;
          border: 1px solid let(--promo-orange) !important;
          box-shadow: 0 16px 32px rgba(249, 115, 22, 0.22);
        }

        .unified-action.secondary {
          background: rgba(255, 255, 255, 0.08) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.22) !important;
        }

        .unified-command-board {
          display: grid;
          gap: 1rem;
          align-content: start;
          padding: clamp(1rem, 2.4vw, 1.3rem);
          border-radius: 8px;
          background: #f8fafc;
          border: 1px solid rgba(254, 215, 170, 0.82);
          box-shadow: 0 24px 54px rgba(2, 12, 24, 0.32);
          color: let(--promo-blue);
        }

        .unified-board-top {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          gap: 0.75rem;
          align-items: center;
          padding-bottom: 0.85rem;
          border-bottom: 1px solid #dfe6ee;
        }

        .unified-board-top img {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          background: #ffffff;
          border: 1px solid #fed7aa;
          padding: 5px;
        }

        .unified-board-top span,
        .unified-board-story span,
        .unified-signal-grid span,
        .unified-audit-feed p {
          display: block;
          color: let(--promo-orange-dark) !important;
          font-size: 0.73rem !important;
          font-weight: 900 !important;
          line-height: 1.2 !important;
          text-transform: uppercase;
        }

        .unified-board-top strong {
          display: block;
          color: let(--promo-blue) !important;
          font-size: 1.05rem !important;
          line-height: 1.18 !important;
        }

        .unified-board-top em {
          align-self: center;
          padding: 0.36rem 0.58rem;
          border-radius: 6px;
          background: let(--promo-orange);
          color: #ffffff;
          font-size: 0.72rem;
          font-style: normal;
          font-weight: 900;
          white-space: nowrap;
        }

        .unified-flow-line {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.48rem;
        }

        .unified-flow-line div {
          min-height: 6.4rem;
          padding: 0.7rem;
          border-radius: 8px;
          background: #ffffff;
          border: 1px solid #dfe6ee;
          border-top: 3px solid let(--promo-blue);
          position: relative;
        }

        .unified-flow-line div::after {
          content: '';
          position: absolute;
          right: -0.44rem;
          top: 50%;
          width: 0.42rem;
          height: 0.42rem;
          border-top: 2px solid let(--promo-orange);
          border-right: 2px solid let(--promo-orange);
          transform: translateY(-50%) rotate(45deg);
        }

        .unified-flow-line div:last-child::after {
          display: none;
        }

        .unified-flow-line span {
          display: inline-flex;
          width: 1.7rem;
          height: 1.7rem;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          background: let(--promo-orange);
          color: #ffffff !important;
          font-size: 0.72rem;
          font-weight: 900;
        }

        .unified-flow-line strong {
          display: block;
          margin-top: 0.5rem;
          color: let(--promo-blue) !important;
          font-size: 0.84rem !important;
          line-height: 1.2 !important;
        }

        .unified-flow-line small {
          display: block;
          margin-top: 0.35rem;
          color: let(--promo-muted);
          font-size: 0.72rem;
          font-weight: 800;
        }

        .unified-board-story {
          display: grid;
          gap: 0.7rem;
          padding: 0.95rem;
          border-radius: 8px;
          background: #ffffff;
          border: 1px solid #dfe6ee;
          border-left: 4px solid let(--promo-orange);
        }

        .unified-board-story p {
          color: let(--promo-blue) !important;
          margin: 0.35rem 0 0 !important;
          line-height: 1.52 !important;
          font-size: 0.92rem !important;
        }

        .unified-signal-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.65rem;
        }

        .unified-signal-grid div {
          padding: 0.8rem;
          border-radius: 8px;
          background: #ffffff;
          border: 1px solid #dfe6ee;
          min-width: 0;
        }

        .unified-signal-grid strong {
          display: block;
          margin-top: 0.32rem;
          color: let(--promo-blue) !important;
          font-size: 1.18rem !important;
          line-height: 1.1 !important;
        }

        .unified-signal-grid p {
          margin: 0.42rem 0 0 !important;
          color: let(--promo-muted) !important;
          font-size: 0.78rem !important;
          line-height: 1.4 !important;
        }

        .unified-audit-feed {
          display: grid;
          gap: 0.45rem;
          padding: 0.8rem;
          border-radius: 8px;
          background: let(--promo-blue);
          border: 1px solid rgba(249, 115, 22, 0.32);
        }

        .unified-audit-feed p {
          margin: 0 0 0.1rem !important;
          color: #fed7aa !important;
        }

        .unified-audit-feed div {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          gap: 0.55rem;
          align-items: center;
          color: #dbe7f3;
          font-size: 0.8rem;
        }

        .unified-audit-feed span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1.55rem;
          height: 1.55rem;
          border-radius: 6px;
          background: rgba(249, 115, 22, 0.18);
          color: #fed7aa;
          font-size: 0.7rem;
          font-weight: 900;
        }

        .unified-audit-feed strong {
          color: #ffffff !important;
          font-size: 0.82rem !important;
          line-height: 1.35 !important;
        }

        .unified-board-contact,
        .unified-closing a {
          color: let(--promo-orange-dark) !important;
          font-weight: 900;
          text-decoration: underline !important;
        }

        .unified-board-contact {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          min-height: 2.55rem;
          border-radius: 8px;
          background: #ffffff;
          border: 1px solid #fed7aa;
          text-decoration: none !important;
        }

        .unified-section {
          padding: clamp(2.8rem, 6vw, 5.4rem) max(1rem, calc((100vw - 1280px) / 2 + 1.25rem)) !important;
          background: #ffffff !important;
          border-bottom: 1px solid #e7ebef !important;
        }

        .unified-section:nth-of-type(even) {
          background: #f7fafc !important;
        }

        .unified-showcase {
          display: grid !important;
          grid-template-columns: minmax(0, 0.86fr) minmax(360px, 1fr) !important;
          gap: clamp(1.3rem, 4vw, 3rem) !important;
          align-items: center !important;
        }

        .unified-showcase-copy {
          max-width: 720px;
        }

        .unified-showcase-copy h2 {
          margin: 0 !important;
          color: let(--promo-blue) !important;
          -webkit-text-fill-color: currentColor !important;
          font-size: clamp(1.85rem, 4vw, 3.35rem) !important;
          line-height: 1.05 !important;
          letter-spacing: 0 !important;
        }

        .unified-showcase-copy > p:not(.unified-kicker) {
          margin: 1rem 0 0 !important;
          color: let(--promo-muted) !important;
          font-size: 1rem !important;
          line-height: 1.7 !important;
        }

        .unified-trust-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
          margin-top: 1.35rem;
        }

        .unified-trust-list span {
          display: inline-flex;
          align-items: center;
          min-height: 2.1rem;
          padding: 0.42rem 0.66rem;
          border-radius: 6px;
          border: 1px solid #fed7aa;
          background: #ffffff;
          color: let(--promo-blue);
          font-size: 0.8rem;
          font-weight: 850;
        }

        .unified-comparison-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }

        .unified-comparison-card {
          min-height: 17rem;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 1.2rem;
          border-radius: 8px;
          border: 1px solid let(--promo-border);
          border-top: 4px solid let(--promo-blue);
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.52), #ffffff 45%),
            linear-gradient(135deg, #eef4fa 0%, #ffffff 100%);
          box-shadow: 0 18px 36px rgba(7, 26, 45, 0.08);
        }

        .unified-comparison-card:last-child {
          border-top-color: let(--promo-orange);
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.42), #ffffff 45%),
            linear-gradient(135deg, #fff7ed 0%, #ffffff 100%);
        }

        .unified-comparison-card p {
          margin: 0 0 0.7rem !important;
          color: let(--promo-orange-dark) !important;
          font-size: 0.76rem !important;
          font-weight: 900 !important;
          text-transform: uppercase;
        }

        .unified-comparison-card h3 {
          margin: 0 0 0.55rem !important;
          color: let(--promo-blue) !important;
          font-size: 1.22rem !important;
          line-height: 1.18 !important;
        }

        .unified-comparison-card span {
          color: let(--promo-muted) !important;
          line-height: 1.58 !important;
          font-size: 0.94rem !important;
        }

        .unified-split {
          display: grid !important;
          grid-template-columns: minmax(0, 0.82fr) minmax(320px, 1fr) !important;
          gap: clamp(1.4rem, 4vw, 3rem) !important;
          align-items: start !important;
        }

        .unified-section-copy,
        .unified-section-heading {
          max-width: 760px;
        }

        .unified-section h2 {
          margin: 0 !important;
          color: let(--promo-blue) !important;
          -webkit-text-fill-color: currentColor !important;
          font-size: clamp(1.85rem, 4vw, 3.2rem) !important;
          line-height: 1.05 !important;
          letter-spacing: 0 !important;
        }

        .unified-section-copy > p:not(.unified-kicker),
        .unified-section-heading + p {
          color: let(--promo-muted) !important;
          font-size: 1rem !important;
          line-height: 1.7 !important;
        }

        .unified-question-panel {
          display: grid;
          gap: 0.75rem;
        }

        .unified-question {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          gap: 0.75rem;
          align-items: start;
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid let(--promo-border);
          border-left: 4px solid let(--promo-orange);
          background: #ffffff;
          box-shadow: 0 12px 26px rgba(7, 26, 45, 0.06);
        }

        .unified-question span,
        .unified-process-card span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 2rem;
          height: 2rem;
          border-radius: 6px;
          background: let(--promo-blue);
          color: #ffffff !important;
          font-size: 0.78rem;
          font-weight: 900;
        }

        .unified-question p {
          margin: 0 !important;
          color: let(--promo-blue) !important;
          line-height: 1.55 !important;
        }

        .unified-process-grid,
        .unified-card-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
          margin-top: 1.6rem;
        }

        .unified-process-card,
        .unified-info-card {
          min-height: 100%;
          padding: 1.15rem;
          border-radius: 8px;
          border: 1px solid let(--promo-border);
          border-top: 3px solid let(--promo-blue);
          border-left: 4px solid let(--promo-orange);
          background: #ffffff;
          box-shadow: 0 12px 26px rgba(7, 26, 45, 0.06);
        }

        .unified-process-card h3,
        .unified-info-card h3 {
          margin: 0.8rem 0 0.45rem !important;
          color: let(--promo-blue) !important;
          -webkit-text-fill-color: currentColor !important;
          font-size: 1rem !important;
          line-height: 1.25 !important;
        }

        .unified-process-card p,
        .unified-info-card span {
          color: let(--promo-muted) !important;
          line-height: 1.6 !important;
          font-size: 0.92rem !important;
        }

        .unified-info-card > p {
          margin: 0 !important;
          color: let(--promo-orange-dark) !important;
          font-size: 0.75rem !important;
          font-weight: 900 !important;
          text-transform: uppercase;
        }

        .unified-trust-section {
          background:
            linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
            linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 100%) !important;
          background-size: 44px 44px, 44px 44px, auto !important;
          color: #ffffff !important;
          border-top: 4px solid let(--promo-orange) !important;
          border-bottom: 4px solid let(--promo-orange) !important;
        }

        .unified-trust-section h2 {
          color: #ffffff !important;
          -webkit-text-fill-color: currentColor !important;
        }

        .unified-proof-stack {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.85rem;
          margin-top: 1.6rem;
        }

        .unified-proof-stack div {
          display: grid;
          gap: 0.9rem;
          min-height: 9rem;
          align-content: space-between;
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.07);
        }

        .unified-proof-stack span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 2rem;
          height: 2rem;
          border-radius: 6px;
          background: let(--promo-orange);
          color: #ffffff;
          font-size: 0.78rem;
          font-weight: 900;
        }

        .unified-proof-stack strong {
          color: #ffffff !important;
          font-size: 1rem !important;
          line-height: 1.35 !important;
        }

        .unified-closing {
          display: grid !important;
          grid-template-columns: minmax(0, 1fr) auto !important;
          gap: 1.4rem !important;
          align-items: center !important;
          padding: clamp(2.6rem, 5vw, 4.6rem) max(1rem, calc((100vw - 1280px) / 2 + 1.25rem)) !important;
          background: linear-gradient(135deg, let(--promo-blue) 0%, let(--promo-blue-2) 100%) !important;
          border-top: 4px solid let(--promo-orange) !important;
          color: #ffffff !important;
        }

        .unified-closing h2 {
          margin: 0 !important;
          color: #ffffff !important;
          -webkit-text-fill-color: currentColor !important;
          font-size: clamp(1.8rem, 4vw, 3rem) !important;
          line-height: 1.05 !important;
        }

        .unified-closing p:not(.unified-kicker) {
          max-width: 760px;
          margin: 0.8rem 0 0 !important;
          color: #dbe7f3 !important;
          line-height: 1.65 !important;
        }

        .unified-closing a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 2.8rem;
          padding: 0.72rem 1rem;
          border-radius: 8px;
          background: let(--promo-orange);
          color: #ffffff !important;
          text-decoration: none !important;
          white-space: nowrap;
        }

        @media (max-width: 1120px) {
          .promo-unified-inner {
            grid-template-columns: minmax(0, 1fr);
            gap: 0.55rem;
          }

          .controls-block {
            align-items: flex-start;
          }

          .quick-links {
            justify-content: flex-start;
          }
          .promo-process-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .unified-hero,
          .unified-showcase,
          .unified-split,
          .unified-closing {
            grid-template-columns: 1fr !important;
          }

          .unified-process-grid,
          .unified-card-grid,
          .unified-proof-stack {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 860px) {
          .promo-global-menu-inner {
            flex-wrap: wrap;
            gap: 0.55rem;
          }

          .promo-menu-brand {
            min-width: 0;
            width: 100%;
          }

          .promo-menu-links {
            width: 100%;
            flex-wrap: wrap;
            justify-content: flex-start;
            gap: 0.38rem;
          }

          .promo-nav-group {
            position: static;
          }

          .promo-nav-dropdown {
            position: static !important;
            display: none;
            min-width: min(100%, 280px);
            width: 100%;
            margin-top: 0.38rem;
            opacity: 1;
            pointer-events: auto;
            transform: none;
            box-shadow: none !important;
          }

          .promo-nav-group[open] .promo-nav-dropdown {
            display: grid;
          }

          .promo-menu-contact {
            order: 20;
          }

          .promo-menu-report {
            order: 21;
          }
        }

        @media (max-width: 640px) {
          .promo-unified-inner,
          .promo-global-menu-inner,
          .promo-process-strip {
            padding-left: 0.95rem;
            padding-right: 0.95rem;
          }
          .promo-process-grid {
            grid-template-columns: 1fr;
          }

          .unified-process-grid,
          .unified-card-grid,
          .unified-proof-stack,
          .unified-comparison-grid,
          .unified-signal-grid,
          .unified-hero-metrics {
            grid-template-columns: 1fr;
          }

          .unified-flow-line {
            grid-template-columns: 1fr;
          }

          .unified-flow-line div::after {
            display: none;
          }

          .unified-board-top {
            grid-template-columns: auto minmax(0, 1fr);
          }

          .unified-board-top em {
            grid-column: 1 / -1;
            justify-self: start;
          }

          .unified-actions,
          .unified-closing a {
            width: 100%;
          }

          .unified-action,
          .unified-closing a {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}
