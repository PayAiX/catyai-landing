// Conținutul paginii /pricing (mandat ENTERPRISE PRICING EXPERIENCE, 9.12.2026).
// Prețurile, limitele, setup-ul, comisionul și condițiile NU sunt aici: vin doar din src/data/commercialOffer.js.
// Aici e doar textul de prezentare. Regula: capabilitățile platformei sunt separate de ce e inclus contractual.
import { ALWAYS, OPTIONS, localOffer } from '../../data/commercialOffer';

export const HERO = {
  kicker: 'Prețuri',
  title: 'Inteligență comercială la dimensiunea afacerii tale.',
  text: 'O infrastructură comercială administrată, adaptată catalogului, canalelor de distribuție și obiectivelor magazinului tău.',
};

// Statutul contractual al fiecărei componente:
//   included = în fiecare plan (ALWAYS / cota de produse noi) · optional = tarif separat (OPTIONS)
//   platform = capabilitate a platformei, NU inclusă automat în abonament (se discută separat)
export const STATUS = {
  included: { label: 'Inclus în fiecare plan', dot: 'bg-[#10B981]' },
  optional: { label: 'Opțional, tarif separat', dot: 'bg-[#FF7900]' },
  platform: { label: 'Capabilitate a platformei', dot: 'bg-[#94A3B8]' },
};

const opt = (id) => OPTIONS.find((o) => o.id === id);

export const COMPONENTS = [
  {
    id: 'catalog', name: 'Product & Catalog Intelligence',
    line: 'Catalog complet, corect și consecvent pe toate canalele.',
    contract: [{ text: ALWAYS[0], status: 'included' }, { text: 'Produse noi incluse lunar, după plan', status: 'included' }, { text: `${opt('extra-products').name}: ${opt('extra-products').priceLabel} ${opt('extra-products').unit}`, status: 'optional' }],
  },
  {
    id: 'buyer', name: 'Buyer & Demand Intelligence',
    line: 'Semnalele de intenție de cumpărare și cererea, citite pe produs.',
    contract: [{ text: 'Analiza cererii pe categorii și produse', status: 'platform' }],
  },
  {
    id: 'distribution', name: 'Commercial Distribution',
    line: 'Produsele, pregătite pentru Google Shopping, asistenții AI și marketplace-uri.',
    contract: [{ text: ALWAYS[1], status: 'included' }, { text: ALWAYS[2], status: 'included' }, { text: 'Integrare eMAG și Trendyol', status: 'optional' }],
  },
  {
    id: 'ads', name: 'Advertising Intelligence',
    line: 'Cheltuiala publicitară raportată la pragul de rentabilitate al fiecărui produs.',
    contract: [{ text: 'Analiza campaniilor față de contribuția produselor', status: 'platform' }],
  },
  {
    id: 'profit', name: 'Profit Intelligence',
    line: 'Contribuția fiecărei comenzi, cu proveniența costurilor.',
    contract: [{ text: 'Contul de profit pe comandă și pe produs', status: 'platform' }],
  },
  {
    id: 'decision', name: 'Decision & Capital Protection',
    line: 'Recomandări cu dovezi, limite de buget și aprobare înainte de execuție.',
    contract: [{ text: ALWAYS[3], status: 'included' }, { text: 'Registrul deciziilor și limitele de buget', status: 'platform' }],
  },
];

// Ce acoperă setup-ul: textul oficial („Acoperă auditul, corectarea catalogului și conectarea canalelor”),
// detaliat pe pași. Pasul 05 leagă setup-ul de raportul lunar inclus (de confirmat de owner).
export const IMPLEMENTATION = [
  { n: '01', title: 'Analiza inițială a catalogului', text: 'Auditul fiecărui produs: atribute lipsă, coduri GTIN, prețuri, stoc, imagini și categorii.' },
  { n: '02', title: 'Configurarea integrărilor', text: 'Conectarea magazinului și a canalelor din plan. eMAG, Trendyol și facturarea au setup propriu, doar dacă le alegi.' },
  { n: '03', title: 'Corectarea și standardizarea datelor', text: 'Titluri, descrieri, atribute și categorii aduse la cerințele fiecărui canal.' },
  { n: '04', title: 'Pregătirea canalelor comerciale', text: 'Feedul zilnic pentru Google Shopping și feedul citibil de asistenții AI, validate înainte de publicare.' },
  { n: '05', title: 'Configurarea monitorizării', text: 'Indicatorii urmăriți lunar și structura raportului lunar explicat.' },
];

// ── Versiunea în engleză (i18n, 9.12.2026) ─────────────────────────────────────────────────────
// Aceeași structură, aceleași statusuri contractuale; doar textele sunt traduse. Valorile vin tot din
// commercialOffer.js (localOffer('en')), nu sunt rescrise aici.
const EN_OFFER = localOffer('en');
const optEn = (id) => EN_OFFER.OPTIONS.find((o) => o.id === id);
const extraEn = optEn('extra-products');

const HERO_EN = {
  kicker: 'Pricing',
  title: 'Commercial intelligence sized to your business.',
  text: 'A managed commercial infrastructure, tailored to your catalog, your distribution channels and your store’s objectives.',
};

const STATUS_EN = {
  included: { ...STATUS.included, label: 'Included in every plan' },
  optional: { ...STATUS.optional, label: 'Optional, priced separately' },
  platform: { ...STATUS.platform, label: 'Platform capability' },
};

const COMPONENT_TEXT_EN = {
  catalog: { line: 'A complete, accurate and consistent catalog across every channel.', contract: [EN_OFFER.ALWAYS[0], 'New products included monthly, depending on the plan', `${extraEn.name}: ${extraEn.priceLabel} ${extraEn.unit}`] },
  buyer: { line: 'Purchase-intent signals and demand, read at product level.', contract: ['Demand analysis by category and product'] },
  distribution: { line: 'Products prepared for Google Shopping, AI assistants and marketplaces.', contract: [EN_OFFER.ALWAYS[1], EN_OFFER.ALWAYS[2], 'eMAG and Trendyol integration'] },
  ads: { line: 'Advertising spend measured against each product’s break-even point.', contract: ['Campaign analysis against product contribution'] },
  profit: { line: 'The contribution of every order, with the provenance of each cost.', contract: ['Profit and loss per order and per product'] },
  decision: { line: 'Evidence-backed recommendations, budget limits and approval before execution.', contract: [EN_OFFER.ALWAYS[3], 'Decision log and budget limits'] },
};

const COMPONENTS_EN = COMPONENTS.map((c) => {
  const t = COMPONENT_TEXT_EN[c.id];
  return { ...c, line: t.line, contract: c.contract.map((row, i) => ({ ...row, text: t.contract[i] })) };
});

const IMPLEMENTATION_EN = [
  { title: 'Initial catalog analysis', text: 'An audit of every product: missing attributes, GTIN codes, prices, stock, images and categories.' },
  { title: 'Integration setup', text: 'Connecting your store and the channels in your plan. eMAG, Trendyol and invoicing have their own setup, only if you choose them.' },
  { title: 'Data correction and standardization', text: 'Titles, descriptions, attributes and categories brought in line with each channel’s requirements.' },
  { title: 'Commercial channel preparation', text: 'The daily Google Shopping feed and the AI-readable feed, validated before publication.' },
  { title: 'Monitoring setup', text: 'The metrics tracked each month and the structure of the monthly report with explanations.' },
].map((s, i) => ({ ...IMPLEMENTATION[i], ...s }));

// Întrebările despre costuri și contract (aceleași ca grupurile „publicitate”, „costuri”, „contract” din
// home-commerce/faqData.js, în aceeași ordine), pentru /en/pricing.
const PRICING_FAQ_EN = [
  { q: 'Who pays the advertising budget?', a: 'The advertising budget is separate from the CatyAI subscription and is paid by the merchant, in line with the approved commercial terms.' },
  { q: 'Do you guarantee sales growth?', a: 'We do not guarantee numerical results or sales volumes. CatyAI’s objective is to identify commercial opportunities, optimize investment and reduce unprofitable decisions.' },
  { q: 'How is the commission calculated?', a: EN_OFFER.COMMISSION.text },
  { q: 'What are the total costs?', a: 'Costs are presented transparently and include the initial implementation, the subscription, the applicable commission and any optional services contracted. Advertising budgets and VAT are handled according to the commercial offer. Full details are on the [pricing page](/en/pricing).' },
  { q: 'How long is the contract?', a: `${EN_OFFER.CONTRACT.months} months, with automatic renewal and ${EN_OFFER.CONTRACT.noticeDays} days’ notice.` },
  { q: 'Is there a trial period?', a: 'No. Instead, there is a free catalog analysis before any contract.' },
  { q: 'How do we get started?', a: 'With an analysis of your catalog, commercial infrastructure, data quality and existing channels. Based on that analysis, we define the right configuration for your business.' },
];

const CONTENT_RO = { HERO, STATUS, COMPONENTS, IMPLEMENTATION, FAQ: null };
const CONTENT_EN = { HERO: HERO_EN, STATUS: STATUS_EN, COMPONENTS: COMPONENTS_EN, IMPLEMENTATION: IMPLEMENTATION_EN, FAQ: PRICING_FAQ_EN };

// `FAQ: null` în română = se folosesc grupurile din faqData.js, ca până acum.
export const pricingContent = (locale) => (locale === 'en' ? CONTENT_EN : CONTENT_RO);
