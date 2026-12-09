// Datele HERO-ului „Signature” (mandat SIGNATURE HERO REDESIGN, 9.12.2026).
// Preț și disponibilitate: catalogul public CatyAI Shop (instantaneu 8.12.2026, shopShowcase.js) și
// magazinul GoTrendy (fotografie originală, client CatyAI). Cererea și eligibilitatea economică sunt
// DEMONSTRATIVE (aceeași logică de verdict ca pe Profit Intelligence) și sunt marcate ca atare în interfață.
import { PRODUCTS, SNAPSHOT_DATE } from './shopShowcase';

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
export const SIGNATURE_PRODUCTS = [
  {
    id: 'sony', ...shop('sonyevo'), category: 'Electronice', brand: 'Sony', name: 'WH-1000XM5, argintiu',
    alt: 'Căști Sony WH-1000XM5 argintii',
    price: '1.099,99 lei', priceNote: '3 oferte pentru același model, până la 1.229,99 lei',
    stock: 'În stoc la 3 din 3 magazine', demand: 'Ridicată',
    verdict: { label: 'Blocat la oferta cea mai scumpă', tone: 'bad' },
  },
  {
    id: 'tissot', ...shop('tissot'), category: 'Ceasuri', brand: 'Tissot', name: 'T086 automatic',
    alt: 'Ceas Tissot T086.407.11.051.00 automatic, cadran negru',
    price: '1.799,00 lei', priceNote: 'bsgmag.ro', stock: 'În stoc', demand: 'Stabilă',
    verdict: { label: 'Eligibil', tone: 'good' },
  },
  {
    id: 'lancome', ...shop('lancome'), category: 'Parfumuri', brand: 'Lancôme', name: 'La Vie Est Belle, 100 ml',
    alt: 'Apă de parfum Lancôme La Vie Est Belle 100 ml, cu ambalaj',
    price: '465,00 lei', priceNote: 'notino.ro', stock: 'În stoc', demand: 'În creștere',
    verdict: { label: 'Cost de achiziție necesar', tone: 'warn' },
  },
  {
    id: 'hue', ...shop('hue'), category: 'Smart Home', brand: 'Philips Hue', name: 'Bec 7 W, E27',
    alt: 'Bec inteligent Philips Hue 7 W E27, cu ambalaj',
    price: '233,75 lei', priceNote: 'ozone.ro', stock: 'În stoc', demand: 'Stabilă',
    verdict: { label: 'Eligibil provizoriu', tone: 'info' },
  },
  {
    id: 'ruj', img: '/brand/img/cases/gt-ruj.webp', srcSet: null, w: 600, h: 600, category: 'Cosmetice', brand: 'CTZN', name: 'Ruj Code Red Kirmizi',
    alt: 'Ruj CTZN Code Red Kirmizi, fotografie originală GoTrendy.ro',
    price: '60,48 lei', priceNote: 'gotrendy.ro', stock: null, demand: 'În creștere',
    verdict: { label: 'Eligibil', tone: 'good' },
  },
];

export const TONE_DOT = { good: 'bg-[#34D399]', info: 'bg-[#60A5FA]', warn: 'bg-[#FBBF24]', bad: 'bg-[#F87171]' };
export const TONE_TEXT = { good: 'text-[#047857]', info: 'text-[#1D4ED8]', warn: 'text-[#B45309]', bad: 'text-[#B91C1C]' };
