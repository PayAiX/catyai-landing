import { useState } from 'react';
import { ArrowRight, ArrowDown, Search } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { JOURNEYS, SNAPSHOT } from './data';
import { Kicker, DemoBadge } from '../profit-intel/ui';
import { WRAP } from '../profit-intel/format';

// Traseul comercial interactiv: căutare în limbaj natural → produse → comparație → indicatori.
// Arată ce vede comerciantul, nu cum se ajunge la indicatori.

const TONE = { good: 'text-[#047857]', info: 'text-[#1D4ED8]', warn: 'text-[#B45309]' };
const parsePrice = (s) => Number(s.replace(/[^\d,]/g, '').replace(',', '.'));

function Step({ n, title, children, last = false }) {
  return (
    <li className="relative flex flex-col">
      <div className="flex-1 rounded-[20px] bg-white ring-1 ring-[#E2E8F0] p-5">
        <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]"><span className="grid place-items-center w-6 h-6 rounded-full bg-[#0B1930] text-[11px] text-white">{n}</span>{title}</p>
        <div className="mt-4">{children}</div>
      </div>
      {!last && (
        <span className="grid place-items-center py-1.5 text-[#FF7900] xl:absolute xl:right-[-17px] xl:top-1/2 xl:-translate-y-1/2 xl:z-10 xl:py-0" aria-hidden="true">
          <ArrowRight className="hidden xl:block w-5 h-5" /><ArrowDown className="xl:hidden w-5 h-5" />
        </span>
      )}
    </li>
  );
}

function Products({ ids }) {
  return (
    <ul className="space-y-2.5">
      {ids.map((id) => {
        const p = PRODUCTS[id];
        return (
          <li key={id} className="flex items-center gap-3">
            <span className="w-12 h-12 shrink-0 rounded-lg bg-[#F8FAFC] grid place-items-center p-1"><img src={p.img} srcSet={p.srcSet} sizes="48px" alt="" width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" /></span>
            <span className="min-w-0"><span className="block text-[13.5px] font-bold text-[#0B1930] leading-tight">{p.brand}</span><span className="block text-[12.5px] text-[#64748B] leading-snug">{p.name}</span></span>
          </li>
        );
      })}
    </ul>
  );
}

function Compare({ j }) {
  const offers = j.compare.map((id) => PRODUCTS[id]);
  const best = Math.min(...offers.map((o) => parsePrice(o.price)));
  return (
    <>
      <p className="text-[13px] font-semibold text-[#475569] mb-2">{j.compareTitle}</p>
      <table className="w-full text-[13px]">
        <thead className="sr-only"><tr><th scope="col">Produs</th><th scope="col">Magazin</th><th scope="col">Preț</th></tr></thead>
        <tbody className="divide-y divide-[#F1F5F9]">
          {offers.map((o) => (
            <tr key={o.id}>
              <td className="py-2 pr-2 text-[#0B1930] font-semibold">{o.brand}</td>
              <td className="py-2 pr-2 text-[#64748B]">{o.merchant}</td>
              <td className={`py-2 text-right tabular-nums whitespace-nowrap font-bold ${parsePrice(o.price) === best ? 'text-[#047857]' : 'text-[#0B1930]'}`}>{o.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Indicators({ j }) {
  return (
    <>
      <dl className="divide-y divide-[#F1F5F9]">
        {j.indicators.map(([k, v, tone]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 py-2"><dt className="text-[13px] text-[#64748B]">{k}</dt><dd className={`text-right text-[13.5px] font-bold ${TONE[tone]}`}>{v}</dd></div>
        ))}
      </dl>
      <p className="mt-3"><DemoBadge>Indicatori demonstrativi</DemoBadge></p>
    </>
  );
}

export default function Journey() {
  const [active, setActive] = useState(JOURNEYS[0].id);
  const j = JOURNEYS.find((x) => x.id === active);
  const onKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (i + (e.key === 'ArrowRight' ? 1 : JOURNEYS.length - 1)) % JOURNEYS.length;
    setActive(JOURNEYS[next].id);
    document.getElementById(`tj-tab-${JOURNEYS[next].id}`)?.focus();
  };
  return (
    <section id="traseul-comercial" aria-labelledby="tr-journey" className="bg-[#F5F7FA] py-20 md:py-28 scroll-mt-20">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-16 items-end mb-10">
          <div>
            <Kicker>Traseul comercial</Kicker>
            <h2 id="tr-journey" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">De la o întrebare la o oportunitate pe care o poți evalua.</h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[#475569]">Alege o căutare. Vezi ce produse îi răspund, cum arată comparația și ce spune despre cererea reală.</p>
        </div>
        <div role="tablist" aria-label="Exemple de căutări" className="flex flex-wrap gap-2 mb-6">
          {JOURNEYS.map((x, i) => (
            <button key={x.id} id={`tj-tab-${x.id}`} role="tab" type="button" aria-selected={active === x.id} aria-controls="tj-panel" tabIndex={active === x.id ? 0 : -1}
              onClick={() => setActive(x.id)} onKeyDown={(e) => onKey(e, i)}
              className={`rounded-full px-4 py-2 text-[14px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930] ${active === x.id ? 'bg-[#0B1930] text-white' : 'bg-white text-[#475569] ring-1 ring-[#E2E8F0] hover:text-[#0B1930]'}`}>
              {x.tab}
            </button>
          ))}
        </div>
        <div id="tj-panel" role="tabpanel" aria-labelledby={`tj-tab-${j.id}`} key={j.id} className="cc-swap">
          <ol className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-4 gap-0 xl:gap-5">
            <Step n="1" title="Căutarea">
              <p className="flex gap-2.5 rounded-2xl bg-[#0B1930] px-4 py-3.5 text-[15px] leading-snug text-white"><Search className="w-4 h-4 mt-0.5 shrink-0 text-[#FF7900]" aria-hidden="true" />„{j.query}”</p>
              <p className="mt-3 text-[12.5px] text-[#64748B]">În limbaj natural, cum întreabă oamenii.</p>
            </Step>
            <Step n="2" title="Produse potrivite"><Products ids={j.products} /></Step>
            <Step n="3" title="Comparația"><Compare j={j} /></Step>
            <Step n="4" title="Indicatori comerciali" last><Indicators j={j} /></Step>
          </ol>
          <p className="mt-5 rounded-2xl border-l-4 border-[#FF7900] bg-white px-5 py-4 text-[15.5px] font-semibold text-[#0B1930]">{j.verdict}</p>
        </div>
        <p className="mt-4 text-[13px] text-[#64748B]">Căutările sunt exemple. Produsele, prețurile și magazinele sunt reale, din catalogul CatyAI Shop la {SNAPSHOT}. Indicatorii sunt demonstrativi.</p>
      </div>
    </section>
  );
}
