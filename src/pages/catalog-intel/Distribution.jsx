import { Lock, Search, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { FASHION_RECORD as R } from '../ci-os/commercialData';
import { DemoBadge } from '../profit-intel/ui';
import { WRAP } from '../profit-intel/format';

// Același produs real (Anna Fellini Gerda) în patru experiențe comerciale. Mockupuri originale,
// fără capturi și fără mărcile vizuale ale platformelor; datele produsului sunt cele publice.

const P = PRODUCTS[R.image];
const OTHER = PRODUCTS.geanta;
const TITLE = `${R.brand} ${R.model}`;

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

function Store() {
  return (
    <div>
      <p className="flex items-center gap-1.5 rounded-lg bg-[#F5F7FA] px-3 py-1.5 text-[12px] text-[#64748B]"><Lock className="w-3 h-3" aria-hidden="true" />magazinul-tau.ro / genti / {R.model.toLowerCase()}</p>
      <div className="mt-5 grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 items-center">
        <div className="rounded-2xl bg-[#F7F8FA] grid place-items-center p-4"><Img p={P} className="w-full max-w-[260px] aspect-square" alt={TITLE} /></div>
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">{R.brand}</p>
          <p className="mt-1 text-[24px] font-extrabold tracking-tight leading-tight text-[#0B1930]">{R.model}, geantă din piele naturală</p>
          <p className="mt-3 text-[24px] font-extrabold tabular-nums text-[#0B1930]">{R.price}</p>
          <ul className="mt-3 space-y-1">{R.features.slice(0, 4).map((f) => <li key={f} className="flex items-center gap-2 text-[14px] text-[#475569]"><Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />{f}</li>)}</ul>
          <span className="mt-5 inline-flex rounded-full bg-[#0B1930] px-5 py-2.5 text-[14px] font-bold text-white" aria-hidden="true">Adaugă în coș</span>
        </div>
      </div>
    </div>
  );
}

function Shopping() {
  return (
    <div>
      <p className="flex items-center gap-2 rounded-full ring-1 ring-[#E2E8F0] px-4 py-2 text-[14px] text-[#0B1930]"><Search className="w-4 h-4 text-[#64748B]" aria-hidden="true" />geantă piele naturală bej</p>
      <ul className="mt-4 grid grid-cols-2 gap-3">
        <li className="rounded-xl ring-2 ring-[#FF7900] p-3">
          <div className="rounded-lg bg-[#F7F8FA] grid place-items-center p-2"><Img p={P} className="w-full aspect-square" /></div>
          <p className="mt-2 text-[13px] font-semibold leading-snug text-[#0B1930]">{TITLE}, piele naturală, bej</p>
          <p className="mt-1 text-[15px] font-extrabold tabular-nums text-[#0B1930]">{R.price}</p>
          <p className="text-[12px] text-[#64748B]">{R.merchant}</p>
        </li>
        <li className="rounded-xl ring-1 ring-[#E2E8F0] p-3 opacity-55" aria-hidden="true">
          <div className="rounded-lg bg-[#F7F8FA] grid place-items-center p-2"><Img p={OTHER} className="w-full aspect-square" /></div>
          <p className="mt-2 text-[13px] font-semibold leading-snug text-[#0B1930]">Geantă crossbody, piele naturală</p>
          <p className="mt-1 text-[15px] font-extrabold tabular-nums text-[#0B1930]">{OTHER.price}</p>
          <p className="text-[12px] text-[#64748B]">{OTHER.merchant}</p>
        </li>
      </ul>
    </div>
  );
}

function Marketplace() {
  return (
    <div className="flex gap-4">
      <div className="w-[120px] shrink-0 rounded-xl bg-[#F7F8FA] grid place-items-center p-2"><Img p={P} className="w-full aspect-square" /></div>
      <div className="min-w-0">
        <p className="text-[15px] font-bold leading-snug text-[#0B1930]">{TITLE}, geantă de umăr din piele naturală, bej, 26 × 12 × 20 cm</p>
        <p className="mt-2 flex flex-wrap gap-1.5">{['Piele naturală', 'Bej', 'Fermoar'].map((f) => <span key={f} className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[12px] font-semibold text-[#475569]">{f}</span>)}</p>
        <p className="mt-3 text-[20px] font-extrabold tabular-nums text-[#0B1930]">{R.price}</p>
        <p className="text-[12.5px] font-semibold text-[#047857]">În stoc</p>
      </div>
    </div>
  );
}

function Assistant() {
  return (
    <div className="space-y-3">
      <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#0B1930] px-4 py-2.5 text-[14px] text-white">Caut o geantă de umăr elegantă, din piele naturală, bej, sub 500 lei.</p>
      <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-[#F5F7FA] p-4">
        <p className="text-[14px] leading-relaxed text-[#0B1930]">O variantă potrivită este <strong>{TITLE}</strong>: piele naturală, bej, închidere cu fermoar, 26 × 12 × 20 cm.</p>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white ring-1 ring-[#E2E8F0] p-2.5">
          <span className="w-12 h-12 shrink-0 rounded-lg bg-[#F7F8FA] grid place-items-center p-1"><Img p={P} className="w-full h-full" /></span>
          <span className="min-w-0"><span className="block text-[13.5px] font-bold text-[#0B1930]">{TITLE}</span><span className="block text-[12.5px] text-[#64748B]">{R.price} · {R.merchant} · în stoc</span></span>
        </div>
      </div>
    </div>
  );
}

export default function Distribution() {
  return (
    <section aria-labelledby="cat-dist" className="bg-white py-16 md:py-24">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-5 lg:gap-16 items-end mb-10">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">Distribuție comercială</p>
            <h2 id="cat-dist" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.06] text-[#0B1930]">O singură fișă corectă. Patru locuri în care se vinde.</h2>
          </div>
          <div>
            <p className="text-[16.5px] leading-relaxed text-[#475569]">Același produs, aceleași date, oriunde îl întâlnește cumpărătorul. Canalele disponibile se confirmă pentru fiecare magazin.</p>
            <p className="mt-3"><DemoBadge>Mockupuri originale · simulare demonstrativă</DemoBadge></p>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 gap-5">
          <Frame label="Magazin online" icon={ShoppingBag} className="lg:col-span-7 lg:row-span-2"><Store /></Frame>
          <Frame label="Google Shopping" icon={Search} className="lg:col-span-5"><Shopping /></Frame>
          <Frame label="Marketplace" icon={ShoppingBag} className="lg:col-span-5"><Marketplace /></Frame>
          <Frame label="Descoperire prin asistenți AI" icon={Sparkles} className="lg:col-span-12"><div className="max-w-3xl"><Assistant /></div></Frame>
        </div>
        <p className="mt-4 text-[13px] text-[#64748B]">Interfețele sunt ilustrații originale CatyAI, nu capturi ale platformelor. Produsul, prețul și magazinul sunt reale.</p>
      </div>
    </section>
  );
}
