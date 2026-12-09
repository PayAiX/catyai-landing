import { useRef, useState } from 'react';
import { ProductModule, BuyerModule, ProfitModule } from './ModulesInsight';
import { AdsModule, MarketModule, DecisionModule } from './ModulesAction';
import { useT } from '../../../i18n';
import { tightEnd } from '../../intel-shared/tightEnd';

// Command Center (mandat corectiv 9.12.2026): prezentare comercială originală a Commercial Intelligence OS,
// nu o copie a ACC. Șase module comutabile (tablist ARIA, săgeți), un singur set de date simulat și coerent.

const MODULES = [
  { id: 'product', name: 'Product Intelligence', line: 'Produse reale, calitatea catalogului, eligibilitate comercială.', line_en: 'Real products, catalog quality, commercial eligibility.', View: ProductModule },
  { id: 'buyer', name: 'Buyer Intelligence', line: 'Intenția cumpărătorului, cererea și oportunitățile.', line_en: 'Buyer intent, demand and opportunities.', View: BuyerModule },
  { id: 'profit', name: 'Profit Intelligence', line: 'Costuri, marje, prag de rentabilitate și contribuție.', line_en: 'Costs, margins, break-even point and contribution.', View: ProfitModule },
  { id: 'ads', name: 'Advertising Intelligence', line: 'Eficiența campaniilor și alocarea capitalului.', line_en: 'Campaign efficiency and capital allocation.', View: AdsModule },
  { id: 'market', name: 'Marketplace Intelligence', line: 'Prețuri, competitivitate și poziția ta în piață.', line_en: 'Prices, competitiveness and your market position.', View: MarketModule },
  { id: 'decision', name: 'Decision & GUARD', line: 'Recomandări, protecția capitalului și aprobări.', line_en: 'Recommendations, capital protection and approvals.', View: DecisionModule },
];

const COPY = {
  ro: {
    line: (m) => m.line,
    title: 'Controlează întreaga economie a magazinului tău.',
    lead: 'De la produs și intenția cumpărătorului până la investiția publicitară și profitabilitate. Un singur sistem de inteligență comercială.',
    tablist: 'Modulele Commercial Intelligence OS',
    demo: 'Simulare demonstrativă',
    note: 'Interfață de prezentare. Produsele și prețurile de raft provin din catalogul public CatyAI Shop (8.12.2026); costurile, comenzile, bugetele și cererea sunt simulate.',
  },
  en: {
    line: (m) => m.line_en,
    title: 'Control the entire economics of your store.',
    lead: 'From product and buyer intent to advertising investment and profitability. One commercial intelligence system.',
    tablist: 'Commercial Intelligence OS modules',
    demo: 'Demo simulation',
    note: 'Presentation interface. Products and shelf prices come from the public CatyAI Shop catalog (8 Dec 2026); costs, orders, budgets and demand are simulated.',
  },
};

export default function CommandCenter() {
  const c = useT(COPY);
  const [active, setActive] = useState(MODULES[0].id);
  const refs = useRef({});
  const current = MODULES.find((m) => m.id === active);
  const { View } = current;

  const onKey = (e, index) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = MODULES[(index + step + MODULES.length) % MODULES.length].id;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="cc-command" className="bg-[#071222] text-white">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">Commercial Intelligence OS</p>
            <h2 id="cc-command" className="cc-display text-[36px] md:text-[52px] font-extrabold tracking-[-0.025em] leading-[1.05] !text-white">{tightEnd(c.title)}</h2>
          </div>
          <p className="lg:col-span-5 text-[17px] md:text-[19px] leading-relaxed text-white/70">{c.lead}</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-[300px_minmax(0,1fr)] gap-5">
          <div role="tablist" aria-label={c.tablist} aria-orientation="vertical" className="flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0">
            {MODULES.map((m, i) => {
              const on = m.id === active;
              return (
                <button key={m.id} ref={(el) => { refs.current[m.id] = el; }} type="button" role="tab" id={`ccm-tab-${m.id}`} aria-selected={on} aria-controls="ccm-panel" tabIndex={on ? 0 : -1}
                  onClick={() => setActive(m.id)} onKeyDown={(e) => onKey(e, i)}
                  className={`group relative shrink-0 text-left rounded-2xl px-5 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF7900] ${on ? 'bg-[#0B1930] ring-1 ring-white/15' : 'hover:bg-white/[0.04]'}`}>
                  <span aria-hidden="true" className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-full transition-colors ${on ? 'bg-[#FF7900]' : 'bg-transparent'}`} />
                  <span className="flex items-baseline gap-3">
                    <span className={`font-mono text-[12px] font-bold ${on ? 'text-[#FF7900]' : 'text-white/60'}`}>0{i + 1}</span>
                    <span className={`text-[16px] font-bold whitespace-nowrap ${on ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>{m.name}</span>
                  </span>
                  <span className={`hidden lg:block mt-1 pl-[30px] text-[13.5px] leading-snug ${on ? 'text-white/65' : 'text-white/40'}`}>{c.line(m)}</span>
                </button>
              );
            })}
          </div>

          <div id="ccm-panel" role="tabpanel" aria-labelledby={`ccm-tab-${active}`} tabIndex={0} className="min-w-0 rounded-[28px] bg-[#0B1930] ring-1 ring-white/10 p-4 md:p-6 focus-visible:outline-none">
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-4 md:pb-5">
              <p className="text-[15px] font-semibold text-white">{current.name}<span className="hidden md:inline text-white/50 font-normal"> · {c.line(current)}</span></p>
              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[12px] font-semibold text-white/60">{c.demo}</span>
            </div>
            <div key={active} className="cc-swap lg:min-h-[470px]"><View /></div>
          </div>
        </div>
        <p className="mt-5 text-[12.5px] text-white/60">{c.note}</p>
      </div>
    </section>
  );
}
