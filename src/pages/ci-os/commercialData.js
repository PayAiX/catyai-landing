import { enMoney } from '../../i18n';
// Date reale pentru experiențele comerciale ale paginii CI OS.
// Sursa: fișele publice ale produselor din CatyAI Shop, consultate la 9.12.2026.
// feedTitle = titlul exact din feedul comerciantului; categoria și atributele sunt cele afișate public,
// cu prescurtări minime de afișare, fără adăugiri.

export const LOOKUP_DATE = '9.12.2026';

// Product Intelligence — fișa reală a unui produs din catalog.
export const PRODUCT_RECORD = {
  image: 'tissot',
  feedTitle: 'Ceas Tissot T086.407.11.051.00, Automatic',
  brand: 'Tissot',
  model: 'T086.407.11.051.00',
  category: ['Ceasuri', 'Ceasuri de mână', 'Ceasuri automate'],
  price: '1.799,00 lei',
  merchant: 'bsgmag.ro',
  inStock: true,
  verifiedAt: '25.11.2026',
  features: [
    'Mecanism automat',
    'Carcasă din oțel inoxidabil',
    'Geam din cristal de safir',
    'Precizie de aproximativ +4 secunde pe zi',
  ],
  intents: ['Caut un ceas automat de încredere', 'Caut un cadou elegant'],
  // Verificări pe câmpurile reale ale fișei; GTIN = null în feed.
  quality: [
    ['Brand', true],
    ['Categorie', true],
    ['Preț', true],
    ['Disponibilitate', true],
    ['Imagine', true],
    ['Descriere', true],
    ['GTIN / cod de bare', false],
  ],
  signature: 'EdDSA',
};

// Buyer Intelligence — căutare reală cu buget maxim 1.200 lei, primele două rezultate.
export const BUYER_SEARCH = {
  query: 'căști wireless cu anulare a zgomotului pentru birou',
  budget: 'până la 1.200 lei',
  total: 3,
  results: [
    {
      image: 'logivibe',
      name: 'Logitech Zone Vibe 100',
      detail: 'Microfon, Bluetooth 5.2, noise-canceling, alb',
      price: '490,99 lei',
      merchant: 'evomag.ro',
      category: 'Electronice › Audio › Căști și microfoane',
      matches: ['Bluetooth 5.2', 'Noise-canceling', 'Microfon dual', '20 de ore autonomie'],
      intent: 'Cumpăr căști pentru apeluri clare la birou',
    },
    {
      image: 'dell',
      name: 'Dell Pro WL5024',
      detail: 'Microfon, ANC, wireless, negru',
      price: '1.199,99 lei',
      merchant: 'evomag.ro',
      category: 'Electronice › Audio › Căști',
      matches: ['Anulare activă a zgomotului', 'Wireless USB și Bluetooth', 'Microfon unidirecțional', '50 de ore autonomie'],
      intent: 'Cumpăr căști wireless pentru birou',
    },
  ],
};

// Hero — fișa reală Lancôme La vie est belle 100 ml (fișă publică, 9.12.2026; verificată 8.12.2026).
// Calitatea datelor = câmpurile prezente în fișă; gtin lipsește în feed.
export const HERO_RECORD = {
  image: 'lancome',
  name: 'Lancôme La vie est belle, apă de parfum 100 ml',
  category: ['Parfumuri', 'Parfumuri pentru femei', 'Apă de parfum'],
  price: '465,00 lei',
  merchant: 'notino.ro',
  verifiedAt: '8.12.2026',
  quality: [
    ['Brand', true],
    ['Categorie', true],
    ['Preț', true],
    ['Stoc', true],
    ['Imagine', true],
    ['Descriere', true],
    ['GTIN', false],
  ],
};

// Fashion — fișa reală Anna Fellini Gerda (fișă publică, 9.12.2026; verificată 8.12.2026).
// Atributele vin din descrierea fișei; gtin lipsește în feed.
export const FASHION_RECORD = {
  image: 'gerda',
  feedTitle: 'Geanta dama piele -  Gerda - bej - 26x12x20 cm',
  brand: 'Anna Fellini',
  model: 'Gerda',
  category: ['Genți'],
  price: '493,00 lei',
  merchant: 'fashiondays.ro',
  inStock: true,
  verifiedAt: '8.12.2026',
  features: ['Piele naturală', 'Culoare: bej', 'Model de umăr', 'Stil elegant', 'Închidere cu fermoar', '26 × 12 × 20 cm'],
  quality: [
    ['Brand', true],
    ['Categorie', true],
    ['Preț', true],
    ['Disponibilitate', true],
    ['Imagine', true],
    ['Descriere', true],
    ['GTIN / cod de bare', false],
  ],
  signature: 'EdDSA',
};

// ── English (i18n, 9.12.2026) ──
// Aceleași fișe, cu textele de afișare în engleză. `feedTitle` rămâne exact cum e în feedul comerciantului
// (citat din date reale); prețul rămâne aceeași valoare, cu moneda „RON”.

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// '9.12.2026' → '9 Dec 2026' (formatul datei pentru pagina în engleză).
export const enDate = (d) => {
  const [day, month, year] = String(d).split('.');
  return MONTHS_EN[Number(month) - 1] ? `${day} ${MONTHS_EN[Number(month) - 1]} ${year}` : d;
};
const ron = (price) => enMoney(price);

export const LOOKUP_DATE_EN = enDate(LOOKUP_DATE);

export const PRODUCT_RECORD_EN = {
  ...PRODUCT_RECORD,
  category: ['Watches', 'Wristwatches', 'Automatic watches'],
  price: ron(PRODUCT_RECORD.price),
  verifiedAt: enDate(PRODUCT_RECORD.verifiedAt),
  features: [
    'Automatic movement',
    'Stainless steel case',
    'Sapphire crystal',
    'Accuracy of approximately +4 seconds per day',
  ],
  intents: ['Looking for a reliable automatic watch', 'Looking for an elegant gift'],
  quality: [
    ['Brand', true],
    ['Category', true],
    ['Price', true],
    ['Availability', true],
    ['Image', true],
    ['Description', true],
    ['GTIN / barcode', false],
  ],
};

export const BUYER_SEARCH_EN = {
  ...BUYER_SEARCH,
  query: 'wireless noise-cancelling headphones for the office',
  budget: 'up to 1,200 RON',
  results: [
    {
      ...BUYER_SEARCH.results[0],
      detail: 'Microphone, Bluetooth 5.2, noise-canceling, white',
      price: ron(BUYER_SEARCH.results[0].price),
      category: 'Electronics › Audio › Headphones and microphones',
      matches: ['Bluetooth 5.2', 'Noise-canceling', 'Dual microphone', '20-hour battery life'],
      intent: 'Buying headphones for clear calls at the office',
    },
    {
      ...BUYER_SEARCH.results[1],
      detail: 'Microphone, ANC, wireless, black',
      price: ron(BUYER_SEARCH.results[1].price),
      category: 'Electronics › Audio › Headphones',
      matches: ['Active noise cancellation', 'Wireless USB and Bluetooth', 'Unidirectional microphone', '50-hour battery life'],
      intent: 'Buying wireless headphones for the office',
    },
  ],
};

export const HERO_RECORD_EN = {
  ...HERO_RECORD,
  name: 'Lancôme La vie est belle, eau de parfum 100 ml',
  category: ['Fragrances', "Women's fragrances", 'Eau de parfum'],
  price: ron(HERO_RECORD.price),
  verifiedAt: enDate(HERO_RECORD.verifiedAt),
  quality: [
    ['Brand', true],
    ['Category', true],
    ['Price', true],
    ['Stock', true],
    ['Image', true],
    ['Description', true],
    ['GTIN', false],
  ],
};

export const FASHION_RECORD_EN = {
  ...FASHION_RECORD,
  category: ['Bags'],
  price: ron(FASHION_RECORD.price),
  verifiedAt: enDate(FASHION_RECORD.verifiedAt),
  features: ['Genuine leather', 'Color: beige', 'Shoulder bag', 'Elegant style', 'Zip closure', '26 × 12 × 20 cm'],
  quality: PRODUCT_RECORD_EN.quality,
};
