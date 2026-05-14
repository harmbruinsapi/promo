import React from 'react';
import Head from 'next/head';
import styles from '../styles/Legal.module.css';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacybeleid - SynergyTechHub</title>
        <meta name="description" content="Privacybeleid en gegevensbescherming bij SynergyTechHub" />
      </Head>

      <div className={styles.legalContainer}>
        <div className={styles.legalHeader}>
          <h1>Privacybeleid</h1>
          <p className={styles.lastUpdated}>Laatst bijgewerkt: 29 november 2025</p>
          <p className={styles.gdprBadge}>🔒 GDPR/AVG Compliant</p>
        </div>

        <div className={styles.legalContent}>
          <section className={styles.section}>
            <h2>1. Inleiding</h2>
            <p>SynergyTechHub B.V. (hierna: "SynergyTechHub", "wij", "ons" of "onze") hecht grote waarde aan de bescherming van uw persoonsgegevens en privacy. Dit privacybeleid beschrijft hoe wij persoonsgegevens verzamelen, gebruiken, delen en beschermen in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG/GDPR).</p>
            <p>Dit privacybeleid is van toepassing op alle diensten die wij aanbieden via ons platform en alle gerelateerde communicatie.</p>
          </section>

          <section className={styles.section}>
            <h2>2. Verwerkingsverantwoordelijke</h2>
            <div className={styles.contactInfo}>
              <p><strong>SynergyTechHub B.V.</strong></p>
              <p>Adres: [Bedrijfsadres]</p>
              <p>KvK nummer: [KvK nummer]</p>
              <p>BTW nummer: [BTW nummer]</p>
              <p>E-mail: privacy@synergytechhub.com</p>
              <p>Telefoon: [Telefoonnummer]</p>
              <p>Functionaris Gegevensbescherming (DPO): dpo@synergytechhub.com</p>
            </div>
          </section>

          <section className={styles.section}>
            <h2>3. Welke Persoonsgegevens Verzamelen Wij?</h2>
            
            <h3>3.1. Gegevens die u verstrekt</h3>
            <ul>
              <li><strong>Accountgegevens:</strong> Naam, e-mailadres, telefoonnummer, bedrijfsnaam, functietitel</li>
              <li><strong>Authenticatiegegevens:</strong> Google OAuth gegevens (e-mail, naam, profielfoto)</li>
              <li><strong>Facturatiegegevens:</strong> Factuuradres, BTW-nummer, betalingsinformatie</li>
              <li><strong>Communicatiegegevens:</strong> Correspondentie via e-mail, support tickets, chatberichten</li>
              <li><strong>Content gegevens:</strong> Documenten, bestanden en andere content die u uploadt naar onze diensten</li>
            </ul>

            <h3>3.2. Automatisch verzamelde gegevens</h3>
            <ul>
              <li><strong>Technische gegevens:</strong> IP-adres, browsertype, besturingssysteem, apparaatinformatie</li>
              <li><strong>Gebruiksgegevens:</strong> Inlogtijden, gebruikte functies, klikgedrag, sessieduur</li>
              <li><strong>Logbestanden:</strong> Systeemlogboeken voor beveiliging, troubleshooting en prestatiemonitoring</li>
              <li><strong>Cookies en tracking:</strong> Zie sectie 9 voor gedetailleerde informatie</li>
            </ul>

            <h3>3.3. Gegevens van derden</h3>
            <ul>
              <li><strong>Google OAuth:</strong> Naam, e-mailadres, profielfoto (alleen met uw toestemming)</li>
              <li><strong>Betalingsproviders:</strong> Transactiebevestigingen (zonder volledige creditcardgegevens)</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>4. Doeleinden van Gegevensverwerking</h2>
            
            <h3>4.1. Dienstverlening</h3>
            <p><strong>Rechtsgrond:</strong> Uitvoering overeenkomst</p>
            <ul>
              <li>Account aanmaken en beheren</li>
              <li>Toegang verlenen tot onze diensten</li>
              <li>Provisioning van customer stacks en infrastructuur</li>
              <li>Technische ondersteuning en klantenservice</li>
              <li>Verwerking van betalingen en facturering</li>
            </ul>

            <h3>4.2. Beveiliging en Integriteit</h3>
            <p><strong>Rechtsgrond:</strong> Gerechtvaardigd belang</p>
            <ul>
              <li>Detectie en preventie van fraude en misbruik</li>
              <li>Bescherming tegen cyberaanvallen en ongeautoriseerde toegang</li>
              <li>Audittrails en logging voor compliance</li>
              <li>Back-ups en disaster recovery</li>
              <li>Monitoring van systeemprestaties en stabiliteit</li>
            </ul>

            <h3>4.3. Verbetering van Diensten</h3>
            <p><strong>Rechtsgrond:</strong> Gerechtvaardigd belang</p>
            <ul>
              <li>Analyse van gebruikspatronen en functionaliteit</li>
              <li>Ontwikkeling van nieuwe functies en diensten</li>
              <li>Optimalisatie van gebruikerservaring</li>
              <li>Technische troubleshooting en bugfixing</li>
            </ul>

            <h3>4.4. Communicatie</h3>
            <p><strong>Rechtsgrond:</strong> Gerechtvaardigd belang / Toestemming</p>
            <ul>
              <li>Versturen van service-gerelateerde berichten en notificaties</li>
              <li>Informatie over onderhoudsvensters en updates</li>
              <li>Nieuwsbrieven en marketing (alleen met expliciete toestemming)</li>
              <li>Klanttevredenheidsonderzoeken</li>
            </ul>

            <h3>4.5. Wettelijke Verplichtingen</h3>
            <p><strong>Rechtsgrond:</strong> Wettelijke verplichting</p>
            <ul>
              <li>Naleving van fiscale verplichtingen</li>
              <li>Voldoen aan gerechtelijke bevelen</li>
              <li>Compliance met financiële regelgeving</li>
              <li>Bewaren van administratie conform wet- en regelgeving</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>5. Gegevensopslag en Bewaartermijnen</h2>
            
            <h3>5.1. Locatie van opslag</h3>
            <p>Alle persoonsgegevens worden opgeslagen binnen de Europese Economische Ruimte (EER) op servers gevestigd in Nederland en/of andere EU-landen. Dit waarborgt de hoogste privacybescherming conform GDPR-wetgeving.</p>

            <h3>5.2. Bewaartermijnen</h3>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Type Gegevens</th>
                  <th>Bewaartermijn</th>
                  <th>Reden</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Accountgegevens (actief)</td>
                  <td>Duur van overeenkomst</td>
                  <td>Dienstverlening</td>
                </tr>
                <tr>
                  <td>Accountgegevens (beëindigd)</td>
                  <td>30 dagen na beëindiging</td>
                  <td>Mogelijkheid tot heractivering</td>
                </tr>
                <tr>
                  <td>Facturatiegegevens</td>
                  <td>7 jaar</td>
                  <td>Fiscale wetgeving</td>
                </tr>
                <tr>
                  <td>Communicatielogboeken</td>
                  <td>2 jaar</td>
                  <td>Klantenservice en geschillen</td>
                </tr>
                <tr>
                  <td>Technische logs</td>
                  <td>90 dagen</td>
                  <td>Beveiliging en troubleshooting</td>
                </tr>
                <tr>
                  <td>Audittrails</td>
                  <td>7 jaar</td>
                  <td>Compliance en juridische vereisten</td>
                </tr>
                <tr>
                  <td>Back-ups</td>
                  <td>30 dagen</td>
                  <td>Disaster recovery</td>
                </tr>
                <tr>
                  <td>Marketingtoestemming</td>
                  <td>Tot intrekking</td>
                  <td>Toestemming gebruiker</td>
                </tr>
              </tbody>
            </table>

            <h3>5.3. Verwijdering</h3>
            <p>Na afloop van de bewaartermijn worden persoonsgegevens definitief en veilig verwijderd conform beveiligingsprotocollen.</p>
          </section>

          <section className={styles.section}>
            <h2>6. Delen van Persoonsgegevens</h2>
            
            <h3>6.1. Verwerkers</h3>
            <p>Wij maken gebruik van derden voor bepaalde diensten. Deze partijen verwerken persoonsgegevens uitsluitend in opdracht van ons:</p>
            <ul>
              <li><strong>Hosting providers:</strong> OVHcloud (servers in EU)</li>
              <li><strong>Cloud infrastructure:</strong> Docker, PostgreSQL (zelf gehost in EU)</li>
              <li><strong>Authenticatie:</strong> Google OAuth (optioneel, met toestemming)</li>
              <li><strong>E-mail diensten:</strong> [E-mail provider] (servers in EU)</li>
              <li><strong>Monitoring:</strong> [Monitoring tool] (servers in EU)</li>
            </ul>
            <p>Met al deze partijen hebben wij verwerkersovereenkomsten gesloten conform artikel 28 AVG.</p>

            <h3>6.2. Wettelijke verplichting</h3>
            <p>Wij kunnen gegevens delen wanneer dit wettelijk verplicht is, bijvoorbeeld bij:</p>
            <ul>
              <li>Gerechtelijke bevelen</li>
              <li>Verzoeken van toezichthouders</li>
              <li>Fiscale controles</li>
              <li>Opsporingsonderzoeken (met machtiging)</li>
            </ul>

            <h3>6.3. Geen verkoop aan derden</h3>
            <p><strong>Wij verkopen uw persoonsgegevens NOOIT aan derden voor marketingdoeleinden.</strong></p>
          </section>

          <section className={styles.section}>
            <h2>7. Beveiliging van Persoonsgegevens</h2>
            
            <h3>7.1. Technische maatregelen</h3>
            <ul>
              <li><strong>Encryptie:</strong> TLS/SSL voor alle data in transit, AES-256 voor data at rest</li>
              <li><strong>Toegangscontrole:</strong> Multi-factor authenticatie (MFA) voor administratieve toegang</li>
              <li><strong>Netwerk beveiliging:</strong> Firewalls, intrusion detection systems, DDoS-bescherming</li>
              <li><strong>Isolatie:</strong> Customer data isolation via containerisatie</li>
              <li><strong>Monitoring:</strong> 24/7 beveiligingsmonitoring en alerting</li>
              <li><strong>Patching:</strong> Regelmatige security updates en patches</li>
            </ul>

            <h3>7.2. Organisatorische maatregelen</h3>
            <ul>
              <li><strong>Need-to-know principe:</strong> Beperkte toegang alleen voor bevoegd personeel</li>
              <li><strong>Privacy training:</strong> Verplichte training voor alle medewerkers</li>
              <li><strong>Incident response plan:</strong> Gedocumenteerde procedures voor datalekken</li>
              <li><strong>Audits:</strong> Jaarlijkse externe security audits</li>
              <li><strong>Contracten:</strong> Geheimhoudingsverklaringen voor alle medewerkers</li>
            </ul>

            <h3>7.3. Compliance certificeringen</h3>
            <ul>
              <li>ISO 27001 Informatiebeveiliging (in proces)</li>
              <li>NEN 7510 Informatiebeveiliging in de zorg (waar van toepassing)</li>
              <li>SOC 2 Type II (gepland)</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>8. Uw Rechten onder de AVG/GDPR</h2>
            
            <p>Als betrokkene heeft u de volgende rechten met betrekking tot uw persoonsgegevens:</p>

            <h3>8.1. Recht op inzage (Art. 15 AVG)</h3>
            <p>U heeft het recht om te weten of en welke persoonsgegevens wij van u verwerken. U kunt een kopie opvragen van deze gegevens.</p>

            <h3>8.2. Recht op rectificatie (Art. 16 AVG)</h3>
            <p>U kunt vragen om onjuiste of onvolledige persoonsgegevens te corrigeren of aan te vullen.</p>

            <h3>8.3. Recht op verwijdering / 'recht op vergetelheid' (Art. 17 AVG)</h3>
            <p>U kunt vragen om uw persoonsgegevens te verwijderen wanneer:</p>
            <ul>
              <li>De gegevens niet meer nodig zijn voor de doeleinden</li>
              <li>U uw toestemming intrekt en er geen andere rechtsgrond is</li>
              <li>U bezwaar maakt en er geen legitieme gronden zijn</li>
              <li>De gegevens onrechtmatig zijn verwerkt</li>
            </ul>
            <p><em>Let op: Wij mogen/moeten bepaalde gegevens bewaren vanwege wettelijke verplichtingen (bijv. fiscale administratie).</em></p>

            <h3>8.4. Recht op beperking van verwerking (Art. 18 AVG)</h3>
            <p>U kunt vragen de verwerking te beperken wanneer:</p>
            <ul>
              <li>U de juistheid van de gegevens betwist</li>
              <li>De verwerking onrechtmatig is maar u geen verwijdering wilt</li>
              <li>Wij de gegevens niet meer nodig hebben maar u ze nodig heeft voor een rechtsclaim</li>
              <li>U bezwaar heeft gemaakt en er nog wordt beoordeeld</li>
            </ul>

            <h3>8.5. Recht op dataportabiliteit (Art. 20 AVG)</h3>
            <p>U kunt uw persoonsgegevens in een gestructureerd, gangbaar en machineleesbaar formaat ontvangen en overdragen aan een andere dienstverlener.</p>

            <h3>8.6. Recht van bezwaar (Art. 21 AVG)</h3>
            <p>U kunt bezwaar maken tegen verwerking op basis van gerechtvaardigd belang of voor direct marketing doeleinden.</p>

            <h3>8.7. Recht om toestemming in te trekken</h3>
            <p>Wanneer verwerking is gebaseerd op toestemming, kunt u deze te allen tijde intrekken.</p>

            <h3>8.8. Geautomatiseerde besluitvorming en profiling</h3>
            <p>Wij maken <strong>geen</strong> gebruik van geautomatiseerde besluitvorming of profiling die rechtsgevolgen heeft voor u.</p>

            <h3>8.9. Hoe kunt u uw rechten uitoefenen?</h3>
            <p>U kunt een verzoek indienen via:</p>
            <ul>
              <li><strong>E-mail:</strong> privacy@synergytechhub.com</li>
              <li><strong>Portal:</strong> Via uw accountinstellingen in het klantenportaal</li>
              <li><strong>Post:</strong> [Bedrijfsadres], t.a.v. Functionaris Gegevensbescherming</li>
            </ul>
            <p>Wij reageren binnen <strong>1 maand</strong> op uw verzoek (in complexe gevallen kan dit verlengd worden tot 3 maanden).</p>
          </section>

          <section className={styles.section}>
            <h2>9. Cookies en Tracking Technologieën</h2>
            
            <h3>9.1. Soorten cookies die wij gebruiken</h3>
            
            <h4>Strikt noodzakelijke cookies (geen toestemming vereist)</h4>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Cookie</th>
                  <th>Doel</th>
                  <th>Bewaartermijn</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>session_token</td>
                  <td>Inlogstatus beheren</td>
                  <td>Sessie</td>
                </tr>
                <tr>
                  <td>csrf_token</td>
                  <td>Beveiliging tegen CSRF-aanvallen</td>
                  <td>Sessie</td>
                </tr>
                <tr>
                  <td>cookie_consent</td>
                  <td>Onthouden van cookievoorkeuren</td>
                  <td>1 jaar</td>
                </tr>
              </tbody>
            </table>

            <h4>Functionele cookies (toestemming vereist)</h4>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Cookie</th>
                  <th>Doel</th>
                  <th>Bewaartermijn</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>language_pref</td>
                  <td>Taalvoorkeur onthouden</td>
                  <td>1 jaar</td>
                </tr>
                <tr>
                  <td>ui_settings</td>
                  <td>Dashboard voorkeuren</td>
                  <td>6 maanden</td>
                </tr>
              </tbody>
            </table>

            <h4>Analytische cookies (toestemming vereist)</h4>
            <p>Wij gebruiken <strong>geen</strong> externe analytics zoals Google Analytics. Eventuele analytics zijn geanonimiseerd en zelf gehost.</p>

            <h3>9.2. Cookies beheren</h3>
            <p>U kunt cookies beheren via:</p>
            <ul>
              <li>Uw browserinstellingen (cookies blokkeren of verwijderen)</li>
              <li>Het cookie-instellingenpaneel op onze website</li>
              <li>Opt-out tools voor specifieke diensten</li>
            </ul>
            <p><em>Let op: Het uitschakelen van noodzakelijke cookies kan de functionaliteit van onze diensten beperken.</em></p>
          </section>

          <section className={styles.section}>
            <h2>10. Datalekken en Incidenten</h2>
            
            <h3>10.1. Preventie</h3>
            <p>Wij nemen uitgebreide beveiligingsmaatregelen om datalekken te voorkomen (zie sectie 7).</p>

            <h3>10.2. Incident response</h3>
            <p>Bij een (vermoeden van) datalek volgen wij een gedocumenteerd incident response plan:</p>
            <ul>
              <li><strong>Binnen 24 uur:</strong> Interne beoordeling en containment</li>
              <li><strong>Binnen 72 uur:</strong> Melding aan Autoriteit Persoonsgegevens (indien vereist)</li>
              <li><strong>Zonder vertraging:</strong> Informatie aan betrokkenen (bij hoog risico)</li>
            </ul>

            <h3>10.3. Transparantie</h3>
            <p>Bij een ernstig datalek informeren wij u via e-mail en ons klantenportaal over:</p>
            <ul>
              <li>De aard van het incident</li>
              <li>Welke gegevens mogelijk zijn getroffen</li>
              <li>Maatregelen die wij hebben genomen</li>
              <li>Aanbevelingen voor betrokkenen</li>
            </ul>

            <h3>10.4. Rapportage</h3>
            <p>Datalekken kunnen worden gemeld via: security@synergytechhub.com</p>
          </section>

          <section className={styles.section}>
            <h2>11. Privacy by Design en by Default</h2>
            
            <p>Wij passen de principes van 'Privacy by Design' en 'Privacy by Default' toe:</p>
            <ul>
              <li><strong>Dataminimalisatie:</strong> Wij verzamelen alleen gegevens die noodzakelijk zijn</li>
              <li><strong>Standaard privacy:</strong> Strengste privacy-instellingen zijn standaard actief</li>
              <li><strong>Pseudonimisering:</strong> Waar mogelijk gebruiken wij pseudoniemen in plaats van identificeerbare gegevens</li>
              <li><strong>Encryptie:</strong> Gegevens zijn standaard versleuteld</li>
              <li><strong>Toegangscontrole:</strong> Strikte scheiding van klantgegevens</li>
              <li><strong>DPIA's:</strong> Data Protection Impact Assessments voor nieuwe diensten</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>12. Kinderen en Privacy</h2>
            
            <p>Onze diensten zijn niet gericht op personen jonger dan 16 jaar. Wij verzamelen niet bewust persoonsgegevens van kinderen onder de 16 jaar.</p>
            <p>Indien u vermoedt dat wij onbedoeld gegevens van een minderjarige hebben verzameld, neem dan contact met ons op via privacy@synergytechhub.com.</p>
          </section>

          <section className={styles.section}>
            <h2>13. Internationale Data Transfers</h2>
            
            <p>Wij slaan alle gegevens op binnen de EER. In uitzonderlijke gevallen kunnen gegevens buiten de EER worden verwerkt, bijvoorbeeld bij:</p>
            <ul>
              <li>Support via internationale tools (met passende waarborgen)</li>
              <li>Gebruik van cloud diensten met servers buiten EER</li>
            </ul>
            <p>In dergelijke gevallen zorgen wij voor passende waarborgen zoals:</p>
            <ul>
              <li>EU Standaard Contractuele Clausules (SCC's)</li>
              <li>Adequaatheidsbesluit van de Europese Commissie</li>
              <li>Binding Corporate Rules</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>14. Updates van dit Privacybeleid</h2>
            
            <p>Wij kunnen dit privacybeleid van tijd tot tijd bijwerken om:</p>
            <ul>
              <li>Wijzigingen in wet- en regelgeving te reflecteren</li>
              <li>Nieuwe diensten of functies toe te voegen</li>
              <li>Beveiligingsmaatregelen te verbeteren</li>
            </ul>
            <p><strong>Significante wijzigingen:</strong> Wij informeren u minimaal 30 dagen vooraf via e-mail en een kennisgeving op ons platform.</p>
            <p><strong>Versiegeschiedenis:</strong> Eerdere versies zijn beschikbaar op verzoek.</p>
          </section>

          <section className={styles.section}>
            <h2>15. Contact en Klachten</h2>
            
            <h3>15.1. Privacy vragen</h3>
            <p>Voor vragen over dit privacybeleid of over hoe wij uw gegevens verwerken:</p>
            <ul>
              <li><strong>E-mail:</strong> privacy@synergytechhub.com</li>
              <li><strong>DPO:</strong> dpo@synergytechhub.com</li>
              <li><strong>Post:</strong> [Bedrijfsadres], t.a.v. Privacy Officer</li>
              <li><strong>Telefoon:</strong> [Telefoonnummer] (ma-vr 09:00-17:00)</li>
            </ul>

            <h3>15.2. Klachten indienen</h3>
            <p>Indien u niet tevreden bent met hoe wij uw privacy hebben behandeld:</p>
            <ul>
              <li><strong>Stap 1:</strong> Neem contact met ons op via bovenstaande gegevens</li>
              <li><strong>Stap 2:</strong> Wij reageren binnen 14 dagen</li>
              <li><strong>Stap 3:</strong> Indien niet opgelost, kunt u een klacht indienen bij de Autoriteit Persoonsgegevens</li>
            </ul>

            <h3>15.3. Autoriteit Persoonsgegevens</h3>
            <p>U heeft altijd het recht een klacht in te dienen bij de toezichthoudende autoriteit:</p>
            <div className={styles.contactInfo}>
              <p><strong>Autoriteit Persoonsgegevens</strong></p>
              <p>Postbus 93374</p>
              <p>2509 AJ Den Haag</p>
              <p>Telefoon: 0900 - 200 02 01</p>
              <p>Website: autoriteitpersoonsgegevens.nl</p>
            </div>
          </section>

          <section className={styles.section}>
            <h2>16. Transparantie en Accountability</h2>
            
            <p>SynergyTechHub streeft naar volledige transparantie in haar gegevensverwerkingsactiviteiten:</p>
            <ul>
              <li><strong>Register van verwerkingsactiviteiten:</strong> Conform artikel 30 AVG</li>
              <li><strong>DPIA's:</strong> Voor hoog-risico verwerkingen</li>
              <li><strong>Verwerkersovereenkomsten:</strong> Met alle externe verwerkers</li>
              <li><strong>Beveiligingsaudits:</strong> Jaarlijkse externe audits</li>
              <li><strong>Awareness training:</strong> Voor alle medewerkers</li>
            </ul>
          </section>

          <div className={styles.acceptance}>
            <p><strong>Door gebruik te maken van onze diensten erkent u dat u dit Privacybeleid heeft gelezen en begrepen.</strong></p>
            <p className={styles.lastUpdated}>Versie 1.0 - 29 november 2025</p>
            <p className={styles.gdprBadge}>✓ GDPR/AVG Compliant | ✓ ISO 27001 Ready | ✓ NEN 7510 Aligned</p>
          </div>
        </div>

        <div className={styles.legalFooter}>
          <a href="/terms-of-service">← Servicevoorwaarden</a>
          <a href="/">Terug naar homepage</a>
        </div>
      </div>
    </>
  );
}
