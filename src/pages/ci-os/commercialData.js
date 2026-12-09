// Date reale pentru experiențele comerciale ale paginii CI OS.
// Sursa: căutarea publică CatyAI Shop, GET https://api.catyai.io/geo/v2/lookup (catalog
// caty_businessleague_affiliate, protocol catyai/akl-affiliate v2), interogată la 9.12.2026.
// Răspunsurile brute sunt arhivate în raportul de acceptanță (surse-date/*.json).
// feedTitle = titlul exact din feedul comerciantului; category / features / intents provin din stratul
// de cunoaștere CatyAI (ai_category, ai_knowledge_layer), cu prescurtări minime de afișare, fără adăugiri.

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

// Buyer Intelligence — interogare reală cu filtru de buget (q + max_price=1200), primele două rezultate.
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

// Hero — fișa reală Lancôme La vie est belle 100 ml (lookup public, 9.12.2026; verified_at 8.12.2026).
// Calitatea datelor = câmpurile prezente în fișă; gtin = null în feed.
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

// Fashion — fișa reală Anna Fellini Gerda (lookup public, 9.12.2026; verified_at 8.12.2026; semnătură EdDSA,
// kid catyai-akl-v2-2026-05-05). Atributele vin din description_raw al fișei; gtin = null în feed.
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
