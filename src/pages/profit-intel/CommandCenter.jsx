import {
  BarChart3, Bell, Boxes, CheckSquare, ChevronDown, Globe, LayoutGrid, Lock, LogOut,
  Megaphone, PanelLeft, Settings, ShieldCheck, ShoppingBag, Store, UserCircle, Users,
} from 'lucide-react';
import { useLocale } from '../../i18n';
import { PNL_ORDERS } from './data';
import { piData } from './dataLocale';
import { Kicker } from './ui';
import { WRAP, moneyFor } from './format';
import { tightEnd } from '../intel-shared/tightEnd';

// Ecran P&L ilustrativ, cu scenariul demonstrativ din data.js. Nu reproduce interfața internă.

const NAV = {
  ro: [
    ['Privire de ansamblu', [['Rezumat', LayoutGrid], ['Profit și pierdere', BarChart3, true], ['Comenzi', ShoppingBag]]],
    ['Commercial Intelligence', [['Advertising Intelligence', Megaphone], ['Product Intelligence', Boxes], ['Buyer Intelligence', Users], ['Marketplace Intelligence', Store], ['GEO', Globe]]],
    ['Decizii', [['Recomandări și aprobări', CheckSquare], ['Protecția bugetului', ShieldCheck]]],
    ['Cont', [['Setări', Settings]]],
  ],
  en: [
    ['Overview', [['Summary', LayoutGrid], ['Profit and loss', BarChart3, true], ['Orders', ShoppingBag]]],
    ['Commercial Intelligence', [['Advertising Intelligence', Megaphone], ['Product Intelligence', Boxes], ['Buyer Intelligence', Users], ['Marketplace Intelligence', Store], ['GEO', Globe]]],
    ['Decisions', [['Recommendations and approvals', CheckSquare], ['Budget protection', ShieldCheck]]],
    ['Account', [['Settings', Settings]]],
  ],
};

const COPY = {
  ro: {
    navLabel: 'Module (ilustrativ)', connected: 'Conectat', pnl: 'Profit și pierdere', store: 'Magazin demonstrativ',
    shortPeriod: (p) => p.replace('de ', ''), na: 'Nu se aplică', unknown: 'Necunoscut',
    waterfallTitle: (p) => `Profit și pierdere (ultimele ${p}) — fiecare valoare verificabilă până la sursă`,
    gaps: 'Goluri de date', gap: 'Gap', orders: 'Comenzi',
    gross: 'Profit brut', analyzed: 'comenzi analizate', costs: 'costuri', costsV: 'verificate și estimate',
    sources: 'Surse: comenzi · costuri pe produs · cont de publicitate · Fereastră:', confidence: 'Încredere:', declared: 'Declarat',
    url: 'Simulare demonstrativă',
    kicker: 'Panoul de control', title: 'Control comercial. Decizii explicabile. Date verificabile.',
    text: 'Profitul, comenzile, publicitatea și deciziile, în același loc. Fiecare indicator arată sursa, perioada și nivelul de încredere; ce nu se poate calcula este afișat ca necunoscut.',
    caption: 'Simulare demonstrativă: ecran ilustrativ de profit și pierdere, cu date fictive.',
  },
  en: {
    navLabel: 'Modules (illustrative)', connected: 'Connected', pnl: 'Profit and loss', store: 'Demo store',
    shortPeriod: (p) => p, na: 'Not applicable', unknown: 'Unknown',
    waterfallTitle: (p) => `Profit and loss (last ${p}) — every value traceable to its source`,
    gaps: 'Data gaps', gap: 'Gap', orders: 'Orders',
    gross: 'Gross profit', analyzed: 'orders analyzed', costs: 'costs', costsV: 'verified and estimated',
    sources: 'Sources: orders · costs per product · ad account · Window:', confidence: 'Confidence:', declared: 'Declared',
    url: 'Demo simulation',
    kicker: 'Control panel', title: 'Commercial control. Explainable decisions. Verifiable data.',
    text: 'Profit, orders, advertising and decisions in one place. Every metric shows its source, period and confidence level; whatever cannot be calculated is shown as unknown.',
    caption: 'Demo simulation: an illustrative profit and loss screen with fictitious data.',
  },
};

function usePanel() {
  const locale = useLocale();
  return { c: COPY[locale], nav: NAV[locale], ...piData(locale), ...moneyFor(locale) };
}

const BAR = { revenue: 'bg-[#F97316]', total: 'bg-[#0B1930]', minus: 'bg-[#DC2626]' };

function Sidebar() {
  const { c, nav } = usePanel();
  return (
    <nav aria-label={c.navLabel} className="hidden lg:flex flex-col bg-[#0B1930]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <span className="rounded-lg bg-white px-2.5 py-1 text-[12px] font-extrabold text-[#0B1930]">Caty<span className="text-[#FF7900]">AI</span></span>
        <PanelLeft className="w-4 h-4 text-white/60" aria-hidden="true" />
      </div>
      <div className="flex-1 px-2 py-3 space-y-3">
        {nav.map(([section, items]) => (
          <div key={section}>
            <p className="px-2 pb-1 text-[9.5px] font-bold tracking-[0.12em] uppercase text-white/40">{section}</p>
            <ul>
              {items.map(([label, icon, active]) => {
                const Icon = icon;
                return (
                  <li key={label} className={`flex items-center gap-2 px-2 py-[5px] text-[11.5px] ${active ? 'bg-[#12264A] border-l-2 border-[#FF7900] font-bold text-white' : 'text-white/75'}`}>
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /><span className="truncate">{label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="flex items-center gap-2 border-t border-white/10 px-4 py-2.5 text-[11px] text-white/70"><span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />{c.connected}</p>
    </nav>
  );
}

function TopBar() {
  const { c, SCENARIO: S } = usePanel();
  const select = 'inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-[#E2E8F0] text-[11.5px] font-bold text-[#0B1930]';
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white px-4 md:px-5 py-2.5">
      <p className="text-[16px] font-extrabold text-[#0B1930]">{c.pnl}</p>
      <div className="flex items-center gap-2.5">
        <span className={select}>{c.store}<ChevronDown className="w-3 h-3" aria-hidden="true" /></span>
        <span className={select}>{c.shortPeriod(S.period)}<ChevronDown className="w-3 h-3" aria-hidden="true" /></span>
        <Bell className="hidden sm:block w-4 h-4 text-[#475569]" aria-hidden="true" />
        <UserCircle className="hidden sm:block w-4 h-4 text-[#475569]" aria-hidden="true" />
        <LogOut className="hidden sm:block w-4 h-4 text-[#475569]" aria-hidden="true" />
      </div>
    </div>
  );
}

function Value({ r }) {
  const { c, lei } = usePanel();
  const pill = 'inline-flex rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase text-[#5B6779]';
  if (r.na) return <span className={pill}>{c.na}</span>;
  if (r.value == null) return <span className={pill}>{c.unknown}</span>;
  return <span className="tabular-nums">{lei(r.value)}</span>;
}

function WaterfallCard() {
  const { c, SCENARIO: S, PNL_ROWS } = usePanel();
  return (
    <div className="rounded-xl bg-white ring-1 ring-[#E2E8F0] p-4 md:p-5">
      <p className="text-[12.5px] md:text-[13px] font-bold text-[#0B1930] mb-3">{c.waterfallTitle(S.period)}</p>
      <ul className="space-y-[7px]">
        {PNL_ROWS.map((r) => (
          <li key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[170px_minmax(0,1fr)_96px] items-center gap-3 text-[12px]">
            <span className={r.kind === 'minus' ? 'text-[#334155]' : 'font-bold text-[#0B1930]'}>{r.sign ? `${r.sign} ` : ''}{r.label}</span>
            <span className="hidden sm:block h-[11px] rounded bg-[#F1F5F9]" aria-hidden="true">
              {r.value != null && !r.na && <span className={`block h-full rounded ${BAR[r.kind]}`} style={{ width: `${Math.max((Math.abs(r.value) / S.revenue) * 100, 2)}%` }} />}
            </span>
            <span className="text-right font-semibold text-[#0B1930]"><Value r={r} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GapsCard() {
  const { c, SCENARIO: S, PNL_GAPS, lei } = usePanel();
  return (
    <div className="rounded-xl bg-white ring-1 ring-[#E2E8F0] p-4 md:p-5">
      <p className="text-[13px] font-bold text-[#0B1930] mb-2">{c.gaps}</p>
      <table className="w-full text-[12px]">
        <thead><tr className="text-[10px] font-bold tracking-wide uppercase text-[#4E5A6D]"><th scope="col" className="py-1.5 text-left">{c.gap}</th><th scope="col" className="py-1.5 text-right">{c.orders}</th></tr></thead>
        <tbody className="divide-y divide-[#F1F5F9] border-t border-[#E2E8F0]">
          {PNL_GAPS.map(([gap, n]) => <tr key={gap}><td className="py-1.5 text-[#C2410C]">{gap}</td><td className="py-1.5 text-right tabular-nums text-[#0B1930]">{n}</td></tr>)}
        </tbody>
      </table>
      <p className="mt-2 text-[11.5px] text-[#334155]">{c.gross}: <strong>{lei(S.gross)}</strong> · {c.analyzed}: <strong>{PNL_ORDERS}</strong> · {c.costs}: <strong>{c.costsV}</strong></p>
    </div>
  );
}

function Screen() {
  const { c, SCENARIO: S } = usePanel();
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[210px_minmax(0,1fr)] bg-[#F8FAFC] text-left">
      <Sidebar />
      <div className="min-w-0 flex flex-col">
        <TopBar />
        <div className="flex-1 p-4 md:p-5 space-y-4">
          <WaterfallCard />
          <GapsCard />
        </div>
        <p className="border-t border-[#E2E8F0] px-4 md:px-5 py-2.5 text-[10.5px] leading-relaxed text-[#4E5A6D]">
          {c.sources} {S.period} · {c.confidence} <span className="rounded-full bg-[#FFF4EA] px-1.5 py-0.5 font-bold text-[#C2410C]">{c.declared}</span>
        </p>
      </div>
    </div>
  );
}

function BrowserFrame({ children }) {
  const { c } = usePanel();
  return (
    <div className="rounded-[18px] bg-white ring-1 ring-black/10 overflow-hidden shadow-[0_50px_100px_-50px_rgba(7,18,34,0.7)]">
      <div className="flex items-center gap-3 bg-[#E9EDF2] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true"><span className="w-3 h-3 rounded-full bg-[#F87171]" /><span className="w-3 h-3 rounded-full bg-[#FBBF24]" /><span className="w-3 h-3 rounded-full bg-[#34D399]" /></span>
        <span className="mx-auto flex items-center gap-1.5 rounded-md bg-white px-3 py-1 text-[12px] text-[#475569] max-w-[60%] truncate"><Lock className="w-3 h-3 shrink-0" aria-hidden="true" />{c.url}</span>
      </div>
      {children}
    </div>
  );
}

export default function CommandCenter() {
  const { c } = usePanel();
  return (
    <section aria-labelledby="pi-command" className="bg-[#F5F7FA] py-20 md:py-28 overflow-x-clip">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-16 items-end mb-10">
          <div>
            <Kicker>{c.kicker}</Kicker>
            <h2 id="pi-command" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">{tightEnd(c.title)}</h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[#475569]">{c.text}</p>
        </div>
        <figure>
          <BrowserFrame><Screen /></BrowserFrame>
          <figcaption className="mt-4 text-[13px] text-[#4E5A6D]">{c.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
