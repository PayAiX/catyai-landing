// Command Center — „Simulare demonstrativă” (mandat corectiv 9.12.2026).
// Un singur set de date, folosit de toate cele șase module, ca cifrele să se lege între ele:
// aceleași produse, aceleași costuri, același buget publicitar. Toate calculele sunt făcute aici, nu scrise de mână.
// Produsele, fotografiile și prețurile de raft sunt reale (catalog public CatyAI Shop, 8.12.2026);
// costurile, comenzile, bugetele și cererea sunt SIMULATE și marcate ca atare în interfață.
import { PRODUCTS } from '../shopShowcase';

export const VAT = 0.21;
export const PERIOD = '30 de zile';
export const MONTHLY_CAP = 24000; // plafonul lunar de buget aprobat (GUARD)
export const MAX_SHIFT = 0.5; // GUARD: modificare maximă de buget pe produs, ±50% / lună

const r2 = (n) => Math.round(n * 100) / 100;
const net = (gross) => r2(gross / (1 + VAT));

// cost = cost de achiziție unitar (null = necunoscut); variable = curier + comision plată + retururi, pe comandă
const RAW = [
  { id: 'hermes', priceGross: 655.0, cost: 330, variable: 30, orders: 60, spend: 6000, quality: 7, missing: ['Descriere extinsă'] },
  { id: 'tissot', priceGross: 1799.0, cost: 1050, variable: 35, orders: 20, spend: 7000, quality: 8, missing: [] },
  { id: 'ferragamo', priceGross: 300.46, cost: 150, variable: 20, orders: 45, spend: 5000, quality: 8, missing: [] },
  { id: 'lancome', priceGross: 465.0, cost: 250, variable: 25, orders: 30, spend: 4000, quality: 7, missing: ['Atribut: concentrație'] },
  { id: 'gerda', priceGross: 493.0, cost: null, variable: 25, orders: 10, spend: 2000, quality: 6, missing: ['GTIN', 'Material în atribute'] },
];

export const QUALITY_MAX = 8;
export const ATTRIBUTES = ['Titlu', 'Brand', 'GTIN', 'Categorie Google', 'Imagine', 'Preț', 'Stoc', 'Descriere extinsă'];

export const ITEMS = RAW.map((r) => {
  const p = PRODUCTS[r.id];
  const netPrice = net(r.priceGross);
  const revenue = r2(netPrice * r.orders);
  const roas = r2(revenue / r.spend);
  if (r.cost == null) {
    return { ...r, ...p, netPrice, revenue, roas, unitMargin: null, breakEven: null, contribution: null, cogs: null, variableTotal: r2(r.variable * r.orders) };
  }
  const unitMargin = r2(netPrice - r.cost - r.variable); // contribuție pe comandă înainte de Ads
  return {
    ...r, ...p, netPrice, revenue, roas, unitMargin,
    breakEven: unitMargin > 0 ? r2(netPrice / unitMargin) : null,
    cogs: r2(r.cost * r.orders),
    variableTotal: r2(r.variable * r.orders),
    contribution: r2(unitMargin * r.orders - r.spend), // după Ads
  };
});

const byId = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
export const item = (id) => byId[id];

// ── Advertising: verdict și alocare recomandată (aceeași regulă pentru toate produsele) ──
export const adVerdict = (i) => {
  if (i.breakEven == null) return { key: 'block', label: 'Blocat: cost necunoscut', tone: 'bad' };
  if (i.roas >= i.breakEven * 1.25) return { key: 'up', label: 'Crește bugetul', tone: 'good' };
  if (i.roas >= i.breakEven) return { key: 'hold', label: 'Menține', tone: 'info' };
  return { key: 'down', label: 'Reduce bugetul', tone: 'warn' };
};

const SHIFT = { up: 1 + MAX_SHIFT, hold: 1, down: 1 - MAX_SHIFT, block: 0 };
export const ALLOCATION = ITEMS.map((i) => {
  const v = adVerdict(i);
  return { id: i.id, brand: i.brand, current: i.spend, recommended: Math.round(i.spend * SHIFT[v.key]), verdict: v };
});
export const SPEND_NOW = ALLOCATION.reduce((s, a) => s + a.current, 0);
export const SPEND_NEXT = ALLOCATION.reduce((s, a) => s + a.recommended, 0);

// ── Profit: contul de profit pe produsele cu cost cunoscut ──
const KNOWN = ITEMS.filter((i) => i.cost != null);
const sum = (arr, k) => r2(arr.reduce((s, x) => s + x[k], 0));
export const PNL = (() => {
  const revenue = sum(KNOWN, 'revenue');
  const cogs = sum(KNOWN, 'cogs');
  const variable = sum(KNOWN, 'variableTotal');
  const ads = KNOWN.reduce((s, i) => s + i.spend, 0);
  const beforeAds = r2(revenue - cogs - variable);
  return { revenue, cogs, variable, beforeAds, ads, afterAds: r2(beforeAds - ads), roas: r2(revenue / ads), breakEven: r2(revenue / beforeAds), excluded: ITEMS.filter((i) => i.cost == null) };
})();

// ── Buyer: intenție de cumpărare (index de cerere 0–100, 12 săptămâni, simulat) ──
export const INTENTS = [
  { id: 'gift', query: 'parfum de damă cadou', match: ['hermes', 'lancome', 'ferragamo'], color: '#FF7900', series: [38, 41, 44, 47, 52, 58, 63, 70, 78, 86, 94, 100] },
  { id: 'watch', query: 'ceas automatic bărbați', match: ['tissot'], color: '#60A5FA', series: [52, 50, 53, 55, 54, 57, 60, 61, 64, 68, 71, 74] },
  { id: 'bag', query: 'geantă piele naturală', match: ['gerda'], color: '#A7F3D0', series: [61, 60, 58, 59, 57, 55, 56, 54, 53, 55, 54, 52] },
];
export const growth = (s) => Math.round(((s[s.length - 1] - s[0]) / s[0]) * 100);

// ── Marketplace: același model la trei magazine (prețuri REALE, 8.12.2026) + poziția ta (simulată) ──
export const MARKET = {
  product: 'Sony WH-1000XM5, argintiu',
  photo: PRODUCTS.sonyevo,
  offers: [
    { name: 'ozone.ro', price: 1099.99, real: true },
    { name: 'itgalaxy.ro', price: 1175.99, real: true },
    { name: 'evomag.ro', price: 1229.99, real: true },
    { name: 'Magazinul tău', price: 1149.99, real: false, you: true },
  ],
};

// ── Decision & GUARD: deciziile rezultă din alocarea de mai sus ──
export const DECISIONS = ALLOCATION.filter((a) => a.recommended !== a.current).map((a, n) => {
  const i = item(a.id);
  const delta = a.recommended - a.current;
  const evidence = i.breakEven == null
    ? 'Costul de achiziție lipsește: pragul de rentabilitate nu se poate calcula.'
    : `ROAS ${String(i.roas).replace('.', ',')} față de pragul ${String(i.breakEven).replace('.', ',')}.`;
  return {
    id: `D-${210 + n}`, brand: i.brand, delta, from: a.current, to: a.recommended, evidence, tone: a.verdict.tone,
    status: a.verdict.key === 'block' ? 'Blocată de GUARD' : 'Așteaptă aprobare',
  };
});
