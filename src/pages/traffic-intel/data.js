// Traffic Intelligence — conținutul paginii.
// Regula P0: rezultate, nu mecanisme. Nu se descrie cum sunt identificate, clasificate sau prioritizate
// oportunitățile, nu se numesc surse de date. Monitorizarea traficului e separată de achiziția de cumpărători.
// Nu promitem generarea automată de trafic.
//
// Traseele: căutările sunt exemple; produsele, prețurile și magazinele sunt reale (catalog CatyAI Shop,
// instantaneu 8.12.2026, home-commerce/shopShowcase.js). Indicatorii sunt DEMONSTRATIVI și marcați ca atare.

export const SNAPSHOT = '8.12.2026';

export const JOURNEYS = [
  {
    id: 'office',
    tab: 'Căști pentru birou',
    query: 'căști wireless cu anulare a zgomotului pentru birou, sub 1.200 lei',
    products: ['logivibe', 'logizone2', 'dell'],
    compareTitle: 'Trei produse diferite, în bugetul cerut',
    compare: ['logivibe', 'logizone2', 'dell'],
    indicators: [
      ['Intenție', 'Cumpărare', 'good'],
      ['Buget declarat', 'până la 1.200 lei', 'info'],
      ['Stadiu', 'Compară variante', 'info'],
      ['Produse potrivite în stoc', '3', 'good'],
    ],
    verdict: 'Oportunitate comercială relevantă: cerere clară, buget declarat, produse disponibile.',
  },
  {
    id: 'model',
    tab: 'Model exact',
    query: 'Sony WH-1000XM5 argintiu, unde e cel mai bun preț?',
    products: ['sonyozone'],
    compareTitle: 'Același model, trei magazine',
    compare: ['sonyozone', 'sonyitg', 'sonyevo'],
    indicators: [
      ['Intenție', 'Cumpărare imediată', 'good'],
      ['Stadiu', 'Alege magazinul', 'good'],
      ['Factor decisiv', 'Prețul', 'warn'],
      ['Oferte comparabile', '3', 'info'],
    ],
    verdict: 'Oportunitate relevantă doar dacă oferta ta e competitivă: aici decide prețul.',
  },
  {
    id: 'gift',
    tab: 'Cadou',
    query: 'parfum de damă pentru cadou, ceva elegant',
    products: ['hermes', 'lancome', 'ferragamo'],
    compareTitle: 'Variante în trei game de preț',
    compare: ['ferragamo', 'lancome', 'hermes'],
    indicators: [
      ['Intenție', 'Cadou', 'info'],
      ['Stadiu', 'Explorează', 'warn'],
      ['Buget', 'Nedeclarat', 'warn'],
      ['Produse potrivite în stoc', '3', 'good'],
    ],
    verdict: 'Cerere reală, dar încă în explorare: merită prezentate variante, nu împinsă o singură ofertă.',
  },
];

export const SPLIT = {
  monitoring: {
    title: 'Monitorizarea traficului',
    lead: 'Ce se întâmplă deja în magazinul tău.',
    items: [
      'Câți vizitatori ajung pe paginile de produs și de unde vin',
      'Ce trafic nu ajunge niciodată la o comandă',
      'Pagini cu vizite, dar fără vânzări',
      'Diferențe între ce raportează canalele și comenzile reale',
    ],
  },
  acquisition: {
    title: 'Achiziția de cumpărători',
    lead: 'Unde găsești oameni care vor să cumpere ce vinzi.',
    items: [
      'Căutări comerciale relevante pentru catalogul tău',
      'Produse pregătite să apară în Google Shopping, marketplace-uri și asistenți AI',
      'Campanii pe produsele care își acoperă costurile, cu buget aprobat de tine',
      'Rezultate măsurate pe comenzi reale, nu pe clicuri',
    ],
  },
};

export const OUTCOMES = [
  ['Mai puțin buget pe trafic care nu cumpără', 'Vezi ce trafic consumă bani fără să aducă vânzări.'],
  ['Mai multă atenție pe cererea reală', 'Prioritizezi produsele pe care oamenii le caută acum.'],
  ['Decizii pe comenzi, nu pe clicuri', 'Rezultatul se citește în vânzări și contribuție, nu în vizite.'],
];

export const FAQ = [
  { q: 'CatyAI îmi aduce trafic automat?', a: 'Nu. CatyAI nu generează trafic automat și nu garantează un volum de vizitatori. Te ajută să vezi ce trafic contează și unde există cerere reală pentru produsele tale.' },
  { q: 'Care e diferența dintre monitorizare și achiziție?', a: 'Monitorizarea arată ce se întâmplă cu traficul pe care îl ai deja. Achiziția înseamnă să ajungi la oameni care caută ce vinzi, prin canale și campanii aprobate de tine. Le tratăm separat.' },
  { q: 'Identificați persoanele care vizitează magazinul?', a: 'Nu. Lucrăm cu cereri și comportament comercial agregat, nu cu identitatea vizitatorilor.' },
  { q: 'Pe ce canale se aplică?', a: 'Disponibilitatea se confirmă pentru fiecare magazin și integrare. Nu se presupune conectarea tuturor platformelor.' },
  { q: 'Garantați vânzări sau ROAS?', a: 'Nu. Rezultatele depind de cerere, prețuri, stoc, concurență și calitatea datelor.' },
];
