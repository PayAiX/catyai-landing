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
  kicker: 'AI-Powered eCommerce Distribution, Performance & Profitability',
  title: 'Produsele magazinului tău, pregătite să fie găsite în Google Shopping, pe marketplace-uri și de asistenții AI (ChatGPT, Claude).',
  subtitle:
    'Pentru magazine online cu sute sau mii de produse. Punem ordine în informațiile despre produse, corectăm ce le limitează vizibilitatea și îți arătăm care merită promovate mai mult.',
  ctaPrimary: 'Solicită analiza catalogului',
  ctaSecondary: 'Vezi cum funcționează',
  note: 'De la 550 €/lună. Fără schimbarea platformei.',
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

export const SOLUTION = {
  kicker: 'Soluția',
  title: 'Un serviciu administrat. Noi facem munca, tu aprobi ce se publică.',
  body: 'Tehnologia e în spate; nu primești încă un panou de învățat.',
  steps: ['Catalogul magazinului', 'Verificare și corectare', 'Canalele relevante', 'Monitorizare și decizii'],
};

// status: 'ok' = disponibil acum, 'plan' = în dezvoltare (din „structura completă”, secțiunea 3).
// Extensia social (Meta și TikTok): Meta e livrat de un partener, contractat separat (structura de rebranding,
// 26.11.2026); TikTok e direcție de extindere, nu integrare activă (documentul Commercial Intelligence OS).
export const SOCIAL = { id: 'social', name: 'Social: Meta și TikTok', line: 'Catalogul corectat ajunge și în reclamele de pe Facebook, Instagram și TikTok.', now: 'Meta (Facebook și Instagram): campanii livrate de partenerul nostru, contractate separat, pe același catalog.', next: 'TikTok: catalog și campanii, în pregătire.' };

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
  kicker: 'Ce găsim de obicei într-un catalog',
  title: 'Dovezi de muncă pe catalog, cu sursă.',
  body:
    'Exemplele de mai jos arată munca pe catalog, nu rezultate de vânzări. Cifre de vânzări publicăm doar când avem perioadă, sursă și acordul scris al magazinului.',
  items: [
    { value: '26 din 76', label: 'produse cu probleme de feed, găsite și corectate la auditul unui magazin online', source: 'Studiu de caz CS.04, payai-x.com' },
    { value: '28', label: 'descrieri de produs rescrise pentru un alt magazin online', source: 'Panoul GoMag al magazinului, 6 oct 2026' },
    { value: '2 canale', label: 'în care feedurile noastre sunt acceptate: Google Merchant Center și ChatGPT', source: 'Starea feedurilor la 26.11.2026' },
  ],
};

export const PRICING = {
  kicker: 'Preț de pornire',
  title: 'Costurile se văd înainte de formular.',
  body:
    'Setup de la 1.100 €, abonament de la 550 €/lună, plus 5% din vânzările aduse de noi. Bugetul de reclame îl plătești separat, direct către platforme.',
  packages: [
    { name: 'Entry', size: 'până la 1.000 de produse', setup: '1.100 €', monthly: '550 €' },
    { name: 'Starter', size: '1.000 – 2.000', setup: '1.600 €', monthly: '750 €' },
    { name: 'Growth', size: '2.000 – 10.000', setup: '3.200 €', monthly: '1.200 €' },
    { name: 'Pro', size: '10.000 – 50.000', setup: '6.500 €', monthly: '2.200 €' },
    { name: 'Enterprise', size: 'peste 50.000', setup: 'ofertă', monthly: 'personalizat' },
  ],
  footnote: 'Prețuri fără TVA. Grila oficială din 14.10.2026. Contract 6 luni, preaviz 30 de zile.',
  cta: 'Vezi grila completă și opționalele',
};

export const FAQ = [
  { q: 'Trebuie să schimb platforma?', a: 'Nu. Lucrăm cu magazinul așa cum este și ne conectăm la el. Ce depinde de platformă îți spunem la audit, înainte de contract.' },
  { q: 'Cine controlează datele publicate?', a: 'Tu. Catalogul rămâne al tău, iar modificările de text și de preț se publică doar după aprobarea ta.' },
  { q: 'Ce poate și ce nu poate face GEO Gateway?', a: 'Poate pregăti și trimite informațiile despre produse în formatul cerut de asistenții AI. Nu poate garanta că un asistent îți recomandă produsele: asta o decide fiecare platformă.' },
  { q: 'Cum se calculează comisionul?', a: '5% din vânzările aduse de canalele pe care le administrăm noi. Pentru eMAG și site-ul propriu intră doar creșterea peste media ultimelor 3 luni. Anulările și retururile nu se comisionează.' },
  { q: 'Pe ce perioadă e contractul?', a: '6 luni, cu reînnoire automată și preaviz de 30 de zile.' },
  { q: 'Există perioadă de probă?', a: 'Nu. Există în schimb analiza catalogului, gratuită, înainte de orice contract.' },
];

export const FINAL_CTA = {
  title: 'Trimite-ne adresa magazinului. Îți arătăm ce am corecta mai întâi.',
  // Termenul de livrare a analizei e decizie deschisă (brief 12.6) — nu promitem un număr de zile.
  next: 'Primești analiza pe e-mail și, dacă vrei, o discutăm 30 de minute.',
};

export const PLATFORMS = ['GoMag', 'Shopify', 'WooCommerce', 'MerchantPro', 'PrestaShop', 'Altă platformă'];
export const CATALOG_SIZES = ['Sub 1.000 de produse', '1.000 – 2.000', '2.000 – 10.000', '10.000 – 50.000', 'Peste 50.000'];
