import { Search, Lock, Store, Check, ArrowUpRight, Sparkles, BadgeCheck } from 'lucide-react';
import { PRODUCTS, GRID, COMPARISON, CONVERSATION, SNAPSHOT_DATE, localProduct } from './shopShowcase';
import { useT, useLocale } from '../../i18n';

// Scena vizuală a secțiunii CatyAI Shop: browser desktop cu vitrina, telefon cu căutare în limbaj
// natural și card de comparație. Interfața e reconstruită pe site (nu captură), dar fiecare produs,
// preț, stoc și magazin vine din catalogul real (vezi shopShowcase.js).

// Textele interfeței pe limbă (i18n, 9.12.2026). Eticheta comparației și cererea vin din shopShowcase.js
// (în română); pentru engleză sunt traduse aici. Titlurile din feedul magazinelor rămân neschimbate.
const COPY = {
  ro: {
    chips: ['Parfumuri', 'Ceasuri & Bijuterii', 'Îmbrăcăminte', 'Electronice', 'Casă & Grădină', 'Beauty & Îngrijire', 'Sport'],
    inStock: 'În stoc', outOfStock: 'Stoc epuizat', placeholder: 'Descrie ce cauți, ex: „ceva pentru durere de spate la birou”', search: 'Caută',
    categories: 'Categorii', today: 'Din catalog, astăzi', asOf: 'Prețuri și stoc la', natural: 'Căutare în limbaj natural',
    query: CONVERSATION.query, matches: (n) => `${n} produse potrivite · prețul și stocul de la magazin`,
    compare: 'Comparație de oferte', label: COMPARISON.label, sameModel: (n) => `${n} magazine · același model`, best: 'Cel mai bun preț',
    titlesNote: 'Titlurile sunt cele din feedul fiecărui magazin; potrivire pe model și culoare.', viewAt: 'Vezi oferta la',
  },
  en: {
    chips: ['Fragrances', 'Watches & Jewellery', 'Clothing', 'Electronics', 'Home & Garden', 'Beauty & Care', 'Sport'],
    inStock: 'In stock', outOfStock: 'Out of stock', placeholder: 'Describe what you need, e.g. “something for back pain at the office”', search: 'Search',
    categories: 'Categories', today: 'From the catalog, today', asOf: 'Prices and stock as of', natural: 'Natural-language search',
    query: 'Wireless noise-cancelling headphones for the office, under 1,200 RON', matches: (n) => `${n} matching products · price and stock from the store`,
    compare: 'Offer comparison', label: 'Sony WH-1000XM5, silver', sameModel: (n) => `${n} stores · same model`, best: 'Best price',
    titlesNote: 'Titles are taken from each store’s feed; matched on model and colour.', viewAt: 'View the offer at',
  },
};
const EXT = { target: '_blank', rel: 'noopener noreferrer' };

function Stock({ inStock, small }) {
  const c = useT(COPY);
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap font-semibold ${small ? 'text-[11px]' : 'text-[12px]'} ${inStock ? 'text-[#157347]' : 'text-[#B45309]'}`}>
      <i className={`w-1.5 h-1.5 rounded-full ${inStock ? 'bg-[#22A06B]' : 'bg-[#F59E0B]'}`} aria-hidden="true" />
      {inStock ? c.inStock : c.outOfStock}
    </span>
  );
}

function ProductImage({ p, className = '' }) {
  return (
    <img src={p.img} srcSet={p.srcSet} sizes="(min-width: 1024px) 260px, 45vw" alt={`${p.brand} ${p.name}`} loading="lazy" decoding="async" width="400" height="400" className={`${p.fit === 'cover' ? 'object-cover' : 'object-contain mix-blend-multiply'} ${className}`} />
  );
}

function ProductCard({ p }) {
  return (
    <a href={p.url} {...EXT} className="group h-full flex flex-col rounded-2xl bg-white border border-[#E8EDF3] overflow-hidden hover:border-[#0B1930]/25 hover:shadow-[0_24px_48px_-28px_rgba(11,25,48,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF7900] transition-[box-shadow,border-color]">
      <div className={`relative aspect-square bg-[#F8FAFC] overflow-hidden ${p.fit === 'cover' ? '' : 'p-5'}`}>
        <ProductImage p={p} className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10.5px] font-semibold text-[#475569] border border-[#E8EDF3]">{p.category}</span>
      </div>
      <div className="flex-1 flex flex-col p-4">
        <p className="text-[12.5px] font-bold text-[#0B1930]">{p.brand}</p>
        <p className="mt-0.5 text-[13px] leading-snug text-[#475569] line-clamp-2 min-h-[2.4em]">{p.name}</p>
        <p className="mt-3 mb-2 cc-display text-[17px] sm:text-[19px] font-extrabold tracking-tight text-[#0B1930]">{p.price}</p>
        <div className="mt-auto pt-2.5 border-t border-[#EEF2F6] flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-[12px] text-[#4E5A6D] min-w-0"><Store className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" /><span className="truncate">{p.merchant}</span></span>
          <Stock inStock={p.inStock} small />
        </div>
      </div>
    </a>
  );
}

export function BrowserMock() {
  const c = useT(COPY);
  const locale = useLocale();
  return (
    <div className="min-w-0 rounded-[22px] bg-white shadow-[0_60px_120px_-50px_rgba(0,0,0,0.75)] ring-1 ring-black/5 overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#F1F4F8] border-b border-[#E2E8F0]">
        <span className="flex gap-1.5" aria-hidden="true">{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <i key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />)}</span>
        <span className="mx-auto flex items-center gap-2 rounded-lg bg-white border border-[#E2E8F0] px-4 py-1.5 text-[12.5px] text-[#475569] w-full max-w-[420px] justify-center"><Lock className="w-3 h-3" strokeWidth={2} aria-hidden="true" />shop.catyai.io</span>
        <span className="w-[52px]" aria-hidden="true" />
      </div>
      <div className="px-5 md:px-8 pt-5 pb-7 bg-white">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <img src="/brand/catyai-logo-v3.png" alt="CatyAI" width="896" height="200" className="h-7 w-auto shrink-0 self-start md:self-auto" />
          <span className="hidden md:block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B6779]">Shop</span>
          <div className="flex-1 min-w-0 flex items-center gap-2 rounded-full border-2 border-[#0B1930] pl-4 pr-1.5 py-1.5">
            <Search className="w-4 h-4 text-[#4E5A6D] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="flex-1 truncate text-[13.5px] text-[#4E5A6D]">{c.placeholder}</span>
            <span className="rounded-full bg-[#FF7900] px-4 py-1.5 text-[12.5px] font-bold text-[#0B1930]">{c.search}</span>
          </div>
        </div>
        <ul className="mt-4 flex gap-2 overflow-hidden" aria-label={c.categories}>
          {c.chips.map((c, i) => <li key={c} className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${i === 0 ? 'bg-[#0B1930] text-white' : 'bg-[#F1F4F8] text-[#334155]'}`}>{c}</li>)}
        </ul>
        <div className="mt-6 mb-4 flex items-end justify-between gap-4">
          <p className="cc-display text-[20px] font-extrabold tracking-tight text-[#0B1930]">{c.today}</p>
          <p className="text-[12px] text-[#5B6779]">{c.asOf} {SNAPSHOT_DATE}</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {GRID.map((k, i) => <div key={k} className={i > 3 ? 'hidden lg:block h-full' : 'h-full'}><ProductCard p={localProduct(PRODUCTS[k], locale)} /></div>)}
        </div>
      </div>
    </div>
  );
}

export function PhoneMock() {
  const c = useT(COPY);
  const locale = useLocale();
  return (
    <div className="w-[300px] max-w-full rounded-[44px] bg-[#0B1930] p-[10px] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
      <div className="rounded-[36px] bg-white overflow-hidden">
        <div className="flex justify-center pt-2.5 pb-1"><i className="w-24 h-6 rounded-full bg-[#0B1930]" aria-hidden="true" /></div>
        <div className="px-4 pb-5">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C2410C]"><Sparkles className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />{c.natural}</p>
          <p className="mt-2.5 rounded-2xl rounded-tr-md bg-[#0B1930] px-3.5 py-2.5 text-[13px] leading-snug text-white">{c.query}</p>
          <p className="mt-3 text-[11.5px] text-[#4E5A6D]">{c.matches(CONVERSATION.results.length)}</p>
          <ul className="mt-2 space-y-2">
            {CONVERSATION.results.map((k) => {
              const p = localProduct(PRODUCTS[k], locale);
              return (
                <li key={k}>
                  <a href={p.url} {...EXT} className="flex gap-3 rounded-2xl border border-[#E8EDF3] p-2.5 hover:border-[#0B1930]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF7900]">
                    <span className="grid place-items-center w-16 h-16 shrink-0 rounded-xl bg-[#F8FAFC] p-1.5 overflow-hidden"><ProductImage p={p} className="w-full h-full" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-bold leading-snug text-[#0B1930] line-clamp-2">{p.brand} {p.name}</span>
                      <span className="mt-1 flex items-center justify-between gap-2"><span className="text-[13.5px] font-extrabold text-[#0B1930]">{p.price}</span><Stock inStock={p.inStock} small /></span>
                      <span className="block text-[11px] text-[#4E5A6D]">{p.merchant}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ComparisonCard() {
  const c = useT(COPY);
  const locale = useLocale();
  const offers = COMPARISON.offers.map((k) => localProduct(PRODUCTS[k], locale));
  const lead = offers[0];
  const pic = PRODUCTS[COMPARISON.image] ? localProduct(PRODUCTS[COMPARISON.image], locale) : lead;
  return (
    <div className="w-full max-w-[340px] rounded-[24px] bg-white p-5 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.8)] ring-1 ring-black/5">
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C2410C]">{c.compare}</p>
      <div className="mt-3 flex items-center gap-3">
        <span className="grid place-items-center w-14 h-14 shrink-0 rounded-xl bg-[#F8FAFC] p-1.5"><ProductImage p={pic} className="w-full h-full" /></span>
        <div className="min-w-0"><p className="text-[14.5px] font-bold leading-snug text-[#0B1930]">{c.label}</p><p className="text-[12px] text-[#4E5A6D]">{c.sameModel(offers.length)}</p></div>
      </div>
      <ul className="mt-4 space-y-2">
        {offers.map((p, i) => (
          <li key={p.merchant}>
            <a href={p.url} {...EXT} title={p.title} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 border focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF7900] ${i === 0 ? 'border-[#22A06B]/40 bg-[#F0FBF5]' : 'border-[#E8EDF3] hover:border-[#0B1930]/25'}`}>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[13px] font-bold text-[#0B1930]">{p.merchant}{i === 0 && <span className="inline-flex items-center gap-1 rounded-full bg-[#157347] px-2 py-0.5 text-[10px] font-bold text-white"><BadgeCheck className="w-3 h-3" strokeWidth={2.25} aria-hidden="true" />{c.best}</span>}</span>
                <span className="block truncate text-[11px] text-[#4E5A6D]">{p.title}</span>
              </span>
              <span className="text-right shrink-0"><span className="block text-[14px] font-extrabold text-[#0B1930]">{p.price}</span><Stock inStock={p.inStock} small /></span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-snug text-[#4E5A6D]"><Check className="w-3.5 h-3.5 shrink-0 mt-px text-[#157347]" strokeWidth={2.25} aria-hidden="true" />{c.titlesNote}</p>
      <a href={lead.url} {...EXT} className="mt-4 flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1930] py-2.5 text-[13px] font-bold text-white hover:bg-[#13284a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7900]">{c.viewAt} {lead.merchant}<ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
    </div>
  );
}
