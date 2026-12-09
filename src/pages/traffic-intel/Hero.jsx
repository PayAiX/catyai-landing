import { useState } from 'react';
import { ArrowRight, Search, Target } from 'lucide-react';
import { PRODUCTS, localProduct } from '../home-commerce/shopShowcase';
import { QUERIES } from './data';
import { Breadcrumbs } from '../intel-shared/PageEnd';
import { WRAP } from '../profit-intel/format';
import { AUDIT_URL } from '../../data/links';
import { useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: { tabs: 'Exemple de cerere', intent: 'Intenție', inStock: 'în stoc', opportunity: 'Oportunitate:', demo: 'Simulare demonstrativă', h1: 'Cererea există. Identifică oportunitățile care contează.', sub: 'Mai puțin trafic inutil. Mai multe oportunități comerciale relevante.', cta: 'Descoperă oportunitățile comerciale' },
  en: { tabs: 'Demand examples', intent: 'Intent', inStock: 'in stock', opportunity: 'Opportunity:', demo: 'Demo simulation', h1: 'The demand is there. Find the opportunities that matter.', sub: 'Less wasted traffic. More relevant commercial opportunities.', cta: 'Discover commercial opportunities' },
};

// Hero interactiv: alegi o cerere, vezi produsele relevante și oportunitatea comercială.
// Nu arată și nu sugerează cum este identificată intenția.

function Tabs({ queries, active, onSelect, label }) {
  const onKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = queries[(i + (e.key === 'ArrowRight' ? 1 : queries.length - 1)) % queries.length];
    onSelect(next.id);
    document.getElementById(`tq-tab-${next.id}`)?.focus();
  };
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
      {queries.map((q, i) => (
        <button key={q.id} id={`tq-tab-${q.id}`} role="tab" type="button" aria-selected={active === q.id} aria-controls="tq-panel" tabIndex={active === q.id ? 0 : -1}
          onClick={() => onSelect(q.id)} onKeyDown={(e) => onKey(e, i)}
          className={`rounded-full px-4 py-2 text-[14px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${active === q.id ? 'bg-white text-[#0B1930]' : 'bg-white/10 text-white/80 hover:bg-white/15 hover:text-white'}`}>
          {q.tab}
        </button>
      ))}
    </div>
  );
}

function Console({ q, c, locale }) {
  return (
    <div id="tq-panel" role="tabpanel" aria-labelledby={`tq-tab-${q.id}`} key={q.id} className="cc-swap mt-4 rounded-[26px] bg-white text-[#0B1930] overflow-hidden shadow-[0_60px_120px_-50px_rgba(0,0,0,0.8)]">
      <div className="px-5 md:px-6 pt-5 md:pt-6">
        <p className="flex gap-3 text-[17px] md:text-[19px] font-semibold leading-snug"><Search className="w-5 h-5 mt-1 shrink-0 text-[#C2410C]" aria-hidden="true" />„{q.query}”</p>
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#FFF4EA] px-3 py-1 text-[13px] font-bold text-[#9A3412]"><Target className="w-3.5 h-3.5" aria-hidden="true" />{c.intent}: {q.intent}</p>
      </div>
      <ul className="mt-5 grid grid-cols-3 gap-px bg-[#EEF1F5] border-y border-[#EEF1F5]">
        {q.products.map((id) => {
          const p = localProduct(PRODUCTS[id], locale);
          return (
            <li key={id} className="bg-white p-3 md:p-4 flex flex-col">
              <span className="grid place-items-center rounded-xl bg-[#F7F8FA] p-2"><img src={p.img} srcSet={p.srcSet} sizes="180px" alt={`${p.brand} ${p.name}`} width="640" height="640" className="w-full aspect-square object-contain mix-blend-multiply" /></span>
              <span className="mt-3 text-[13.5px] font-bold leading-tight">{q.showMerchant ? p.merchant : p.brand}</span>
              <span className="mt-0.5 text-[12px] leading-snug text-[#4E5A6D] line-clamp-2">{q.showMerchant ? c.inStock : p.name}</span>
              <span className="mt-auto pt-2 text-[15px] font-extrabold tabular-nums">{p.price}</span>
            </li>
          );
        })}
      </ul>
      <p className="flex flex-wrap items-center justify-between gap-2 px-5 md:px-6 py-4 bg-[#0B1930] text-white">
        <span className="text-[15px] font-bold"><span className="text-[#FFB26B]">{c.opportunity}</span> {q.opportunity}</span>
        <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-white/50">{c.demo}</span>
      </p>
    </div>
  );
}

export default function Hero({ crumbs }) {
  const locale = useLocale();
  const c = COPY[locale];
  const queries = QUERIES[locale];
  const [active, setActive] = useState(queries[0].id);
  const q = queries.find((x) => x.id === active);
  return (
    <section aria-labelledby="tr-hero" className="relative overflow-hidden bg-[#0B1930] text-white">
      <div className="pointer-events-none absolute left-[-15%] bottom-[-40%] w-[760px] h-[760px] rounded-full bg-[radial-gradient(circle,#24477F_0%,transparent_65%)] opacity-70" aria-hidden="true" />
      <div className={`${WRAP} relative pt-7 pb-16 md:pb-20`}>
        <Breadcrumbs items={crumbs} dark />
        <div className="mt-10 lg:mt-14 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">Traffic Intelligence</p>
            <h1 id="tr-hero" className="cc-display text-[40px] sm:text-[50px] lg:text-[58px] font-extrabold tracking-tight leading-[1.02] !text-white">{tightEnd(c.h1)}</h1>
            <p className="mt-6 max-w-[32rem] text-[19px] md:text-[21px] leading-relaxed text-white/75">{c.sub}</p>
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-7 py-4 text-[16px] font-bold text-[#0B1930] hover:bg-[#FF8D26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            </div>
          </div>
          <div>
            <Tabs queries={queries} active={active} onSelect={setActive} label={c.tabs} />
            <Console q={q} c={c} locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
