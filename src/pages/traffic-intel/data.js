// Traffic Intelligence — conținutul paginii.
// Regula P0: rezultate, nu mecanisme. Nu se descrie cum sunt identificate, clasificate sau prioritizate
// oportunitățile și nu se numesc surse de date. Analiza traficului e separată de achiziția de cumpărători.
// Nu promitem trafic automat, vânzări garantate sau rezultate nedemonstrate.
//
// Căutările sunt exemple; produsele, prețurile și magazinele sunt reale (catalog CatyAI Shop,
// instantaneu 8.12.2026, home-commerce/shopShowcase.js). Intenția și verdictele sunt DEMONSTRATIVE.

export const SNAPSHOT = '8.12.2026';

// Hero: cerere → produse relevante → oportunitate.
export const QUERIES = [
  {
    id: 'office',
    tab: 'Căști pentru birou',
    query: 'căști wireless cu anulare a zgomotului pentru birou, sub 1.200 lei',
    intent: 'Cumpărare',
    products: ['logivibe', 'logizone2', 'dell'],
    opportunity: 'Cerere clară, buget declarat, trei produse în stoc.',
  },
  {
    id: 'gift',
    tab: 'Cadou elegant',
    query: 'parfum de damă pentru cadou, ceva elegant',
    intent: 'Cadou',
    products: ['hermes', 'lancome', 'ferragamo'],
    opportunity: 'Cerere reală, încă în explorare: contează varietatea.',
  },
  {
    id: 'model',
    tab: 'Model exact',
    query: 'Sony WH-1000XM5 argintiu, cel mai bun preț',
    intent: 'Alege magazinul',
    products: ['sonyozone', 'sonyitg', 'sonyevo'],
    showMerchant: true,
    opportunity: 'Produsul e ales. Decide oferta.',
  },
];

// Demonstrația: cum arată trei oportunități diferite, citite comercial.
export const READINGS = [
  {
    id: 'clear',
    product: 'logivibe',
    label: 'Cerere clară',
    headline: 'Cumpărătorul știe ce vrea și cât vrea să plătească.',
    facts: [['Căutare', '„căști pentru birou, sub 1.200 lei”'], ['Produs potrivit', 'Logitech Zone Vibe 100 · 490,99 lei'], ['Stoc', 'Disponibil']],
    verdict: 'Merită atenție acum.',
    tone: 'good',
  },
  {
    id: 'price',
    product: 'sonyevo',
    label: 'Decide prețul',
    headline: 'Același model apare în trei magazine. Cumpărătorul compară doar oferta.',
    ladder: [['ozone.ro', '1.099,99 lei'], ['itgalaxy.ro', '1.175,99 lei'], ['evomag.ro', '1.229,99 lei']],
    verdict: 'Merită doar dacă oferta ta e competitivă.',
    tone: 'warn',
  },
  {
    id: 'explore',
    product: 'hermes',
    label: 'Explorare',
    headline: 'Cererea există, dar cumpărătorul încă alege între variante.',
    facts: [['Căutare', '„parfum de damă pentru cadou”'], ['Variante în stoc', '300 – 655 lei'], ['Buget', 'Nedeclarat']],
    verdict: 'Merită variante, nu presiune pe o singură ofertă.',
    tone: 'info',
  },
];

export const SPLIT = {
  analysis: {
    title: 'Analiza traficului',
    lead: 'Ce s-a întâmplat deja în magazinul tău.',
    items: [
      'De unde vin vizitatorii paginilor de produs',
      'Ce trafic nu ajunge niciodată la o comandă',
      'Pagini cu vizite, dar fără vânzări',
      'Diferențe între ce raportează canalele și comenzile reale',
    ],
  },
  acquisition: {
    title: 'Achiziția cumpărătorilor',
    lead: 'Unde găsești oameni care vor să cumpere ce vinzi.',
    items: [
      'Cererea comercială relevantă pentru catalogul tău',
      'Produse pregătite pentru Google Shopping, marketplace-uri și asistenți AI',
      'Campanii pe produsele care își acoperă costurile, cu buget aprobat de tine',
      'Rezultate citite în comenzi reale, nu în clicuri',
    ],
  },
};

export const FAQ = [
  { q: 'CatyAI îmi aduce trafic automat?', a: 'Nu. CatyAI nu generează trafic automat și nu garantează un volum de vizitatori. Te ajută să vezi ce trafic contează și unde există cerere reală pentru produsele tale.' },
  { q: 'Care e diferența dintre analiza traficului și achiziția cumpărătorilor?', a: 'Analiza arată ce se întâmplă cu traficul pe care îl ai deja. Achiziția înseamnă să ajungi la oameni care caută ce vinzi, prin canale și campanii aprobate de tine. Le tratăm separat.' },
  { q: 'Identificați persoanele care vizitează magazinul?', a: 'Nu. Lucrăm cu cererea comercială, nu cu identitatea vizitatorilor.' },
  { q: 'Pe ce canale se aplică?', a: 'Disponibilitatea se confirmă pentru fiecare magazin și integrare. Nu se presupune conectarea tuturor platformelor.' },
  { q: 'Garantați vânzări sau ROAS?', a: 'Nu. Rezultatele depind de cerere, prețuri, stoc, concurență și calitatea datelor.' },
];
