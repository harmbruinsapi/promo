// Multi-language translations for promotional pages
// Automatically detects user language from browser or allows manual selection

export type Language = 'en' | 'nl' | 'de' | 'fr';

interface CargoLoadingTranslations {
  title: string;
  subtitle: string;
  hero1: string;
  hero2: string;
  hero3: string;
  challenge1Title: string;
  challenge1Desc: string;
  challenge2Title: string;
  challenge2Desc: string;
  challenge3Title: string;
  challenge3Desc: string;
  challenge4Title: string;
  challenge4Desc: string;
  solutionIntro: string;
  flow1: string;
  flow1Desc: string;
  flow2: string;
  flow2Desc: string;
  flow3: string;
  flow3Desc: string;
  flow4: string;
  flow4Desc: string;
  step1: string;
  step1Desc: string;
  step2: string;
  step2Desc: string;
  step3: string;
  step3Desc: string;
  step4: string;
  step4Desc: string;
  step5: string;
  step5Desc: string;
  step6: string;
  step6Desc: string;
  step7: string;
  step7Desc: string;
  metric1: string;
  metric1Before: string;
  metric1After: string;
  metric2: string;
  metric2Before: string;
  metric2After: string;
  metric3: string;
  metric3Before: string;
  metric3After: string;
  roiLabor: string;
  roiLaborValue: string;
  roiErrors: string;
  roiErrorsValue: string;
  roiSpeed: string;
  roiSpeedValue: string;
  methodologyTitle: string;
  methodologyBaseline: string;
  methodologyCost1: string;
  methodologyCost2: string;
  methodologyCost3: string;
  methodologyRoi: string;
  methodologySources: string;
}

interface Translations {
  scheduleDemo: string;
  viewTechnicalDetails: string;
  challenge: string;
  solution: string;
  aiPowered: string;
  workflow: string;
  metrics: string;
  roi: string;
  methodology: string;
  before: string;
  after: string;
  perYear: string;
  screenshots: string;
  errorReduction: string;
  processingTime: string;
  annualSavings: string;
  screenshotUpload: string;
  screenshotProcessing: string;
  screenshotResults: string;
  cargoLoading: CargoLoadingTranslations;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Common
    scheduleDemo: 'Schedule Demo',
    viewTechnicalDetails: 'View Technical Details',
    challenge: 'Challenge',
    solution: 'Solution',
    aiPowered: 'AI-Powered',
    workflow: 'Workflow',
    metrics: 'Metrics',
    roi: 'ROI Breakdown',
    methodology: 'Methodology',
    before: 'Before',
    after: 'After',
    perYear: 'per year',
    screenshots: 'See It In Action',
    screenshotUpload: 'Upload Interface - Drag & drop your documents',
    screenshotProcessing: 'AI Processing - Real-time document analysis',
    screenshotResults: 'Results Dashboard - Instant insights and data extraction',
    errorReduction: 'Error reduction',
    processingTime: 'Processing time',
    annualSavings: 'Annual savings',
    
    // Cargo Loading
    cargoLoading: {
      title: 'Cargo Loading Management',
      subtitle: 'AI-Powered Document Processing for Logistics',
      hero1: '94% Error Reduction',
      hero2: '€320K Annual Savings',
      hero3: '45 Min Faster Processing',
      challenge1Title: 'Manual Document Entry',
      challenge1Desc: 'Hours spent manually entering data from bills of lading',
      challenge2Title: 'High Error Rates',
      challenge2Desc: 'Human errors lead to costly shipping mistakes',
      challenge3Title: 'Compliance Risks',
      challenge3Desc: 'Missing documentation causes customs delays',
      challenge4Title: 'Limited Visibility',
      challenge4Desc: 'No real-time tracking of cargo documentation',
      solutionIntro: 'Our AI automatically extracts data from shipping documents, validates compliance, and updates your logistics systems in real-time.',
      flow1: 'Document Upload',
      flow1Desc: 'Upload bills of lading, packing lists, customs forms',
      flow2: 'AI Analysis',
      flow2Desc: 'Extract cargo details, weight, dimensions, destination',
      flow3: 'Validation',
      flow3Desc: 'Check compliance with international shipping regulations',
      flow4: 'Integration',
      flow4Desc: 'Automatic updates to TMS and customs systems',
      step1: 'Document Reception',
      step1Desc: 'Receive shipping documents via email, upload, or API',
      step2: 'Data Extraction',
      step2Desc: 'AI extracts cargo details, container numbers, weights',
      step3: 'Compliance Check',
      step3Desc: 'Validate against customs and shipping regulations',
      step4: 'Exception Handling',
      step4Desc: 'Flag discrepancies or missing information',
      step5: 'System Integration',
      step5Desc: 'Update TMS, WMS, and customs platforms',
      step6: 'Audit Trail',
      step6Desc: 'Maintain complete documentation history',
      step7: 'Analytics',
      step7Desc: 'Track processing times and error rates',
      metric1: 'Processing Time',
      metric1Before: '2 hours per shipment',
      metric1After: '5 minutes automated',
      metric2: 'Data Accuracy',
      metric2Before: '89% accuracy',
      metric2After: '99.7% accuracy',
      metric3: 'Compliance Rate',
      metric3Before: '92% compliant',
      metric3After: '100% compliant',
      roiLabor: 'Labor Cost Reduction',
      roiLaborValue: '€180,000',
      roiErrors: 'Error Cost Savings',
      roiErrorsValue: '€95,000',
      roiSpeed: 'Faster Processing Value',
      roiSpeedValue: '€45,000',
      methodologyTitle: 'Calculation Methodology',
      methodologyBaseline: 'Based on mid-size logistics operator (500 shipments/month)',
      methodologyCost1: 'Manual processing: 2 hours @ €35/hour × 500 shipments = €35,000/month',
      methodologyCost2: 'Error costs: 6% error rate × €30,000 average correction = €7,900/month',
      methodologyCost3: 'Delay penalties: €3,750/month average',
      methodologyRoi: 'Total monthly savings: €26,650 = €319,800/year',
      methodologySources: 'Sources: International Air Transport Association (IATA) cargo processing benchmarks, Maritime Transport Cost Index 2024'
    }
  },
  
  nl: {
    // Common
    scheduleDemo: 'Plan een Demo',
    viewTechnicalDetails: 'Bekijk Technische Details',
    challenge: 'Uitdaging',
    solution: 'Oplossing',
    aiPowered: 'AI-Aangedreven',
    workflow: 'Werkstroom',
    metrics: 'Statistieken',
    roi: 'ROI Berekening',
    methodology: 'Methodologie',
    before: 'Voor',
    after: 'Na',
    perYear: 'per jaar',
    screenshots: 'Zie het in Actie',
    screenshotUpload: 'Upload Interface - Sleep je documenten hier',
    screenshotProcessing: 'AI Verwerking - Real-time documentanalyse',
    screenshotResults: 'Resultaten Dashboard - Direct inzichten en data-extractie',
    errorReduction: 'Foutreductie',
    processingTime: 'Verwerkingstijd',
    annualSavings: 'Jaarlijkse besparing',
    
    // Cargo Loading
    cargoLoading: {
      title: 'Vrachtbeheer',
      subtitle: 'AI-Aangedreven Documentverwerking voor Logistiek',
      hero1: '94% Foutreductie',
      hero2: '€320K Jaarlijkse Besparing',
      hero3: '45 Min Snellere Verwerking',
      challenge1Title: 'Handmatige Gegevensinvoer',
      challenge1Desc: 'Uren besteed aan handmatig invoeren van vrachtbrieven',
      challenge2Title: 'Hoge Foutpercentages',
      challenge2Desc: 'Menselijke fouten leiden tot kostbare verzendfouten',
      challenge3Title: 'Compliance Risico\'s',
      challenge3Desc: 'Ontbrekende documentatie veroorzaakt douane vertragingen',
      challenge4Title: 'Beperkt Zicht',
      challenge4Desc: 'Geen real-time tracking van vrachtdocumentatie',
      solutionIntro: 'Onze AI extraheert automatisch gegevens uit verzenddocumenten, valideert compliance en werkt uw logistieke systemen in real-time bij.',
      flow1: 'Document Upload',
      flow1Desc: 'Upload vrachtbrieven, paklijsten, douaneformulieren',
      flow2: 'AI Analyse',
      flow2Desc: 'Extraheer vrachtdetails, gewicht, afmetingen, bestemming',
      flow3: 'Validatie',
      flow3Desc: 'Controleer compliance met internationale verzendregels',
      flow4: 'Integratie',
      flow4Desc: 'Automatische updates naar TMS en douanesystemen',
      step1: 'Document Ontvangst',
      step1Desc: 'Ontvang verzenddocumenten via e-mail, upload of API',
      step2: 'Data Extractie',
      step2Desc: 'AI extraheert vrachtdetails, containernummers, gewichten',
      step3: 'Compliance Check',
      step3Desc: 'Valideer tegen douane en verzendregels',
      step4: 'Exceptie Afhandeling',
      step4Desc: 'Markeer discrepanties of ontbrekende informatie',
      step5: 'Systeem Integratie',
      step5Desc: 'Update TMS, WMS en douane platformen',
      step6: 'Audit Trail',
      step6Desc: 'Onderhoud complete documentatie geschiedenis',
      step7: 'Analytics',
      step7Desc: 'Track verwerkingstijden en foutpercentages',
      metric1: 'Verwerkingstijd',
      metric1Before: '2 uur per zending',
      metric1After: '5 minuten geautomatiseerd',
      metric2: 'Data Nauwkeurigheid',
      metric2Before: '89% nauwkeurig',
      metric2After: '99.7% nauwkeurig',
      metric3: 'Compliance Rate',
      metric3Before: '92% compliant',
      metric3After: '100% compliant',
      roiLabor: 'Arbeidskosten Reductie',
      roiLaborValue: '€180.000',
      roiErrors: 'Foutkosten Besparing',
      roiErrorsValue: '€95.000',
      roiSpeed: 'Snellere Verwerking Waarde',
      roiSpeedValue: '€45.000',
      methodologyTitle: 'Berekeningsmethodologie',
      methodologyBaseline: 'Gebaseerd op middelgrote logistieke operator (500 zendingen/maand)',
      methodologyCost1: 'Handmatige verwerking: 2 uur @ €35/uur × 500 zendingen = €35.000/maand',
      methodologyCost2: 'Foutkosten: 6% foutpercentage × €30.000 gemiddelde correctie = €7.900/maand',
      methodologyCost3: 'Vertragingsboetes: €3.750/maand gemiddeld',
      methodologyRoi: 'Totale maandelijkse besparing: €26.650 = €319.800/jaar',
      methodologySources: 'Bronnen: International Air Transport Association (IATA) vrachtverwerking benchmarks, Maritime Transport Cost Index 2024'
    }
  },
  
  de: {
    scheduleDemo: 'Demo Vereinbaren',
    viewTechnicalDetails: 'Technische Details Ansehen',
    challenge: 'Herausforderung',
    solution: 'Lösung',
    aiPowered: 'KI-gestützt',
    workflow: 'Arbeitsablauf',
    metrics: 'Metriken',
    roi: 'ROI Aufschlüsselung',
    methodology: 'Methodik',
    before: 'Vorher',
    after: 'Nachher',
    perYear: 'pro Jahr',
    screenshots: 'In Aktion sehen',
    screenshotUpload: 'Upload-Oberfläche - Dokumente hochladen',
    screenshotProcessing: 'KI-Verarbeitung - Echtzeit-Dokumentenanalyse',
    screenshotResults: 'Ergebnis-Dashboard - Sofortige Einblicke',
    errorReduction: 'Fehlerreduktion',
    processingTime: 'Verarbeitungszeit',
    annualSavings: 'Jährliche Einsparungen',
    cargoLoading: {
      title: 'Cargo Loading Management',
      subtitle: 'KI-gestützte Dokumentenverarbeitung für Logistik',
      hero1: '94% Fehlerreduktion',
      hero2: '€320K Jährliche Einsparungen',
      hero3: '45 Min Schnellere Verarbeitung',
      challenge1Title: 'Manuelle Dokumenteneingabe',
      challenge1Desc: 'Stunden mit manueller Dateneingabe aus Frachtbriefen verbracht',
      challenge2Title: 'Hohe Fehlerquoten',
      challenge2Desc: 'Menschliche Fehler führen zu kostspieligen Versandfehlern',
      challenge3Title: 'Compliance-Risiken',
      challenge3Desc: 'Fehlende Dokumentation verursacht Zollverzögerungen',
      challenge4Title: 'Eingeschränkte Sichtbarkeit',
      challenge4Desc: 'Keine Echtzeit-Verfolgung der Frachtdokumentation',
      solutionIntro: 'Unsere KI extrahiert automatisch Daten aus Versanddokumenten, validiert Compliance und aktualisiert Ihre Logistiksysteme in Echtzeit.',
      flow1: 'Dokument-Upload',
      flow1Desc: 'Frachtbriefe, Packlisten, Zollformulare hochladen',
      flow2: 'KI-Analyse',
      flow2Desc: 'Frachtdetails, Gewicht, Abmessungen, Ziel extrahieren',
      flow3: 'Validierung',
      flow3Desc: 'Compliance mit internationalen Versandvorschriften prüfen',
      flow4: 'Integration',
      flow4Desc: 'Automatische Updates an TMS und Zollsysteme',
      step1: 'Dokumentenempfang',
      step1Desc: 'Versanddokumente per E-Mail, Upload oder API empfangen',
      step2: 'Datenextraktion',
      step2Desc: 'KI extrahiert Frachtdetails, Containernummern, Gewichte',
      step3: 'Compliance-Prüfung',
      step3Desc: 'Validierung gegen Zoll- und Versandvorschriften',
      step4: 'Ausnahmebehandlung',
      step4Desc: 'Diskrepanzen oder fehlende Informationen kennzeichnen',
      step5: 'Systemintegration',
      step5Desc: 'TMS, WMS und Zollplattformen aktualisieren',
      step6: 'Audit-Trail',
      step6Desc: 'Vollständige Dokumentationshistorie pflegen',
      step7: 'Analytics',
      step7Desc: 'Verarbeitungszeiten und Fehlerquoten verfolgen',
      metric1: 'Verarbeitungszeit',
      metric1Before: '2 Stunden pro Sendung',
      metric1After: '5 Minuten automatisiert',
      metric2: 'Datengenauigkeit',
      metric2Before: '89% Genauigkeit',
      metric2After: '99,7% Genauigkeit',
      metric3: 'Compliance-Rate',
      metric3Before: '92% konform',
      metric3After: '100% konform',
      roiLabor: 'Arbeitskosten-Reduktion',
      roiLaborValue: '€180.000',
      roiErrors: 'Fehlerkosteneinsparungen',
      roiErrorsValue: '€95.000',
      roiSpeed: 'Schnellerer Verarbeitungswert',
      roiSpeedValue: '€45.000',
      methodologyTitle: 'Berechnungsmethodik',
      methodologyBaseline: 'Basierend auf mittelgroßem Logistikbetreiber (500 Sendungen/Monat)',
      methodologyCost1: 'Manuelle Verarbeitung: 2 Stunden @ €35/Stunde × 500 Sendungen = €35.000/Monat',
      methodologyCost2: 'Fehlerkosten: 6% Fehlerquote × €30.000 durchschnittliche Korrektur = €7.900/Monat',
      methodologyCost3: 'Verzögerungsstrafen: €3.750/Monat durchschnittlich',
      methodologyRoi: 'Gesamte monatliche Einsparungen: €26.650 = €319.800/Jahr',
      methodologySources: 'Quellen: International Air Transport Association (IATA) Frachtverarbeitungs-Benchmarks, Maritime Transport Cost Index 2024'
    }
  },
  
  fr: {
    scheduleDemo: 'Planifier une Démo',
    viewTechnicalDetails: 'Voir les Détails Techniques',
    challenge: 'Défi',
    solution: 'Solution',
    aiPowered: 'Propulsé par IA',
    workflow: 'Flux de travail',
    metrics: 'Métriques',
    roi: 'Répartition du ROI',
    methodology: 'Méthodologie',
    before: 'Avant',
    after: 'Après',
    perYear: 'par an',
    screenshots: 'Voir en Action',
    screenshotUpload: 'Interface de téléchargement - Déposez vos documents',
    screenshotProcessing: 'Traitement IA - Analyse de documents en temps réel',
    screenshotResults: 'Tableau de bord des résultats - Insights instantanés',
    errorReduction: 'Réduction d\'erreurs',
    processingTime: 'Temps de traitement',
    annualSavings: 'Économies annuelles',
    cargoLoading: {
      title: 'Gestion du Chargement de Fret',
      subtitle: 'Traitement de Documents Propulsé par IA pour la Logistique',
      hero1: '94% Réduction d\'Erreurs',
      hero2: '€320K Économies Annuelles',
      hero3: '45 Min Traitement Plus Rapide',
      challenge1Title: 'Saisie Manuelle de Documents',
      challenge1Desc: 'Des heures passées à saisir manuellement des données de connaissements',
      challenge2Title: 'Taux d\'Erreur Élevé',
      challenge2Desc: 'Les erreurs humaines entraînent des erreurs d\'expédition coûteuses',
      challenge3Title: 'Risques de Conformité',
      challenge3Desc: 'Les documents manquants causent des retards douaniers',
      challenge4Title: 'Visibilité Limitée',
      challenge4Desc: 'Pas de suivi en temps réel de la documentation du fret',
      solutionIntro: 'Notre IA extrait automatiquement les données des documents d\'expédition, valide la conformité et met à jour vos systèmes logistiques en temps réel.',
      flow1: 'Téléchargement de Documents',
      flow1Desc: 'Télécharger connaissements, listes de colisage, formulaires douaniers',
      flow2: 'Analyse IA',
      flow2Desc: 'Extraire détails du fret, poids, dimensions, destination',
      flow3: 'Validation',
      flow3Desc: 'Vérifier la conformité avec les réglementations d\'expédition internationales',
      flow4: 'Intégration',
      flow4Desc: 'Mises à jour automatiques vers TMS et systèmes douaniers',
      step1: 'Réception de Documents',
      step1Desc: 'Recevoir les documents d\'expédition par e-mail, téléchargement ou API',
      step2: 'Extraction de Données',
      step2Desc: 'L\'IA extrait détails du fret, numéros de conteneurs, poids',
      step3: 'Contrôle de Conformité',
      step3Desc: 'Valider contre les réglementations douanières et d\'expédition',
      step4: 'Gestion des Exceptions',
      step4Desc: 'Signaler les écarts ou informations manquantes',
      step5: 'Intégration Système',
      step5Desc: 'Mettre à jour TMS, WMS et plateformes douanières',
      step6: 'Piste d\'Audit',
      step6Desc: 'Maintenir un historique complet de documentation',
      step7: 'Analytique',
      step7Desc: 'Suivre les temps de traitement et taux d\'erreur',
      metric1: 'Temps de Traitement',
      metric1Before: '2 heures par expédition',
      metric1After: '5 minutes automatisé',
      metric2: 'Précision des Données',
      metric2Before: '89% de précision',
      metric2After: '99,7% de précision',
      metric3: 'Taux de Conformité',
      metric3Before: '92% conforme',
      metric3After: '100% conforme',
      roiLabor: 'Réduction Coûts de Main-d\'œuvre',
      roiLaborValue: '€180.000',
      roiErrors: 'Économies Coûts d\'Erreur',
      roiErrorsValue: '€95.000',
      roiSpeed: 'Valeur Traitement Plus Rapide',
      roiSpeedValue: '€45.000',
      methodologyTitle: 'Méthodologie de Calcul',
      methodologyBaseline: 'Basé sur opérateur logistique de taille moyenne (500 expéditions/mois)',
      methodologyCost1: 'Traitement manuel: 2 heures @ €35/heure × 500 expéditions = €35.000/mois',
      methodologyCost2: 'Coûts d\'erreur: 6% taux d\'erreur × €30.000 correction moyenne = €7.900/mois',
      methodologyCost3: 'Pénalités de retard: €3.750/mois en moyenne',
      methodologyRoi: 'Économies mensuelles totales: €26.650 = €319.800/an',
      methodologySources: 'Sources: International Air Transport Association (IATA) benchmarks de traitement de fret, Maritime Transport Cost Index 2024'
    }
  }
};

// Detect user's preferred language
export function detectLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  
  // Check localStorage first
  const saved = localStorage.getItem('preferredLanguage');
  if (saved && ['en', 'nl', 'de', 'fr'].includes(saved)) {
    return saved as Language;
  }
  
  // Check browser language
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith('nl')) return 'nl';
  if (browserLang.startsWith('de')) return 'de';
  if (browserLang.startsWith('fr')) return 'fr';
  
  return 'en';
}

// Save language preference
export function saveLanguage(lang: Language) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('preferredLanguage', lang);
  }
}
