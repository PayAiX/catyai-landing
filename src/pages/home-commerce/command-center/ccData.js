// Command Center — „Simulare demonstrativă” (mandat corectiv 9.12.2026).
// Un singur set de date, folosit de toate cele șase module, ca cifrele să se lege între ele:
// aceleași produse, aceleași costuri, același buget publicitar. Toate calculele sunt făcute aici, nu scrise de mână.
// Produsele, fotografiile și prețurile de raft sunt reale (catalog public CatyAI Shop, 8.12.2026);
// costurile, comenzile, bugetele și cererea sunt SIMULATE și marcate ca atare în interfață.
import { PRODUCTS } from '../shopShowcase';

export const VAT = 0.21;
export const PERIOD = '30 de zile';
export const PERIOD_EN = '30 days';

// i18n (9.12.2026): textele în engleză stau lângă cele românești, în câmpuri `<cheie>_en`.
// tr(obj, 'label', locale) → obj.label_en în engleză (dacă există), altfel obj.label.
export const tr = (obj, key, locale) => (locale === 'en' && obj[`${key}_en`] != null ? obj[`${key}_en`] : obj[key]);
export const MONTHLY_CAP = 24000; // bugetul lunar aprobat de comerciant în scenariu (fictiv)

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
// Eticheta în engleză a fiecărui atribut (cheia rămâne textul românesc, folosit și în `missing`).
export const ATTRIBUTE_EN = { Titlu: 'Title', Brand: 'Brand', GTIN: 'GTIN', 'Categorie Google': 'Google category', Imagine: 'Image', Preț: 'Price', Stoc: 'Stock', 'Descriere extinsă': 'Extended description' };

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

// ── Advertising: recomandările scenariului, scrise ca date fictive (nu derivă din vreo regulă reală) ──
const VERDICTS = {
  up: { key: 'up', label: 'Crește bugetul', label_en: 'Increase budget', tone: 'good' },
  hold: { key: 'hold', label: 'Menține', label_en: 'Maintain', tone: 'info' },
  down: { key: 'down', label: 'Reduce bugetul', label_en: 'Reduce budget', tone: 'warn' },
  block: { key: 'block', label: 'Cost necunoscut', label_en: 'Unknown cost', tone: 'bad' },
};
const PLAN = { hermes: ['up', 8200], tissot: ['hold', 7000], ferragamo: ['down', 3600], lancome: ['down', 2900], gerda: ['block', 0] };
export const adVerdict = (i) => VERDICTS[PLAN[i.id][0]];
export const ALLOCATION = ITEMS.map((i) => ({ id: i.id, brand: i.brand, current: i.spend, recommended: PLAN[i.id][1], verdict: adVerdict(i) }));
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
  { id: 'gift', query: 'parfum de damă cadou', query_en: "women's perfume as a gift", match: ['hermes', 'lancome', 'ferragamo'], color: '#FF7900', series: [38, 41, 44, 47, 52, 58, 63, 70, 78, 86, 94, 100] },
  { id: 'watch', query: 'ceas automatic bărbați', query_en: "men's automatic watch", match: ['tissot'], color: '#60A5FA', series: [52, 50, 53, 55, 54, 57, 60, 61, 64, 68, 71, 74] },
  { id: 'bag', query: 'geantă piele naturală', query_en: 'genuine leather bag', match: ['gerda'], color: '#A7F3D0', series: [61, 60, 58, 59, 57, 55, 56, 54, 53, 55, 54, 52] },
];
export const growth = (s) => Math.round(((s[s.length - 1] - s[0]) / s[0]) * 100);

// ── Marketplace: același model la trei magazine (prețuri REALE, 8.12.2026) + poziția ta (simulată) ──
export const MARKET = {
  product: 'Sony WH-1000XM5, argintiu',
  product_en: 'Sony WH-1000XM5, silver',
  photo: PRODUCTS.sonyevo,
  offers: [
    { name: 'ozone.ro', price: 1099.99, real: true },
    { name: 'itgalaxy.ro', price: 1175.99, real: true },
    { name: 'evomag.ro', price: 1229.99, real: true },
    { name: 'Magazinul tău', name_en: 'Your store', price: 1149.99, real: false, you: true },
  ],
};

// ── Decision & GUARD: deciziile scenariului ──
export const DECISIONS = ALLOCATION.filter((a) => a.recommended !== a.current).map((a, n) => {
  const i = item(a.id);
  const delta = a.recommended - a.current;
  const roas = String(i.roas).replace('.', ',');
  const breakEven = String(i.breakEven).replace('.', ',');
  const evidence = i.breakEven == null
    ? 'Costul de achiziție lipsește: pragul de rentabilitate nu se poate calcula.'
    : `ROAS ${roas} față de pragul ${breakEven}.`;
  const evidenceEn = i.breakEven == null
    ? 'The purchase cost is missing: the break-even point cannot be calculated.'
    : `ROAS ${roas} vs. a break-even of ${breakEven}.`;
  const blocked = a.verdict.key === 'block';
  return {
    id: `D-${210 + n}`, brand: i.brand, delta, from: a.current, to: a.recommended, evidence, evidence_en: evidenceEn, tone: a.verdict.tone,
    status: blocked ? 'Necesită costul produsului' : 'Așteaptă aprobare',
    status_en: blocked ? 'Product cost required' : 'Awaiting approval',
  };
});
