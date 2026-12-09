
// Textele paginii principale CatyAI Commerce.
// Sursa: „CatyAI Commerce — direcția de rebranding (răspuns la brief, 26.11.2026)”, secțiunile 2–8,
// și „structura completă pentru rebranding (26.11.2026)”, secțiunea 3 (stare componente).
// Regulă: nicio cifră fără sursă și perioadă; ce e planificat se marchează separat.

export const NAV = [
  { label: 'Cum funcționează', href: '/#cum-lucram' },
  { label: 'Servicii', href: '/#servicii' },
  { label: 'Platformă', href: '/commercial-intelligence-os' },
  { label: 'Marketplace', href: '/#shop' },
  { label: 'Rezultate', href: '/#dovezi' },
  { label: 'Prețuri', href: '/#preturi' },
  { label: 'Despre noi', href: '/#echipa' },
];

export const HERO = {
  kicker: 'CatyAI Commercial Intelligence OS',
  title: 'Transformă inteligența artificială în avantajul tău comercial.',
  pillars: 'Produse. Cumpărători. Publicitate. Profitabilitate.',
  subtitle:
    'Un singur sistem inteligent care conectează datele comerciale, identifică oportunitățile și susține deciziile de creștere profitabilă.',
  ctaPrimary: 'Solicită o analiză comercială',
  ctaSecondary: 'Explorează platforma',
  secondaryHref: '/commercial-intelligence-os',
};

export const PROBLEM = {
  kicker: 'Problema',
  title: 'Același produs, trei versiuni diferite.',
  body:
    'Pe site are un preț și o descriere. În Google apare fără cod de bare. Pe marketplace stocul e cel de ieri. Fiecare diferență costă: produs respins, comandă care nu poate fi onorată sau reclamă plătită pentru un produs care nu se vinde.',
  exampleNote: 'Exemplu construit, nu un produs real al unui client.',
  consequences: [
    { channel: 'Google Shopping', effect: 'Produs respins: lipsește codul GTIN.' },
    { channel: 'Marketplace', effect: 'Comandă pe stoc inexistent: anulare și penalizare.' },
    { channel: 'Reclame', effect: 'Buget cheltuit pe un preț vechi, cu rată de conversie mică.' },
  ],
};

export const SERVICES = [
  { id: 'catalog-core', name: 'Catalog Core', line: 'Pune ordine în informațiile despre produse: titluri, descrieri, coduri, categorii, imagini.', now: 'Audit, corectarea titlurilor și descrierilor, validarea codurilor de bare, feed zilnic.', next: 'Verificarea continuă a calității, cu alertă la fiecare abatere.' },
  { id: 'site-seo', name: 'Site și SEO', line: 'Face fișele de produs ușor de citit pentru oameni și pentru motoarele de căutare.', now: 'Optimizarea fișelor de produs, date structurate, verificări de viteză.' },
  { id: 'google-shopping', name: 'Google Shopping CSS și Google Ads', line: 'Duce produsele în Google Shopping și susține promovarea lor.', now: 'Feed pentru Merchant Center, listare prin CSS, etichete de produs pentru campanii.' },
  { id: 'marketplace', name: 'Marketplace-uri', line: 'Ține prețul, stocul și comenzile aliniate între magazin și marketplace.', now: 'eMAG și Trendyol: preț, stoc, comenzi, facturare.', next: 'Alte marketplace-uri, la cerere.' },
  { id: 'geo-gateway', name: 'GEO Gateway', line: 'Pregătește informațiile despre produse pentru asistenții AI.', now: 'Feed de produse pentru asistenții AI.', next: 'Măsurarea apariției în răspunsurile AI.' },
  { id: 'trust-gateway', name: 'Trust Gateway', line: 'Verifică datele despre magazin și produse înainte să plece spre canale.', now: 'Verificarea datelor înainte de publicare.' },
  { id: 'commerce-intelligence', name: 'Commerce Intelligence', line: 'Arată ce produse merită corectate sau promovate mai întâi.', now: 'Comparația de preț cu piața și etichetarea produselor pentru promovare.', next: 'Decizii pe profit și automatizări de retenție.' },
];

export const STEPS = [
  { name: 'Audit', us: 'Citim catalogul și canalele și listăm problemele.', you: 'Ne dai acces de citire.' },
  { name: 'Prioritizare', us: 'Ordonăm problemele după cât costă fiecare.', you: 'Confirmi ordinea.' },
  { name: 'Corectarea catalogului', us: 'Corectăm fișele și datele.', you: 'Aprobi textele și modificările înainte de publicare.' },
  { name: 'Activarea canalelor', us: 'Conectăm și trimitem produsele pe canale.', you: 'Aprobi canalele și bugetele de reclame.' },
  { name: 'Raportare și ajustări', us: 'Raport periodic și corecții continue.', you: 'Decizi ce urmează, pe baza raportului.' },
];

// Dovezi de muncă pe catalog — NU rezultate comerciale (brief 5.6).
export const PROOF = {
  kicker: 'Rezultate',
  title: 'Trei magazine, rezultate măsurate pe catalog.',
  body:
    'Cazuri reale, cu perioadă și sursă. Cifrele vin din Google Merchant Center, Search Console, Lighthouse și panourile magazinelor. Nu publicăm cifre de vânzări fără atribuire măsurată.',
  // Surse interne (repo Caty.AI, docs/audit): caietele de sarcini GoTrendy (13.10), luxoryavelar (14.10, raport 6.10), ToateSmart (14.10).
  cases: [
    {
      id: 'cosmetice',
      store: 'GoTrendy.ro',
      sector: 'Cosmetice, parfumuri, bijuterii și ceasuri',
      meta: 'GoMag + Trendyol · 185 de produse active la început',
      period: '13 – 31 octombrie 2026',
      headline: { before: '0', after: '255', unit: 'produse aprobate în Google Merchant Center' },
      before: ['0 din 185 de produse aprobate în Merchant Center', 'Stocul suprascris în fiecare noapte de sistemul de facturare', 'Fără feed de produse pentru ChatGPT'],
      work: ['Verificarea codurilor EAN/GTIN și a prefixelor GS1 pe 185 de produse', 'Feed zilnic cu categorii Google și etichete', 'Legarea produselor Trendyol de catalogul GoMag'],
      after: ['255 din 255 de produse aprobate (31 oct), 265 la 8 nov', 'Calitatea magazinului în Merchant Center: „Excelent”', '185 din 185 de produse cu coduri de bare verificate (11 oct)'],
      source: 'Google Merchant Center, citiri din 13.10, 29.10, 31.10, 6.11 și 8.11.2026',
    },
    {
      id: 'electrocasnice',
      sector: 'Electrocasnice mici, îngrijire personală și bucătărie',
      meta: 'Magazin nou pe GoMag · 76 de produse',
      period: '30 septembrie – 24 octombrie 2026',
      headline: { before: '0', after: '48 / 49', unit: 'produse eligibile în Google Shopping Ads' },
      before: ['Pagina principală fără titlu, fără descriere meta, fără H1', 'Cod de bare pe 1 din 76 de produse; marca scrisă în 5 feluri', 'Fără cont Merchant Center și fără Search Console'],
      work: ['Descrieri meta și descrieri complete pe 76 din 76 de produse, 28 rescrise integral', '19 coduri EAN GS1 proprii, categorie Google pe 52 din 52', 'Cont Merchant Center, GA4 și Search Console configurate'],
      after: ['48 din 49 de produse eligibile în Shopping Ads (24 oct), de la 0 (19 oct)', 'Feed cu 53 de produse, 53 din 53 categorisite', '6 produse riscante scoase din feed înainte de respingere'],
      source: 'Raportul de audit din 6.10.2026; Merchant Center, 19 și 24.10.2026',
    },
    {
      id: 'incuietori',
      sector: 'Încuietori inteligente și accesorii pentru casă',
      meta: 'GoMag · marcă proprie · 61 de produse active',
      period: '7 octombrie – 22 noiembrie 2026',
      headline: { before: '0', after: '61', unit: 'produse aprobate în Merchant Center, din 61 limitate' },
      before: ['0 produse aprobate, 61 „limitate” în Merchant Center (21 oct)', 'Scor Lighthouse mobil 33–45, deplasare a paginii (CLS) 0,49–0,63', '73 din 73 de produse neselectate pentru Shopping (11 oct)'],
      work: ['Trecerea produselor pe marca proprie, cu coduri GS1 și date de siguranță GPSR', 'Feed zilnic pentru Google și feed pentru ChatGPT (61 de produse, 58 GTIN valide)', '28 de descrieri scurte și 28 de denumiri; corecturi de viteză'],
      after: ['61 din 61 de produse aprobate (12 nov)', 'Lighthouse 60–64 și CLS 0 (22 nov)', '46 din 61 de comenzi de pe site din noiembrie atribuite pe canal (75%)'],
      source: 'Merchant Center 21.10 și 12.11.2026; Lighthouse 20–22.11.2026; panoul GoMag, noiembrie 2026',
    },
  ],
};

export const FAQ = [
  { q: 'Trebuie să schimb platforma?', a: 'Nu. Lucrăm cu magazinul așa cum este și ne conectăm la el. Ce depinde de platformă îți spunem la audit, înainte de contract.' },
  { q: 'Cine controlează datele publicate?', a: 'Tu. Catalogul rămâne al tău, iar modificările de text și de preț se publică doar după aprobarea ta.' },
  { q: 'Ce poate și ce nu poate face GEO Gateway?', a: 'Poate pregăti și trimite informațiile despre produse în formatul cerut de asistenții AI. Nu poate garanta că un asistent îți recomandă produsele: asta o decide fiecare platformă.' },
  { q: 'Cum se calculează comisionul?', a: '5% din vânzările aduse de canalele pe care le administrăm noi. Pentru eMAG și site-ul propriu intră doar creșterea peste media ultimelor 3 luni. Anulările și retururile nu se comisionează.' },
  { q: 'Pe ce perioadă e contractul?', a: '6 luni, cu reînnoire automată și preaviz de 30 de zile.' },
  { q: 'Există perioadă de probă?', a: 'Nu. Există în schimb analiza catalogului, gratuită, înainte de orice contract.' },
];

// ── English (i18n, 9.12.2026): aceleași structuri, aceleași cifre, perioade și surse. ──

export const PROBLEM_EN = {
  kicker: 'The problem',
  title: 'One product, three different versions.',
  body:
    'On your site it has one price and one description. In Google it shows up without a barcode. On the marketplace the stock is yesterday’s. Every mismatch has a cost: a disapproved product, an order you can’t fulfil, or an ad paid for a product that doesn’t sell.',
  exampleNote: 'A constructed example, not a real client product.',
  consequences: [
    { channel: 'Google Shopping', effect: 'Product disapproved: GTIN missing.' },
    { channel: 'Marketplace', effect: 'Order placed on stock that doesn’t exist: cancellation and penalty.' },
    { channel: 'Ads', effect: 'Budget spent on an outdated price, with a low conversion rate.' },
  ],
};

export const SERVICES_EN = [
  { id: 'catalog-core', name: 'Catalog Core', line: 'Brings order to your product data: titles, descriptions, codes, categories, images.', now: 'Audit, title and description fixes, barcode validation, daily feed.', next: 'Continuous quality monitoring, with an alert on every deviation.' },
  { id: 'site-seo', name: 'Site & SEO', line: 'Makes product pages easy to read for people and for search engines.', now: 'Product page optimisation, structured data, speed checks.' },
  { id: 'google-shopping', name: 'Google Shopping CSS & Google Ads', line: 'Takes your products into Google Shopping and supports their promotion.', now: 'Merchant Center feed, CSS listing, product labels for campaigns.' },
  { id: 'marketplace', name: 'Marketplaces', line: 'Keeps price, stock and orders aligned between your store and the marketplace.', now: 'eMAG and Trendyol: price, stock, orders, invoicing.', next: 'Other marketplaces, on request.' },
  { id: 'geo-gateway', name: 'GEO Gateway', line: 'Prepares your product data for AI assistants.', now: 'Product feed for AI assistants.', next: 'Measuring presence in AI answers.' },
  { id: 'trust-gateway', name: 'Trust Gateway', line: 'Verifies store and product data before it goes out to any channel.', now: 'Data verification before publishing.' },
  { id: 'commerce-intelligence', name: 'Commerce Intelligence', line: 'Shows which products to fix or promote first.', now: 'Price comparison against the market and product labelling for promotion.', next: 'Profit-based decisions and retention automation.' },
];

export const STEPS_EN = [
  { name: 'Audit', us: 'We read your catalog and channels and list the issues.', you: 'You give us read access.' },
  { name: 'Prioritisation', us: 'We rank the issues by what each one costs.', you: 'You confirm the order.' },
  { name: 'Catalog fixes', us: 'We fix product pages and data.', you: 'You approve copy and changes before publishing.' },
  { name: 'Channel activation', us: 'We connect your channels and send products out.', you: 'You approve channels and ad budgets.' },
  { name: 'Reporting and adjustments', us: 'Regular reporting and continuous fixes.', you: 'You decide what comes next, based on the report.' },
];

export const PROOF_EN = {
  kicker: 'Results',
  title: 'Three stores, results measured on the catalog.',
  body:
    'Real cases, with a period and a source. The figures come from Google Merchant Center, Search Console, Lighthouse and the stores’ admin panels. We do not publish sales figures without measured attribution.',
  cases: [
    {
      id: 'cosmetice',
      store: 'GoTrendy.ro',
      sector: 'Cosmetics, fragrances, jewellery and watches',
      meta: 'GoMag + Trendyol · 185 active products at the start',
      period: '13 – 31 October 2026',
      headline: { before: '0', after: '255', unit: 'products approved in Google Merchant Center' },
      before: ['0 of 185 products approved in Merchant Center', 'Stock overwritten every night by the invoicing system', 'No product feed for ChatGPT'],
      work: ['EAN/GTIN code and GS1 prefix checks on 185 products', 'Daily feed with Google categories and labels', 'Linking Trendyol products to the GoMag catalog'],
      after: ['255 of 255 products approved (31 Oct), 265 by 8 Nov', 'Store quality in Merchant Center: “Excellent”', '185 of 185 products with verified barcodes (11 Oct)'],
      source: 'Google Merchant Center, readings from 13.10, 29.10, 31.10, 6.11 and 8.11.2026',
    },
    {
      id: 'electrocasnice',
      sector: 'Small appliances, personal care and kitchen',
      meta: 'New store on GoMag · 76 products',
      period: '30 September – 24 October 2026',
      headline: { before: '0', after: '48 / 49', unit: 'products eligible for Google Shopping Ads' },
      before: ['Home page with no title, no meta description, no H1', 'Barcode on 1 of 76 products; brand spelled 5 different ways', 'No Merchant Center account and no Search Console'],
      work: ['Meta descriptions and full descriptions on 76 of 76 products, 28 fully rewritten', '19 proprietary GS1 EAN codes, Google category on 52 of 52', 'Merchant Center, GA4 and Search Console set up'],
      after: ['48 of 49 products eligible for Shopping Ads (24 Oct), up from 0 (19 Oct)', 'Feed with 53 products, 53 of 53 categorised', '6 risky products removed from the feed before disapproval'],
      source: 'Audit report of 6.10.2026; Merchant Center, 19 and 24.10.2026',
    },
    {
      id: 'incuietori',
      sector: 'Smart locks and home accessories',
      meta: 'GoMag · private label · 61 active products',
      period: '7 October – 22 November 2026',
      headline: { before: '0', after: '61', unit: 'products approved in Merchant Center, out of 61 limited' },
      before: ['0 products approved, 61 “limited” in Merchant Center (21 Oct)', 'Lighthouse mobile score 33–45, layout shift (CLS) 0.49–0.63', '73 of 73 products not selected for Shopping (11 Oct)'],
      work: ['Moving products to the private label, with GS1 codes and GPSR safety data', 'Daily feed for Google and a feed for ChatGPT (61 products, 58 valid GTINs)', '28 short descriptions and 28 product names; speed fixes'],
      after: ['61 of 61 products approved (12 Nov)', 'Lighthouse 60–64 and CLS 0 (22 Nov)', '46 of 61 site orders in November attributed by channel (75%)'],
      source: 'Merchant Center 21.10 and 12.11.2026; Lighthouse 20–22.11.2026; GoMag admin panel, November 2026',
    },
  ],
};

export const FAQ_EN = [
  { q: 'Do I have to change platforms?', a: 'No. We work with your store as it is and connect to it. Anything that depends on your platform, we tell you during the audit, before any contract.' },
  { q: 'Who controls the published data?', a: 'You do. The catalog stays yours, and copy and price changes are published only after your approval.' },
  { q: 'What can GEO Gateway do, and what can’t it do?', a: 'It can prepare and send your product data in the format AI assistants require. It cannot guarantee that an assistant will recommend your products: each platform decides that for itself.' },
  { q: 'How is the commission calculated?', a: '5% of the sales generated by the channels we manage. For eMAG and your own site, only growth above the average of the last 3 months counts. Cancellations and returns are not commissioned.' },
  { q: 'How long is the contract?', a: '6 months, with automatic renewal and 30 days’ notice.' },
  { q: 'Is there a trial period?', a: 'No. Instead, there is a free catalog analysis before any contract.' },
];
