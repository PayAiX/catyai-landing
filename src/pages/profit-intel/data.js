// Profit Intelligence — datele paginii (redesign enterprise, 9.12.2026).
//
// REGULĂ: produsele și prețurile sunt reale (catalogul CatyAI Shop, instantaneu SNAPSHOT_DATE).
// Costurile, cheltuielile publicitare și rezultatele sunt un SCENARIU DEMONSTRATIV, calculat aici,
// nu rezultatele vreunui comerciant. Pagina le etichetează explicit. Comerciantul afiliat nu apare
// lângă costuri, ca să nu se citească drept marja lui.
// Taxonomia verdictelor și a încrederii e cea din backend: src/services/optimizer/offer-verdict.js
// (ADS_ELIGIBILITY, aggregateEligibility, confidence HIGH/MEDIUM/LOW/NONE).

export const VAT = 0.21;

const net = (gross) => gross / (1 + VAT);
const round2 = (n) => Math.round(n * 100) / 100;

// ── Scenariu de cont, 30 de zile (lei, fără TVA) ─────────────────────────────────────────────
export const WEEKS = [
  { label: 'S1', revenue: 22000, contribution: 1900 },
  { label: 'S2', revenue: 24500, contribution: 1400 },
  { label: 'S3', revenue: 27500, contribution: -600 },
  { label: 'S4', revenue: 26000, contribution: -200 },
];

const REVENUE = WEEKS.reduce((s, w) => s + w.revenue, 0); // 100.000
const COGS = 62000;
const VARIABLE = 11500; // curier, comisioane de plată, retururi estimate
const ADS = 24000;
const GROSS = REVENUE - COGS;
const BEFORE_ADS = GROSS - VARIABLE;
const AFTER_ADS = BEFORE_ADS - ADS;

export const SCENARIO = {
  period: '30 de zile',
  revenue: REVENUE,
  cogs: COGS,
  gross: GROSS,
  variable: VARIABLE,
  beforeAds: BEFORE_ADS,
  ads: ADS,
  afterAds: AFTER_ADS,
  roas: round2(REVENUE / ADS),
  poas: round2(BEFORE_ADS / ADS),
  breakEvenRoas: round2(REVENUE / BEFORE_ADS),
};

// Pașii waterfall-ului: `kind` = total | minus; `value: null` = necunoscut (nu zero).
export const WATERFALL = [
  { label: 'Venit net', value: REVENUE, kind: 'total' },
  { label: 'Costul produselor (COGS)', value: -COGS, kind: 'minus' },
  { label: 'Profit brut', value: GROSS, kind: 'total' },
  { label: 'Costuri variabile', note: 'curier, comisioane de plată, retururi', value: -VARIABLE, kind: 'minus' },
  { label: 'Contribuție înainte de Ads', value: BEFORE_ADS, kind: 'total' },
  { label: 'Cheltuieli publicitare', value: -ADS, kind: 'minus' },
  { label: 'Contribuție după Ads', value: AFTER_ADS, kind: 'total', accent: true },
];

// Profitul net cere costurile fixe; fără ele rămâne necunoscut.
export const BELOW_CONTRIBUTION = [
  { label: 'Costuri fixe', value: null },
  { label: 'Profit net', value: null },
];

// ── Rentabilitatea produselor ─────────────────────────────────────────────────────────────────
export const VERDICT = {
  ELIGIBLE: { label: 'Eligibil', tone: 'good' },
  ELIGIBLE_PROVISIONAL: { label: 'Eligibil provizoriu', tone: 'info' },
  HOLD: { label: 'În așteptare', tone: 'warn' },
  BLOCK: { label: 'Blocat', tone: 'bad' },
};

export const CONFIDENCE = {
  HIGH: 'Ridicată',
  MEDIUM: 'Medie',
  LOW: 'Scăzută',
  NONE: 'Fără date',
};

export const COST_BASIS = {
  VERIFIED: 'verificat',
  ESTIMATED: 'estimat',
  MISSING: 'lipsă',
};

// Motivele sunt codurile emise de aggregateEligibility; textul e traducerea lor.
export const REASONS = {
  BLOCK_PROFIT: 'Contribuție negativă înainte de publicitate',
  COST_UNVERIFIED: 'Cost estimat, nu verificat',
  COST_MISSING: 'Costul de achiziție lipsește',
  PRICE_COMPETITIVENESS_UNVERIFIED: 'Competitivitatea prețului nu e demonstrată',
};

const ROWS = [
  { id: 'tissot', sku: 'T086.407.11.051.00', priceGross: 1799.0, cost: 1050, costBasis: 'VERIFIED', variable: 35, adsPerOrder: 120, confidence: 'HIGH', verdict: 'ELIGIBLE', reasons: [] },
  { id: 'hue', sku: 'Hue 7W E27 G93', priceGross: 233.75, cost: 120, costBasis: 'VERIFIED', variable: 20, adsPerOrder: 30, confidence: 'HIGH', verdict: 'ELIGIBLE_PROVISIONAL', reasons: ['PRICE_COMPETITIVENESS_UNVERIFIED'] },
  { id: 'logivibe', sku: 'Zone Vibe 100', priceGross: 490.99, cost: 270, costBasis: 'ESTIMATED', variable: 25, adsPerOrder: 45, confidence: 'LOW', verdict: 'HOLD', reasons: ['COST_UNVERIFIED'] },
  { id: 'roborock', sku: 'QR 598', priceGross: 1918.99, cost: null, costBasis: 'MISSING', variable: 40, adsPerOrder: 160, confidence: 'NONE', verdict: 'HOLD', reasons: ['COST_MISSING'] },
  { id: 'sonyevo', sku: 'WH-1000XM5S', priceGross: 1229.99, cost: 980, costBasis: 'VERIFIED', variable: 40, adsPerOrder: 140, confidence: 'HIGH', verdict: 'BLOCK', reasons: ['BLOCK_PROFIT'] },
];

export const PRODUCT_ROWS = ROWS.map((r) => {
  const netPrice = net(r.priceGross);
  if (r.cost == null) return { ...r, netPrice: round2(netPrice), margin: null, beforeAds: null, breakEvenRoas: null };
  const beforeAds = netPrice - r.cost - r.variable;
  return {
    ...r,
    netPrice: round2(netPrice),
    margin: round2(((netPrice - r.cost) / netPrice) * 100),
    beforeAds: round2(beforeAds),
    breakEvenRoas: beforeAds > 0 ? round2(netPrice / beforeAds) : null,
  };
});

// ── De la date la decizie: același produs (Tissot) pe tot traseul ────────────────────────────
export const JOURNEY_PRODUCT = PRODUCT_ROWS.find((r) => r.id === 'tissot');

// ── Motoarele, grupate pe patru componente ───────────────────────────────────────────────────
export const ENGINE_GROUPS = [
  {
    id: 'product',
    title: 'Product & Buyer Intelligence',
    engines: ['Product Intelligence', 'Buyer Intelligence', 'COMPARE'],
    analyzes: 'Produsele reale din catalog, semnalele de intenție de cumpărare, cererea și competitivitatea prețului.',
    value: 'Știi ce produse merită atenție și unde prețul tău e competitiv, înainte de a cheltui buget.',
  },
  {
    id: 'economics',
    title: 'Economics & Profit Intelligence',
    engines: ['Cost Truth', 'Auto-COGS', 'PROFIT', 'BASKET'],
    analyzes: 'Costul de achiziție și proveniența lui, contribuția fiecărei comenzi și combinațiile de produse din coș.',
    value: 'Fiecare marjă are o sursă și un nivel de încredere. Costul necunoscut rămâne necunoscut, nu zero.',
  },
  {
    id: 'advertising',
    title: 'Advertising & Capital Allocation',
    engines: ['Media Director', 'Buyer Sniper', 'Anti-Bluff'],
    analyzes: 'Cheltuielile publicitare raportate la contribuție, pragul ROAS al fiecărui produs și coerența rezultatelor raportate.',
    value: 'Bugetul merge spre produsele care își acoperă costurile, nu spre cele cu cel mai mare volum.',
  },
  {
    id: 'decision',
    title: 'Decision & Protection',
    engines: ['GUARD', 'Decision Registry', 'Approval', 'Execuție autorizată'],
    analyzes: 'Fiecare recomandare, cu dovezile ei, limitele aplicabile și persoana care o aprobă.',
    value: 'Nicio schimbare de buget fără justificare înregistrată și aprobare. Execuția se face doar în limitele autorizate.',
  },
];

// ── FAQ: primele patru răspunsuri sunt cele aprobate (08.12.2026); ultimele două sunt noi. ──
export const FAQ = [
  { q: 'Care este diferența dintre ROAS și profit?', a: 'ROAS raportează venitul la cheltuiala publicitară. Profitul scade și costul produselor, transportul, comisioanele, retururile și costurile fixe. Un ROAS peste pragul de rentabilitate al produsului înseamnă contribuție pozitivă; sub prag, fiecare vânzare consumă bani.' },
  { q: 'CatyAI garantează un anumit ROAS?', a: 'Nu. Rezultatele depind de cerere, prețuri, costuri, concurență și calitatea datelor.' },
  { q: 'Ce se întâmplă dacă nu am costurile tuturor produselor?', a: 'Costurile confirmate sunt diferențiate de cele declarate, estimate și necunoscute.' },
  { q: 'Ce date sunt necesare pentru o analiză?', a: 'Catalogul de produse, comenzile, costurile de achiziție și datele campaniilor. Analiza pornește și cu date incomplete; indicatorii care depind de datele lipsă sunt afișați ca necunoscuți.' },
  { q: 'CatyAI modifică automat campaniile?', a: 'Numai în limitele integrărilor și autorizărilor disponibile. Recomandarea nu este echivalentă cu execuția.' },
  { q: 'Ce canale sunt disponibile?', a: 'Disponibilitatea se confirmă pentru fiecare comerciant și integrare. Nu se presupune conectarea tuturor platformelor.' },
];

// ── Admin Command Center · Live P&L (reprezentare codată, aceeași structură ca modulul canonic) ──
// Costurile variabile ale scenariului (11.500) sunt detaliate pe componente; `value: null` = NECUNOSCUT,
// `na: true` = nu se aplică (fără canal marketplace în scenariu).
export const ACC_ORDERS = 412;
export const ACC_ROWS = [
  { label: 'Venit net', value: REVENUE, kind: 'revenue' },
  { label: 'COGS', value: -COGS, kind: 'minus', sign: '−' },
  { label: 'Profit brut', value: GROSS, kind: 'total', sign: '=' },
  { label: 'Curier', value: -6200, kind: 'minus', sign: '−' },
  { label: 'Comisioane plată', value: -2100, kind: 'minus', sign: '−' },
  { label: 'Retururi', value: -3200, kind: 'minus', sign: '−' },
  { label: 'Comisioane marketplace', na: true, kind: 'minus', sign: '−' },
  { label: 'Contribuție', value: BEFORE_ADS, kind: 'total', sign: '=' },
  { label: 'Ads', value: -ADS, kind: 'minus', sign: '−' },
  { label: 'Contribuție după Ads', value: AFTER_ADS, kind: 'total', sign: '=' },
  { label: 'Costuri fixe', value: null, kind: 'minus', sign: '−' },
  { label: 'Profit net', value: null, kind: 'total', sign: '=' },
];
export const ACC_GAPS = [
  ['costuri fixe nedeclarate', ACC_ORDERS],
  ['rată retururi estimată, neconfirmată', ACC_ORDERS],
  ['COGS estimat pentru unul sau mai multe SKU-uri', 37],
];
