// Traffic Intelligence — conținutul paginii, în română (bază) și engleză.
// Regula P0: rezultate, nu mecanisme. Nu se descrie cum sunt identificate, clasificate sau prioritizate
// oportunitățile și nu se numesc surse de date. Analiza traficului e separată de achiziția de cumpărători.
// Nu promitem trafic automat, vânzări garantate sau rezultate nedemonstrate.
//
// Căutările sunt exemple; produsele, prețurile și magazinele sunt reale (catalog CatyAI Shop,
// instantaneu 8.12.2026, home-commerce/shopShowcase.js). Intenția și verdictele sunt DEMONSTRATIVE.

export const SNAPSHOT = '8.12.2026';

const PRODUCTS_BY_QUERY = { office: ['logivibe', 'logizone2', 'dell'], gift: ['hermes', 'lancome', 'ferragamo'], model: ['sonyozone', 'sonyitg', 'sonyevo'] };

// Hero: cerere → produse relevante → oportunitate.
export const QUERIES = {
  ro: [
    { id: 'office', tab: 'Căști pentru birou', query: 'căști wireless cu anulare a zgomotului pentru birou, sub 1.200 lei', intent: 'Cumpărare', products: PRODUCTS_BY_QUERY.office, opportunity: 'Cerere clară, buget declarat, trei produse în stoc.' },
    { id: 'gift', tab: 'Cadou elegant', query: 'parfum de damă pentru cadou, ceva elegant', intent: 'Cadou', products: PRODUCTS_BY_QUERY.gift, opportunity: 'Cerere reală, încă în explorare: contează varietatea.' },
    { id: 'model', tab: 'Model exact', query: 'Sony WH-1000XM5 argintiu, cel mai bun preț', intent: 'Alege magazinul', products: PRODUCTS_BY_QUERY.model, showMerchant: true, opportunity: 'Produsul e ales. Decide oferta.' },
  ],
  en: [
    { id: 'office', tab: 'Office headphones', query: 'wireless noise-cancelling headphones for the office, under 1,200 RON', intent: 'Purchase', products: PRODUCTS_BY_QUERY.office, opportunity: 'Clear demand, stated budget, three products in stock.' },
    { id: 'gift', tab: 'Elegant gift', query: "women's perfume as a gift, something elegant", intent: 'Gift', products: PRODUCTS_BY_QUERY.gift, opportunity: 'Real demand, still exploring: variety matters.' },
    { id: 'model', tab: 'Exact model', query: 'Sony WH-1000XM5 silver, best price', intent: 'Choosing a store', products: PRODUCTS_BY_QUERY.model, showMerchant: true, opportunity: 'The product is chosen. The offer decides.' },
  ],
};

const LADDER = [['ozone.ro', 1099.99], ['itgalaxy.ro', 1175.99], ['evomag.ro', 1229.99]];

// Demonstrația: cum arată trei oportunități diferite, citite comercial.
export const READINGS = {
  ro: [
    { id: 'clear', product: 'logivibe', label: 'Cerere clară', headline: 'Cumpărătorul știe ce vrea și cât vrea să plătească.', facts: [['Căutare', '„căști pentru birou, sub 1.200 lei”'], ['Produs potrivit', 'Logitech Zone Vibe 100 · 490,99 lei'], ['Stoc', 'Disponibil']], verdict: 'Merită atenție acum.', tone: 'good' },
    { id: 'price', product: 'sonyevo', label: 'Decide prețul', headline: 'Același model apare în trei magazine. Cumpărătorul compară doar oferta.', ladder: LADDER, currency: 'lei', verdict: 'Merită doar dacă oferta ta e competitivă.', tone: 'warn' },
    { id: 'explore', product: 'hermes', label: 'Explorare', headline: 'Cererea există, dar cumpărătorul încă alege între variante.', facts: [['Căutare', '„parfum de damă pentru cadou”'], ['Variante în stoc', '300 – 655 lei'], ['Buget', 'Nedeclarat']], verdict: 'Merită variante, nu presiune pe o singură ofertă.', tone: 'info' },
  ],
  en: [
    { id: 'clear', product: 'logivibe', label: 'Clear demand', headline: 'The buyer knows what they want and how much they want to pay.', facts: [['Search', '“office headphones, under 1,200 RON”'], ['Matching product', 'Logitech Zone Vibe 100 · 490.99 RON'], ['Stock', 'Available']], verdict: 'Worth attention now.', tone: 'good' },
    { id: 'price', product: 'sonyevo', label: 'Price decides', headline: 'The same model is sold by three stores. The buyer compares only the offer.', ladder: LADDER, currency: 'RON', verdict: 'Worth it only if your offer is competitive.', tone: 'warn' },
    { id: 'explore', product: 'hermes', label: 'Exploring', headline: 'The demand is there, but the buyer is still choosing between options.', facts: [['Search', '“women’s perfume as a gift”'], ['Options in stock', '300 – 655 RON'], ['Budget', 'Not stated']], verdict: 'Worth showing options, not pushing a single offer.', tone: 'info' },
  ],
};

export const SPLIT = {
  ro: {
    analysis: { title: 'Analiza traficului', lead: 'Ce s-a întâmplat deja în magazinul tău. Disponibilă la cerere, în funcție de datele de trafic conectate.', items: ['De unde vin vizitatorii paginilor de produs', 'Ce trafic nu ajunge niciodată la o comandă', 'Pagini cu vizite, dar fără vânzări', 'Diferențe între ce raportează canalele și comenzile reale'] },
    acquisition: { title: 'Achiziția cumpărătorilor', lead: 'Unde găsești oameni care vor să cumpere ce vinzi.', items: ['Cererea comercială relevantă pentru catalogul tău', 'Produse pregătite pentru Google Shopping, marketplace-uri și asistenți AI', 'Campanii pe produsele care își acoperă costurile, cu buget aprobat de tine', 'Rezultate citite în comenzi reale, nu în clicuri'] },
  },
  en: {
    analysis: { title: 'Traffic analysis', lead: 'What has already happened in your store. Available on request, depending on the traffic data connected.', items: ['Where product-page visitors come from', 'Which traffic never reaches an order', 'Pages with visits but no sales', 'Gaps between what channels report and real orders'] },
    acquisition: { title: 'Buyer acquisition', lead: 'Where you find people who want to buy what you sell.', items: ['Commercial demand relevant to your catalog', 'Products ready for Google Shopping, marketplaces and AI assistants', 'Campaigns on products that cover their costs, with a budget you approve', 'Results read in real orders, not clicks'] },
  },
};

export const FAQ = {
  ro: [
    { q: 'CatyAI îmi aduce trafic automat?', a: 'Nu. CatyAI nu generează trafic automat și nu garantează un volum de vizitatori. Te ajută să vezi ce trafic contează și unde există cerere reală pentru produsele tale.' },
    { q: 'Care e diferența dintre analiza traficului și achiziția cumpărătorilor?', a: 'Analiza arată ce se întâmplă cu traficul pe care îl ai deja. Achiziția înseamnă să ajungi la oameni care caută ce vinzi, prin canale și campanii aprobate de tine. Le tratăm separat.' },
    { q: 'Identificați persoanele care vizitează magazinul?', a: 'Nu. Lucrăm cu cererea comercială, nu cu identitatea vizitatorilor.' },
    { q: 'Pe ce canale se aplică?', a: 'Disponibilitatea se confirmă pentru fiecare magazin și integrare. Nu se presupune conectarea tuturor platformelor.' },
    { q: 'Garantați vânzări sau ROAS?', a: 'Nu. Rezultatele depind de cerere, prețuri, stoc, concurență și calitatea datelor.' },
  ],
  en: [
    { q: 'Does CatyAI bring me traffic automatically?', a: 'No. CatyAI does not generate traffic automatically and does not guarantee a number of visitors. It helps you see which traffic matters and where there is real demand for your products.' },
    { q: 'What is the difference between traffic analysis and buyer acquisition?', a: 'Analysis shows what happens to the traffic you already have. Acquisition means reaching people who are looking for what you sell, through channels and campaigns you approve. We treat them separately.' },
    { q: 'Do you identify the people who visit my store?', a: 'No. We work with commercial demand, not with the identity of visitors.' },
    { q: 'Which channels does it cover?', a: 'Availability is confirmed for each store and integration. We do not assume every platform is connected.' },
    { q: 'Do you guarantee sales or ROAS?', a: 'No. Results depend on demand, prices, stock, competition and data quality.' },
  ],
};
