import { useRef, useState } from 'react';
import { BarChart3, Boxes, Wallet, Megaphone, ShieldCheck } from 'lucide-react';
import { TABS } from './heroShowcaseData';
import { OverviewPanel, ProductsPanel, ProfitPanel, AdsPanel, DecisionPanel } from './HeroPanels';

// Vitrina platformei din hero: o fereastră de aplicație pe fundal Navy, cu cinci module comutabile
// (tablist ARIA, săgeți stânga/dreapta). Interfață redată în cod, date demonstrative marcate.

const ICONS = { overview: BarChart3, products: Boxes, profit: Wallet, ads: Megaphone, decision: ShieldCheck };
const PANELS = { overview: OverviewPanel, products: ProductsPanel, profit: ProfitPanel, ads: AdsPanel, decision: DecisionPanel };

export default function HeroShowcase() {
  const [active, setActive] = useState(TABS[0].id);
  const refs = useRef({});
  const Panel = PANELS[active];

  const onKey = (e, index) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = TABS[(index + step + TABS.length) % TABS.length].id;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="rounded-[28px] bg-[#0B1930] p-3 md:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 px-2 pb-3 md:pb-4">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-white/80">
          <span className="w-2 h-2 rounded-full bg-[#FF7900]" aria-hidden="true" />CatyAI Commercial Intelligence OS
        </p>
        <p className="text-[12px] text-white/60">Date demonstrative · produse reale din catalog</p>
      </div>
      <div className="grid lg:grid-cols-[220px_minmax(0,1fr)] overflow-hidden rounded-2xl bg-[#F5F7FA]">
        <div role="tablist" aria-label="Module platformă" aria-orientation="vertical" className="flex lg:flex-col gap-1 overflow-x-auto bg-[#12264A] p-2 lg:p-3">
          {TABS.map((t, i) => {
            const Icon = ICONS[t.id];
            const isActive = t.id === active;
            return (
              <button
                key={t.id}
                ref={(el) => { refs.current[t.id] = el; }}
                type="button"
                role="tab"
                id={`hs-tab-${t.id}`}
                aria-selected={isActive}
                aria-controls="hs-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(t.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-left text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#FF7900] ${isActive ? 'bg-white text-[#0B1930]' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C2410C]' : ''}`} aria-hidden="true" />{t.label}
              </button>
            );
          })}
        </div>
        <div id="hs-panel" role="tabpanel" aria-labelledby={`hs-tab-${active}`} tabIndex={0} className="min-h-[440px] p-3 md:p-5 focus-visible:outline-none">
          <Panel />
        </div>
      </div>
    </div>
  );
}
