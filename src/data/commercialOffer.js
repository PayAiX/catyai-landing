// SURSA CANONICĂ a ofertei comerciale CatyAI — grila oficială din 14.10.2026 (prețuri fără TVA).
// Homepage (secțiunea Prețuri, hero, FAQ) și pagina /pricing citesc DOAR de aici.
// Oferta e aprobată de owner: orice modificare de preț, limită sau condiție se face doar cu aprobarea lui.
//
// Planurile diferă numai prin: mărimea catalogului, setup, abonament și produsele noi incluse pe lună.
// Restul ofertei (servicii incluse, opționale, comision, condiții) este identic pentru toate planurile.

export const GRID_DATE = '14.10.2026';
export const CURRENCY = 'EUR';
export const VAT_NOTE = 'Prețuri fără TVA';

const eur = (n) => `${new Intl.NumberFormat('ro-RO').format(n)} €`;

const PLAN_DATA = [
  { id: 'entry', name: 'Entry', catalogMin: 0, catalogMax: 1000, setup: 1100, monthly: 550, includedNew: 30 },
  { id: 'starter', name: 'Starter', catalogMin: 1000, catalogMax: 2000, setup: 1600, monthly: 750, includedNew: 60 },
  { id: 'growth', name: 'Growth', catalogMin: 2000, catalogMax: 10000, setup: 3200, monthly: 1200, includedNew: 150 },
  { id: 'pro', name: 'Pro', catalogMin: 10000, catalogMax: 50000, setup: 6500, monthly: 2200, includedNew: 300 },
];

const n = (x) => new Intl.NumberFormat('ro-RO').format(x);

export const PLANS = PLAN_DATA.map((p) => ({
  ...p,
  size: p.catalogMin === 0 ? `Până la ${n(p.catalogMax)} de produse` : `${n(p.catalogMin)} – ${n(p.catalogMax)} de produse`,
  sizeShort: p.catalogMin === 0 ? `Până la ${n(p.catalogMax)}` : `${n(p.catalogMin)} – ${n(p.catalogMax)}`,
  setupLabel: eur(p.setup),
  monthlyLabel: eur(p.monthly),
  includedLabel: String(p.includedNew),
}));

export const ENTERPRISE = {
  name: 'Enterprise',
  catalogFrom: 50000,
  size: `Peste ${n(50000)} de produse`,
  setup: 'Ofertă personalizată',
  monthly: 'Personalizat',
  included: 'Personalizat',
};

export const ALWAYS = ['Audit și corectarea catalogului', 'Feed zilnic pentru Google Shopping', 'Feed pentru asistenții AI', 'Raport lunar explicat'];

export const COMMISSION = {
  rate: 5,
  label: '5%',
  text: '5% din vânzările aduse de canalele administrate de noi. Pentru eMAG și site-ul propriu intră doar creșterea peste media ultimelor 3 luni. Anulările și retururile nu se comisionează.',
};

export const OPTIONS = [
  { id: 'emag', brand: 'eMAG', name: 'Integrare eMAG', price: 250, unit: '/ lună', setup: null },
  { id: 'trendyol', brand: 'Trendyol', name: 'Integrare Trendyol', price: 250, unit: '/ lună', setup: 300 },
  { id: 'invoicing', brand: 'SmartBill · FGO', name: 'Facturare automată', price: 150, unit: '/ lună', setup: 300 },
  { id: 'extra-products', brand: 'Catalog', name: 'Produse peste cota inclusă', price: 5, unit: '/ produs', setupNote: '8 € / produs cu variante' },
].map((o) => ({ ...o, priceLabel: eur(o.price), setupLabel: o.setup ? `${eur(o.setup)} setup` : (o.setupNote ?? null) }));

export const CONTRACT = { months: 6, autoRenewal: true, noticeDays: 30, setupDue: 'la semnarea contractului', trial: false };

export const MIN_SETUP = Math.min(...PLAN_DATA.map((p) => p.setup));
export const MAX_SETUP = Math.max(...PLAN_DATA.map((p) => p.setup));
export const MIN_MONTHLY = Math.min(...PLAN_DATA.map((p) => p.monthly));

export const CONDITIONS = [
  { key: 'commission', title: `Comision ${COMMISSION.label}`, text: COMMISSION.text },
  { key: 'setup', title: 'Setup o singură dată', text: `Între ${eur(MIN_SETUP)} și ${eur(MAX_SETUP)}, după plan. Se plătește ${CONTRACT.setupDue}.` },
  { key: 'ads', title: 'Bugetul de reclame', text: 'Îl plătești separat, direct către platforme. Nu trece prin CatyAI.' },
  { key: 'vat', title: 'TVA', text: 'Toate prețurile afișate sunt fără TVA.' },
  { key: 'term', title: 'Durata contractului', text: `${CONTRACT.months} luni, cu reînnoire automată și preaviz de ${CONTRACT.noticeDays} de zile. Fără perioadă de probă; analiza catalogului este gratuită.` },
];

export const fromPrice = () => `De la ${eur(MIN_MONTHLY)}/lună`;
export { eur };
