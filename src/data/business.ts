export const BUSINESS = {
  brandName: 'TS Autoteenindus',
  legalName: 'TS Autoteenindus OÜ',
  registryCode: '14779056',
  vatId: 'EE102179981',
  foundedYear: 2019,
  siteUrl: 'https://www.tsauto.ee',
  workshopAddress: {
    street: 'Pärnu maantee 148',
    postalCode: '11317',
    city: 'Tallinn',
    countryCode: 'EE',
    fullEt: 'Pärnu maantee 148, 11317 Tallinn, Eesti',
    fullEn: 'Pärnu maantee 148, 11317 Tallinn, Estonia',
    fullRu: 'Pärnu maantee 148, 11317 Таллинн, Эстония',
    lat: 59.409873,
    lng: 24.734739,
  },
  registeredAddress: {
    street: 'Herne tn 24a-3',
    postalCode: '10135',
    city: 'Tallinn',
    countryCode: 'EE',
    fullEt: 'Herne tn 24a-3, 10135 Tallinn, Eesti',
    fullEn: 'Herne tn 24a-3, 10135 Tallinn, Estonia',
    fullRu: 'Herne tn 24a-3, 10135 Таллинн, Эстония',
  },
  phone: {
    display: '+372 5558 2611',
    international: '+372 5558 2611',
    href: 'tel:+37255582611',
  },
  email: {
    address: 'tsautoteenindus@gmail.com',
    href: 'mailto:tsautoteenindus@gmail.com',
  },
  hours: {
    timezone: 'Europe/Tallinn',
    openHour: 9,
    closeHour: 18,
    daysOpen: [1, 2, 3, 4, 5] as const, // Mon-Fri
  },
  links: {
    facebook: 'https://www.facebook.com/tsautoteenindus',
    instagram: 'https://www.instagram.com/tsautoteenindus/',
    instagramHandle: '@tsautoteenindus',
    inforegister: 'https://www.inforegister.ee/14779056-TS-AUTOTEENINDUS-OU/',
    osmDirect:
      'https://www.openstreetmap.org/?mlat=59.409873&mlon=24.734739#map=17/59.409873/24.734739',
    googleMapsDirect:
      'https://www.google.com/maps/place/TS+Autoteenindus/@59.409873,24.734739,17z/data=!4m6!3m5!1s0x469295967f017325:0x69f62fce9642e9d8!8m2!3d59.4097767!4d24.734758!16s%2Fg%2F11vc8cc1dc',
    googleReviews:
      'https://www.google.com/maps/place/TS+Autoteenindus/@59.409873,24.734739,17z/data=!4m8!3m7!1s0x469295967f017325:0x69f62fce9642e9d8!8m2!3d59.4097767!4d24.734758!9m1!1b1!16s%2Fg%2F11vc8cc1dc',
    waze: 'https://waze.com/ul?ll=59.409873,24.734739&navigate=yes',
  },
  googleRating: {
    score: '5.0',
    count: 4,
  },
} as const;

export type Lang = 'et' | 'en' | 'ru';

export const LANGS: readonly Lang[] = ['et', 'en', 'ru'] as const;

export type LegalSlug =
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'imprint'
  | 'cancellation'
  | 'accessibility'
  | 'disclaimers'
  | 'ip-takedown';

export const LEGAL_SLUGS: readonly LegalSlug[] = [
  'privacy',
  'terms',
  'cookies',
  'imprint',
  'cancellation',
  'accessibility',
  'disclaimers',
  'ip-takedown',
] as const;

export function homePath(lang: Lang): string {
  return lang === 'et' ? '/' : `/${lang}/`;
}

export function legalPath(lang: Lang, slug: LegalSlug): string {
  return lang === 'et' ? `/legal/${slug}/` : `/${lang}/legal/${slug}/`;
}
