// Conținutul paginii /commercial-intelligence-os.
// SURSA: ~/Downloads/CATYAI-COMMERCIAL-INTELLIGENCE-OS.md (specificație editorială aprobată, 08.12.2026).
// Doar motoarele din tabelul aprobat; nicio conexiune în afara circuitului descris acolo:
// date produse + comenzi → economie + semnale de cerere → decizie → protecție/autorizare →
// execuție → măsurare → următoarea evaluare. Disponibilitatea fiecărei funcții se confirmă cu KIMI CTO.

import { Radar, TrendingUp, Search, ScanSearch, Scale, Fingerprint, Receipt, Coins, ShoppingBasket, Link2, Compass, Crosshair, ShieldCheck, Workflow, Activity, Factory } from 'lucide-react';

// Straturile arhitecturii, de jos în sus pe fluxul de date (01 = cel mai aproape de cumpărător).
export const LAYERS = [
  {
    id: 'market',
    n: '01',
    name: 'Market & Buyer Intelligence',
    ro: 'Piață și cumpărători',
    tone: '#3B82F6',
    pitch: 'Unde există cerere și ce caută cumpărătorii, din semnale reale de căutare.',
    engines: [
      { icon: Search, name: 'BUYER SNIPER', alias: 'Search Intent', text: 'Identifică intenția comercială din semnale reale de căutare.' },
      { icon: TrendingUp, name: 'DEMAND', alias: 'TrendMill', text: 'Analizează cererea, tendințele și oportunitățile.' },
      { icon: Compass, name: 'ORGANIC Buyer Acquisition', alias: 'GEO', text: 'Susține descoperirea organică a produselor și măsurarea rezultatelor.' },
    ],
  },
  {
    id: 'product',
    n: '02',
    name: 'Product & Competitive Intelligence',
    ro: 'Produs și competitivitate',
    tone: '#14B8A6',
    pitch: 'Ce vinzi, cât de complet e descris și cum stai față de ofertele comparabile.',
    engines: [
      { icon: Radar, name: 'CORE', text: 'Centralizează verdictul comercial al ofertelor.' },
      { icon: Fingerprint, name: 'Product Intelligence', text: 'Corelează identitatea produsului, disponibilitatea și datele comerciale.' },
      { icon: Scale, name: 'COMPARE', text: 'Evaluează competitivitatea atunci când există date comparabile.' },
    ],
  },
  {
    id: 'economics',
    n: '03',
    name: 'Economics & Profit Intelligence',
    ro: 'Economie și profit',
    tone: '#FF7900',
    pitch: 'Ce rămâne după vânzare: costuri cu proveniență, contribuție pe comandă și pe coș.',
    engines: [
      { icon: Receipt, name: 'Cost Truth', alias: 'Auto-COGS', text: 'Urmărește costurile și proveniența lor.' },
      { icon: Coins, name: 'PROFIT Intelligence', text: 'Calculează contribuția economică a comenzilor și produselor.' },
      { icon: ShoppingBasket, name: 'BASKET Intelligence', text: 'Evaluează oportunități de cross-sell, upsell și profit pe coș.' },
      { icon: Link2, name: 'Conversion Truth', alias: 'Attribution Recovery', text: 'Corelează comenzile reale și sursele de achiziție disponibile.' },
    ],
  },
  {
    id: 'decision',
    n: '04',
    name: 'Decision & Capital Protection',
    ro: 'Decizie și protecția capitalului',
    tone: '#A78BFA',
    pitch: 'Unde merită investit, ce trebuie oprit și ce limite nu se depășesc.',
    engines: [
      { icon: Crosshair, name: 'MEDIA DIRECTOR', text: 'Recomandă alocarea bugetelor în funcție de economie și risc.' },
      { icon: ScanSearch, name: 'SNIPER', alias: 'Anti-Bluff', text: 'Identifică oferte și cheltuieli care necesită intervenție.' },
      { icon: ShieldCheck, name: 'GUARD', text: 'Protejează integritatea deciziilor și limitele autorizate.' },
    ],
  },
  {
    id: 'execution',
    n: '05',
    name: 'Execution & Infrastructure',
    ro: 'Execuție și infrastructură',
    tone: '#94A3B8',
    pitch: 'Deciziile autorizate ajung în canale, jurnalizate și verificate.',
    engines: [
      { icon: Workflow, name: 'Registry · Dispatcher · FLUX', text: 'Circuit de autorizare, execuție, jurnalizare și verificare.' },
      { icon: Activity, name: 'Traffic Engine', text: 'Monitorizare tehnică autorizată a disponibilității și experienței magazinului, separată de traficul cumpărătorilor.' },
      { icon: Factory, name: 'GOLDENMILL · ENRICHPRESS · FEEDPRINT · TRENDMILL', text: 'Procesează, îmbogățește și distribuie datele comerciale prin fabricile existente.' },
    ],
  },
];

// Bucla de decizie (circuitul din specificația aprobată, secțiunea 4).
export const LOOP = [
  { id: 'signals', name: 'Signals', ro: 'Semnale', in: 'Produse, comenzi, căutări, cerere', does: 'Colectare din surse autorizate', out: 'Date comerciale brute, cu proveniență' },
  { id: 'intel', name: 'Intelligence', ro: 'Inteligență', in: 'Date brute', does: 'Identitate produs, intenție, cerere, competitivitate', out: 'Context comercial pe produs și ofertă' },
  { id: 'econ', name: 'Economics', ro: 'Economie', in: 'Context + costuri', does: 'Contribuție pe comandă, produs și coș', out: 'Marjă economică, cu nivel de încredere' },
  { id: 'decision', name: 'Decision', ro: 'Decizie', in: 'Economie + risc', does: 'Unde se investește, ce se oprește', out: 'Recomandare explicabilă' },
  { id: 'guard', name: 'GUARD', ro: 'Protecție', in: 'Recomandare', does: 'Limite autorizate, integritatea deciziei', out: 'Decizie aprobată sau blocată' },
  { id: 'exec', name: 'Execution', ro: 'Execuție', in: 'Decizie aprobată', does: 'Registry, Dispatcher, FLUX', out: 'Acțiune în canal, jurnalizată' },
  { id: 'measure', name: 'Measurement', ro: 'Măsurare', in: 'Comenzi și costuri reale', does: 'Conversion Truth, reconciliere', out: 'Rezultat verificat → următoarea evaluare' },
];

// Canale. Operaționale = enumerate în specificația aprobată ca parte a ecosistemului existent.
// Parțiale = integrări de platformă găsite în codul CatyAI; disponibilitatea se confirmă în analiza inițială
// (de validat cu KIMI CTO). Planificate = direcții de extindere, NU integrări active.
export const CHANNELS = {
  operational: [
    { name: 'Google Ads', kind: 'Publicitate' },
    { name: 'Google Merchant Center', kind: 'Google Shopping · CSS' },
    { name: 'GoMag', kind: 'Platformă de magazin' },
    { name: 'eMAG', kind: 'Marketplace' },
    { name: 'Trendyol', kind: 'Marketplace' },
  ],
  partial: [
    { name: 'Shopify', kind: 'Platformă de magazin' },
    { name: 'WooCommerce', kind: 'Platformă de magazin' },
  ],
  planned: [
    { name: 'Meta Ads', kind: 'Publicitate' },
    { name: 'TikTok Ads', kind: 'Publicitate' },
    { name: 'ChatGPT Ads', kind: 'Publicitate' },
  ],
};

export const ACC_MODULES = ['Executive Overview', 'Live P&L', 'Live Orders', 'Campaign Intelligence', 'Product Intelligence', 'Buyer Intelligence', 'Attribution Center', 'Engine Control', 'Traffic Control', 'GUARD Center', 'Decision Center', 'Approval Center', 'Client Management'];

// Exemplu ilustrativ de contribuție economică pentru o comandă (cifre demonstrative, NU rezultate reale).
// Fiecare rând are proveniența datei: VERIFIED (document/sistem), DECLARED (furnizat de comerciant),
// ESTIMATED (calculat cu ipoteze explicite), UNKNOWN (lipsă — semnalat, nu inventat).
export const WATERFALL = [
  { label: 'Venit net (fără TVA)', value: 1000, kind: 'total', prov: 'VERIFIED', note: 'factură emisă' },
  { label: 'Cost marfă', value: -540, prov: 'DECLARED', note: 'cost de achiziție din ERP' },
  { label: 'Costuri operaționale atribuibile', value: -95, prov: 'ESTIMATED', note: 'transport, ambalare, comision plată' },
  { label: 'Cost publicitar', value: -180, prov: 'VERIFIED', note: 'cheltuială din contul de reclame' },
  { label: 'Retururi', value: -45, prov: 'ESTIMATED', note: 'rată istorică pe categorie' },
  { label: 'Contribuție economică', value: 140, kind: 'result', prov: 'ESTIMATED', note: 'rezultă din rândurile de mai sus' },
];

export const PROVENANCE = {
  VERIFIED: { label: 'Verified', ro: 'confirmat din documente', color: '#22C55E' },
  DECLARED: { label: 'Declared', ro: 'declarat de comerciant', color: '#3B82F6' },
  ESTIMATED: { label: 'Estimated', ro: 'estimat, cu ipoteze explicite', color: '#F59E0B' },
  UNKNOWN: { label: 'Unknown', ro: 'lipsă — semnalat, nu inventat', color: '#94A3B8' },
};
