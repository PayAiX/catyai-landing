import { Lock, Search, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { PRODUCTS, localProduct } from '../home-commerce/shopShowcase';
import { HERO_RECORD } from './data';
import { DemoBadge } from '../profit-intel/ui';
import { WRAP } from '../profit-intel/format';
import { useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// Același produs real (Anna Fellini Gerda) în patru experiențe comerciale. Mockupuri originale,
// fără capturi și fără mărcile vizuale ale platformelor; datele produsului sunt cele publice.

const COPY = {
  ro: {
    kicker: 'Distribuție comercială',
    h2: 'O singură fișă corectă. Patru locuri în care se vinde.',
    lead: 'Același produs, aceleași date, în canalele conectate ale magazinului. Canalele disponibile se confirmă pentru fiecare magazin.',
    badge: 'Mockupuri originale · simulare demonstrativă',
    note: 'Interfețele sunt ilustrații originale CatyAI, nu capturi ale platformelor. Produsul, prețul și magazinul sunt reale.',
    frames: { store: 'Magazin online', shopping: 'Google Shopping', marketplace: 'Marketplace', ai: 'Descoperire prin asistenți AI' },
    url: 'magazinul-tau.ro / genti',
    storeTitle: 'geantă din piele naturală',
    addToCart: 'Adaugă în coș',
    query: 'geantă piele naturală bej',
    shoppingTitle: 'piele naturală, bej',
    otherTitle: 'Geantă crossbody, piele naturală',
    marketTitle: 'geantă de umăr din piele naturală, bej, 26 × 12 × 20 cm',
    marketTags: ['Piele naturală', 'Bej', 'Fermoar'],
    inStock: 'În stoc',
    stockLower: 'în stoc',
    ask: 'Caut o geantă de umăr elegantă, din piele naturală, bej, sub 500 lei.',
    answer: (t) => <>O variantă potrivită este <strong>{t}</strong>: piele naturală, bej, închidere cu fermoar, 26 × 12 × 20 cm.</>,
  },
  en: {
    kicker: 'Commercial distribution',
    h2: 'One accurate listing. Four places where it sells.',
    lead: 'The same product and the same data, in the store’s connected channels. Available channels are confirmed for each store.',
    badge: 'Original mockups · demo simulation',
    note: 'The interfaces are original CatyAI illustrations, not platform screenshots. The product, price and store are real.',
    frames: { store: 'Online store', shopping: 'Google Shopping', marketplace: 'Marketplace', ai: 'Discovery through AI assistants' },
    url: 'yourstore.com / bags',
    storeTitle: 'genuine leather bag',
    addToCart: 'Add to cart',
    query: 'beige genuine leather bag',
    shoppingTitle: 'genuine leather, beige',
    otherTitle: 'Crossbody bag, genuine leather',
    marketTitle: 'genuine leather shoulder bag, beige, 26 × 12 × 20 cm',
    marketTags: ['Genuine leather', 'Beige', 'Zip'],
    inStock: 'In stock',
    stockLower: 'in stock',
    ask: "I'm looking for an elegant beige genuine leather shoulder bag under 500 RON.",
    answer: (t) => <>A good match is the <strong>{t}</strong>: genuine leather, beige, zip closure, 26 × 12 × 20 cm.</>,
  },
};

function Img({ p, className = '', alt = '' }) {
  return <img src={p.img} srcSet={p.srcSet} sizes="320px" alt={alt} width="640" height="640" loading="lazy" className={`object-contain mix-blend-multiply ${className}`} />;
}

function Frame({ label, icon, children, className = '' }) {
  const Icon = icon;
  return (
    <figure className={`flex flex-col rounded-[24px] bg-white ring-1 ring-[#E2E8F0] overflow-hidden shadow-[0_40px_80px_-60px_rgba(11,25,48,0.6)] ${className}`}>
      <figcaption className="flex items-center gap-2 border-b border-[#EEF1F5] px-5 py-3 text-[13px] font-bold text-[#0B1930]"><Icon className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />{label}</figcaption>
      <div className="flex-1 p-5 md:p-6">{children}</div>
    </figure>
  );
}

function Store({ c, R, P, title }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 rounded-lg bg-[#F5F7FA] px-3 py-1.5 text-[12px] text-[#4E5A6D]"><Lock className="w-3 h-3" aria-hidden="true" />{c.url} / {R.model.toLowerCase()}</p>
      <div className="mt-5 grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 items-center">
        <div className="rounded-2xl bg-[#F7F8FA] grid place-items-center p-4"><Img p={P} className="w-full max-w-[260px] aspect-square" alt={title} /></div>
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#5B6779]">{R.brand}</p>
          <p className="mt-1 text-[24px] font-extrabold tracking-tight leading-tight text-[#0B1930]">{R.model}, {c.storeTitle}</p>
          <p className="mt-3 text-[24px] font-extrabold tabular-nums text-[#0B1930]">{R.price}</p>
          <ul className="mt-3 space-y-1">{R.features.slice(0, 4).map((f) => <li key={f} className="flex items-center gap-2 text-[14px] text-[#475569]"><Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />{f}</li>)}</ul>
          <span className="mt-5 inline-flex rounded-full bg-[#0B1930] px-5 py-2.5 text-[14px] font-bold text-white" aria-hidden="true">{c.addToCart}</span>
        </div>
      </div>
    </div>
  );
}

function Shopping({ c, R, P, title, other }) {
  return (
    <div>
      <p className="flex items-center gap-2 rounded-full ring-1 ring-[#E2E8F0] px-4 py-2 text-[14px] text-[#0B1930]"><Search className="w-4 h-4 text-[#4E5A6D]" aria-hidden="true" />{c.query}</p>
      <ul className="mt-4 grid grid-cols-2 gap-3">
        <li className="rounded-xl ring-2 ring-[#FF7900] p-3">
          <div className="rounded-lg bg-[#F7F8FA] grid place-items-center p-2"><Img p={P} className="w-full aspect-square" /></div>
          <p className="mt-2 text-[13px] font-semibold leading-snug text-[#0B1930]">{title}, {c.shoppingTitle}</p>
          <p className="mt-1 text-[15px] font-extrabold tabular-nums text-[#0B1930]">{R.price}</p>
          <p className="text-[12px] text-[#4E5A6D]">{R.merchant}</p>
        </li>
        <li className="rounded-xl ring-1 ring-[#E2E8F0] p-3 opacity-55" aria-hidden="true">
          <div className="rounded-lg bg-[#F7F8FA] grid place-items-center p-2"><Img p={other} className="w-full aspect-square" /></div>
          <p className="mt-2 text-[13px] font-semibold leading-snug text-[#0B1930]">{c.otherTitle}</p>
          <p className="mt-1 text-[15px] font-extrabold tabular-nums text-[#0B1930]">{other.price}</p>
          <p className="text-[12px] text-[#4E5A6D]">{other.merchant}</p>
        </li>
      </ul>
    </div>
  );
}

function Marketplace({ c, R, P, title }) {
  return (
    <div className="flex gap-4">
      <div className="w-[120px] shrink-0 rounded-xl bg-[#F7F8FA] grid place-items-center p-2"><Img p={P} className="w-full aspect-square" /></div>
      <div className="min-w-0">
        <p className="text-[15px] font-bold leading-snug text-[#0B1930]">{title}, {c.marketTitle}</p>
        <p className="mt-2 flex flex-wrap gap-1.5">{c.marketTags.map((f) => <span key={f} className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[12px] font-semibold text-[#475569]">{f}</span>)}</p>
        <p className="mt-3 text-[20px] font-extrabold tabular-nums text-[#0B1930]">{R.price}</p>
        <p className="text-[12.5px] font-semibold text-[#047857]">{c.inStock}</p>
      </div>
    </div>
  );
}

function Assistant({ c, R, P, title }) {
  return (
    <div className="space-y-3">
      <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#0B1930] px-4 py-2.5 text-[14px] text-white">{c.ask}</p>
      <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-[#F5F7FA] p-4">
        <p className="text-[14px] leading-relaxed text-[#0B1930]">{c.answer(title)}</p>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white ring-1 ring-[#E2E8F0] p-2.5">
          <span className="w-12 h-12 shrink-0 rounded-lg bg-[#F7F8FA] grid place-items-center p-1"><Img p={P} className="w-full h-full" /></span>
          <span className="min-w-0"><span className="block text-[13.5px] font-bold text-[#0B1930]">{title}</span><span className="block text-[12.5px] text-[#4E5A6D]">{R.price} · {R.merchant} · {c.stockLower}</span></span>
        </div>
      </div>
    </div>
  );
}

export default function Distribution() {
  const locale = useLocale();
  const c = COPY[locale];
  const R = HERO_RECORD[locale];
  const P = PRODUCTS[R.image];
  const other = localProduct(PRODUCTS.geanta, locale);
  const props = { c, R, P, title: `${R.brand} ${R.model}` };
  return (
    <section aria-labelledby="cat-dist" className="bg-white py-16 md:py-24">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-5 lg:gap-16 items-end mb-10">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">{c.kicker}</p>
            <h2 id="cat-dist" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.06] text-[#0B1930]">{tightEnd(c.h2)}</h2>
          </div>
          <div>
            <p className="text-[16.5px] leading-relaxed text-[#475569]">{c.lead}</p>
            <p className="mt-3"><DemoBadge>{c.badge}</DemoBadge></p>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 gap-5">
          <Frame label={c.frames.store} icon={ShoppingBag} className="lg:col-span-7 lg:row-span-2"><Store {...props} /></Frame>
          <Frame label={c.frames.shopping} icon={Search} className="lg:col-span-5"><Shopping {...props} other={other} /></Frame>
          <Frame label={c.frames.marketplace} icon={ShoppingBag} className="lg:col-span-5"><Marketplace {...props} /></Frame>
          <Frame label={c.frames.ai} icon={Sparkles} className="lg:col-span-12"><div className="max-w-3xl"><Assistant {...props} /></div></Frame>
        </div>
        <p className="mt-4 text-[13px] text-[#4E5A6D]">{c.note}</p>
      </div>
    </section>
  );
}
