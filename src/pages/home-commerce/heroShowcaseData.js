// Datele vitrinei din hero (PREMIUM HERO RECONSTRUCTION, 9.12.2026).
// Interfața e redată în cod după modulele platformei, NU din capturi: capturile ACC existente conțin
// nume de clienți, comenzi și identificatori Google Ads / Merchant Center, care nu se publică.
// Cifrele vin din scenariul demonstrativ al paginii Profit Intelligence (același set, aceleași formule);
// produsele și fotografiile sunt reale, din catalogul public CatyAI Shop (instantaneu 8.12.2026).
import { PRODUCT_ROWS, SCENARIO, VERDICT, REASONS, WEEKS } from '../profit-intel/data';
import { PRODUCTS } from './shopShowcase';

export const TABS = [
  { id: 'overview', label: 'Prezentare generală' },
  { id: 'products', label: 'Product Intelligence' },
  { id: 'profit', label: 'Profit' },
  { id: 'ads', label: 'Advertising' },
  { id: 'decision', label: 'Decizie · GUARD' },
];

const round2 = (n) => Math.round(n * 100) / 100;

// Rândurile de produs, îmbogățite cu fotografia și denumirea din catalog.
export const ROWS = PRODUCT_ROWS.map((r) => {
  const p = PRODUCTS[r.id];
  const roas = round2(r.netPrice / r.adsPerOrder);
  return {
    ...r,
    brand: p.brand,
    name: p.name,
    category: p.category,
    img: PRODUCTS[r.id].img,
    srcSet: PRODUCTS[r.id].srcSet,
    verdictLabel: VERDICT[r.verdict].label,
    tone: VERDICT[r.verdict].tone,
    reason: r.reasons[0] ? REASONS[r.reasons[0]] : 'Cost verificat, contribuție pozitivă',
    roas,
    // „Philips Hue” + „Hue 7W…” → „Philips Hue 7W…” (fără brand dublat)
    title: p.brand.split(' ').some((w) => r.sku.startsWith(w)) ? `${p.brand.split(' ')[0]} ${r.sku}` : `${p.brand} ${r.sku}`,
  };
});

export const KPIS = [
  { label: 'Venit net', value: SCENARIO.revenue, kind: 'lei' },
  { label: 'Contribuție după Ads', value: SCENARIO.afterAds, kind: 'lei' },
  { label: 'ROAS raportat', value: SCENARIO.roas, kind: 'dec' },
  { label: 'Prag ROAS', value: SCENARIO.breakEvenRoas, kind: 'dec' },
  { label: 'POAS', value: SCENARIO.poas, kind: 'dec' },
];

export { WEEKS, SCENARIO };

export const VERDICT_COUNTS = Object.keys(VERDICT).map((key) => ({
  key,
  label: VERDICT[key].label,
  tone: VERDICT[key].tone,
  count: ROWS.filter((r) => r.verdict === key).length,
}));

// Recomandarea pe produs, din comparația ROAS curent ↔ prag (aceeași regulă ca pe Profit Intelligence).
export const adAction = (row) => {
  if (row.verdict === 'BLOCK') return { label: 'Oprește bugetul', tone: 'bad' };
  if (row.breakEvenRoas == null) return { label: 'Așteaptă costul', tone: 'warn' };
  if (row.verdict === 'HOLD') return { label: 'Menține, cost de verificat', tone: 'warn' };
  return row.roas >= row.breakEvenRoas ? { label: 'Poate primi buget', tone: 'good' } : { label: 'Sub prag', tone: 'bad' };
};

// Registrul de decizii: fiecare recomandare cu dovada, limita aplicabilă și starea aprobării.
export const DECISIONS = [
  { id: 'D-104', action: 'Mută 15% din buget de la Sony WH-1000XM5S spre Tissot T086', evidence: 'Contribuție negativă înainte de Ads la Sony; Tissot peste prag', guard: 'În limita bugetului lunar aprobat', status: 'Așteaptă aprobare', tone: 'warn' },
  { id: 'D-103', action: 'Suspendă promovarea Roborock QR 598 până la confirmarea costului', evidence: 'Cost de achiziție lipsă; pragul ROAS nu se poate calcula', guard: 'Fără cheltuieli pe produse cu cost necunoscut', status: 'Aprobată', tone: 'good' },
  { id: 'D-102', action: 'Cere factura de achiziție pentru Logitech Zone Vibe 100', evidence: 'Cost estimat, încredere scăzută', guard: 'Nicio decizie de buget pe cost estimat', status: 'Deschisă', tone: 'info' },
];
