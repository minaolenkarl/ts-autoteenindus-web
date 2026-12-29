import type { Lang, LegalSlug } from './business';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LegalDoc {
  slug: LegalSlug;
  title: string;
  metaDescription: string;
  intro: string;
  sections: LegalSection[];
}

export const LEGAL_DOCS: Record<Lang, Record<LegalSlug, LegalDoc>> = {
  et: {
    privacy: {
      slug: 'privacy',
      title: 'Privaatsuspoliitika',
      metaDescription:
        'TS Autoteenindus OÜ privaatsuspoliitika: kogutavad isikuandmed, töötlemise õiguslik alus, säilitustähtajad ja andmesubjekti õigused vastavalt GDPR-ile.',
      intro:
        'Käesolev privaatsuspoliitika selgitab, kuidas TS Autoteenindus OÜ kogub, kasutab ja kaitseb Sinu isikuandmeid veebilehe tsauto.ee ja hinnapäringu vormi kasutamisel vastavalt Euroopa Liidu isikuandmete kaitse üldmäärusele (GDPR) ja Eesti isikuandmete kaitse seadusele.',
      sections: [
        {
          heading: '1. Vastutav töötleja',
          paragraphs: [
            'Isikuandmete vastutav töötleja on TS Autoteenindus OÜ (registrikood 14779056, KMKR EE102179981).',
            'Töökoja aadress: Pärnu maantee 148, 11317 Tallinn, Eesti. Juriidiline aadress: Herne tn 24a-3, 10135 Tallinn, Eesti.',
            'Privaatsusküsimustes võta ühendust e-postil tsautoteenindus@gmail.com või telefonil +372 5558 2611.',
          ],
        },
        {
          heading: '2. Milliseid andmeid me kogume',
          paragraphs: [
            'Kogume ainult andmeid, mis on vajalikud hinnapakkumise koostamiseks, remondi kokkuleppimiseks ja veebilehe turvaliseks toimimiseks.',
          ],
          bullets: [
            'Hinnapäringu vormi andmed: täisnimi, telefoninumber, e-posti aadress, sõiduki mark, mudel, väljalaskeaasta, valikuline registreerimisnumber või VIN-kood, teenuse kategooria ja töö kirjeldus.',
            'Nõusoleku andmed: kinnitus privaatsuspoliitikaga tutvumise kohta ning valikuline turundusnõusolek (vaikimisi märkimata).',
            'Tehnilised serverilogid: IP-aadress, brauseri tüüp ja päringu ajatempel Cloudflare turva- ja majutusteenuse raames.',
            'Küpsiste eelistused: Sinu valitud küpsiste kategooriad ja keele-eelistus. Analüütika või välised kaardimanused laaditakse ainult Sinu nõusolekul.',
          ],
        },
        {
          heading: '3. Töötlemise eesmärk ja õiguslik alus',
          paragraphs: [
            'Töötleme isikuandmeid ainult seaduslikul alusel (GDPR art 6 lg 1):',
          ],
          bullets: [
            'Lepingu ettevalmistamine ja täitmine (art 6 lg 1 p b): hinnapakkumise koostamine, varuosade sobivuse kontroll ja tööaja broneerimine.',
            'Õigustatud huvi (art 6 lg 1 p f): veebilehe turvalisuse tagamine, rämpsposti tõkestamine ja süsteemi tõrgete ennetamine.',
            'Nõusolek (art 6 lg 1 p a): hooajaliste meeldetuletuste saatmine (kui märkisid vastava kasti), valikuline analüütika ja väliste kaartide laadimine.',
            'Seadusest tulenev kohustus (art 6 lg 1 p c): raamatupidamis- ja garantiidokumentide säilitamine.',
          ],
        },
        {
          heading: '4. Volitatud töötlejad ja kolmandad osapooled',
          paragraphs: [
            'Me ei müü ega rendi Sinu isikuandmeid. Kasutame teenuse osutamiseks järgmisi usaldusväärseid partnereid:',
          ],
          bullets: [
            'Cloudflare, Inc. (veebimajutus, SSL/TLS turvalisus, DDoS kaitse ja valikuline Turnstile robotitõrje).',
            'E-posti edastusteenus (nt Resend või Gmail): hinnapäringu toimetamiseks TS Autoteenindus OÜ postkasti.',
            'OpenStreetMap (ainult siis, kui annad nõusoleku kaardi laadimiseks kontaktisektsioonis).',
          ],
        },
        {
          heading: '5. Säilitustähtajad',
          paragraphs: [
            'Säilitame andmeid ainult nii kaua, kui see on eesmärgi täitmiseks või seadusest tulenevalt vajalik:',
          ],
          bullets: [
            'Hinnapäringud, millest ei kujune tellimust: kuni 12 kuud alates päringu esitamisest.',
            'Arved ja remondilepingute andmed: 7 aastat vastavalt Eesti raamatupidamise seadusele.',
            'Turundusnõusoleku andmed: kuni nõusoleku tagasivõtmiseni. Iga turunduskiri sisaldab selget loobumislinki või võid kirjutada aadressile tsautoteenindus@gmail.com.',
            'Tehnilised turvalogid: kuni 30 päeva.',
          ],
        },
        {
          heading: '6. Sinu õigused ja järelevalveasutus',
          paragraphs: [
            'Sul on õigus küsida juurdepääsu oma isikuandmetele, nõuda ebaõigete andmete parandamist, andmete kustutamist, töötlemise piiramist, andmete ülekandmist ning võtta antud nõusolek igal ajal tagasi.',
            'Õiguste kasutamiseks kirjuta aadressile tsautoteenindus@gmail.com. Vastame hiljemalt 30 päeva jooksul.',
            'Kui leiad, et Sinu õigusi on rikutud, on Sul õigus esitada kaebus Andmekaitse Inspektsioonile (Tatari 39, 10134 Tallinn, info@aki.ee, www.aki.ee).',
          ],
        },
      ],
    },
    terms: {
      slug: 'terms',
      title: 'Kasutustingimused',
      metaDescription:
        'TS Autoteenindus OÜ veebilehe kasutustingimused: hinnapakkumiste olemus, intellektuaalomand, vastutuse piiramine ja vaidluste lahendamine Eesti Vabariigis.',
      intro:
        'Veebilehte tsauto.ee kasutades nõustud käesolevate kasutustingimustega. Tingimused kehtivad TS Autoteenindus OÜ (registrikood 14779056) veebilehe ja selle kaudu esitatavate hinnapäringute suhtes.',
      sections: [
        {
          heading: '1. Veebilehe lubatud kasutus',
          paragraphs: [
            'Veebileht on mõeldud TS Autoteenindus OÜ teenuste, hinnakirja ja kontaktandmete tutvustamiseks ning tasuta hinnapäringute esitamiseks.',
            'Keelatud on veebilehe automatiseeritud kopeerimine, rämpsposti saatmine hinnapäringu vormi kaudu, turvamehhanismide ründamine või veebilehe töö häirimine.',
          ],
        },
        {
          heading: '2. Tasuta hinnapäringud ja hinnakiri',
          paragraphs: [
            'Veebilehel toodud hinnakiri ja vormi kaudu koostatud esialgsed hinnapakkumised on indikatiivsed. Lõplik remondi maksumus ja tähtaeg kinnitatakse pärast sõiduki füüsilist ülevaatust töökojas.',
            'Kui töö käigus ilmneb varjatud rikkeid või täiendavate varuosade vajadus, kooskõlastatakse lisakulu kliendiga enne tööde jätkamist.',
          ],
        },
        {
          heading: '3. Intellektuaalomand',
          paragraphs: [
            'Kogu veebilehe sisu, sealhulgas tekstid, töökoja fotod, logo ja kujundus, kuulub TS Autoteenindus OÜ-le või on kasutusel kehtiva litsentsi alusel. Sisu kopeerimine või äriline kasutamine ilma kirjaliku loata on keelatud.',
          ],
        },
        {
          heading: '4. Vastutuse piiramine',
          paragraphs: [
            'Anname endast parima, et veebilehel olev info oleks täpne ja ajakohane, kuid TS Autoteenindus OÜ ei vastuta tehniliste katkestuste ega kolmandate osapoolte veebilehtede sisu eest, millele siin viidatakse.',
          ],
        },
        {
          heading: '5. Kohaldatav õigus ja vaidluste lahendamine',
          paragraphs: [
            'Käesolevatele tingimustele kohaldatakse Eesti Vabariigi õigust, sealhulgas võlaõigusseadust (VÕS).',
            'Kõik erimeelsused püütakse lahendada läbirääkimiste teel aadressil tsautoteenindus@gmail.com. Tarbijal on õigus pöörduda Tarbijavaidluste komisjoni poole (www.komisjon.ee). Kohtuvaidlused lahendatakse Harju Maakohtus.',
          ],
        },
      ],
    },
    cookies: {
      slug: 'cookies',
      title: 'Küpsiste poliitika',
      metaDescription:
        'TS Autoteenindus OÜ küpsiste poliitika: kasutatavad küpsised, kategooriad, säilitusaeg ja nõusoleku haldamine.',
      intro:
        'Veebileht tsauto.ee järgib ranget eelneva nõusoleku (opt-in) põhimõtet. Enne Sinu selgesõnalist valikut ei laadita ühtegi analüütikaskripti, jälgimispikslit ega kolmanda osapoole kaardimanust.',
      sections: [
        {
          heading: '1. Kuidas küpsiseid kasutame',
          paragraphs: [
            'Küpsised ja brauseri kohalik salvestusruum (localStorage) on väikesed andmefailid, mis aitavad veebilehel meeles pidada Sinu privaatsuseelistusi ja tagada turvalise toimimise.',
            'Valikulisi kategooriaid (analüütika ja välised kaardimanused) saad igal ajal sisse või välja lülitada veebilehe jaluses oleva nupu "Küpsiste seaded" kaudu.',
          ],
        },
        {
          heading: '2. Kasutatavate küpsiste ja salvestusvõtmete loetelu',
          paragraphs: [
            'Allolev tabel kirjeldab täpselt, milliseid kirjeid veebileht kasutab:',
          ],
          table: {
            headers: ['Nimi', 'Kategooria', 'Eesmärk', 'Pakkuja', 'Kehtivus'],
            rows: [
              [
                'tsauto_cookie_consent',
                'Hädavajalik',
                'Salvestab Sinu küpsiste kategooriate valiku (localStorage).',
                'TS Autoteenindus OÜ',
                '12 kuud',
              ],
              [
                '__cf_bm / cf_clearance',
                'Hädavajalik (turvalisus)',
                'Cloudflare robotitõrje ja turvakontroll, kui server seda nõuab.',
                'Cloudflare, Inc.',
                '30 min kuni 24 tundi',
              ],
              [
                'OpenStreetMap manuse laadimine',
                'Välised manused (valikuline)',
                'Laaditakse ainult Sinu nõusolekul kontakti asukohakaardi kuvamiseks.',
                'OpenStreetMap Foundation',
                'Seansi kestel',
              ],
            ],
          },
        },
        {
          heading: '3. Nõusoleku muutmine ja tagasivõtmine',
          paragraphs: [
            'Saad oma nõusolekut igal ajal muuta või selle tagasi võtta, klõpsates jaluses nupule "Küpsiste seaded". Samuti saad küpsised kustutada oma veebibrauseri seadetest.',
          ],
        },
      ],
    },
    imprint: {
      slug: 'imprint',
      title: 'Juriidiline teave',
      metaDescription:
        'TS Autoteenindus OÜ ametlikud registriandmed, aadressid, KMKR number ja kontaktandmed.',
      intro:
        'Allpool on toodud TS Autoteenindus OÜ ametlikud ettevõtte- ja kontaktandmed vastavalt Eesti Vabariigi infoühiskonna teenuse seadusele.',
      sections: [
        {
          heading: 'Ettevõtte rekvisiidid',
          paragraphs: [
            'Ärinimi: TS Autoteenindus OÜ',
            'Registrikood: 14779056',
            'Käibemaksukohustuslase number (KMKR): EE102179981',
            'Töökoja aadress: Pärnu maantee 148, 11317 Tallinn, Eesti',
            'Juriidiline aadress: Herne tn 24a-3, 10135 Tallinn, Eesti',
            'Telefon: +372 5558 2611',
            'E-post: tsautoteenindus@gmail.com',
            'Lahtiolekuajad: Esmaspäevast reedeni 09:00 kuni 18:00 (L-P suletud)',
            'Avalik registriprofiil: https://www.inforegister.ee/14779056-TS-AUTOTEENINDUS-OU/',
          ],
        },
      ],
    },
    cancellation: {
      slug: 'cancellation',
      title: 'Tagastus-, tühistamis- ja garantiitingimused',
      metaDescription:
        'TS Autoteenindus OÜ broneeringute tühistamise, eritellimusel varuosade tagastamise ja tööde garantii tingimused vastavalt VÕS-ile.',
      intro:
        'Selged reeglid tööaja tühistamise, varuosade tagastamise ning remonditööde garantii kohta vastavalt Eesti Vabariigi võlaõigusseadusele (VÕS).',
      sections: [
        {
          heading: '1. Broneeringu tühistamine ja muutmine',
          paragraphs: [
            'Kui Sa ei saa kokkulepitud ajal tulla, palume sellest teada anda vähemalt 24 tundi ette telefonil +372 5558 2611 või e-postil tsautoteenindus@gmail.com.',
            'Õigeaegne tühistamine või uue aja kokkuleppimine on tasuta.',
          ],
        },
        {
          heading: '2. Varuosade tagastamine ja eritellimused',
          paragraphs: [
            'Lao- ja standardvaruosad, mida ei ole paigaldatud ning mis on kahjustamata originaalpakendis, saab kokkuleppel tagastada tarnija tagastustingimuste kohaselt.',
            'Kliendi sõidukile spetsiaalselt tellitud (eritellimusel või VIN-põhiselt tehasest tellitud) varuosade tühistamisel pärast tellimuse kinnitamist võib rakenduda tarnija tagastus- või käitlustasu, millest teavitame enne tellimuse esitamist.',
          ],
        },
        {
          heading: '3. Seadusjärgne garantii töödele ja varuosadele',
          paragraphs: [
            'Kõigile TS Autoteenindus OÜ poolt teostatud remonditöödele ja tarnitud uutele varuosadele kehtivad Eesti võlaõigusseadusest tulenevad pretensiooni esitamise õigused (tarbijale 2 aastat).',
            'Garantii ei kata loomulikku kulumist, kliendi enda toodud varuosadest tingitud rikkeid ega kahjusid, mis on tekkinud sõiduki ebaõigest kasutamisest või hooldusvälba ületamisest.',
          ],
        },
        {
          heading: '4. Tulevased tooted, paketid või püsitellimused',
          paragraphs: [
            'Hetkel ei müüda veebilehe tsauto.ee kaudu automaatselt pikenevaid püsitellimusi ega veebipakette.',
            'Kui tulevikus pakutakse veebilehe kaudu ettemakstavaid hoolduspakette, tooteid või korduvaid teenuseid, kuvatakse enne ostu selge lõpphind, arveldusperiood, automaatse pikenemise tingimused ning lihtne tühistamise kord.',
          ],
        },
      ],
    },
    accessibility: {
      slug: 'accessibility',
      title: 'Ligipääsetavuse avaldus',
      metaDescription:
        'TS Autoteenindus OÜ veebilehe WCAG 2.1 AA ligipääsetavuse avaldus ja tagasiside kontaktandmed.',
      intro:
        'TS Autoteenindus OÜ on pühendunud sellele, et veebileht tsauto.ee oleks ligipääsetav kõigile kasutajatele vastavalt WCAG 2.1 taseme AA juhistele.',
      sections: [
        {
          heading: '1. Rakendatud ligipääsetavuse meetmed',
          paragraphs: [
            'Veebilehe arendamisel ja testimisel on arvestatud järgmiste nõuetega:',
          ],
          bullets: [
            'Semantilised HTML-orientiirid (header, nav, main, footer) ja "Liigu põhisisu juurde" kiirlink.',
            'Täielik klaviatuuriga navigeeritavus ja selgelt nähtavad fookusraamid kõigil interaktiivsetel elementidel.',
            'Vähemalt 4.5:1 tekstikontrast (ja 3:1 suure teksti ning kasutajaliidese elementide puhul) mattidel taustadel.',
            'Kirjeldavad alt-tekstid kõigil töökoja fotodel ja selged sildid (label, aria-describedby) vormiväljadel ja veateadetel.',
            'Kasutaja eelistuse prefers-reduced-motion tugi liikumise vähendamiseks.',
          ],
        },
        {
          heading: '2. Ligipääsetavuse probleemist teatamine',
          paragraphs: [
            'Kui märkad veebilehel ligipääsetavuse takistust või vajad infot alternatiivses vormis, anna meile teada:',
            'E-post: tsautoteenindus@gmail.com | Telefon: +372 5558 2611 (E-R 09:00-18:00). Vastame 5 tööpäeva jooksul.',
          ],
        },
      ],
    },
    disclaimers: {
      slug: 'disclaimers',
      title: 'Vastutusest loobumine',
      metaDescription:
        'TS Autoteenindus OÜ vastutusest loobumine: veebipõhiste hinnapakkumiste piirangud, partnerlinkide avalikustamine ja üldteabe olemus.',
      intro:
        'Käesolev teade selgitab veebilehel tsauto.ee avaldatud teabe ja esialgsete hinnapakkumiste ulatust.',
      sections: [
        {
          heading: '1. Esialgsed veebipõhised hinnapakkumised',
          paragraphs: [
            'Hinnapäringu vormi, e-posti või telefoni teel antud hinnangud põhinevad kliendi kirjeldatud andmetel ja on esialgsed. Tegelik töömaht ja varuosade vajadus kinnitatakse füüsilisel ülevaatusel töökojas.',
          ],
        },
        {
          heading: '2. Partnerlingid ja sponsorlus',
          paragraphs: [
            'Veebileht tsauto.ee ei kasuta praegu tasustatud partnerlinke ega sponsoreeritud sisu. Kui selliseid linke tulevikus lisatakse, märgistatakse vastav teavitus selgelt vahetult lingi või sisuploki juures.',
          ],
        },
        {
          heading: '3. Üldinformatiivne sisu',
          paragraphs: [
            'Veebilehel avaldatud hooldus- ja remonditeave on üldinformatiivne ega kujuta endast juriidilist, finants- ega tervishoiualast nõustamist. Sõiduki ohutusega seotud rikete (nt pidurid, roolisüsteem, rehvid) korral soovitame vältida sõitmist ja lasta auto spetsialistil üle vaadata.',
          ],
        },
      ],
    },
    'ip-takedown': {
      slug: 'ip-takedown',
      title: 'Intellektuaalomand ja eemaldamistaotlused',
      metaDescription:
        'TS Autoteenindus OÜ autoriõiguste teave ja kord eemaldamistaotluste (IP / DMCA) esitamiseks.',
      intro:
        'TS Autoteenindus OÜ austab kolmandate osapoolte intellektuaalomandi õigusi ja kasutab veebilehel ainult originaalset või nõuetekohaselt litsentseeritud sisu.',
      sections: [
        {
          heading: '1. Kasutatavad materjalid ja litsentsid',
          paragraphs: [
            'Kõik töökoja fotod ja tekstid on TS Autoteenindus OÜ originaalmaterjalid. Kasutatud avatud lähtekoodiga fondid (Space Grotesk, Inter, JetBrains Mono) on litsentseeritud SIL Open Font License alusel ja hostitud otse veebilehega.',
          ],
        },
        {
          heading: '2. Eemaldamistaotluse esitamine (IP / DMCA)',
          paragraphs: [
            'Kui leiad, et mõni sellel veebilehel avaldatud materjal rikub Sinu autoriõigusi või kaubamärgiõigusi, saada kirjalik teade aadressile tsautoteenindus@gmail.com teemareaga "IP eemaldamistaotlus".',
            'Palun lisa teatesse: (1) väidetavalt rikutud teose kirjeldus, (2) täpne veebiaadress (URL), kus materjal asub, (3) oma kontaktandmed ja kinnitus, et esitad taotluse heas usus õiguste omajana või tema esindajana.',
            'Kontrollime põhjendatud taotlusi viivitamata ja eemaldame või muudame sisu vastavalt kehtivale õigusele.',
          ],
        },
      ],
    },
  },

  en: {
    privacy: {
      slug: 'privacy',
      title: 'Privacy Policy',
      metaDescription:
        'TS Autoteenindus OÜ Privacy Policy detailing collected personal data, GDPR legal basis, third-party processors, retention periods, and user rights.',
      intro:
        'This Privacy Policy explains how TS Autoteenindus OÜ collects, processes, and protects your personal data when you visit tsauto.ee or submit a quote request, in accordance with the EU General Data Protection Regulation (GDPR) and Estonian data protection law.',
      sections: [
        {
          heading: '1. Data Controller',
          paragraphs: [
            'The data controller is TS Autoteenindus OÜ (Registry Code 14779056, VAT ID EE102179981).',
            'Workshop address: Pärnu maantee 148, 11317 Tallinn, Estonia. Registered legal address: Herne tn 24a-3, 10135 Tallinn, Estonia.',
            'For privacy inquiries, contact tsautoteenindus@gmail.com or call +372 5558 2611.',
          ],
        },
        {
          heading: '2. Data We Collect',
          paragraphs: [
            'We collect only the information needed to prepare your repair estimate, communicate about workshop services, and keep the site secure.',
          ],
          bullets: [
            'Quote form inputs: full name, phone number, email address, vehicle make, model, year, optional registration plate or VIN, service category, and problem description.',
            'Consent records: confirmation of reading this Privacy Policy and optional marketing opt-in (unchecked by default).',
            'Technical server logs: IP address, user agent, and request timestamp processed by Cloudflare for hosting and security.',
            'Cookie preferences: your selected consent categories. Analytics and third-party map embeds are only loaded after your explicit consent.',
          ],
        },
        {
          heading: '3. Purpose and GDPR Legal Basis',
          paragraphs: ['We process personal data strictly under GDPR Article 6(1):'],
          bullets: [
            'Contract performance and pre-contract steps (Art. 6(1)(b)): preparing quotes, verifying spare parts fitment, and scheduling repairs.',
            'Legitimate interest (Art. 6(1)(f)): website security, spam prevention, and service reliability.',
            'Consent (Art. 6(1)(a)): optional seasonal reminders (only if you opt in), optional analytics, and interactive third-party maps.',
            'Legal obligation (Art. 6(1)(c)): retaining accounting and statutory warranty records.',
          ],
        },
        {
          heading: '4. Third-Party Processors',
          paragraphs: [
            'We never sell or rent your personal data. We use the following service providers where applicable:',
          ],
          bullets: [
            'Cloudflare, Inc. (edge hosting, SSL/TLS encryption, security, and optional Turnstile spam protection).',
            'Email delivery provider (Resend / Gmail) to route quote submissions to tsautoteenindus@gmail.com.',
            'OpenStreetMap Foundation (only if you choose to load the interactive map in the contact section).',
          ],
        },
        {
          heading: '5. Data Retention Periods',
          paragraphs: ['We keep personal data only for as long as necessary:'],
          bullets: [
            'Quote requests that do not lead to a booking: up to 12 months from submission.',
            'Invoices and repair order records: 7 years under the Estonian Accounting Act.',
            'Marketing consent records: until withdrawn. Every marketing email includes an unsubscribe option, or you can email tsautoteenindus@gmail.com at any time.',
            'Technical security logs: up to 30 days.',
          ],
        },
        {
          heading: '6. Your Rights & Supervisory Authority',
          paragraphs: [
            'Under the GDPR, you have the right to access your data, request rectification or erasure, restrict or object to processing, request data portability, and withdraw consent at any time.',
            'To exercise these rights, email tsautoteenindus@gmail.com. We respond within 30 days.',
            'You also have the right to lodge a complaint with the Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon, Tatari 39, 10134 Tallinn, info@aki.ee, www.aki.ee).',
          ],
        },
      ],
    },
    terms: {
      slug: 'terms',
      title: 'Terms of Service',
      metaDescription:
        'Terms of Service for tsauto.ee operated by TS Autoteenindus OÜ under Estonian law.',
      intro:
        'By accessing tsauto.ee, you agree to these Terms of Service governing the website and quote requests submitted to TS Autoteenindus OÜ (Registry Code 14779056).',
      sections: [
        {
          heading: '1. Acceptable Use',
          paragraphs: [
            'This website provides information on TS Autoteenindus OÜ workshop services, pricing, and contact details, and allows you to request free estimates.',
            'Automated scraping, submitting spam through the quote form, or attempting to disrupt website security or availability is prohibited.',
          ],
        },
        {
          heading: '2. Nature of Free Quotes',
          paragraphs: [
            'Published prices and online or phone estimates are indicative only. Final repair pricing and completion time are confirmed after physical vehicle inspection at the workshop.',
            'If additional faults or parts are discovered during repair, we confirm the updated cost with you before proceeding.',
          ],
        },
        {
          heading: '3. Intellectual Property',
          paragraphs: [
            'All website copy, workshop photographs, logos, and design assets belong to TS Autoteenindus OÜ or are used under valid license. Commercial reuse without written permission is prohibited.',
          ],
        },
        {
          heading: '4. Limitation of Liability',
          paragraphs: [
            'While we strive to keep all information accurate and up to date, TS Autoteenindus OÜ is not liable for temporary website outages or the content of external third-party links.',
          ],
        },
        {
          heading: '5. Governing Law & Dispute Resolution',
          paragraphs: [
            'These terms are governed by the laws of the Republic of Estonia, including the Law of Obligations Act (VÕS).',
            'Please direct any complaints to tsautoteenindus@gmail.com first. Consumers may refer unresolved disputes to the Estonian Consumer Disputes Committee (Tarbijavaidluste komisjon, www.komisjon.ee). Court disputes fall under the jurisdiction of Harju County Court (Harju Maakohus).',
          ],
        },
      ],
    },
    cookies: {
      slug: 'cookies',
      title: 'Cookie Policy',
      metaDescription:
        'Cookie Policy for tsauto.ee: strict opt-in consent, cookie list, purposes, providers, and expiration.',
      intro:
        'tsauto.ee enforces strict opt-in consent. Zero non-essential scripts, analytics trackers, or third-party map embeds fire before your explicit consent.',
      sections: [
        {
          heading: '1. How We Use Cookies',
          paragraphs: [
            'Cookies and browser localStorage store minimal technical state needed to remember your privacy choices and protect forms against abuse.',
            'You can update or withdraw consent for optional categories (Analytics and Third-Party Map Embeds) at any time via the "Cookie Settings" button in the footer.',
          ],
        },
        {
          heading: '2. Cookie and Storage Inventory',
          paragraphs: ['The table below lists all storage keys and cookies used on this site:'],
          table: {
            headers: ['Name', 'Category', 'Purpose', 'Provider', 'Expiry'],
            rows: [
              [
                'tsauto_cookie_consent',
                'Strictly Necessary',
                'Stores your cookie consent selections (localStorage).',
                'TS Autoteenindus OÜ',
                '12 months',
              ],
              [
                '__cf_bm / cf_clearance',
                'Strictly Necessary (Security)',
                'Cloudflare bot protection and edge security when challenged.',
                'Cloudflare, Inc.',
                '30 minutes to 24 hours',
              ],
              [
                'OpenStreetMap Embed',
                'Third-Party Embeds (Optional)',
                'Loaded only after explicit consent to show the interactive workshop map.',
                'OpenStreetMap Foundation',
                'Session',
              ],
            ],
          },
        },
        {
          heading: '3. Managing or Withdrawing Consent',
          paragraphs: [
            'Click "Cookie Settings" in the site footer at any time to review, change, or withdraw your consent. You can also clear cookies directly in your browser settings.',
          ],
        },
      ],
    },
    imprint: {
      slug: 'imprint',
      title: 'Legal Notice (Imprint)',
      metaDescription:
        'Official company registration details, workshop and legal addresses, VAT ID, and contact details for TS Autoteenindus OÜ.',
      intro:
        'Official corporate and contact details for TS Autoteenindus OÜ in accordance with the Estonian Information Society Services Act.',
      sections: [
        {
          heading: 'Corporate Details',
          paragraphs: [
            'Legal Business Name: TS Autoteenindus OÜ',
            'Registry Code (Registrikood): 14779056',
            'VAT ID (KMKR): EE102179981',
            'Workshop Address: Pärnu maantee 148, 11317 Tallinn, Estonia',
            'Registered Legal Address: Herne tn 24a-3, 10135 Tallinn, Estonia',
            'Phone: +372 5558 2611',
            'Email: tsautoteenindus@gmail.com',
            'Opening Hours: Monday to Friday, 09:00 to 18:00 (Saturday and Sunday closed)',
            'Public Registry Profile: https://www.inforegister.ee/14779056-TS-AUTOTEENINDUS-OU/',
          ],
        },
      ],
    },
    cancellation: {
      slug: 'cancellation',
      title: 'Refund, Return & Cancellation Policy',
      metaDescription:
        'Booking cancellation, special-order spare parts returns, and statutory repair warranty under Estonian Law of Obligations Act (VÕS).',
      intro:
        'Clear rules for workshop booking cancellations, spare parts returns, and statutory repair warranties under the Estonian Law of Obligations Act (VÕS).',
      sections: [
        {
          heading: '1. Workshop Booking Cancellations',
          paragraphs: [
            'If you need to reschedule or cancel a workshop appointment, please notify us at least 24 hours in advance by calling +372 5558 2611 or emailing tsautoteenindus@gmail.com.',
            'Timely cancellations and rescheduling carry no fee.',
          ],
        },
        {
          heading: '2. Spare Parts Returns & Special Orders',
          paragraphs: [
            'Uninstalled standard spare parts in undamaged original packaging may be returned by agreement according to supplier return terms.',
            'For special-order or VIN-specific factory parts ordered at your request, cancellation after order confirmation may incur supplier restocking fees, which are disclosed before ordering.',
          ],
        },
        {
          heading: '3. Statutory Warranty on Work & Parts',
          paragraphs: [
            'Repair work performed and new spare parts supplied by TS Autoteenindus OÜ are covered by statutory liability and claim rights under the Estonian Law of Obligations Act (2-year claim period for consumers).',
            'Warranty excludes normal wear and tear, defects arising from customer-supplied parts, or damage caused by improper use or neglected maintenance intervals.',
          ],
        },
        {
          heading: '4. Products, Packages & Recurring Subscriptions',
          paragraphs: [
            'tsauto.ee does not currently sell online subscriptions or recurring packages.',
            'If any prepaid products, maintenance packages, or recurring subscriptions are offered through this website in the future, clear total pricing, billing intervals, auto-renewal disclosures, and straightforward cancellation instructions will be displayed upfront before purchase.',
          ],
        },
      ],
    },
    accessibility: {
      slug: 'accessibility',
      title: 'Accessibility Statement',
      metaDescription:
        'WCAG 2.1 AA Accessibility Statement for tsauto.ee operated by TS Autoteenindus OÜ.',
      intro:
        'TS Autoteenindus OÜ is committed to keeping tsauto.ee accessible to all visitors in conformance with WCAG 2.1 Level AA.',
      sections: [
        {
          heading: '1. Accessibility Measures Implemented',
          paragraphs: ['Key accessibility standards built into this website include:'],
          bullets: [
            'Semantic HTML landmarks (header, nav, main, footer) and a visible skip-to-content link.',
            'Full keyboard navigation with clear focus-visible rings on all interactive elements.',
            'Minimum 4.5:1 text contrast (and 3:1 for large text and UI components) on matte non-glare surfaces.',
            'Descriptive localized alt text on all workshop photography and explicit form labels with aria-describedby error binding.',
            'Respect for prefers-reduced-motion user settings.',
          ],
        },
        {
          heading: '2. Reporting Accessibility Barriers',
          paragraphs: [
            'If you encounter an accessibility barrier on tsauto.ee or need information in an alternative format, please contact us:',
            'Email: tsautoteenindus@gmail.com | Phone: +372 5558 2611 (Mon-Fri 09:00-18:00). We aim to respond within 5 business days.',
          ],
        },
      ],
    },
    disclaimers: {
      slug: 'disclaimers',
      title: 'Disclaimers',
      metaDescription:
        'Preliminary online quote disclaimer, affiliate/sponsorship disclosure, and general information disclaimer for tsauto.ee.',
      intro:
        'This notice outlines the scope of online estimates and informational content published on tsauto.ee.',
      sections: [
        {
          heading: '1. Preliminary Online Quotes',
          paragraphs: [
            'All estimates provided via the website form, email, or phone are preliminary and based solely on customer-provided information. Final scope and pricing are determined after physical workshop inspection.',
          ],
        },
        {
          heading: '2. Affiliate & Sponsorship Disclosure',
          paragraphs: [
            'tsauto.ee does not currently publish affiliate links or sponsored placements. If any affiliate or sponsored links are ever added, a clear disclosure label will appear directly adjacent to the link or content block.',
          ],
        },
        {
          heading: '3. Non-Professional-Advice Disclaimer',
          paragraphs: [
            'Informational articles, pricing guides, and service descriptions on this site are for general guidance only and do not constitute legal, financial, or medical advice. For safety-critical vehicle faults (brakes, steering, tires), stop driving and have the vehicle inspected promptly.',
          ],
        },
      ],
    },
    'ip-takedown': {
      slug: 'ip-takedown',
      title: 'IP & DMCA / Takedown Notice',
      metaDescription:
        'Intellectual property ownership confirmation and takedown request procedure for tsauto.ee.',
      intro:
        'TS Autoteenindus OÜ respects third-party intellectual property rights and publishes only original or properly licensed assets.',
      sections: [
        {
          heading: '1. Original & Licensed Media',
          paragraphs: [
            'All workshop photography and written copy on tsauto.ee are original assets owned by TS Autoteenindus OÜ. Open-source typefaces (Space Grotesk, Inter, JetBrains Mono) are self-hosted under the SIL Open Font License.',
          ],
        },
        {
          heading: '2. Copyright & Takedown Requests',
          paragraphs: [
            'If you believe any content on tsauto.ee infringes your copyright or trademark rights, please send a written notice to tsautoteenindus@gmail.com with the subject line "IP Takedown Notice".',
            'Include: (1) identification of the copyrighted work or mark, (2) the exact URL of the material in question, (3) your contact information and a good-faith statement that you are the rights holder or authorized representative.',
            'We review valid notices promptly and remove or update disputed material in accordance with applicable law.',
          ],
        },
      ],
    },
  },

  ru: {
    privacy: {
      slug: 'privacy',
      title: 'Политика конфиденциальности',
      metaDescription:
        'Политика конфиденциальности TS Autoteenindus OÜ: собираемые данные, правовые основания GDPR, сроки хранения и права пользователей.',
      intro:
        'Настоящая Политика конфиденциальности объясняет, как TS Autoteenindus OÜ собирает, использует и защищает ваши персональные данные при использовании сайта tsauto.ee и формы запроса цены в соответствии с Регламентом ЕС GDPR и законодательством Эстонии.',
      sections: [
        {
          heading: '1. Ответственный обработчик данных',
          paragraphs: [
            'Ответственным обработчиком является TS Autoteenindus OÜ (регистрационный код 14779056, номер KMKR EE102179981).',
            'Адрес мастерской: Pärnu maantee 148, 11317 Таллинн, Эстония. Юридический адрес: Herne tn 24a-3, 10135 Таллинн, Эстония.',
            'По вопросам конфиденциальности обращайтесь на tsautoteenindus@gmail.com или по телефону +372 5558 2611.',
          ],
        },
        {
          heading: '2. Какие данные мы собираем',
          paragraphs: [
            'Мы собираем только те данные, которые необходимы для расчета стоимости ремонта, связи с вами и безопасной работы сайта.',
          ],
          bullets: [
            'Данные формы запроса цены: имя, телефон, электронная почта, марка, модель, год выпуска авто, необязательный госномер или VIN-код, категория услуги и описание проблемы.',
            'Записи о согласии: подтверждение ознакомления с политикой и необязательное согласие на рассылку (по умолчанию отключено).',
            'Технические журналы сервера: IP-адрес, тип браузера и время запроса в рамках хостинга и защиты Cloudflare.',
            'Настройки cookie: выбранные вами категории. Аналитика и внешние карты загружаются только после вашего явного согласия.',
          ],
        },
        {
          heading: '3. Цели и правовые основания обработки',
          paragraphs: ['Обработка данных осуществляется строго на основаниях ст. 6(1) GDPR:'],
          bullets: [
            'Подготовка и исполнение договора (ст. 6(1)(b)): расчет сметы, подбор запчастей и запись на ремонт.',
            'Законный интерес (ст. 6(1)(f)): защита сайта от спама, атак и технических сбоев.',
            'Согласие (ст. 6(1)(a)): сезонные напоминания (только если вы отметили соответствующий пункт), аналитика и загрузка внешней карты.',
            'Законная обязанность (ст. 6(1)(c)): хранение бухгалтерских и гарантийных документов.',
          ],
        },
        {
          heading: '4. Сторонние обработчики данных',
          paragraphs: ['Мы не продаем и не передаем ваши данные третьим лицам в коммерческих целях. В работе сайта могут участвовать:'],
          bullets: [
            'Cloudflare, Inc. (хостинг, шифрование SSL/TLS, защита от ботов и Turnstile).',
            'Почтовый сервис (Resend / Gmail) для доставки заявок на tsautoteenindus@gmail.com.',
            'OpenStreetMap Foundation (только если вы разрешите загрузку интерактивной карты в разделе контактов).',
          ],
        },
        {
          heading: '5. Сроки хранения данных',
          paragraphs: ['Мы храним персональные данные не дольше необходимого срока:'],
          bullets: [
            'Запросы цены, не перешедшие в заказ: до 12 месяцев с момента отправки.',
            'Счета и документы о ремонте: 7 лет в соответствии с Законом о бухгалтерском учете Эстонии.',
            'Согласие на сезонные уведомления: до момента отзыва. Отписаться можно по ссылке в письме или написав на tsautoteenindus@gmail.com.',
            'Технические журналы безопасности: до 30 дней.',
          ],
        },
        {
          heading: '6. Ваши права и надзорный орган',
          paragraphs: [
            'Вы имеете право на доступ к своим данным, их исправление, удаление, ограничение обработки, переносимость данных и отзыв согласия в любое время.',
            'Для реализации прав напишите на tsautoteenindus@gmail.com. Мы ответим в течение 30 дней.',
            'Вы также вправе подать жалобу в Инспекцию по защите данных Эстонии (Andmekaitse Inspektsioon, Tatari 39, 10134 Tallinn, info@aki.ee, www.aki.ee).',
          ],
        },
      ],
    },
    terms: {
      slug: 'terms',
      title: 'Условия использования',
      metaDescription:
        'Условия использования сайта tsauto.ee компании TS Autoteenindus OÜ в соответствии с законодательством Эстонии.',
      intro:
        'Используя сайт tsauto.ee, вы соглашаетесь с настоящими условиями использования сайта и подачи запросов цены компании TS Autoteenindus OÜ (рег. код 14779056).',
      sections: [
        {
          heading: '1. Допустимое использование',
          paragraphs: [
            'Сайт предназначен для ознакомления с услугами, прайс-листом и контактами TS Autoteenindus OÜ, а также для отправки бесплатных запросов цены.',
            'Запрещены автоматический сбор данных, рассылка спама через форму и любые попытки нарушить работу или безопасность сайта.',
          ],
        },
        {
          heading: '2. Предварительный характер расчетов',
          paragraphs: [
            'Цены на сайте и предварительные расчеты по форме носят ориентировочный характер. Итоговая стоимость и сроки ремонта подтверждаются после физического осмотра автомобиля в мастерской.',
            'При выявлении скрытых неисправностей дополнительные работы всегда согласовываются с клиентом заранее.',
          ],
        },
        {
          heading: '3. Интеллектуальная собственность',
          paragraphs: [
            'Все тексты, фотографии мастерской, логотипы и элементы дизайна принадлежат TS Autoteenindus OÜ или используются по лицензии. Копирование без письменного разрешения запрещено.',
          ],
        },
        {
          heading: '4. Ограничение ответственности',
          paragraphs: [
            'Мы стремимся поддерживать актуальность информации, однако TS Autoteenindus OÜ не несет ответственности за временные технические перебои или содержание внешних ресурсов по ссылкам.',
          ],
        },
        {
          heading: '5. Применимое право и разрешение споров',
          paragraphs: [
            'К настоящим условиям применяется законодательство Эстонской Республики, включая Обязательственно-правовой закон (VÕS).',
            'Споры решаются путем переговоров по адресу tsautoteenindus@gmail.com. Потребители могут обратиться в Комиссию по потребительским спорам (Tarbijavaidluste komisjon, www.komisjon.ee). Судебные споры рассматриваются в Харьюском уездном суде (Harju Maakohus).',
          ],
        },
      ],
    },
    cookies: {
      slug: 'cookies',
      title: 'Политика использования файлов cookie',
      metaDescription:
        'Политика cookie сайта tsauto.ee: строгий принцип opt-in, перечень файлов cookie, цели и сроки хранения.',
      intro:
        'Сайт tsauto.ee работает по строгому принципу предварительного согласия (opt-in). Ни один необязательный скрипт, счетчик аналитики или внешняя карта не загружаются до вашего явного согласия.',
      sections: [
        {
          heading: '1. Как мы используем файлы cookie',
          paragraphs: [
            'Файлы cookie и локальное хранилище браузера (localStorage) используются для сохранения вашего выбора конфиденциальности и защиты формы запроса.',
            'Вы можете в любое время изменить или отозвать согласие для необязательных категорий через кнопку «Настройки cookie» в нижней части сайта.',
          ],
        },
        {
          heading: '2. Перечень используемых cookie и записей',
          paragraphs: ['В таблице ниже перечислены все записи, используемые на сайте:'],
          table: {
            headers: ['Название', 'Категория', 'Назначение', 'Провайдер', 'Срок хранения'],
            rows: [
              [
                'tsauto_cookie_consent',
                'Строго необходимые',
                'Сохраняет ваш выбор категорий cookie (localStorage).',
                'TS Autoteenindus OÜ',
                '12 месяцев',
              ],
              [
                '__cf_bm / cf_clearance',
                'Строго необходимые (защита)',
                'Защита от ботов и безопасность сети Cloudflare при проверке.',
                'Cloudflare, Inc.',
                'От 30 минут до 24 часов',
              ],
              [
                'Карта OpenStreetMap',
                'Внешние карты (необязательно)',
                'Загружается только с вашего согласия для отображения карты проезда.',
                'OpenStreetMap Foundation',
                'В рамках сессии',
              ],
            ],
          },
        },
        {
          heading: '3. Изменение и отзыв согласия',
          paragraphs: [
            'Нажмите «Настройки cookie» в подвале сайта, чтобы изменить или отозвать выбор. Вы также можете удалить cookie в настройках вашего браузера.',
          ],
        },
      ],
    },
    imprint: {
      slug: 'imprint',
      title: 'Юридическая информация',
      metaDescription:
        'Официальные реквизиты, адреса, регистрационный код и номер KMKR компании TS Autoteenindus OÜ.',
      intro:
        'Официальные регистрационные и контактные данные компании TS Autoteenindus OÜ в соответствии с Законом об услугах информационного общества Эстонии.',
      sections: [
        {
          heading: 'Реквизиты компании',
          paragraphs: [
            'Юридическое название: TS Autoteenindus OÜ',
            'Регистрационный код (Registrikood): 14779056',
            'Номер налогообязанного по НСО (KMKR / VAT): EE102179981',
            'Адрес мастерской: Pärnu maantee 148, 11317 Таллинн, Эстония',
            'Юридический адрес: Herne tn 24a-3, 10135 Таллинн, Эстония',
            'Телефон: +372 5558 2611',
            'Эл. почта: tsautoteenindus@gmail.com',
            'Часы работы: Понедельник - Пятница, 09:00 - 18:00 (Сб-Вс закрыто)',
            'Публичный профиль в регистре: https://www.inforegister.ee/14779056-TS-AUTOTEENINDUS-OU/',
          ],
        },
      ],
    },
    cancellation: {
      slug: 'cancellation',
      title: 'Условия отмены, возврата и гарантии',
      metaDescription:
        'Правила отмены записи, возврата запчастей под заказ и гарантии на ремонт TS Autoteenindus OÜ по закону VÕS.',
      intro:
        'Прозрачные правила отмены записи в автосервис, возврата запчастей и гарантии на выполненные работы согласно Обязательственно-правовому закону Эстонии (VÕS).',
      sections: [
        {
          heading: '1. Отмена и перенос записи',
          paragraphs: [
            'Если вы не можете приехать в назначенное время, сообщите нам минимум за 24 часа по телефону +372 5558 2611 или на почту tsautoteenindus@gmail.com.',
            'Своевременная отмена или перенос записи бесплатны.',
          ],
        },
        {
          heading: '2. Возврат запчастей и спецзаказы',
          paragraphs: [
            'Стандартные запчасти, которые не устанавливались и сохранили оригинальную упаковку, могут быть возвращены по согласованию на условиях поставщика.',
            'При отмене специально заказанных по VIN-коду заводских деталей после подтверждения заказа может применяться комиссия поставщика за возврат, о чем мы предупреждаем до оформления заказа.',
          ],
        },
        {
          heading: '3. Гарантия на работы и запчасти',
          paragraphs: [
            'На все выполненные TS Autoteenindus OÜ работы и поставленные новые запчасти действуют законные права предъявления претензий согласно VÕS (для потребителей 2 года).',
            'Гарантия не распространяется на естественный износ, неисправности из-за запчастей, предоставленных клиентом, а также повреждения вследствие нарушения правил эксплуатации.',
          ],
        },
        {
          heading: '4. Будущие пакеты и подписки',
          paragraphs: [
            'В настоящее время на сайте tsauto.ee не продаются платные подписки или автоматически продлеваемые пакеты.',
            'Если в будущем через сайт будут предлагаться предоплаченные пакеты обслуживания или подписки, точная стоимость, условия автопродления и простой порядок отмены будут ясно указаны до покупки.',
          ],
        },
      ],
    },
    accessibility: {
      slug: 'accessibility',
      title: 'Заявление о доступности',
      metaDescription:
        'Заявление о соответствии сайта tsauto.ee стандарту доступности WCAG 2.1 AA.',
      intro:
        'TS Autoteenindus OÜ стремится обеспечить доступность сайта tsauto.ee для всех пользователей в соответствии со стандартом WCAG 2.1 уровня AA.',
      sections: [
        {
          heading: '1. Реализованные меры доступности',
          paragraphs: ['При разработке сайта соблюдены следующие требования:'],
          bullets: [
            'Семантические ориентиры HTML (header, nav, main, footer) и ссылка быстрого перехода к основному содержанию.',
            'Полная навигация с клавиатуры и четкая видимая подсветка фокуса для всех интерактивных элементов.',
            'Контраст текста не ниже 4.5:1 (и 3:1 для крупного текста и элементов интерфейса) на матовых фонах.',
            'Подробные описания alt для всех фотографий мастерской и явные метки label и aria-describedby для полей формы.',
            'Поддержка настройки prefers-reduced-motion для снижения анимации.',
          ],
        },
        {
          heading: '2. Сообщить о проблеме доступности',
          paragraphs: [
            'Если вы столкнулись с затруднениями при использовании сайта или нуждаетесь в информации в альтернативном формате, свяжитесь с нами:',
            'Эл. почта: tsautoteenindus@gmail.com | Телефон: +372 5558 2611 (Пн-Пт 09:00-18:00). Мы ответим в течение 5 рабочих дней.',
          ],
        },
      ],
    },
    disclaimers: {
      slug: 'disclaimers',
      title: 'Отказ от ответственности',
      metaDescription:
        'Уведомление о предварительном характере онлайн-расчетов, партнерских ссылках и информационном контенте tsauto.ee.',
      intro:
        'Данное уведомление разъясняет характер онлайн-расчетов и информационных материалов, размещенных на сайте tsauto.ee.',
      sections: [
        {
          heading: '1. Предварительные онлайн-расчеты',
          paragraphs: [
            'Все расчеты стоимости, полученные через форму на сайте, по электронной почте или телефону, являются предварительными до физического осмотра автомобиля в мастерской.',
          ],
        },
        {
          heading: '2. Партнерские и спонсорские ссылки',
          paragraphs: [
            'На сайте tsauto.ee не используются партнерские или спонсорские ссылки. В случае их добавления в будущем соответствующая пометка будет размещена непосредственно рядом со ссылкой.',
          ],
        },
        {
          heading: '3. Общий информационный характер',
          paragraphs: [
            'Материалы сайта носят справочный характер и не являются юридической, финансовой или медицинской консультацией. При неисправностях, влияющих на безопасность движения (тормоза, рулевое управление, шины), прекратите эксплуатацию и обратитесь к специалистам.',
          ],
        },
      ],
    },
    'ip-takedown': {
      slug: 'ip-takedown',
      title: 'Интеллектуальная собственность и уведомления об удалении',
      metaDescription:
        'Сведения об авторских правах и порядок подачи запросов об удалении контента (IP / DMCA) для tsauto.ee.',
      intro:
        'TS Autoteenindus OÜ уважает права интеллектуальной собственности третьих лиц и использует исключительно оригинальные или лицензированные материалы.',
      sections: [
        {
          heading: '1. Оригинальные и лицензированные материалы',
          paragraphs: [
            'Все фотографии мастерской и тексты на tsauto.ee принадлежат TS Autoteenindus OÜ. Шрифты (Space Grotesk, Inter, JetBrains Mono) распространяются по лицензии SIL Open Font License и размещены локально.',
          ],
        },
        {
          heading: '2. Порядок подачи запроса об удалении (IP / DMCA)',
          paragraphs: [
            'Если вы считаете, что какой-либо материал на сайте tsauto.ee нарушает ваши авторские права или права на товарный знак, направьте письменное обращение на tsautoteenindus@gmail.com с темой «IP Takedown Notice».',
            'Укажите: (1) описание объекта прав, (2) точную ссылку (URL) на спорный материал, (3) ваши контактные данные и подтверждение полномочий правообладателя.',
            'Обоснованные обращения рассматриваются оперативно с удалением или корректировкой материала.',
          ],
        },
      ],
    },
  },
};
