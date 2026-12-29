import type { Lang, LegalSlug } from './business';

export interface ServiceGroup {
  id: string;
  quoteCategory: string;
  icon: 'wrench' | 'diag' | 'tire' | 'chassis' | 'climate' | 'engine';
  title: string;
  summary: string;
  priceHint: string;
  items: string[];
}

export interface PriceItem {
  service: string;
  price: string;
  category: 'repair' | 'diag' | 'tires' | 'climate';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: 'engines' | 'undercarriage' | 'evBattery' | 'engineRebuild' | 'rear';
  caption: string;
  alt: string;
  tag: string;
}

export interface ReviewItem {
  author: string;
  rating: number;
  quote: string;
  translation?: string;
  meta: string;
}

export interface SiteCopy {
  lang: Lang;
  htmlLang: string;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    services: string;
    pricing: string;
    process: string;
    gallery: string;
    contact: string;
    quoteCta: string;
    phonePrefix: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    menuOpen: string;
    menuClose: string;
    langLabel: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    factLocationLabel: string;
    factLocationValue: string;
    factSinceLabel: string;
    factSinceValue: string;
    factWarrantyLabel: string;
    factWarrantyValue: string;
    factReviewsLabel: string;
    factReviewsCta: string;
    photoAlt: string;
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    groups: ServiceGroup[];
    priceListTitle: string;
    priceListNote: string;
    priceColService: string;
    priceColPrice: string;
    priceFilters: {
      all: string;
      repair: string;
      diag: string;
      climate: string;
      tires: string;
    };
    priceItems: PriceItem[];
    pricingHighlights: { label: string; value: string }[];
    cardCta: string;
    rowQuoteLabel: string;
    askQuoteCta: string;
  };
  process: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: ProcessStep[];
    sinceBadge: string;
    reviewsHeading: string;
    reviewsSummary: string;
    reviews: ReviewItem[];
    reviewsCta: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    lead: string;
    lightboxClose: string;
    lightboxHint: string;
    items: GalleryItem[];
  };
  quote: {
    eyebrow: string;
    title: string;
    lead: string;
    directCallPrefix: string;
    warrantyTitle: string;
    warrantyText: string;
    reviewsCta: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      vehicleMakeModel: string;
      vehicleMakeModelPlaceholder: string;
      vehicleYear: string;
      vehicleYearPlaceholder: string;
      regOrVin: string;
      regOrVinPlaceholder: string;
      regOrVinHint: string;
      category: string;
      message: string;
      messagePlaceholder: string;
      privacyPrefix: string;
      privacyLinkText: string;
      privacySuffix: string;
      marketingLabel: string;
      submit: string;
      submitting: string;
      requiredNote: string;
    };
    categories: { value: string; label: string }[];
    errors: {
      name: string;
      phone: string;
      email: string;
      vehicleOrReg: string;
      message: string;
      privacy: string;
      generic: string;
      network: string;
    };
    success: {
      title: string;
      body: string;
      fallbackNote: string;
      mailtoFallbackBtn: string;
      resetBtn: string;
    };
    mobileBar: {
      call: string;
      quote: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    addressLabel: string;
    hoursLabel: string;
    hoursWeekdays: string;
    hoursWeekend: string;
    phoneLabel: string;
    emailLabel: string;
    socialLabel: string;
    registryLabel: string;
    socialRegistryLabel: string;
    mapTitle: string;
    mapPrivacyNotice: string;
    mapLoadBtn: string;
    mapOpenOsm: string;
    mapOpenGoogle: string;
    mapOpenWaze: string;
  };
  footer: {
    tagline: string;
    sinceLabel: string;
    sinceSuffix: string;
    registryLabel: string;
    vatLabel: string;
    colWorkshop: string;
    colLinks: string;
    colLegal: string;
    cookieSettings: string;
    rights: string;
    legalLabels: Record<LegalSlug, string>;
  };
  cookies: {
    bannerTitle: string;
    bannerText: string;
    acceptAll: string;
    rejectAll: string;
    manage: string;
    policyLink: string;
    modalTitle: string;
    modalIntro: string;
    savePreferences: string;
    close: string;
    alwaysOn: string;
    categories: {
      necessary: { title: string; desc: string };
      analytics: { title: string; desc: string };
      embeds: { title: string; desc: string };
    };
  };
  legalPage: {
    backHome: string;
    lastUpdatedLabel: string;
    lastUpdatedDate: string;
    allPoliciesHeading: string;
  };
}

export const COPY: Record<Lang, SiteCopy> = {
  et: {
    lang: 'et',
    htmlLang: 'et',
    ogLocale: 'et_EE',
    meta: {
      title: 'TS Autoteenindus OÜ | Autoremont, diagnostika ja rehvivahetus Tallinnas',
      description:
        'TS Autoteenindus OÜ Pärnu mnt 148, Tallinn. Autode hooldus, remont, diagnostika, kliimatäitmine, keevitustööd ja rehvivahetus. Küsige tasuta hinnapakkumist.',
    },
    skipToContent: 'Liikuge põhisisu juurde',
    nav: {
      services: 'Teenused',
      pricing: 'Hinnakiri',
      process: 'Tööprotsess',
      gallery: 'Töökoda',
      contact: 'Kontakt',
      quoteCta: 'Hinnapäring',
      phonePrefix: 'Tel:',
      mainNavLabel: 'Põhinavigatsioon',
      mobileNavLabel: 'Mobiilinavigatsioon',
      menuOpen: 'Avage menüü',
      menuClose: 'Sulgege menüü',
      langLabel: 'Keelevalik',
    },
    hero: {
      headline: 'Aus autoremont ja diagnostika Pärnu maanteel Tallinnas',
      subheadline:
        'Õlivahetus, pidurid, diagnostika, kliima, veermik, rehvid ja suuremahulised mootoritööd. Suhtlete otse mehaanikuga ja teate hinda enne töö algust.',
      primaryCta: 'Küsige tasuta hinnapakkumist',
      secondaryCta: 'Helistage +372 5558 2611',
      factLocationLabel: 'Töökoda',
      factLocationValue: 'Pärnu mnt 148, Tallinn',
      factSinceLabel: 'Tegutseb Tallinnas alates',
      factSinceValue: '2019. aastast',
      factWarrantyLabel: 'Tööde ja varuosade garantii',
      factWarrantyValue: '2 aastat (VÕS)',
      factReviewsLabel: 'Google\'i arvustused',
      factReviewsCta: '5,0 / 5 Google\'i arvustused',
      photoAlt:
        'TS Autoteenindus töökoja sissepääs ja valgustatud silt aadressil Pärnu maantee 148, Tallinn',
    },
    services: {
      eyebrow: 'Teenused',
      title: 'Kõik hooldus- ja remonditööd ühest kohast',
      lead: 'Tegeleme nii igapäevase korralise hoolduse kui ka keerukamate mehaaniliste, elektriliste ja veermikutöödega kõikidele levinud automarkidele.',
      groups: [
        {
          id: 'maintenance',
          quoteCategory: 'maintenance',
          icon: 'wrench',
          title: 'Hooldus ja üldremont',
          summary:
            'Korraline õli- ja filtrivahetus, hammasrihmad, sidurid, pidurisüsteemid ja mootoritööd vastavalt tootja nõuetele.',
          priceHint: '42 €/h',
          items: [
            'Mootoriõli ja filtrite vahetus',
            'Piduriklotside, ketaste ja sadulate remont',
            'Siduri, hooratta ja mootorikomponentide vahetus',
            'Automaat- ja manuaalkäigukasti õlivahetus',
          ],
        },
        {
          id: 'diagnostics',
          quoteCategory: 'diagnostics',
          icon: 'diag',
          title: 'Diagnostika ja elektritööd',
          summary:
            'Veakoodide lugemine, reaalaja andurite kontroll, elektrivigade otsing ja auto ostueelne tehniline kontroll.',
          priceHint: 'alates 15 €',
          items: [
            'Veakoodide lugemine, kustutamine ja hooldevälba nullimine',
            'Süvadiagnostika ja elektrisüsteemide remont',
            'Auto ostueelne kontroll ja üldkontroll',
            'Hübriid- ja elektrisõidukite süsteemide kontroll',
          ],
        },
        {
          id: 'undercarriage',
          quoteCategory: 'suspension',
          icon: 'chassis',
          title: 'Veermik, väljalase ja keevitus',
          summary:
            'Veermiku täpne kontroll, amortisaatorid, õõtshoovad, summuti- ja väljalasketööd ning keevitustööd.',
          priceHint: 'kontroll 20 €',
          items: [
            'Veermiku kontroll ja kuluosade vahetus',
            'Väljalaskesüsteemide remont ja paigaldus',
            'Keevitustööd (kere ja väljalase)',
            'Roolilati, laagrite ja veovõllide tööd',
          ],
        },
        {
          id: 'tires',
          quoteCategory: 'tires',
          icon: 'tire',
          title: 'Rehvivahetus ja veljetööd',
          summary:
            'Kiire hooajaline rehvivahetus plekk- ja valuvelgedele kuni 21 tollini, rataste vahetus ning valuvelgede taastamine.',
          priceHint: 'alates 30 €',
          items: [
            'Rataste vahetus: 30 €',
            'Plekkveljega rehvivahetus: 45 €',
            'Valuveljega rehvivahetus 15-21 tolli: 50-65 €',
            'Valuvelgede värvimine (alates 45 €) ja parandus (alates 60 €)',
          ],
        },
        {
          id: 'climate',
          quoteCategory: 'climate',
          icon: 'climate',
          title: 'Kliima- ja konditsioneeriteenus',
          summary:
            'Konditsioneerisüsteemi vaakumkontroll, lekete tuvastamine, täitmine ja kliimaseadme remont.',
          priceHint: '55 €/h',
          items: [
            'Kliima täitmine koos süsteemi vaakumkontrolliga',
            'Lekete ja kompressori töö kontroll',
            'Salongifiltri vahetus ja süsteemi hooldus',
          ],
        },
        {
          id: 'major',
          quoteCategory: 'maintenance',
          icon: 'engine',
          title: 'Suuremahulised mootoritööd',
          summary:
            'Mootorite eemaldus, kapitaalremont, ketikomplektid, tihendite vahetus ja jõuülekande tööd oma töökojas.',
          priceHint: 'kokkuleppel',
          items: [
            'Mootori eemaldus ja taastamine',
            'Keti- ja rihmavahetuskomplektid',
            'Silla, vahekasti ja käigukasti hooldus',
          ],
        },
      ],
      priceListTitle: 'Teenuste hinnakiri',
      priceListNote:
        'Hinnad sisaldavad käibemaksu (24%). Täpne pakkumine koostatakse vastavalt sõiduki margile, mudelile ja töö mahule.',
      priceColService: 'Teenus',
      priceColPrice: 'Hind',
      priceFilters: {
        all: 'Kõik',
        repair: 'Hooldus ja remont',
        diag: 'Diagnostika',
        climate: 'Kliima',
        tires: 'Rehvid ja veljed',
      },
      priceItems: [
        { service: 'Hooldus- ja remonditööd', price: '42 €/h', category: 'repair' },
        { service: 'Diagnostika', price: '42 €/h', category: 'diag' },
        { service: 'Elektritööd', price: '42 €/h', category: 'diag' },
        { service: 'Keevitustööd', price: '42 €/h', category: 'repair' },
        {
          service: 'Automaatkäigukasti õlivahetus (oleneb tüübist)',
          price: 'alates 50 €',
          category: 'repair',
        },
        {
          service: 'Õlivahetus (manuaalkäigukast, vahekast, sild)',
          price: 'alates 40 €',
          category: 'repair',
        },
        {
          service: 'Veakoodide lugemine, kustutamine, hooldevälba nullimine',
          price: '15 €',
          category: 'diag',
        },
        {
          service: 'Konditsioneeri ja kliima täitmine (sisaldab vaakumkontrolli)',
          price: '55 €/h',
          category: 'climate',
        },
        {
          service: 'Auto ostueelne kontroll ja üldkontroll (sisaldab veakoodide lugemist)',
          price: '50 €',
          category: 'diag',
        },
        { service: 'Veermiku kontroll', price: '20 €', category: 'repair' },
        { service: 'Valuvelje värvimine', price: 'alates 45 €', category: 'tires' },
        { service: 'Valuvelje parandus', price: 'alates 60 €', category: 'tires' },
        { service: 'Valuveljega rehvivahetus 15-17 tolli', price: '50 €', category: 'tires' },
        { service: 'Valuveljega rehvivahetus 18-20 tolli', price: '60 €', category: 'tires' },
        { service: 'Valuveljega rehvivahetus 21 tolli', price: '65 €', category: 'tires' },
        { service: 'Plekkveljega rehvivahetus', price: '45 €', category: 'tires' },
        { service: 'Rataste vahetus', price: '30 €', category: 'tires' },
      ],
      pricingHighlights: [
        { label: 'Tallinnas alates', value: '2019. aastast' },
        { label: 'Töötund (sis. 24% KM)', value: '42 €/h' },
        { label: 'Tööde ja uute varuosade garantii', value: '2 aastat (VÕS)' },
        { label: 'Lisatööd', value: 'Alati eelneval kokkuleppel' },
      ],
      cardCta: 'Küsige pakkumist',
      rowQuoteLabel: 'Küsige hinda',
      askQuoteCta: 'Küsige täpset pakkumist oma autole',
    },
    process: {
      eyebrow: 'Kuidas töö käib',
      title: 'Selge töökorraldus ilma ootamatute arveteta',
      lead: 'Iga töö algab selgest kokkuleppest. Enne lisatööde tegemist kinnitame hinna ja tähtaja alati kliendiga üle.',
      steps: [
        {
          number: '01',
          title: 'Saatke tasuta hinnapäring',
          description:
            'Kirjeldage muret või soovitud hooldust vormi kaudu või helistage otse numbril +372 5558 2611. Registreerimisnumber aitab varuosad kohe täpselt leida.',
        },
        {
          number: '02',
          title: 'Ülevaatus ja selge hind',
          description:
            'Vaatame auto üle, lepime kokku vajalikud tööd, varuosad ja maksumuse enne remondi alustamist.',
        },
        {
          number: '03',
          title: 'Täpne remont töökojas',
          description:
            'Teostame tööd kvaliteetsete varuosade ja õigete töövõtetega aadressil Pärnu maantee 148.',
        },
        {
          number: '04',
          title: 'Üleandmine ja soovitused',
          description:
            'Anname sõiduki üle kokkulepitud ajal ning selgitame tehtud töid ja järgmisi hooldusvajadusi.',
        },
      ],
      sinceBadge: 'Tegutseb Tallinnas alates 2019. aastast',
      reviewsHeading: 'Klientide hinnangud Google\'is',
      reviewsSummary: '5,0 / 5 keskmine hinne (4 Google\'i arvustust, kõik 5 tärni)',
      reviews: [
        {
          author: 'Martin Täht',
          rating: 5,
          quote:
            'Sai vahetatud kahemassiline hooratas koos sidurikomplektiga ja auto sõidab jälle muretult.',
          meta: 'Google\'i arvustus · 5/5',
        },
        {
          author: 'Mark Loit',
          rating: 5,
          quote: 'Good shop, honest people, reasonable prices',
          translation: 'Hea töökoda, ausad inimesed, mõistlikud hinnad',
          meta: 'Google\'i arvustus (algtekst EN) · 5/5',
        },
      ],
      reviewsCta: 'Vaadake kõiki arvustusi Google\'is',
    },
    gallery: {
      eyebrow: 'Fotod meie töökojast',
      title: 'Tehtud tööd Pärnu mnt 148 töökojas',
      lead: 'Kõik fotod on tehtud TS Autoteeninduse töökojas Pärnu maantee 148 aadressil. Suurendamiseks klõpsake fotol.',
      lightboxClose: 'Sulgege eelvaade',
      lightboxHint: 'Avage suuremalt',
      items: [
        {
          id: 'engines',
          tag: 'Mootoritööd',
          caption: 'Mootorite eemaldus, hooldus ja kapitaalremont töökoja tõsteseadmetega.',
          alt: 'Kaks eemaldatud automootorit punasel mootoritõstukil ja mootoristendil TS Autoteeninduse hoovis',
        },
        {
          id: 'undercarriage',
          tag: 'Veermik ja väljalase',
          caption: 'Roostevaba väljalaskesüsteemi ja põhjaaluse tugevduse paigaldus tõstukil.',
          alt: 'Sõiduki põhjaalune tõstukil koos roostevaba topeltväljalaske ja šassiitugevdusega',
        },
        {
          id: 'evBattery',
          tag: 'Hübriid- ja elektrisõidukid',
          caption: 'Kõrgepinge hübriidakude diagnostika, avamine ja moodulite hooldus.',
          alt: 'Avatud hübriidsõiduki kõrgepinge akupakk töölaual koos oranžide kõrgepingekaablite ja tööriistadega',
        },
        {
          id: 'engineRebuild',
          tag: 'Mootori remont',
          caption: 'Mootoriploki ja plokikaane täpne koostamine ning ketikomplektide vahetus.',
          alt: 'Lahtivõetud mootoriplokk ja plokikaas töökojas punase hüdrotõstuki kõrval',
        },
        {
          id: 'rear',
          tag: 'Tagasild ja summuti',
          caption: 'Tagavedrustuse, diferentsiaali ja topeltväljalaske täpne seadistus.',
          alt: 'Sõiduki tagaosa altvaade tõstukil, näha topeltsummuti, tagadiferentsiaal ja vedrustus',
        },
      ],
    },
    quote: {
      eyebrow: 'Tasuta hinnapakkumine',
      title: 'Küsige tasuta hinnapakkumist',
      lead: 'Täitke vorm ja vastame tööpäevadel esimesel võimalusel. Varuosade täpseks pakkumiseks lisage auto registreerimisnumber või VIN-kood.',
      directCallPrefix: 'Kiire küsimus? Helistage otse:',
      warrantyTitle: '2-aastane garantii ja läbipaistev hind',
      warrantyText:
        'Kõigile teostatud remonditöödele ja meie tarnitud uutele varuosadele kehtib Eesti seadusest tulenev 2-aastane pretensiooniõigus (VÕS). Lisatööd kinnitatakse alati enne tegemist.',
      reviewsCta: '5,0 / 5 Google\'i arvustused',
      fields: {
        name: 'Ees- ja perekonnanimi',
        namePlaceholder: 'Nt Mart Tamm',
        phone: 'Telefoninumber',
        phonePlaceholder: '+372 5xxx xxxx',
        email: 'E-posti aadress',
        emailPlaceholder: 'nimi@naide.ee',
        vehicleMakeModel: 'Auto mark ja mudel',
        vehicleMakeModelPlaceholder: 'Nt Audi A6, BMW 320d',
        vehicleYear: 'Väljalaskeaasta',
        vehicleYearPlaceholder: 'Nt 2018',
        regOrVin: 'Registreerimisnumber või VIN-kood',
        regOrVinPlaceholder: 'Nt 123ABC või WBA...',
        regOrVinHint: 'Piisab ka ainult Eesti registreerimisnumbrist (nt 123ABC), et leida täpsed varuosad.',
        category: 'Teenuse kategooria',
        message: 'Probleemi või soovitud töö kirjeldus',
        messagePlaceholder:
          'Kirjeldage muret, soovitud hooldust või remonditöid ja sobivat aega...',
        privacyPrefix: 'Olen tutvunud ',
        privacyLinkText: 'privaatsuspoliitikaga',
        privacySuffix: ' ja nõustun oma andmete töötlemisega hinnapäringule vastamiseks.',
        marketingLabel:
          'Soovin saada aeg-ajalt hooajalisi meeldetuletusi ja pakkumisi (nt rehvivahetus). Valikuline.',
        submit: 'Saatke hinnapäring',
        submitting: 'Saadan päringut...',
        requiredNote: 'Tärniga (*) tähistatud väljad on kohustuslikud.',
      },
      categories: [
        { value: 'maintenance', label: 'Üldremont ja hooldus' },
        { value: 'diagnostics', label: 'Diagnostika ja elektritööd' },
        { value: 'tires', label: 'Rehvivahetus ja veljetööd' },
        { value: 'oil', label: 'Õli- ja filtrivahetus' },
        { value: 'brakes', label: 'Pidurisüsteem' },
        { value: 'suspension', label: 'Veermik ja väljalase' },
        { value: 'clutch', label: 'Sidur, hooratas ja käigukast' },
        { value: 'climate', label: 'Kliima- ja konditsioneeriteenus' },
        { value: 'other', label: 'Muu töö või ostueelne kontroll' },
      ],
      errors: {
        name: 'Palun sisestage oma nimi.',
        phone: 'Palun sisestage kehtiv telefoninumber.',
        email: 'Palun sisestage kehtiv e-posti aadress.',
        vehicleOrReg: 'Palun sisestage auto mark ja mudel või registreerimisnumber / VIN.',
        message: 'Palun kirjeldage soovitud tööd või probleemi (vähemalt 10 tähemärki).',
        privacy: 'Päringu saatmiseks tuleb kinnitada privaatsuspoliitikaga tutvumine.',
        generic: 'Päringu saatmine ebaõnnestus. Palun kontrollige välju või helistage +372 5558 2611.',
        network: 'Ühendus serveriga katkes. Palun proovige uuesti või saatke päring e-postiga.',
      },
      success: {
        title: 'Hinnapäring on kätte saadud',
        body: 'Täname! Võtame Teiega ühendust tööpäevadel kell 09:00-18:00.',
        fallbackNote: 'Kiirema küsimuse korral helistage julgelt numbril +372 5558 2611.',
        mailtoFallbackBtn: 'Saatke päring oma e-postist',
        resetBtn: 'Saatke uus päring',
      },
      mobileBar: {
        call: '+372 5558 2611',
        quote: 'Hinnapäring',
      },
    },
    contact: {
      eyebrow: 'Kontakt ja asukoht',
      title: 'Tulge läbi või võtke ühendust',
      lead: 'Asume Tallinnas Pärnu maantee 148 hoovis, mugava ligipääsuga nii kesklinnast kui Järve suunalt.',
      addressLabel: 'Töökoja aadress',
      hoursLabel: 'Lahtiolekuajad',
      hoursWeekdays: 'Esmaspäev-reede: 09:00-18:00',
      hoursWeekend: 'Laupäev-pühapäev: suletud',
      phoneLabel: 'Telefon',
      emailLabel: 'E-post',
      socialLabel: 'Sotsiaalmeedia',
      registryLabel: 'Ettevõtte andmed',
      socialRegistryLabel: 'Sotsiaalmeedia ja ettevõtte andmed',
      mapTitle: 'TS Autoteeninduse asukoht kaardil',
      mapPrivacyNotice:
        'Privaatsuse kaitseks ei laeta välist kaarti enne Teie nõusolekut. Klõpsake allpool, et laadida interaktiivne OpenStreetMap kaart.',
      mapLoadBtn: 'Laadige kaart',
      mapOpenOsm: 'Avage OpenStreetMapis',
      mapOpenGoogle: 'Avage Google Mapsis',
      mapOpenWaze: 'Avage Waze\'is',
    },
    footer: {
      tagline: 'Usaldusväärne autoremont, diagnostika ja rehvivahetus Tallinnas alates 2019. aastast.',
      sinceLabel: 'Alates',
      sinceSuffix: '. aastast',
      registryLabel: 'Registrikood',
      vatLabel: 'KMKR',
      colWorkshop: 'Töökoda',
      colLinks: 'Menüü',
      colLegal: 'Juriidiline info',
      cookieSettings: 'Küpsiste seaded',
      rights: 'Kõik õigused kaitstud.',
      legalLabels: {
        privacy: 'Privaatsuspoliitika',
        terms: 'Kasutustingimused',
        cookies: 'Küpsiste poliitika',
        imprint: 'Juriidiline teave',
        cancellation: 'Tühistamis- ja garantiitingimused',
        accessibility: 'Ligipääsetavuse avaldus',
        disclaimers: 'Vastutusest loobumine',
        'ip-takedown': 'Autoriõigus ja sisu eemaldamine',
      },
    },
    cookies: {
      bannerTitle: 'Küpsiste eelistused',
      bannerText:
        'Kasutame ainult hädavajalikke küpsiseid veebilehe toimimiseks. Analüütika ja välised kaardid laaditakse ainult Teie selgesõnalisel nõusolekul.',
      acceptAll: 'Nõustuge kõigiga',
      rejectAll: 'Ainult vajalikud',
      manage: 'Hallake eelistusi',
      policyLink: 'Lugege küpsiste poliitikat',
      modalTitle: 'Hallake küpsiste eelistusi',
      modalIntro:
        'Valige, milliseid kategooriaid lubate. Valikulised teenused on vaikimisi välja lülitatud ja saate oma valikut igal ajal jalusest muuta.',
      savePreferences: 'Salvestage eelistused',
      close: 'Sulgege',
      alwaysOn: 'Alati aktiivne',
      categories: {
        necessary: {
          title: 'Hädavajalikud',
          desc: 'Vajalikud keelevaliku, küpsiste nõusoleku ja hinnapäringu vormi turvaliseks toimimiseks.',
        },
        analytics: {
          title: 'Analüütika',
          desc: 'Anonüümne külastusstatistika lehe kasutusmugavuse parandamiseks. Vaikimisi keelatud.',
        },
        embeds: {
          title: 'Välised kaardid',
          desc: 'Lubab laadida interaktiivse OpenStreetMap asukohakaardi kontakti lehel.',
        },
      },
    },
    legalPage: {
      backHome: 'Tagasi avalehele',
      lastUpdatedLabel: 'Viimati uuendatud',
      lastUpdatedDate: '29.12.2026',
      allPoliciesHeading: 'Kõik juriidilised dokumendid',
    },
  },

  en: {
    lang: 'en',
    htmlLang: 'en',
    ogLocale: 'en_US',
    meta: {
      title: 'TS Autoteenindus OÜ | Auto Repair, Diagnostics & Tire Service in Tallinn',
      description:
        'TS Autoteenindus OÜ at Pärnu maantee 148, Tallinn. Vehicle maintenance, mechanical repair, diagnostics, AC service, welding, and tire change. Request a free quote.',
    },
    skipToContent: 'Skip to main content',
    nav: {
      services: 'Services',
      pricing: 'Pricing',
      process: 'Process',
      gallery: 'Workshop',
      contact: 'Contact',
      quoteCta: 'Free Quote',
      phonePrefix: 'Call:',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile navigation',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      langLabel: 'Language selector',
    },
    hero: {
      headline: 'Straightforward auto repair and diagnostics on Pärnu mnt, Tallinn',
      subheadline:
        'Oil service, brakes, diagnostics, AC, suspension, tires, and major engine rebuilds. Direct mechanic communication and clear pricing before work begins.',
      primaryCta: 'Request Free Quote',
      secondaryCta: 'Call +372 5558 2611',
      factLocationLabel: 'Workshop',
      factLocationValue: 'Pärnu mnt 148, Tallinn',
      factSinceLabel: 'Operating in Tallinn since',
      factSinceValue: '2019',
      factWarrantyLabel: 'Work & Parts Warranty',
      factWarrantyValue: '2 Years (Estonian Law)',
      factReviewsLabel: 'Google Reviews',
      factReviewsCta: '5.0 / 5 on Google',
      photoAlt:
        'Illuminated TS Autoteenindus workshop entrance and signage at Pärnu maantee 148, Tallinn',
    },
    services: {
      eyebrow: 'Services',
      title: 'Full workshop capability under one roof',
      lead: 'From routine oil service to complex mechanical, electrical, and undercarriage repairs across all major vehicle makes.',
      groups: [
        {
          id: 'maintenance',
          quoteCategory: 'maintenance',
          icon: 'wrench',
          title: 'Maintenance & General Repair',
          summary:
            'Scheduled oil and filter changes, timing belts, clutches, brake systems, and mechanical repairs to manufacturer standards.',
          priceHint: '42 €/h',
          items: [
            'Engine oil and filter replacement',
            'Brake pads, discs, and caliper repair',
            'Clutch, flywheel, and drivetrain components',
            'Automatic and manual gearbox fluid service',
          ],
        },
        {
          id: 'diagnostics',
          quoteCategory: 'diagnostics',
          icon: 'diag',
          title: 'Diagnostics & Auto Electrical',
          summary:
            'Fault code scanning, live sensor testing, electrical fault tracing, and pre-purchase vehicle inspections.',
          priceHint: 'from 15 €',
          items: [
            'Fault code reading, clearing, and service interval reset',
            'In-depth diagnostics and electrical system repair',
            'Pre-purchase inspection and general vehicle check',
            'Hybrid and EV system checks',
          ],
        },
        {
          id: 'undercarriage',
          quoteCategory: 'suspension',
          icon: 'chassis',
          title: 'Suspension, Exhaust & Welding',
          summary:
            'Thorough undercarriage inspection, shock absorbers, control arms, exhaust fabrication, and welding.',
          priceHint: 'check 20 €',
          items: [
            'Undercarriage inspection and wear-part replacement',
            'Exhaust system repair and installation',
            'Body and exhaust welding',
            'Steering rack, wheel bearing, and axle work',
          ],
        },
        {
          id: 'tires',
          quoteCategory: 'tires',
          icon: 'tire',
          title: 'Tire Change & Alloy Wheel Repair',
          summary:
            'Seasonal tire mounting and balancing for steel and alloy wheels up to 21 inches, wheel swaps, and alloy refurbishment.',
          priceHint: 'from 30 €',
          items: [
            'Wheel swap (mounted set): 30 €',
            'Steel rim tire change: 45 €',
            'Alloy rim tire change 15-21 inch: 50-65 €',
            'Alloy wheel painting (from 45 €) and repair (from 60 €)',
          ],
        },
        {
          id: 'climate',
          quoteCategory: 'climate',
          icon: 'climate',
          title: 'AC & Climate Control Service',
          summary:
            'Air conditioning vacuum leak test, refrigerant recharge, and climate system troubleshooting.',
          priceHint: '55 €/h',
          items: [
            'AC recharge including system vacuum test',
            'Leak detection and compressor check',
            'Cabin filter replacement and servicing',
          ],
        },
        {
          id: 'major',
          quoteCategory: 'maintenance',
          icon: 'engine',
          title: 'Major Engine & Mechanical Work',
          summary:
            'Engine removal, rebuilds, timing chain kits, gasket replacement, and drivetrain work performed in-house.',
          priceHint: 'by quote',
          items: [
            'Engine removal and overhaul',
            'Timing chain and timing belt kits',
            'Differential, transfer case, and gearbox service',
          ],
        },
      ],
      priceListTitle: 'Service Price List',
      priceListNote:
        'Prices include Estonian VAT (24%). Exact quotes are prepared based on vehicle make, model, and inspection findings.',
      priceColService: 'Service',
      priceColPrice: 'Price',
      priceFilters: {
        all: 'All',
        repair: 'Repair & Maintenance',
        diag: 'Diagnostics',
        climate: 'AC & Climate',
        tires: 'Tires & Wheels',
      },
      priceItems: [
        { service: 'Maintenance and repair labor', price: '42 €/h', category: 'repair' },
        { service: 'Diagnostics', price: '42 €/h', category: 'diag' },
        { service: 'Auto electrical work', price: '42 €/h', category: 'diag' },
        { service: 'Welding work', price: '42 €/h', category: 'repair' },
        {
          service: 'Automatic transmission oil change (depends on type)',
          price: 'from 50 €',
          category: 'repair',
        },
        {
          service: 'Oil change (manual gearbox, transfer case, axle)',
          price: 'from 40 €',
          category: 'repair',
        },
        {
          service: 'Fault code reading, clearing, and service interval reset',
          price: '15 €',
          category: 'diag',
        },
        {
          service: 'AC / climate control recharge (includes vacuum leak test)',
          price: '55 €/h',
          category: 'climate',
        },
        {
          service: 'Pre-purchase inspection / general check (includes fault codes)',
          price: '50 €',
          category: 'diag',
        },
        { service: 'Suspension and undercarriage check', price: '20 €', category: 'repair' },
        { service: 'Alloy wheel painting', price: 'from 45 €', category: 'tires' },
        { service: 'Alloy wheel repair', price: 'from 60 €', category: 'tires' },
        { service: 'Alloy wheel tire change 15-17 inch', price: '50 €', category: 'tires' },
        { service: 'Alloy wheel tire change 18-20 inch', price: '60 €', category: 'tires' },
        { service: 'Alloy wheel tire change 21 inch', price: '65 €', category: 'tires' },
        { service: 'Steel wheel tire change', price: '45 €', category: 'tires' },
        { service: 'Complete wheel set swap', price: '30 €', category: 'tires' },
      ],
      pricingHighlights: [
        { label: 'Operating in Tallinn since', value: '2019' },
        { label: 'Labor rate (incl. 24% VAT)', value: '42 €/h' },
        { label: 'Work & new parts warranty', value: '2 Years (VÕS)' },
        { label: 'Extra repairs', value: 'Always confirmed upfront' },
      ],
      cardCta: 'Request quote',
      rowQuoteLabel: 'Quote',
      askQuoteCta: 'Request a quote for your vehicle',
    },
    process: {
      eyebrow: 'How It Works',
      title: 'Clear repair workflow with zero surprise invoices',
      lead: 'Every job starts with a straightforward estimate. Additional work is always confirmed with you before we proceed.',
      steps: [
        {
          number: '01',
          title: 'Request a free quote',
          description:
            'Send your vehicle details via the form or call +372 5558 2611 directly. Including your registration plate or VIN speeds up parts pricing.',
        },
        {
          number: '02',
          title: 'Inspection & transparent price',
          description:
            'We inspect the vehicle and agree on required work, parts, and total cost before starting any repair.',
        },
        {
          number: '03',
          title: 'Precision workshop repair',
          description:
            'We complete the repair using quality parts and proper workshop procedures at Pärnu maantee 148.',
        },
        {
          number: '04',
          title: 'Handover & next steps',
          description:
            'Pick up your vehicle on schedule with a clear summary of completed work and upcoming maintenance notes.',
        },
      ],
      sinceBadge: 'Operating in Tallinn since 2019',
      reviewsHeading: 'Verified Google Reviews',
      reviewsSummary: '5.0 / 5 average rating (4 Google reviews, all 5 stars)',
      reviews: [
        {
          author: 'Mark Loit',
          rating: 5,
          quote: 'Good shop, honest people, reasonable prices',
          meta: 'Google review · 5/5',
        },
        {
          author: 'Martin Täht',
          rating: 5,
          quote:
            'Sai vahetatud kahemassiline hooratas koos sidurikomplektiga ja auto sõidab jälle muretult.',
          translation:
            'Had the dual-mass flywheel and clutch kit replaced and the car drives smoothly again.',
          meta: 'Google review (original ET) · 5/5',
        },
      ],
      reviewsCta: 'Read all reviews on Google',
    },
    gallery: {
      eyebrow: 'Real Workshop Photos',
      title: 'Recent work at Pärnu mnt 148',
      lead: 'All photographs were taken at the TS Autoteenindus workshop at Pärnu maantee 148, Tallinn. Click any photo to zoom.',
      lightboxClose: 'Close preview',
      lightboxHint: 'View full size',
      items: [
        {
          id: 'engines',
          tag: 'Engine Work',
          caption: 'In-house engine removal, servicing, and major mechanical rebuilds.',
          alt: 'Two removed engines on a red hydraulic engine hoist and engine stand outside TS Autoteenindus',
        },
        {
          id: 'undercarriage',
          tag: 'Undercarriage & Exhaust',
          caption: 'Stainless dual exhaust system and chassis brace installation on the lift.',
          alt: 'Vehicle undercarriage on a red workshop lift showing stainless dual exhaust and chassis brace',
        },
        {
          id: 'evBattery',
          tag: 'Hybrid & EV Systems',
          caption: 'High-voltage hybrid battery pack diagnostics, inspection, and module servicing.',
          alt: 'Open high-voltage hybrid vehicle battery pack on workbench showing orange wiring and battery modules',
        },
        {
          id: 'engineRebuild',
          tag: 'Engine Rebuild',
          caption: 'Precision engine block, cylinder head assembly, and timing chain servicing.',
          alt: 'Disassembled engine block and cylinder head next to a red hydraulic engine hoist inside TS Autoteenindus',
        },
        {
          id: 'rear',
          tag: 'Rear Axle & Exhaust',
          caption: 'Rear suspension, differential, and dual exhaust alignment on the lift.',
          alt: 'Rear underside view of a vehicle on the lift showing dual exhaust tips, differential, and suspension',
        },
      ],
    },
    quote: {
      eyebrow: 'Free Estimate',
      title: 'Request a Free Quote',
      lead: 'Fill out the form and we will reply promptly during working hours. Adding your registration plate or VIN allows exact parts pricing.',
      directCallPrefix: 'Need an urgent answer? Call directly:',
      warrantyTitle: '2-Year Statutory Warranty & Clear Quotes',
      warrantyText:
        'All repair work and new spare parts supplied by TS Autoteenindus OÜ carry a 2-year consumer warranty under Estonian law (VÕS). Additional work is always approved with you first.',
      reviewsCta: '5.0 / 5 Google Reviews',
      fields: {
        name: 'Full Name',
        namePlaceholder: 'e.g. John Smith',
        phone: 'Phone Number',
        phonePlaceholder: '+372 5xxx xxxx',
        email: 'Email Address',
        emailPlaceholder: 'name@example.com',
        vehicleMakeModel: 'Vehicle Make & Model',
        vehicleMakeModelPlaceholder: 'e.g. Audi A6, BMW 320d',
        vehicleYear: 'Model Year',
        vehicleYearPlaceholder: 'e.g. 2018',
        regOrVin: 'Registration Plate or VIN',
        regOrVinPlaceholder: 'e.g. 123ABC or WBA...',
        regOrVinHint: 'An Estonian plate (e.g. 123ABC) or VIN alone is enough to look up exact parts.',
        category: 'Service Category',
        message: 'Problem Description / Requested Work',
        messagePlaceholder:
          'Describe the symptoms, requested service or repair, and your preferred timing...',
        privacyPrefix: 'I have read the ',
        privacyLinkText: 'Privacy Policy',
        privacySuffix: ' and consent to processing my details to answer this quote request.',
        marketingLabel:
          'I agree to receive occasional seasonal reminders and offers (such as tire changes). Optional.',
        submit: 'Send Quote Request',
        submitting: 'Sending request...',
        requiredNote: 'Fields marked with (*) are required.',
      },
      categories: [
        { value: 'maintenance', label: 'General Repair & Maintenance' },
        { value: 'diagnostics', label: 'Diagnostics & Electrical' },
        { value: 'tires', label: 'Tire Change & Balancing' },
        { value: 'oil', label: 'Oil & Filter Change' },
        { value: 'brakes', label: 'Brake System' },
        { value: 'suspension', label: 'Suspension & Undercarriage' },
        { value: 'clutch', label: 'Clutch, Flywheel & Gearbox' },
        { value: 'climate', label: 'AC & Climate Service' },
        { value: 'other', label: 'Other / Pre-Purchase Check' },
      ],
      errors: {
        name: 'Please enter your full name.',
        phone: 'Please enter a valid phone number.',
        email: 'Please enter a valid email address.',
        vehicleOrReg: 'Please enter either your vehicle make/model or registration plate / VIN.',
        message: 'Please describe the requested work or issue (at least 10 characters).',
        privacy: 'You must acknowledge the Privacy Policy before submitting.',
        generic: 'Could not submit your request. Please check the fields or call +372 5558 2611.',
        network: 'Connection error. Please try again or send via your email app below.',
      },
      success: {
        title: 'Quote request received',
        body: 'Thank you. We will get back to you during working hours (Mon-Fri 09:00-18:00).',
        fallbackNote: 'For urgent repairs, call us directly at +372 5558 2611.',
        mailtoFallbackBtn: 'Open pre-filled email in your mail app',
        resetBtn: 'Send another request',
      },
      mobileBar: {
        call: '+372 5558 2611',
        quote: 'Free Quote',
      },
    },
    contact: {
      eyebrow: 'Contact & Location',
      title: 'Visit the workshop or get in touch',
      lead: 'Located in the courtyard at Pärnu maantee 148, Tallinn, with easy access from the city center and Järve.',
      addressLabel: 'Workshop Address',
      hoursLabel: 'Opening Hours',
      hoursWeekdays: 'Monday - Friday: 09:00 - 18:00',
      hoursWeekend: 'Saturday - Sunday: Closed',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      socialLabel: 'Social Media',
      registryLabel: 'Company Details',
      socialRegistryLabel: 'Social media and company details',
      mapTitle: 'TS Autoteenindus location map',
      mapPrivacyNotice:
        'To protect your privacy, third-party map tiles are not loaded until you consent. Click below to load the interactive OpenStreetMap view.',
      mapLoadBtn: 'Load Map',
      mapOpenOsm: 'Open in OpenStreetMap',
      mapOpenGoogle: 'Open in Google Maps',
      mapOpenWaze: 'Open in Waze',
    },
    footer: {
      tagline: 'Reliable auto repair, diagnostics, and tire service in Tallinn since 2019.',
      sinceLabel: 'Since',
      sinceSuffix: '',
      registryLabel: 'Registry code',
      vatLabel: 'VAT ID',
      colWorkshop: 'Workshop',
      colLinks: 'Navigation',
      colLegal: 'Legal & Privacy',
      cookieSettings: 'Cookie Settings',
      rights: 'All rights reserved.',
      legalLabels: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        cookies: 'Cookie Policy',
        imprint: 'Legal Notice (Imprint)',
        cancellation: 'Refund, Return & Cancellation Policy',
        accessibility: 'Accessibility Statement',
        disclaimers: 'Disclaimers',
        'ip-takedown': 'IP & Takedown Notice',
      },
    },
    cookies: {
      bannerTitle: 'Cookie Preferences',
      bannerText:
        'We use strictly necessary cookies to operate this website. Analytics and third-party map embeds load only after your explicit consent.',
      acceptAll: 'Accept All',
      rejectAll: 'Reject All',
      manage: 'Manage Preferences',
      policyLink: 'Read Cookie Policy',
      modalTitle: 'Manage Cookie Preferences',
      modalIntro:
        'Choose which categories you allow. Non-essential categories are off by default and you can update your choice anytime from the footer.',
      savePreferences: 'Save Preferences',
      close: 'Close',
      alwaysOn: 'Always Active',
      categories: {
        necessary: {
          title: 'Strictly Necessary',
          desc: 'Required for language preference, storing your cookie consent choice, and secure quote form operation.',
        },
        analytics: {
          title: 'Analytics',
          desc: 'Aggregated traffic insights to improve usability. Disabled by default until enabled.',
        },
        embeds: {
          title: 'Third-Party Map Embeds',
          desc: 'Allows loading the interactive OpenStreetMap map widget in the contact section.',
        },
      },
    },
    legalPage: {
      backHome: 'Back to Home',
      lastUpdatedLabel: 'Last updated',
      lastUpdatedDate: '29 December 2026',
      allPoliciesHeading: 'All Legal & Policy Documents',
    },
  },

  ru: {
    lang: 'ru',
    htmlLang: 'ru',
    ogLocale: 'ru_EE',
    meta: {
      title: 'TS Autoteenindus OÜ | Авторемонт, диагностика и шиномонтаж в Таллинне',
      description:
        'TS Autoteenindus OÜ на Pärnu maantee 148, Таллинн. Техобслуживание, ремонт автомобилей, диагностика, заправка кондиционера, сварка и шиномонтаж. Бесплатный расчет цены.',
    },
    skipToContent: 'Перейти к основному содержанию',
    nav: {
      services: 'Услуги',
      pricing: 'Прайс-лист',
      process: 'Процесс',
      gallery: 'Мастерская',
      contact: 'Контакты',
      quoteCta: 'Расчет цены',
      phonePrefix: 'Тел:',
      mainNavLabel: 'Основная навигация',
      mobileNavLabel: 'Мобильная навигация',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
      langLabel: 'Выбор языка',
    },
    hero: {
      headline: 'Честный авторемонт и диагностика на Pärnu mnt в Таллинне',
      subheadline:
        'Замена масла, тормоза, диагностика, кондиционер, ходовая, шиномонтаж и крупный ремонт двигателя. Прямое общение с механиком и ясная цена до начала работ.',
      primaryCta: 'Запросить бесплатный расчет',
      secondaryCta: 'Позвонить +372 5558 2611',
      factLocationLabel: 'Адрес сервиса',
      factLocationValue: 'Pärnu mnt 148, Таллинн',
      factSinceLabel: 'Работаем в Таллинне с',
      factSinceValue: '2019',
      factWarrantyLabel: 'Гарантия на работы и запчасти',
      factWarrantyValue: '2 года (по VÕS)',
      factReviewsLabel: 'Отзывы в Google',
      factReviewsCta: '5.0 / 5 в Google',
      photoAlt:
        'Вход в автосервис TS Autoteenindus с подсвеченной вывеской по адресу Pärnu maantee 148, Таллинн',
    },
    services: {
      eyebrow: 'Услуги',
      title: 'Полный комплекс авторемонта в одной мастерской',
      lead: 'Проводим как плановое техническое обслуживание, так и сложный механический, электрический и ходовой ремонт для всех популярных марок.',
      groups: [
        {
          id: 'maintenance',
          quoteCategory: 'maintenance',
          icon: 'wrench',
          title: 'ТО и общий ремонт',
          summary:
            'Плановая замена масла и фильтров, ремни ГРМ, сцепление, тормозная система и механические работы по регламенту.',
          priceHint: '42 €/ч',
          items: [
            'Замена моторного масла и фильтров',
            'Ремонт тормозных колодок, дисков и суппортов',
            'Замена сцепления, маховика и узлов трансмиссии',
            'Замена масла в АКПП и МКПП',
          ],
        },
        {
          id: 'diagnostics',
          quoteCategory: 'diagnostics',
          icon: 'diag',
          title: 'Диагностика и автоэлектрика',
          summary:
            'Чтение кодов неисправностей, проверка датчиков, поиск электронеисправностей и предпродажная проверка авто.',
          priceHint: 'от 15 €',
          items: [
            'Чтение и сброс ошибок, сброс сервисного интервала',
            'Компьютерная диагностика и ремонт электрооборудования',
            'Предпродажная и общая проверка автомобиля',
            'Проверка систем гибридных и электромобилей',
          ],
        },
        {
          id: 'undercarriage',
          quoteCategory: 'suspension',
          icon: 'chassis',
          title: 'Ходовая, выхлоп и сварка',
          summary:
            'Проверка подвески, замена амортизаторов и рычагов, ремонт выхлопных систем и сварочные работы.',
          priceHint: 'проверка 20 €',
          items: [
            'Диагностика ходовой части и замена изношенных деталей',
            'Ремонт и установка выхлопных систем',
            'Сварочные работы (кузов и выхлоп)',
            'Рулевая рейка, подшипники и приводы',
          ],
        },
        {
          id: 'tires',
          quoteCategory: 'tires',
          icon: 'tire',
          title: 'Шиномонтаж и ремонт дисков',
          summary:
            'Сезонный шиномонтаж стальных и литых дисков до 21 дюйма, перестановка колес, покраска и правка литых дисков.',
          priceHint: 'от 30 €',
          items: [
            'Перестановка колес в сборе: 30 €',
            'Шиномонтаж со стальными дисками: 45 €',
            'Шиномонтаж с литыми дисками 15-21 дюйм: 50-65 €',
            'Покраска (от 45 €) и ремонт литых дисков (от 60 €)',
          ],
        },
        {
          id: 'climate',
          quoteCategory: 'climate',
          icon: 'climate',
          title: 'Обслуживание кондиционера',
          summary:
            'Вакуумная проверка герметичности, поиск утечек, заправка и ремонт системы климат-контроля.',
          priceHint: '55 €/ч',
          items: [
            'Заправка кондиционера с вакуумной проверкой системы',
            'Проверка утечек и работы компрессора',
            'Замена салонного фильтра и обслуживание',
          ],
        },
        {
          id: 'major',
          quoteCategory: 'maintenance',
          icon: 'engine',
          title: 'Крупный ремонт двигателя',
          summary:
            'Снятие и переборка двигателей, комплекты цепей ГРМ, замена прокладок и ремонт узлов трансмиссии в нашей мастерской.',
          priceHint: 'по расчету',
          items: [
            'Снятие и капитальный ремонт двигателя',
            'Замена цепей и ремней ГРМ',
            'Обслуживание мостов, раздаточной коробки и КПП',
          ],
        },
      ],
      priceListTitle: 'Прайс-лист услуг',
      priceListNote:
        'Цены указаны с учетом НСО Эстонии (24%). Точная стоимость рассчитывается по марке, модели автомобиля и результатам осмотра.',
      priceColService: 'Услуга',
      priceColPrice: 'Цена',
      priceFilters: {
        all: 'Все',
        repair: 'ТО и ремонт',
        diag: 'Диагностика',
        climate: 'Кондиционер',
        tires: 'Шины и диски',
      },
      priceItems: [
        { service: 'Обслуживание и ремонтные работы', price: '42 €/ч', category: 'repair' },
        { service: 'Диагностика', price: '42 €/ч', category: 'diag' },
        { service: 'Электроработы', price: '42 €/ч', category: 'diag' },
        { service: 'Сварочные работы', price: '42 €/ч', category: 'repair' },
        {
          service: 'Замена масла в АКПП (зависит от типа)',
          price: 'от 50 €',
          category: 'repair',
        },
        {
          service: 'Замена масла (МКПП, раздаточная коробка, мост)',
          price: 'от 40 €',
          category: 'repair',
        },
        {
          service: 'Чтение и сброс ошибок, сброс сервисного интервала',
          price: '15 €',
          category: 'diag',
        },
        {
          service: 'Заправка кондиционера и климата (включая вакуумную проверку)',
          price: '55 €/ч',
          category: 'climate',
        },
        {
          service: 'Предпродажная и общая проверка автомобиля (с чтением ошибок)',
          price: '50 €',
          category: 'diag',
        },
        { service: 'Проверка ходовой части', price: '20 €', category: 'repair' },
        { service: 'Покраска литого диска', price: 'от 45 €', category: 'tires' },
        { service: 'Ремонт литого диска', price: 'от 60 €', category: 'tires' },
        { service: 'Шиномонтаж с литыми дисками 15-17 дюймов', price: '50 €', category: 'tires' },
        { service: 'Шиномонтаж с литыми дисками 18-20 дюймов', price: '60 €', category: 'tires' },
        { service: 'Шиномонтаж с литыми дисками 21 дюйм', price: '65 €', category: 'tires' },
        { service: 'Шиномонтаж со стальными дисками', price: '45 €', category: 'tires' },
        { service: 'Перестановка колес в сборе', price: '30 €', category: 'tires' },
      ],
      pricingHighlights: [
        { label: 'Работаем в Таллинне с', value: '2019' },
        { label: 'Нормо-час (вкл. 24% НСО)', value: '42 €/ч' },
        { label: 'Гарантия на работы и запчасти', value: '2 года (VÕS)' },
        { label: 'Дополнительные работы', value: 'Только по согласованию' },
      ],
      cardCta: 'Узнать цену',
      rowQuoteLabel: 'Запрос',
      askQuoteCta: 'Узнать точную цену для вашего авто',
    },
    process: {
      eyebrow: 'Как мы работаем',
      title: 'Понятный порядок работ без скрытых счетов',
      lead: 'Каждая работа начинается с прозрачной сметы. Любые дополнительные работы предварительно согласовываются с клиентом.',
      steps: [
        {
          number: '01',
          title: 'Запросите бесплатный расчет',
          description:
            'Опишите задачу через форму на сайте или позвоните по номеру +372 5558 2611. Госномер или VIN ускорят подбор запчастей.',
        },
        {
          number: '02',
          title: 'Осмотр и согласование цены',
          description:
            'Осматриваем автомобиль и фиксируем список работ, запчасти и стоимость до начала ремонта.',
        },
        {
          number: '03',
          title: 'Точный ремонт в мастерской',
          description:
            'Выполняем работы качественными запчастями с соблюдением технологии по адресу Pärnu maantee 148.',
        },
        {
          number: '04',
          title: 'Выдача и рекомендации',
          description:
            'Передаем автомобиль в согласованный срок с отчетом о выполненных работах и рекомендациями по обслуживанию.',
        },
      ],
      sinceBadge: 'Работаем в Таллинне с 2019 года',
      reviewsHeading: 'Отзывы клиентов в Google',
      reviewsSummary: '5.0 / 5 средняя оценка (4 отзыва в Google, все 5 звезд)',
      reviews: [
        {
          author: 'Martin Täht',
          rating: 5,
          quote:
            'Sai vahetatud kahemassiline hooratas koos sidurikomplektiga ja auto sõidab jälle muretult.',
          translation:
            'Заменили двухмассовый маховик вместе с комплектом сцепления, и машина снова едет без проблем.',
          meta: 'Отзыв Google (оригинал ET) · 5/5',
        },
        {
          author: 'Mark Loit',
          rating: 5,
          quote: 'Good shop, honest people, reasonable prices',
          translation: 'Хороший сервис, честные люди, разумные цены',
          meta: 'Отзыв Google (оригинал EN) · 5/5',
        },
      ],
      reviewsCta: 'Смотреть все отзывы в Google',
    },
    gallery: {
      eyebrow: 'Фотографии из мастерской',
      title: 'Выполненные работы на Pärnu mnt 148',
      lead: 'Все фотографии сделаны в автосервисе TS Autoteenindus по адресу Pärnu maantee 148 в Таллинне. Нажмите на фото для увеличения.',
      lightboxClose: 'Закрыть просмотр',
      lightboxHint: 'Увеличить фото',
      items: [
        {
          id: 'engines',
          tag: 'Двигатели',
          caption: 'Снятие, обслуживание и капитальный ремонт двигателей в нашей мастерской.',
          alt: 'Два снятых двигателя на красном гидравлическом кране и стенде во дворе TS Autoteenindus',
        },
        {
          id: 'undercarriage',
          tag: 'Ходовая и выхлоп',
          caption: 'Установка выхлопной системы из нержавеющей стали и усилителя кузова на подъемнике.',
          alt: 'Днище автомобиля на красном подъемнике с двойным выхлопом из нержавеющей стали и распоркой',
        },
        {
          id: 'evBattery',
          tag: 'Гибриды и электромобили',
          caption: 'Диагностика, вскрытие и обслуживание высоковольтных батарей гибридных авто.',
          alt: 'Открытая высоковольтная батарея гибридного автомобиля на рабочем столе с оранжевой проводкой',
        },
        {
          id: 'engineRebuild',
          tag: 'Ремонт двигателя',
          caption: 'Точная сборка блока цилиндров, головки блока и замена цепей ГРМ в мастерской.',
          alt: 'Разобранный блок двигателя рядом с красным гидравлическим краном в мастерской TS Autoteenindus',
        },
        {
          id: 'rear',
          tag: 'Задний мост и выхлоп',
          caption: 'Настройка задней подвески, дифференциала и двойного выхлопа на подъемнике.',
          alt: 'Вид на заднюю часть днища автомобиля на подъемнике с двойным выхлопом и подвеской',
        },
      ],
    },
    quote: {
      eyebrow: 'Бесплатный расчет',
      title: 'Запросить бесплатный расчет цены',
      lead: 'Заполните форму, и мы ответим в рабочее время. Укажите госномер или VIN-код для точного подбора запчастей.',
      directCallPrefix: 'Срочный вопрос? Позвоните напрямую:',
      warrantyTitle: 'Гарантия 2 года и прозрачная смета',
      warrantyText:
        'На все выполненные работы и поставленные нами новые запчасти действует законная 2-летняя гарантия для потребителей (VÕS). Дополнительные работы всегда согласуются заранее.',
      reviewsCta: '5.0 / 5 Отзывы в Google',
      fields: {
        name: 'Имя и фамилия',
        namePlaceholder: 'Напр. Алексей Иванов',
        phone: 'Номер телефона',
        phonePlaceholder: '+372 5xxx xxxx',
        email: 'Электронная почта',
        emailPlaceholder: 'name@example.com',
        vehicleMakeModel: 'Марка и модель автомобиля',
        vehicleMakeModelPlaceholder: 'Напр. Audi A6, BMW 320d',
        vehicleYear: 'Год выпуска',
        vehicleYearPlaceholder: 'Напр. 2018',
        regOrVin: 'Госномер или VIN-код',
        regOrVinPlaceholder: 'Напр. 123ABC или WBA...',
        regOrVinHint: 'Достаточно одного эстонского госномера (напр. 123ABC) или VIN для точного подбора запчастей.',
        category: 'Категория услуги',
        message: 'Описание проблемы или требуемых работ',
        messagePlaceholder:
          'Опишите симптомы, нужное обслуживание или ремонт и удобное время...',
        privacyPrefix: 'Я ознакомился(ась) с ',
        privacyLinkText: 'политикой конфиденциальности',
        privacySuffix: ' и согласен(на) на обработку данных для ответа на запрос.',
        marketingLabel:
          'Хочу получать редкие сезонные напоминания и предложения (например, шиномонтаж). Необязательно.',
        submit: 'Отправить запрос',
        submitting: 'Отправка запроса...',
        requiredNote: 'Поля, отмеченные звездочкой (*), обязательны для заполнения.',
      },
      categories: [
        { value: 'maintenance', label: 'Общий ремонт и ТО' },
        { value: 'diagnostics', label: 'Диагностика и электрика' },
        { value: 'tires', label: 'Шиномонтаж и балансировка' },
        { value: 'oil', label: 'Замена масла и фильтров' },
        { value: 'brakes', label: 'Тормозная система' },
        { value: 'suspension', label: 'Ходовая и выхлопная система' },
        { value: 'clutch', label: 'Сцепление, маховик и КПП' },
        { value: 'climate', label: 'Кондиционер и климат-контроль' },
        { value: 'other', label: 'Другое / предпродажная проверка' },
      ],
      errors: {
        name: 'Пожалуйста, введите ваше имя.',
        phone: 'Пожалуйста, введите корректный номер телефона.',
        email: 'Пожалуйста, введите корректный адрес эл. почты.',
        vehicleOrReg: 'Укажите марку и модель автомобиля или госномер / VIN.',
        message: 'Пожалуйста, опишите проблему или нужную работу (минимум 10 символов).',
        privacy: 'Для отправки запроса подтвердите ознакомление с политикой конфиденциальности.',
        generic: 'Не удалось отправить запрос. Проверьте поля или позвоните +372 5558 2611.',
        network: 'Ошибка соединения. Попробуйте снова или отправьте через почтовую программу.',
      },
      success: {
        title: 'Запрос получен',
        body: 'Спасибо! Мы свяжемся с вами в рабочие дни с 09:00 до 18:00.',
        fallbackNote: 'По срочным вопросам звоните напрямую: +372 5558 2611.',
        mailtoFallbackBtn: 'Отправить копию через почтовую программу',
        resetBtn: 'Отправить новый запрос',
      },
      mobileBar: {
        call: '+372 5558 2611',
        quote: 'Расчет цены',
      },
    },
    contact: {
      eyebrow: 'Контакты и расположение',
      title: 'Приезжайте или свяжитесь с нами',
      lead: 'Мы находимся во дворе по адресу Pärnu maantee 148, Таллинн, с удобным заездом из центра города и со стороны Ярве.',
      addressLabel: 'Адрес мастерской',
      hoursLabel: 'Часы работы',
      hoursWeekdays: 'Понедельник - Пятница: 09:00 - 18:00',
      hoursWeekend: 'Суббота - Воскресенье: Закрыто',
      phoneLabel: 'Телефон',
      emailLabel: 'Эл. почта',
      socialLabel: 'Социальные сети',
      registryLabel: 'Реквизиты компании',
      socialRegistryLabel: 'Социальные сети и реквизиты компании',
      mapTitle: 'Расположение TS Autoteenindus на карте',
      mapPrivacyNotice:
        'Для защиты конфиденциальности внешняя карта не загружается без вашего согласия. Нажмите ниже, чтобы загрузить интерактивную карту OpenStreetMap.',
      mapLoadBtn: 'Загрузить карту',
      mapOpenOsm: 'Открыть в OpenStreetMap',
      mapOpenGoogle: 'Открыть в Google Maps',
      mapOpenWaze: 'Открыть в Waze',
    },
    footer: {
      tagline: 'Надежный авторемонт, диагностика и шиномонтаж в Таллинне с 2019 года.',
      sinceLabel: 'С',
      sinceSuffix: ' года',
      registryLabel: 'Рег. код',
      vatLabel: 'KMKR',
      colWorkshop: 'Мастерская',
      colLinks: 'Навигация',
      colLegal: 'Правовая информация',
      cookieSettings: 'Настройки cookie',
      rights: 'Все права защищены.',
      legalLabels: {
        privacy: 'Политика конфиденциальности',
        terms: 'Условия использования',
        cookies: 'Политика cookie',
        imprint: 'Юридическая информация',
        cancellation: 'Отмена, возврат и гарантия',
        accessibility: 'Заявление о доступности',
        disclaimers: 'Отказ от ответственности',
        'ip-takedown': 'Интеллектуальная собственность',
      },
    },
    cookies: {
      bannerTitle: 'Настройки файлов cookie',
      bannerText:
        'Мы используем только строго необходимые cookie для работы сайта. Аналитика и внешние карты загружаются только после вашего явного согласия.',
      acceptAll: 'Принять все',
      rejectAll: 'Отклонить необязательные',
      manage: 'Настроить',
      policyLink: 'Читать политику cookie',
      modalTitle: 'Управление файлами cookie',
      modalIntro:
        'Выберите разрешенные категории. Необязательные категории отключены по умолчанию, и вы можете изменить выбор в любое время в нижней части сайта.',
      savePreferences: 'Сохранить настройки',
      close: 'Закрыть',
      alwaysOn: 'Всегда активно',
      categories: {
        necessary: {
          title: 'Строго необходимые',
          desc: 'Нужны для сохранения выбранного языка, настроек cookie и корректной работы формы запроса цены.',
        },
        analytics: {
          title: 'Аналитика',
          desc: 'Анонимная статистика посещаемости для улучшения сайта. Отключена по умолчанию.',
        },
        embeds: {
          title: 'Внешние карты',
          desc: 'Позволяет загружать интерактивную карту OpenStreetMap в разделе контактов.',
        },
      },
    },
    legalPage: {
      backHome: 'На главную',
      lastUpdatedLabel: 'Последнее обновление',
      lastUpdatedDate: '29.12.2026',
      allPoliciesHeading: 'Все правовые документы',
    },
  },
};
