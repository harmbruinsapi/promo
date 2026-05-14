import React from 'react';
import Head from 'next/head';
import styles from '../styles/Legal.module.css';

export default function TermsOfService() {
  return (
    <>
      <Head>
        <title>Servicevoorwaarden - SynergyTechHub</title>
        <meta name="description" content="Algemene voorwaarden voor het gebruik van SynergyTechHub diensten" />
      </Head>

      <div className={styles.legalContainer}>
        <div className={styles.legalHeader}>
          <h1>Algemene Servicevoorwaarden</h1>
          <p className={styles.lastUpdated}>Laatst bijgewerkt: 29 november 2025</p>
        </div>

        <div className={styles.legalContent}>
          <section className={styles.section}>
            <h2>1. Definities</h2>
            <p>In deze Algemene Voorwaarden wordt verstaan onder:</p>
            <ul>
              <li><strong>SynergyTechHub:</strong> De dienstverlener, gevestigd te Nederland, KvK nummer [invoegen], BTW nummer [invoegen].</li>
              <li><strong>Klant:</strong> De natuurlijke of rechtspersoon die gebruik maakt van de diensten van SynergyTechHub.</li>
              <li><strong>Diensten:</strong> Alle door SynergyTechHub aangeboden cloud-gebaseerde SaaS-oplossingen, hosting, en gerelateerde diensten.</li>
              <li><strong>Platform:</strong> De technische infrastructuur waarop de diensten worden aangeboden.</li>
              <li><strong>Overeenkomst:</strong> De tussen partijen tot stand gekomen overeenkomst waarop deze voorwaarden van toepassing zijn.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>2. Toepasselijkheid</h2>
            <p>2.1. Deze Algemene Voorwaarden zijn van toepassing op alle aanbiedingen, offertes en overeenkomsten tussen SynergyTechHub en de Klant.</p>
            <p>2.2. Afwijkingen van deze voorwaarden zijn slechts geldig indien deze uitdrukkelijk schriftelijk zijn overeengekomen.</p>
            <p>2.3. De toepasselijkheid van eventuele inkoop- of andere voorwaarden van de Klant wordt uitdrukkelijk van de hand gewezen.</p>
            <p>2.4. Indien één of meerdere bepalingen in deze Algemene Voorwaarden nietig zijn of vernietigd worden, blijven de overige bepalingen onverminderd van kracht.</p>
          </section>

          <section className={styles.section}>
            <h2>3. Aanbod en Totstandkoming Overeenkomst</h2>
            <p>3.1. Alle aanbiedingen zijn vrijblijvend, tenzij uitdrukkelijk anders vermeld.</p>
            <p>3.2. De overeenkomst komt tot stand door acceptatie van het aanbod door de Klant, hetzij schriftelijk, hetzij via elektronische bevestiging.</p>
            <p>3.3. SynergyTechHub behoudt zich het recht voor om aanvragen voor dienstverlening te weigeren zonder opgave van redenen.</p>
            <p>3.4. Bij provisioning van een nieuwe dienst ontvangt de Klant een bevestigingsmail met de configuratiedetails en inloggegevens.</p>
          </section>

          <section className={styles.section}>
            <h2>4. Dienstverlening</h2>
            <p>4.1. SynergyTechHub zal zich inspannen om de Diensten met de grootst mogelijke zorgvuldigheid en conform de afgesproken specificaties uit te voeren.</p>
            <p>4.2. SynergyTechHub streeft naar een beschikbaarheid van 99.5% op maandbasis, met uitzondering van gepland onderhoud.</p>
            <p>4.3. Gepland onderhoud wordt minimaal 48 uur van tevoren aangekondigd via e-mail en het klantenportaal.</p>
            <p>4.4. SynergyTechHub behoudt zich het recht voor de Diensten te wijzigen of uit te breiden. Wezenlijke wijzigingen worden tijdig aangekondigd.</p>
            <p>4.5. De Klant is verantwoordelijk voor het gebruik van de Diensten conform de wet- en regelgeving en deze voorwaarden.</p>
          </section>

          <section className={styles.section}>
            <h2>5. Toegang en Beveiliging</h2>
            <p>5.1. De Klant ontvangt unieke inloggegevens voor toegang tot de Diensten. Deze zijn strikt persoonlijk en mogen niet worden gedeeld.</p>
            <p>5.2. De Klant is verantwoordelijk voor het vertrouwelijk houden van inloggegevens en voor alle activiteiten die onder deze gegevens plaatsvinden.</p>
            <p>5.3. Bij vermoeden van misbruik of ongeautoriseerde toegang dient de Klant SynergyTechHub onmiddellijk te informeren.</p>
            <p>5.4. SynergyTechHub implementeert passende technische en organisatorische beveiligingsmaatregelen conform ISO 27001 en NEN 7510 normen.</p>
            <p>5.5. SynergyTechHub voert regelmatig beveiligingsaudits uit en past waar nodig beveiligingsmaatregelen aan.</p>
          </section>

          <section className={styles.section}>
            <h2>6. Gegevensverwerking en Privacy</h2>
            <p>6.1. SynergyTechHub verwerkt persoonsgegevens conform de Algemene Verordening Gegevensbescherming (AVG/GDPR).</p>
            <p>6.2. Voor details over de verwerking van persoonsgegevens verwijzen wij naar ons Privacybeleid.</p>
            <p>6.3. Bij verwerking van persoonsgegevens in opdracht van de Klant is de Verwerkersovereenkomst van toepassing.</p>
            <p>6.4. De Klant garandeert dat alle door hem verstrekte gegevens rechtmatig zijn verkregen en verwerkt.</p>
            <p>6.5. Dataopslag vindt plaats binnen de Europese Economische Ruimte (EER) conform GDPR-vereisten.</p>
          </section>

          <section className={styles.section}>
            <h2>7. Back-ups en Dataverlies</h2>
            <p>7.1. SynergyTechHub maakt dagelijks automatische back-ups van klantgegevens met een retentieperiode van 30 dagen.</p>
            <p>7.2. De Klant blijft te allen tijde zelf verantwoordelijk voor het maken van eigen back-ups van essentiële gegevens.</p>
            <p>7.3. SynergyTechHub kan niet aansprakelijk worden gesteld voor dataverlies, behoudens in geval van opzet of grove nalatigheid.</p>
            <p>7.4. Herstel van gegevens uit back-ups kan tegen meerkosten worden uitgevoerd, tenzij het dataverlies te wijten is aan SynergyTechHub.</p>
          </section>

          <section className={styles.section}>
            <h2>8. Prijzen en Betaling</h2>
            <p>8.1. Alle genoemde prijzen zijn exclusief BTW en andere heffingen, tenzij anders vermeld.</p>
            <p>8.2. Facturering vindt plaats conform de overeengekomen betalingstermijn (maandelijks, kwartaal of jaarlijks vooraf).</p>
            <p>8.3. Betaling dient te geschieden binnen 14 dagen na factuurdatum, tenzij schriftelijk anders overeengekomen.</p>
            <p>8.4. Bij niet-tijdige betaling is de Klant van rechtswege in verzuim en is SynergyTechHub gerechtigd wettelijke rente en incassokosten in rekening te brengen.</p>
            <p>8.5. SynergyTechHub behoudt zich het recht voor bij niet-betaling de dienstverlening op te schorten zonder voorafgaande ingebrekestelling.</p>
            <p>8.6. Prijsaanpassingen worden minimaal 60 dagen van tevoren schriftelijk aangekondigd.</p>
          </section>

          <section className={styles.section}>
            <h2>9. Intellectueel Eigendom</h2>
            <p>9.1. Alle intellectuele eigendomsrechten op de Diensten, het Platform, software, documentatie en andere materialen berusten bij SynergyTechHub of haar licentiegevers.</p>
            <p>9.2. De Klant verkrijgt uitsluitend een niet-exclusief, niet-overdraagbaar gebruiksrecht voor de duur van de overeenkomst.</p>
            <p>9.3. Het is de Klant niet toegestaan de software te kopiëren, te wijzigen, te reverse-engineeren of anderszins te bewerken.</p>
            <p>9.4. Alle door de Klant aangeleverde content blijft eigendom van de Klant. SynergyTechHub verkrijgt slechts een gebruiksrecht voor uitvoering van de dienstverlening.</p>
          </section>

          <section className={styles.section}>
            <h2>10. Aansprakelijkheid</h2>
            <p>10.1. De totale aansprakelijkheid van SynergyTechHub voor toerekenbare tekortkomingen is beperkt tot het bedrag dat in het desbetreffende geval door de aansprakelijkheidsverzekering wordt uitbetaald, vermeerderd met het eigen risico.</p>
            <p>10.2. Indien om welke reden dan ook geen uitkering plaatsvindt, is de aansprakelijkheid beperkt tot maximaal het bedrag van de door de Klant betaalde vergoeding over de drie maanden voorafgaand aan het schademoment.</p>
            <p>10.3. SynergyTechHub is nimmer aansprakelijk voor indirecte schade, waaronder gevolgschade, gederfde winst, gemiste besparingen en schade door bedrijfsstagnatie.</p>
            <p>10.4. De Klant vrijwaart SynergyTechHub voor alle aanspraken van derden die verband houden met het gebruik van de Diensten door de Klant.</p>
            <p>10.5. In geval van overmacht is SynergyTechHub niet gehouden tot nakoming van enige verplichting jegens de Klant.</p>
          </section>

          <section className={styles.section}>
            <h2>11. Fair Use en Acceptabel Gebruik</h2>
            <p>11.1. De Klant verplicht zich de Diensten niet te gebruiken voor onrechtmatige doeleinden of in strijd met de wet.</p>
            <p>11.2. Het is de Klant verboden om:</p>
            <ul>
              <li>Spam, malware of andere schadelijke software te verspreiden</li>
              <li>Inbreuk te maken op intellectuele eigendomsrechten van derden</li>
              <li>De veiligheid of integriteit van het Platform te ondermijnen</li>
              <li>Onevenredige belasting op de infrastructuur te veroorzaken</li>
              <li>Toegang te verkrijgen tot systemen of data waar geen toestemming voor is verleend</li>
            </ul>
            <p>11.3. Bij overtreding van deze bepalingen is SynergyTechHub gerechtigd de dienstverlening onmiddellijk op te schorten of te beëindigen.</p>
          </section>

          <section className={styles.section}>
            <h2>12. Looptijd en Beëindiging</h2>
            <p>12.1. De overeenkomst wordt aangegaan voor de overeengekomen looptijd en wordt automatisch verlengd, tenzij tijdig opgezegd.</p>
            <p>12.2. Opzegging dient schriftelijk te geschieden met inachtneming van een opzegtermijn van één maand voor het einde van de looptijd.</p>
            <p>12.3. Bij opzegging restitueren wij geen reeds betaalde bedragen voor niet-gebruikte diensten, tenzij anders overeengekomen.</p>
            <p>12.4. SynergyTechHub is gerechtigd de overeenkomst zonder opzegtermijn te beëindigen bij:</p>
            <ul>
              <li>Ernstige tekortkomingen van de Klant</li>
              <li>Faillissement of surseance van betaling van de Klant</li>
              <li>Liquidatie van de onderneming van de Klant</li>
            </ul>
            <p>12.5. Na beëindiging blijven klantgegevens nog 30 dagen beschikbaar voor export, waarna deze definitief worden verwijderd.</p>
          </section>

          <section className={styles.section}>
            <h2>13. Geheimhouding</h2>
            <p>13.1. Beide partijen verplichten zich tot geheimhouding van alle vertrouwelijke informatie die zij in het kader van de overeenkomst verkrijgen.</p>
            <p>13.2. Deze verplichting geldt niet voor informatie die:</p>
            <ul>
              <li>Publiekelijk bekend is of wordt zonder toedoen van de ontvangende partij</li>
              <li>Reeds in bezit was van de ontvangende partij</li>
              <li>Openbaar gemaakt moet worden op grond van een wettelijke verplichting</li>
            </ul>
            <p>13.3. De geheimhoudingsverplichting blijft van kracht na beëindiging van de overeenkomst.</p>
          </section>

          <section className={styles.section}>
            <h2>14. Compliance en Regelgeving</h2>
            <p>14.1. SynergyTechHub voldoet aan relevante wet- en regelgeving, waaronder:</p>
            <ul>
              <li>Algemene Verordening Gegevensbescherming (AVG/GDPR)</li>
              <li>Telecommunicatiewet</li>
              <li>Wet bescherming persoonsgegevens (waar van toepassing)</li>
              <li>NEN 7510 en ISO 27001 informatiebeveiliging</li>
              <li>eIDAS-verordening voor elektronische identificatie</li>
            </ul>
            <p>14.2. Voor klanten in gereguleerde sectoren (financieel, zorg) kunnen aanvullende voorwaarden van toepassing zijn.</p>
            <p>14.3. De Klant garandeert dat het gebruik van de Diensten in overeenstemming is met alle op hem van toepassing zijnde wet- en regelgeving.</p>
          </section>

          <section className={styles.section}>
            <h2>15. Wijziging Voorwaarden</h2>
            <p>15.1. SynergyTechHub behoudt zich het recht voor deze Algemene Voorwaarden te wijzigen.</p>
            <p>15.2. Wijzigingen worden minimaal 30 dagen voor inwerkingtreding per e-mail en via het klantenportaal bekendgemaakt.</p>
            <p>15.3. Indien de Klant niet akkoord gaat met de wijzigingen, heeft hij het recht de overeenkomst tegen de ingangsdatum van de nieuwe voorwaarden op te zeggen.</p>
            <p>15.4. Voortzetting van het gebruik van de Diensten na de ingangsdatum geldt als aanvaarding van de gewijzigde voorwaarden.</p>
          </section>

          <section className={styles.section}>
            <h2>16. Geschillenbeslechting</h2>
            <p>16.1. Op alle overeenkomsten tussen SynergyTechHub en de Klant is Nederlands recht van toepassing.</p>
            <p>16.2. Alle geschillen voortvloeiend uit of verband houdend met deze overeenkomst worden voorgelegd aan de bevoegde rechter in het arrondissement waar SynergyTechHub is gevestigd.</p>
            <p>16.3. Partijen zullen zich eerst inspannen om geschillen in onderling overleg op te lossen alvorens een beroep te doen op de rechter.</p>
          </section>

          <section className={styles.section}>
            <h2>17. Contactgegevens</h2>
            <div className={styles.contactInfo}>
              <p><strong>SynergyTechHub</strong></p>
              <p>Adres: [Bedrijfsadres]</p>
              <p>KvK nummer: [KvK nummer]</p>
              <p>BTW nummer: [BTW nummer]</p>
              <p>E-mail: legal@synergytechhub.com</p>
              <p>Telefoon: [Telefoonnummer]</p>
            </div>
            <p>Voor vragen over deze voorwaarden kunt u contact opnemen via bovenstaande gegevens.</p>
          </section>

          <section className={styles.section}>
            <h2>18. Klachten</h2>
            <p>18.1. Indien de Klant een klacht heeft over de dienstverlening, dient deze zo spoedig mogelijk, doch uiterlijk binnen 14 dagen na de aanleiding, schriftelijk te worden gemeld.</p>
            <p>18.2. SynergyTechHub zal de klacht binnen 14 dagen na ontvangst inhoudelijk beantwoorden.</p>
            <p>18.3. Indien een klacht een langere behandeltijd vergt, wordt binnen 14 dagen een ontvangstbevestiging gestuurd met een indicatie van de verwachte behandelduur.</p>
          </section>

          <div className={styles.acceptance}>
            <p><strong>Door gebruik te maken van de diensten van SynergyTechHub verklaart u akkoord te gaan met deze Algemene Servicevoorwaarden.</strong></p>
            <p className={styles.lastUpdated}>Versie 1.0 - 29 november 2025</p>
          </div>
        </div>

        <div className={styles.legalFooter}>
          <a href="/privacy-policy">← Privacybeleid</a>
          <a href="/">Terug naar homepage</a>
        </div>
      </div>
    </>
  );
}
