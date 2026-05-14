import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import LanguageSelector from '../components/LanguageSelector';
import { detectLanguage } from '../i18n/translations';

type PageCopy = {
  metaTitle: string;
  metaDesc: string;
  back: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  section1Title: string;
  section1: string[];
  section2Title: string;
  section2: string[];
  section3Title: string;
  section3: string[];
  section4Title: string;
  section4: string[];
  section5Title: string;
  section5: string[];
  section6Title: string;
  section6: string[];
  section7Title: string;
  section7: string[];
  section8Title: string;
  section8: string[];
  section9Title: string;
  section9: string[];
  section10Title: string;
  section10: string[];
  conclusionTitle: string;
  conclusion: string[];
  ctaTitle: string;
  ctaDesc: string;
  ctaPrimary: string;
  quoteHighlight: string;
};

const copy: Record<string, PageCopy> = {
  en: {
    metaTitle: 'Our Story | From the Truck to Enterprise IT',
    metaDesc: 'From driver to DevOps engineer - the personal journey combining hands-on logistics experience with enterprise security expertise.',
    back: '← Back to Home',
    eyebrow: 'The Journey Behind This Platform',
    title: 'The Driver Who Became a DevOps Engineer',
    subtitle: 'How real-world frustration, enterprise IT experience, and security expertise came together to solve logistics problems most people never see.',
    
    section1Title: 'It Started With Frustration and Curiosity',
    section1: [
      'I didn\'t start with a grand vision about logistics. I started with frustration and curiosity.',
      'Years ago, I worked twice as a driver at Albert Heijn. My brother is still working today as a truck driver at a large logistics company. Different companies, different routes, different systems — yet we kept seeing the same patterns over and over again. That\'s when I realized this wasn\'t about one employer or one tool. These were structural problems across the industry.',
      'And once you\'ve been inside that world, you don\'t forget it.',
    ],
    
    section2Title: 'It Always Starts With Preparation',
    section2: [
      'You arrive early, get handed a scanning device, some equipment, and a short briefing about important updates. The first thing I always did was try to start the device. Not because I was eager, but because experience taught me something simple: if something is broken, you want to know before the pressure starts.',
      'Many times the battery was empty. Sometimes the connection didn\'t work. And before the day even really began, the stress was already there.',
    ],
    
    section3Title: 'Then Comes the Truck',
    section3: [
      'If you\'re lucky, it has the correct load. If not, the tension starts building immediately. You scan the truck for damage. If you see something, you have to switch to another system to report it. Hopefully the internet works. Hopefully the overview loads. Sometimes you\'re staring at a screen full of dots, trying to guess which one represents the damage you just found.',
      'You continue, because you don\'t have time to stand still.',
      'Once you leave, the GPS starts tracking. And from that moment on, the information flow becomes very limited. The planner can see where you are, but not what is actually happening. If the wrong vehicle is linked to your route, your customers don\'t appear correctly. Then the only option is calling. Waiting. Explaining. Waiting again. Eventually it gets fixed, and you move on.',
    ],
    
    section4Title: 'The Load Itself Creates Another Challenge',
    section4: [
      'Crates and pallets are not always organized in delivery order. So before leaving, I would reorganize them myself. Because if I didn\'t, I would spend the entire day jumping left and right searching for the right numbers. That costs time. That creates pressure. And no one really sees that invisible work.',
    ],
    
    section5Title: 'At the Customer Location',
    section5: [
      'You arrive and you don\'t know where the access point is. You don\'t want to disturb the customer. The planner doesn\'t always have that level of detail either. So you start searching, using Google Maps, trying to recognize the building, looking for an entrance. Eventually you find it.',
      'Then the administration starts. Arrival time on paper. Departure time on paper. Returns counted on the device. Some tasks are digital, some are manual. Often things are double-registered, simply because trust in systems is not always there yet.',
      'And once you\'re on the road, it stops feeling like a shared operation. You\'re alone, making decisions, solving problems, trying to stay on schedule. Everyone is doing their best, but the systems don\'t always support real collaboration. And when something goes wrong, it becomes difficult to reconstruct what actually happened.',
    ],
    
    section6Title: 'The Real Problem',
    section6: [
      'Seeing this again and again — in my own experience and in my brother\'s daily work — made something clear to me:',
      'The real problem isn\'t the driving. It\'s the gap between driver, planner, and customer. The systems don\'t always provide the visibility needed to truly work as one team.',
      'Too many manual tasks. Information scattered across tools. Limited real-time context when decisions matter most.',
      'That\'s where the idea started to grow.',
    ],
    
    section7Title: 'From SAP to End-to-End Thinking',
    section7: [
      'My career actually began on the IT side with SAP, because I believed strongly in the idea of end-to-end processes. The promise was simple: if everything is connected from supplier to warehouse to transport to store, the chain becomes predictable and efficient. In theory, that should solve everything.',
      'But what I saw in practice was different.',
      'The systems in the middle were often well designed, but the real world at the edges didn\'t always connect properly. Drivers, planners, warehouses, and customers were using different tools, different habits, and sometimes even paper. The beginning and the end of the chain were not always visible or reliable. And if you don\'t know exactly what comes in and what goes out, your planning will always be based on assumptions.',
      'That has a real impact further down the line. If the chain is not transparent, companies don\'t know exactly what to buy. Warehouses don\'t know exactly what to expect. Transport can\'t always optimize. And on a larger scale, even production decisions are affected. The more accurate the information flow becomes, the better you can predict demand, reduce waste, and plan earlier.',
      'That insight stayed with me.',
    ],
    
    section8Title: 'Five Years in Financial Services',
    section8: [
      'Over the years, my career moved deeper into IT. I spent more than five years working inside a financial institution, where security, reliability, and traceability are not optional — they are essential. Today I work at Rabobank as a DevOps engineer, building and maintaining applications and pipelines that support critical financial processes, including integrations around SWIFT banking.',
      'In that environment, systems must be secure, auditable, and stable under pressure. They must continue working even when parts fail. Sensitive data must be protected. Processes must be traceable. You learn how to design technology that organizations can truly depend on.',
      'And that\'s where everything came together.',
    ],
    
    section9Title: 'The Rare Combination',
    section9: [
      'I understand the daily reality of drivers. I understand the pressure on planners. I understand how end-to-end systems are supposed to work. And I know how to build secure, enterprise-grade platforms.',
      'That combination is rare.',
      'I\'ve stood on the warehouse floor and dealt with broken devices, unorganized loads, weak signal connections, and manual paperwork. At the same time, I\'ve spent years building secure infrastructure, automated pipelines, and controlled environments in one of the most demanding sectors there is: financial services.',
      'That perspective changes how I see logistics.',
    ],
    
    section10Title: 'Data Security and European Sovereignty',
    section10: [
      'There\'s another reality that is becoming more important every year: data security and sovereignty.',
      'In my work in the financial sector, I\'ve seen how critical it is for organizations to know where their data lives, who can access it, and under which laws it falls. With increasing European regulations and the growing focus on data protection, more companies are actively looking for solutions hosted within Europe, aligned with European standards and legislation.',
      'That\'s why this platform is designed with a strong European foundation in mind. Companies that prefer to keep their data within European cloud environments — aligned with European data protection frameworks and future European regulations — can choose to operate fully within that ecosystem. This gives organizations control, transparency, and confidence about where operational data is stored and processed.',
      'Especially in logistics, where routes, customer locations, and operational data are sensitive, this matters more than ever.',
    ],
    
    conclusionTitle: 'What This Makes Possible',
    conclusion: [
      'This journey started in the truck. It continued in enterprise IT and secure banking environments. And now those two worlds come together.',
      'Because when you combine hands-on operational experience, understanding of end-to-end processes, and deep technical and security knowledge, you start to see solutions others might miss.',
      'Imagine a system where planners see what is happening in real time, not just where a truck is on the map. Where drivers can quickly send photos of damage, load situations, or delivery locations. Where voice commands make reporting faster and safer. Where cargo can be identified visually so it\'s easier to find the right items. Where communication between driver, planner, and customer is simple and direct.',
      'And just as important — where the system keeps working even without an internet connection, storing information locally and syncing automatically when the signal returns.',
      'Because when something goes wrong today, it\'s often not clear what the best next step is. Without real-time insight, it\'s hard to know how full a truck is with returns, how delays affect the rest of the route, or how to adapt planning quickly.',
      'This is not about replacing people. It\'s about giving them better visibility and stronger support.',
      'Not from theory. But from having lived both sides.',
    ],
    
    ctaTitle: 'Built by Someone Who Knows Both Worlds',
    ctaDesc: 'Operational experience meets enterprise engineering and security expertise. Let\'s talk about what this can mean for your organization.',
    ctaPrimary: 'info@synergytechhub.com',
    
    quoteHighlight: 'The real problem isn\'t the driving. It\'s the gap between driver, planner, and customer.',
  },
  
  nl: {
    metaTitle: 'Ons Verhaal | Van de Vrachtwagen naar Enterprise IT',
    metaDesc: 'Van chauffeur naar DevOps engineer - de persoonlijke reis die hands-on logistiek ervaring combineert met enterprise security expertise.',
    back: '← Terug naar Home',
    eyebrow: 'De Reis Achter Dit Platform',
    title: 'De Chauffeur Die DevOps Engineer Werd',
    subtitle: 'Hoe real-world frustratie, enterprise IT ervaring, en security expertise samenkwamen om logistieke problemen op te lossen die de meeste mensen nooit zien.',
    
    section1Title: 'Het Begon Met Frustratie en Nieuwsgierigheid',
    section1: [
      'Ik begon niet met een grootse visie over logistiek. Ik begon met frustratie en nieuwsgierigheid.',
      'Jaren geleden werkte ik twee keer als chauffeur bij Albert Heijn. Mijn broer werkt vandaag nog steeds als vrachtwagenchauffeur bij een groot logistiek bedrijf. Verschillende bedrijven, verschillende routes, verschillende systemen — maar we bleven keer op keer dezelfde patronen zien. Toen realiseerde ik me dat dit niet ging over één werkgever of één tool. Dit waren structurele problemen door de hele sector.',
      'En als je eenmaal binnen die wereld bent geweest, vergeet je het niet meer.',
    ],
    
    section2Title: 'Het Begint Altijd Met Voorbereiding',
    section2: [
      'Je komt vroeg aan, krijgt een scanapparaat, wat uitrusting, en een korte briefing over belangrijke updates. Het eerste wat ik altijd deed was proberen het apparaat te starten. Niet omdat ik zo enthousiast was, maar omdat ervaring me iets simpels leerde: als iets kapot is, wil je dat weten voordat de druk begint.',
      'Vaak was de batterij leeg. Soms werkte de verbinding niet. En voordat de dag echt begon, was de stress er al.',
    ],
    
    section3Title: 'Dan Komt de Vrachtwagen',
    section3: [
      'Als je geluk hebt, heeft hij de juiste lading. Zo niet, dan begint de spanning direct op te lopen. Je scant de vrachtwagen op schade. Als je iets ziet, moet je naar een ander systeem switchen om het te melden. Hopelijk werkt het internet. Hopelijk laadt het overzicht. Soms staar je naar een scherm vol met stipjes en probeer je te raden welke de schade voorstelt die je net vond.',
      'Je gaat door, want je hebt geen tijd om stil te staan.',
      'Zodra je wegrijdt, begint de GPS met tracken. En vanaf dat moment wordt de informatievoorziening erg beperkt. De planner kan zien waar je bent, maar niet wat er daadwerkelijk gebeurt. Als de verkeerde vrachtwagen aan je route hangt, verschijnen je klanten niet correct. Dan is het enige antwoord bellen. Wachten. Uitleggen. Weer wachten. Uiteindelijk wordt het opgelost, en je gaat verder.',
    ],
    
    section4Title: 'De Lading Zelf Creëert Een Andere Uitdaging',
    section4: [
      'Kratten en pallets zijn niet altijd georganiseerd op volgorde van aflevering. Dus voordat ik vertrok, reorganiseerde ik ze zelf. Want als ik dat niet deed, zou ik de hele dag heen en weer springen op zoek naar de juiste nummers. Dat kost tijd. Dat creëert druk. En niemand ziet dat onzichtbare werk echt.',
    ],
    
    section5Title: 'Bij de Klantlocatie',
    section5: [
      'Je komt aan en je weet niet waar het toegangspunt is. Je wilt de klant niet storen. De planner heeft dat detailniveau vaak ook niet. Dus je begint te zoeken, gebruikt Google Maps, probeert het gebouw te herkennen, zoekt een ingang. Uiteindelijk vind je het.',
      'Dan begint de administratie. Aankomsttijd op papier. Vertrektijd op papier. Retouren geteld op het apparaat. Sommige taken zijn digitaal, sommige zijn handmatig. Vaak worden dingen dubbel geregistreerd, simpelweg omdat het vertrouwen in systemen er nog niet altijd is.',
      'En zodra je op de weg bent, voelt het niet meer als een gezamenlijke operatie. Je bent alleen, neemt beslissingen, lost problemen op, probeert op schema te blijven. Iedereen doet zijn best, maar de systemen ondersteunen echte samenwerking niet altijd. En als er iets misgaat, wordt het moeilijk om te reconstrueren wat er daadwerkelijk gebeurde.',
    ],
    
    section6Title: 'Het Echte Probleem',
    section6: [
      'Dit keer op keer zien — in mijn eigen ervaring en in het dagelijkse werk van mijn broer — maakte iets duidelijk voor mij:',
      'Het echte probleem is niet het rijden. Het is de kloof tussen chauffeur, planner en klant. De systemen bieden niet altijd de zichtbaarheid die nodig is om echt als één team te werken.',
      'Te veel handmatige taken. Informatie verspreid over tools. Beperkte real-time context wanneer beslissingen er het meest toe doen.',
      'Daar begon het idee te groeien.',
    ],
    
    section7Title: 'Van SAP naar End-to-End Denken',
    section7: [
      'Mijn carrière begon eigenlijk aan de IT-kant met SAP, omdat ik sterk geloofde in het idee van end-to-end processen. De belofte was simpel: als alles verbonden is van leverancier naar magazijn naar transport naar winkel, wordt de keten voorspelbaar en efficiënt. In theorie zou dat alles oplossen.',
      'Maar wat ik in de praktijk zag was anders.',
      'De systemen in het midden waren vaak goed ontworpen, maar de echte wereld aan de randen verbond niet altijd goed. Chauffeurs, planners, magazijnen en klanten gebruikten verschillende tools, verschillende gewoontes, en soms zelfs papier. Het begin en het einde van de keten waren niet altijd zichtbaar of betrouwbaar. En als je niet precies weet wat er binnenkomt en wat er uitgaat, zal je planning altijd gebaseerd zijn op aannames.',
      'Dat heeft echte impact verderop in de lijn. Als de keten niet transparant is, weten bedrijven niet precies wat ze moeten kopen. Magazijnen weten niet precies wat ze kunnen verwachten. Transport kan niet altijd optimaliseren. En op grotere schaal worden zelfs productie beslissingen beïnvloed. Hoe nauwkeuriger de informatiestroom wordt, hoe beter je vraag kunt voorspellen, verspilling kunt verminderen, en eerder kunt plannen.',
      'Dat inzicht bleef bij me.',
    ],
    
    section8Title: 'Vijf Jaar in Financiële Dienstverlening',
    section8: [
      'Door de jaren heen bewoog mijn carrière dieper de IT in. Ik werkte meer dan vijf jaar binnen een financiële instelling, waar beveiliging, betrouwbaarheid en traceerbaarheid niet optioneel zijn — ze zijn essentieel. Vandaag werk ik bij Rabobank als DevOps engineer, waar ik applicaties en pipelines bouw en onderhoud die kritieke financiële processen ondersteunen, inclusief integraties rond SWIFT banking.',
      'In die omgeving moeten systemen veilig, controleerbaar en stabiel zijn onder druk. Ze moeten blijven werken zelfs wanneer onderdelen falen. Gevoelige data moet beschermd worden. Processen moeten traceerbaar zijn. Je leert hoe je technologie ontwerpt waar organisaties echt op kunnen vertrouwen.',
      'En daar kwam alles samen.',
    ],
    
    section9Title: 'De Zeldzame Combinatie',
    section9: [
      'Ik begrijp de dagelijkse realiteit van chauffeurs. Ik begrijp de druk op planners. Ik begrijp hoe end-to-end systemen zouden moeten werken. En ik weet hoe je veilige, enterprise-grade platforms bouwt.',
      'Die combinatie is zeldzaam.',
      'Ik heb op de magazijnvloer gestaan en gewerkt met kapotte apparaten, ongeorganiseerde ladingen, zwakke signaalverbindingen en handmatig papierwerk. Tegelijkertijd heb ik jaren besteed aan het bouwen van veilige infrastructuur, geautomatiseerde pipelines, en gecontroleerde omgevingen in een van de meest veeleisende sectoren die er is: financiële dienstverlening.',
      'Dat perspectief verandert hoe ik naar logistiek kijk.',
    ],
    
    section10Title: 'Databeveiliging en Europese Soevereiniteit',
    section10: [
      'Er is een andere realiteit die elk jaar belangrijker wordt: databeveiliging en soevereiniteit.',
      'In mijn werk in de financiële sector heb ik gezien hoe cruciaal het is voor organisaties om te weten waar hun data leeft, wie er toegang toe heeft, en onder welke wetgeving het valt. Met toenemende Europese regelgeving en de groeiende focus op databescherming, zoeken meer bedrijven actief naar oplossingen die gehost worden binnen Europa, afgestemd op Europese standaarden en wetgeving.',
      'Daarom is dit platform ontworpen met een sterke Europese basis in gedachten. Bedrijven die hun data liever binnen Europese cloud-omgevingen houden — afgestemd op Europese databeschermingskaders en toekomstige Europese regelgeving — kunnen ervoor kiezen om volledig binnen dat ecosysteem te opereren. Dit geeft organisaties controle, transparantie en vertrouwen over waar operationele data wordt opgeslagen en verwerkt.',
      'Vooral in logistiek, waar routes, klantlocaties en operationele data gevoelig zijn, is dit belangrijker dan ooit.',
    ],
    
    conclusionTitle: 'Wat Dit Mogelijk Maakt',
    conclusion: [
      'Deze reis begon in de vrachtwagen. Het ging verder in enterprise IT en veilige bankomgevingen. En nu komen die twee werelden samen.',
      'Want wanneer je hands-on operationele ervaring combineert, begrip van end-to-end processen, en diepe technische en security kennis, begin je oplossingen te zien die anderen misschien missen.',
      'Stel je een systeem voor waar planners in real-time zien wat er gebeurt, niet alleen waar een vrachtwagen op de kaart staat. Waar chauffeurs snel foto\'s kunnen sturen van schade, laadsituaties of afleverlocaties. Waar spraakopdrachten rapportage sneller en veiliger maken. Waar lading visueel geïdentificeerd kan worden zodat het makkelijker is om de juiste items te vinden. Waar communicatie tussen chauffeur, planner en klant simpel en direct is.',
      'En net zo belangrijk — waar het systeem blijft werken zelfs zonder internetverbinding, informatie lokaal opslaat en automatisch synchroniseert wanneer het signaal terugkeert.',
      'Want wanneer er vandaag iets misgaat, is het vaak niet duidelijk wat de beste volgende stap is. Zonder real-time inzicht is het moeilijk om te weten hoe vol een vrachtwagen is met retouren, hoe vertragingen de rest van de route beïnvloeden, of hoe je de planning snel kunt aanpassen.',
      'Dit gaat niet over het vervangen van mensen. Het gaat over hen betere zichtbaarheid en sterkere ondersteuning geven.',
      'Niet vanuit theorie. Maar door beide kanten geleefd te hebben.',
    ],
    
    ctaTitle: 'Gebouwd Door Iemand Die Beide Werelden Kent',
    ctaDesc: 'Operationele ervaring ontmoet enterprise engineering en security expertise. Laten we praten over wat dit voor jouw organisatie kan betekenen.',
    ctaPrimary: 'Plan een Gesprek',
    
    quoteHighlight: 'Het echte probleem is niet het rijden. Het is de kloof tussen chauffeur, planner en klant.',
  },
};

export default function StoryPage() {
  const language = detectLanguage();
  const t = copy[language] || copy.en;

  return (
    <>
      <Head>
        <title>{t.metaTitle}</title>
        <meta name="description" content={t.metaDesc} />
      </Head>

      <LanguageSelector />

      <div className="page">
        <nav className="nav">
          <Link href="/">{t.back}</Link>
        </nav>

        <header className="hero">
          <div className="hero-eyebrow">{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p className="subtitle">{t.subtitle}</p>
        </header>

        <article className="story">
          <section className="story-section">
            <h2>{t.section1Title}</h2>
            {t.section1.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section">
            <h2>{t.section2Title}</h2>
            {t.section2.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section">
            <h2>{t.section3Title}</h2>
            {t.section3.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section highlight">
            <h2>{t.section4Title}</h2>
            {t.section4.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section">
            <h2>{t.section5Title}</h2>
            {t.section5.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <blockquote className="quote-highlight">
            <p>{t.quoteHighlight}</p>
          </blockquote>

          <section className="story-section accent">
            <h2>{t.section6Title}</h2>
            {t.section6.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section">
            <h2>{t.section7Title}</h2>
            {t.section7.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section highlight">
            <h2>{t.section8Title}</h2>
            {t.section8.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section accent">
            <h2>{t.section9Title}</h2>
            {t.section9.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section">
            <h2>{t.section10Title}</h2>
            {t.section10.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="story-section conclusion">
            <h2>{t.conclusionTitle}</h2>
            {t.conclusion.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        </article>

        <section className="cta">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaDesc}</p>
          <div className="hero-cta">
            <a href="mailto:info@synergytechhub.com" className="btn primary">{t.ctaPrimary}</a>
            <Link href="/cargo-assistant" className="btn ghost">View Cargo Assistant</Link>
          </div>
        </section>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Literata:ital,wght@0,400;0,600;0,700;1,400&display=swap');

        :global(body) {
          background: #f7f6f3;
        }

        .page {
          font-family: 'Space Grotesk', system-ui, -apple-system, sans-serif;
          color: #0f172a;
          max-width: 900px;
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
          background: linear-gradient(135deg, #ccfbf1 0%, #e0e7ff 50%, #fef3c7 100%);
          border-radius: 24px;
          padding: 64px 48px;
          margin-bottom: 60px;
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
          font-size: clamp(2rem, 4vw, 3rem);
          margin: 0 0 20px;
          font-weight: 700;
          line-height: 1.1;
        }

        .subtitle {
          font-size: 1.1rem;
          color: #334155;
          line-height: 1.6;
          margin: 0;
        }

        .story {
          background: #ffffff;
          border-radius: 20px;
          padding: 60px 50px;
          box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
          margin-bottom: 60px;
        }

        .story-section {
          margin-bottom: 48px;
        }

        .story-section:last-child {
          margin-bottom: 0;
        }

        .story-section h2 {
          font-size: 1.6rem;
          margin: 0 0 20px;
          font-weight: 700;
          color: #0f172a;
        }

        .story-section p {
          font-family: 'Literata', Georgia, serif;
          font-size: 1.1rem;
          line-height: 1.8;
          color: #1e293b;
          margin: 0 0 16px;
        }

        .story-section.highlight {
          background: #f8fafc;
          border-left: 4px solid #f97316;
          padding: 28px;
          border-radius: 12px;
        }

        .story-section.accent {
          background: #f0fdfa;
          border: 2px solid #14b8a6;
          padding: 32px;
          border-radius: 16px;
        }

        .story-section.conclusion {
          background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%);
          padding: 36px;
          border-radius: 16px;
          border: 1px solid #c7d2fe;
        }

        .quote-highlight {
          background: #0f172a;
          color: #f8fafc;
          padding: 40px 50px;
          border-radius: 16px;
          margin: 60px 0;
          border-left: 6px solid #fbbf24;
        }

        .quote-highlight p {
          font-family: 'Literata', Georgia, serif;
          font-size: 1.4rem;
          line-height: 1.6;
          margin: 0;
          font-style: italic;
          font-weight: 600;
        }

        .cta {
          text-align: center;
          background: #0f172a;
          color: #f8fafc;
          padding: 60px 40px;
          border-radius: 24px;
        }

        .cta h2 {
          font-size: 2rem;
          margin: 0 0 16px;
        }

        .cta p {
          color: #cbd5e1;
          margin-bottom: 30px;
          font-size: 1.1rem;
        }

        .hero-cta {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .btn {
          padding: 14px 26px;
          border-radius: 999px;
          text-decoration: none;
          font-weight: 600;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          display: inline-block;
        }

        .btn.primary {
          background: #f97316;
          color: #ffffff;
          box-shadow: 0 12px 24px rgba(15, 118, 110, 0.25);
        }

        .btn.ghost {
          border: 2px solid #f97316;
          color: #f97316;
          background: #ffffff;
        }

        .btn:hover {
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .hero {
            padding: 42px 28px;
          }

          .story {
            padding: 40px 24px;
          }

          .story-section h2 {
            font-size: 1.3rem;
          }

          .story-section p {
            font-size: 1rem;
          }

          .quote-highlight {
            padding: 30px 24px;
          }

          .quote-highlight p {
            font-size: 1.2rem;
          }

          .cta {
            padding: 40px 24px;
          }
        }
      `}</style>
    </>
  );
}
