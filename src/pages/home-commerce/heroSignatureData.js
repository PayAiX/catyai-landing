// Datele HERO-ului „Signature” (mandat SIGNATURE HERO REDESIGN, 9.12.2026).
// Preț și disponibilitate: catalogul public CatyAI Shop (instantaneu 8.12.2026, shopShowcase.js) și
// magazinul GoTrendy (fotografie originală, client CatyAI). Cererea și eligibilitatea economică sunt
// DEMONSTRATIVE (aceeași logică de verdict ca pe Profit Intelligence) și sunt marcate ca atare în interfață.
import { PRODUCTS, SNAPSHOT_DATE } from './shopShowcase';
import { enMoney } from '../../i18n';

export const HERO_COPY = {
  kicker: 'CatyAI Commercial Intelligence OS',
  title: 'Comerțul inteligent începe cu decizii mai bune.',
  promise: 'Mai multă vizibilitate. Mai puțină risipă. Mai mult profit.',
  text: 'CatyAI conectează produsele, cumpărătorii, cererea și publicitatea cu economia reală a afacerii tale, pentru a identifica oportunitățile comerciale și a susține deciziile de creștere profitabilă.',
  ctaPrimary: 'Descoperă potențialul afacerii tale',
  ctaSecondary: 'Explorează tehnologia',
  secondaryHref: '/commercial-intelligence-os',
};

export const SOURCE_NOTE = `Preț și disponibilitate: catalog public, ${SNAPSHOT_DATE}. Cerere și eligibilitate: date demonstrative.`;

const shop = (id) => ({ img: PRODUCTS[id].img, srcSet: PRODUCTS[id].srcSet, w: 640, h: 640 });

// tone: good | info | warn | bad (aceleași culori ca verdictele din platformă)
// stock: null = disponibilitatea nu e în instantaneu, rândul nu se afișează (fără afirmații neverificate).
export const SIGNATURE_PRODUCTS = [
  {
    id: 'hermes', short: 'Hermès', ...shop('hermes'), category: 'Parfumuri', brand: 'Hermès', name: "Jour d'Hermès, apă de parfum 85 ml",
    alt: "Apă de parfum Hermès Jour d'Hermès 85 ml",
    price: '655,00 lei', priceNote: 'notino.ro', stock: 'În stoc', demand: 'În creștere',
    verdict: { label: 'Eligibil', tone: 'good' },
  },
  {
    id: 'ferragamo', short: 'Ferragamo', ...shop('ferragamo'), category: 'Parfumuri', brand: 'Salvatore Ferragamo', name: 'Signorina Eleganza, 100 ml',
    alt: 'Apă de parfum Salvatore Ferragamo Signorina Eleganza 100 ml',
    price: '300,46 lei', priceNote: 'qudo.ro', stock: 'În stoc', demand: 'În creștere',
    verdict: { label: 'Eligibil', tone: 'good' },
  },
  {
    id: 'gerda', short: 'Anna Fellini', ...shop('gerda'), category: 'Genți', brand: 'Anna Fellini', name: 'Gerda, piele naturală, bej',
    alt: 'Geantă Anna Fellini Gerda din piele naturală, bej',
    price: '493,00 lei', priceNote: 'fashiondays.ro', stock: 'În stoc', demand: 'Stabilă',
    verdict: { label: 'Eligibil provizoriu', tone: 'info' },
  },
  {
    id: 'furla', short: 'Furla', img: '/brand/img/cases/gt-furla.webp', srcSet: null, w: 600, h: 600, category: 'Parfumuri', brand: 'Furla', name: 'Preziosa, apă de parfum 100 ml',
    alt: 'Apă de parfum Furla Preziosa 100 ml, cu cutia, fotografie originală GoTrendy.ro',
    price: '244,00 lei', priceNote: 'gotrendy.ro · preț redus de la 350,90 lei', stock: null, demand: 'Ridicată',
    verdict: { label: 'Eligibil', tone: 'good' },
  },
  {
    id: 'tissot', short: 'Tissot', ...shop('tissot'), category: 'Ceasuri', brand: 'Tissot', name: 'T086 automatic, oțel',
    alt: 'Ceas Tissot T086.407.11.051.00 automatic, cadran negru',
    price: '1.799,00 lei', priceNote: 'bsgmag.ro', stock: 'În stoc', demand: 'Stabilă',
    verdict: { label: 'Eligibil', tone: 'good' },
  },
  {
    id: 'lancome', short: 'Lancôme', ...shop('lancome'), category: 'Parfumuri', brand: 'Lancôme', name: 'La Vie Est Belle, 100 ml',
    alt: 'Apă de parfum Lancôme La Vie Est Belle 100 ml',
    price: '465,00 lei', priceNote: 'notino.ro', stock: 'În stoc', demand: 'În creștere',
    verdict: { label: 'Cost de achiziție necesar', tone: 'warn' },
  },
];

// ── English (i18n, 9.12.2026). Prețul rămâne aceeași valoare (lei → RON), magazinele rămân neschimbate. ──
export const HERO_COPY_EN = {
  kicker: 'CatyAI Commercial Intelligence OS',
  title: 'Intelligent commerce starts with better decisions.',
  promise: 'More visibility. Less waste. More profit.',
  text: 'CatyAI connects your products, buyers, demand and advertising to the real economics of your business, to uncover commercial opportunities and support profitable growth decisions.',
  ctaPrimary: 'Discover your business potential',
  ctaSecondary: 'Explore the technology',
  secondaryHref: '/commercial-intelligence-os',
};

export const SOURCE_NOTE_EN = `Price and availability: public catalog, ${SNAPSHOT_DATE}. Demand and eligibility: demo data.`;

const VERDICT_EN = { Eligibil: 'Eligible', 'Eligibil provizoriu': 'Provisionally eligible', 'Cost de achiziție necesar': 'Purchase cost required' };
const DEMAND_EN = { 'În creștere': 'Growing', Stabilă: 'Stable', Ridicată: 'High' };
const TEXT_EN = {
  hermes: { category: 'Fragrances', name: "Jour d'Hermès, eau de parfum 85 ml", alt: "Hermès Jour d'Hermès eau de parfum 85 ml" },
  ferragamo: { category: 'Fragrances', name: 'Signorina Eleganza, 100 ml', alt: 'Salvatore Ferragamo Signorina Eleganza eau de parfum 100 ml' },
  gerda: { category: 'Bags', name: 'Gerda, genuine leather, beige', alt: 'Anna Fellini Gerda bag in genuine leather, beige' },
  furla: { category: 'Fragrances', name: 'Preziosa, eau de parfum 100 ml', alt: 'Furla Preziosa eau de parfum 100 ml with box, original GoTrendy.ro photo', priceNote: 'gotrendy.ro · reduced from 350,90 RON' },
  tissot: { category: 'Watches', name: 'T086 automatic, steel', alt: 'Tissot T086.407.11.051.00 automatic watch, black dial' },
  lancome: { category: 'Fragrances', name: 'La Vie Est Belle, 100 ml', alt: 'Lancôme La Vie Est Belle eau de parfum 100 ml' },
};

export const SIGNATURE_PRODUCTS_EN = SIGNATURE_PRODUCTS.map((p) => ({
  ...p,
  ...TEXT_EN[p.id],
  price: enMoney(p.price),
  stock: p.stock ? 'In stock' : null,
  demand: DEMAND_EN[p.demand] ?? p.demand,
  verdict: { ...p.verdict, label: VERDICT_EN[p.verdict.label] ?? p.verdict.label },
}));

export const TONE_DOT = { good: 'bg-[#34D399]', info: 'bg-[#60A5FA]', warn: 'bg-[#FBBF24]', bad: 'bg-[#F87171]' };
