// Graful Schema.org al identității publice CatyAI (sursă canonică, 9.12.2026).
// Reguli: doar informații vizibile pe site sau din registrul public (company.js);
// identificatori @id stabili, o singură entitate pe identificator; fără ratinguri,
// recenzii, certificări, parteneriate sau cifre care nu apar pe pagini.

import { SITE } from '../i18n';
import { COMPANY } from '../pages/legal/company';
import { PLANS, CURRENCY, CONTRACT, ENTERPRISE } from '../data/commercialOffer';

export const ID = {
  org: `${SITE}/#organization`,
  logo: `${SITE}/#logo`,
  website: `${SITE}/#website`,
  os: `${SITE}/commercial-intelligence-os/#software`,
  offers: `${SITE}/pricing/#offers`,
  person: (slug) => `${SITE}/#person-${slug}`,
};

export const pageId = (url) => `${url}#webpage`;
export const serviceId = (url) => `${url}#service`;

const LANG = { ro: 'ro-RO', en: 'en-GB' };
export const inLanguage = (locale) => LANG[locale] ?? LANG.ro;

// Conducerea, așa cum apare în secțiunea Leadership (ShopTeam.jsx); fără alte profiluri.
const PEOPLE = [
  { slug: 'adrian-vitan', name: 'Adrian Vitan', photo: 'adrian-vitan-lopes', sameAs: ['https://www.linkedin.com/in/adrian-vitan-lopes-35525a13', 'https://medium.com/@adrianvitan'], role: { ro: 'Fondator PayAi-X · arhitectul platformei CatyAI', en: 'Founder of PayAi-X · architect of the CatyAI platform' } },
  { slug: 'andrei-nelepcu', name: 'Andrei Nelepcu', photo: 'andrei-nelepcu', sameAs: ['https://www.linkedin.com/in/andrei-nelepcu-40622924a/'], role: { ro: 'PeakScale · strategie comercială și reclame Meta', en: 'PeakScale · commercial strategy and Meta advertising' } },
  { slug: 'bogdan-manea', name: 'Bogdan Manea', photo: 'bogdan-manea', sameAs: ['https://www.linkedin.com/in/bogdan-manea-75b8889/'], role: { ro: 'Marketing & Sales Advisor', en: 'Marketing & Sales Advisor' } },
];

export const personNodes = (locale) => PEOPLE.map((p) => ({
  '@type': 'Person',
  '@id': ID.person(p.slug),
  name: p.name,
  jobTitle: p.role[locale] ?? p.role.ro,
  image: `${SITE}/images/team/${p.photo}-800.webp`,
  affiliation: { '@id': ID.org },
  ...(p.sameAs.length ? { sameAs: p.sameAs } : {}),
}));

export const organizationNode = () => ({
  '@type': 'Organization',
  '@id': ID.org,
  name: 'CatyAI',
  legalName: COMPANY.name,
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', '@id': ID.logo, url: `${SITE}/brand/catyai-logo-v3.png`, caption: 'CatyAI' },
  image: { '@id': ID.logo },
  email: 'contact@catyai.io',
  taxID: COMPANY.cui,
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'CUI', value: COMPANY.cui },
    { '@type': 'PropertyValue', propertyID: 'Nr. Reg. Com.', value: COMPANY.regCom },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Str. Trapezului nr. 2, bl. M6, sc. C, et. 6, ap. 113, Sector 3',
    addressLocality: 'București',
    addressCountry: 'RO',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'contact@catyai.io',
    availableLanguage: ['ro', 'en'],
  },
  founder: { '@type': 'Person', '@id': ID.person('adrian-vitan'), name: 'Adrian Vitan' },
  // Profiluri oficiale ale companiei; profilurile personale stau pe entitățile Person.
  sameAs: ['https://www.youtube.com/@CatyAI-c5n', 'https://www.youtube.com/channel/UCetxg38Wxf6nqCK2JeVLoJg', 'https://linkedin.com/company/payai-x'],
});

export const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': ID.website,
  url: `${SITE}/`,
  name: 'CatyAI',
  publisher: { '@id': ID.org },
  inLanguage: [LANG.ro, LANG.en],
});

// Capabilitățile publice, cu denumirile din pagina de prețuri și din paginile platformei.
const FEATURES = {
  ro: [
    'Product & Catalog Intelligence: catalog complet, corect și consecvent pe toate canalele',
    'Buyer & Demand Intelligence: semnalele de intenție de cumpărare și cererea, citite pe produs',
    'Commercial Distribution: produse pregătite pentru Google Shopping, asistenții AI și marketplace-uri',
    'Advertising Intelligence: cheltuiala publicitară raportată la pragul de rentabilitate al fiecărui produs',
    'Profit Intelligence: contribuția fiecărei comenzi, cu proveniența costurilor',
    'Decision & Capital Protection: recomandări cu dovezi, limite de buget și aprobare înainte de execuție',
    'Traffic Intelligence: mai puțin trafic inutil, mai multe oportunități comerciale',
  ],
  en: [
    'Product & Catalog Intelligence: a complete, accurate and consistent catalog on every channel',
    'Buyer & Demand Intelligence: purchase-intent signals and demand, read per product',
    'Commercial Distribution: products prepared for Google Shopping, AI assistants and marketplaces',
    'Advertising Intelligence: advertising spend measured against each product’s break-even point',
    'Profit Intelligence: the contribution of every order, with the source of each cost',
    'Decision & Capital Protection: evidence-based recommendations, budget limits and approval before execution',
    'Traffic Intelligence: less wasted traffic, more commercial opportunities',
  ],
};

const OS_TEXT = {
  ro: 'Platformă CatyAI de inteligență comercială pentru magazine online: conectează catalogul de produse, cererea, publicitatea, distribuția și profitabilitatea, oferită ca serviciu administrat.',
  en: 'CatyAI’s commercial intelligence platform for online stores: it connects the product catalog, demand, advertising, distribution and profitability, delivered as a managed service.',
};

const monthly = PLANS.map((p) => p.monthly);

export const softwareNode = (locale) => ({
  '@type': 'SoftwareApplication',
  '@id': ID.os,
  name: 'CatyAI Commercial Intelligence OS',
  url: `${SITE}/commercial-intelligence-os/`,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: OS_TEXT[locale] ?? OS_TEXT.ro,
  featureList: FEATURES[locale] ?? FEATURES.ro,
  publisher: { '@id': ID.org },
  provider: { '@id': ID.org },
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: CURRENCY,
    lowPrice: Math.min(...monthly),
    highPrice: Math.max(...monthly),
    offerCount: PLANS.length,
    url: `${SITE}/pricing/`,
  },
});

// Grila oficială (commercialOffer.js): abonament lunar + setup o singură dată, prețuri fără TVA.
export const offerCatalogNode = (locale) => {
  const en = locale === 'en';
  const range = (p) => (en ? `${p.catalogMin === 0 ? 'Up to' : `${p.catalogMin}–`}${p.catalogMax} products` : `${p.catalogMin === 0 ? 'Până la' : `${p.catalogMin}–`}${p.catalogMax} de produse`);
  return {
    '@type': 'OfferCatalog',
    '@id': ID.offers,
    name: en ? 'CatyAI plans (prices exclude VAT)' : 'Planuri CatyAI (prețuri fără TVA)',
    itemListElement: [
      ...PLANS.map((p) => ({
        '@type': 'Offer',
        name: `CatyAI ${p.name}`,
        description: `${range(p)}. ${en ? `One-time setup ${p.setup} ${CURRENCY}; ${p.includedNew} new products included per month; ${CONTRACT.months}-month contract.` : `Setup o singură dată ${p.setup} ${CURRENCY}; ${p.includedNew} produse noi incluse lunar; contract de ${CONTRACT.months} luni.`}`,
        priceCurrency: CURRENCY,
        price: p.monthly,
        priceSpecification: [
          { '@type': 'UnitPriceSpecification', price: p.monthly, priceCurrency: CURRENCY, unitCode: 'MON', valueAddedTaxIncluded: false },
          { '@type': 'PriceSpecification', name: 'Setup', price: p.setup, priceCurrency: CURRENCY, valueAddedTaxIncluded: false },
        ],
        itemOffered: { '@id': ID.os },
        seller: { '@id': ID.org },
      })),
      {
        '@type': 'Offer',
        name: `CatyAI ${ENTERPRISE.name}`,
        description: en ? `More than ${ENTERPRISE.catalogFrom} products. Custom quote.` : `Peste ${ENTERPRISE.catalogFrom} de produse. Ofertă personalizată.`,
        itemOffered: { '@id': ID.os },
        seller: { '@id': ID.org },
      },
    ],
  };
};

// Serviciu public al platformei (pagină de funcționalitate).
export const serviceNode = ({ url, name, description, locale }) => ({
  '@type': 'Service',
  '@id': serviceId(url),
  name,
  description,
  url,
  serviceType: name,
  provider: { '@id': ID.org },
  isRelatedTo: { '@id': ID.os },
  areaServed: { '@type': 'Country', name: locale === 'en' ? 'Romania' : 'România' },
  offers: { '@type': 'Offer', url: `${SITE}${locale === 'en' ? '/en' : ''}/pricing/`, seller: { '@id': ID.org } },
});

// Textul vizibil al FAQ poate conține legături Markdown; în date structurate rămâne doar textul.
export const plainText = (text) => String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');

// JSON-LD vechi (pagini legacy) integrat în graful unic al paginii: fără @context, fără
// Organization/WebSite duplicat (le înlocuim cu referința la entitatea canonică).
const isOwnEntity = (node) => node && typeof node === 'object' && !Array.isArray(node)
  && ['Organization', 'WebSite', 'Corporation'].includes(node['@type'])
  && (!node['@id'] || node['@id'] === ID.org || node['@id'] === ID.website)
  && /cat[ay] ?ai|payai/i.test(`${node.name ?? ''} ${node.url ?? ''}`);

const toRef = (value) => {
  if (Array.isArray(value)) return value.map(toRef);
  if (!value || typeof value !== 'object') return value;
  if (isOwnEntity(value)) return { '@id': value['@type'] === 'WebSite' ? ID.website : ID.org };
  return Object.fromEntries(Object.entries(value).filter(([k]) => k !== '@context').map(([k, v]) => [k, toRef(v)]));
};

export function legacyNodes(jsonLd) {
  if (!jsonLd) return [];
  const list = (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).flatMap((node) => node?.['@graph'] ?? [node]);
  return list.filter((node) => !isOwnEntity(node)).map(toRef);
}
