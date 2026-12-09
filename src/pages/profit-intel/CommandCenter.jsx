import { BarChart3, Boxes, CheckSquare, LayoutGrid, Lock, Megaphone, Route, ShieldCheck, ShoppingBag, Users } from 'lucide-react';
import { WATERFALL, BELOW_CONTRIBUTION, SCENARIO as S } from './data';
import { Kicker, Unknown } from './ui';
import { WRAP, lei } from './format';

// Admin Command Center (admin.catyai.io): reprezentare codată a ecranului Live P&L, cu structura
// modulului canonic (navigație, waterfall cu NECUNOSCUT, goluri de date, proveniență) și cu
// scenariul demonstrativ. Când KIMI aprobă o captură anonimizată, se dă prin `capture` și înlocuiește
// reprezentarea, fără alte schimbări în pagină. Nu se folosesc capturi din app.catyai.io/acc.
const APPROVED_CAPTURE = null; // { src, srcSet, width, height, alt }

const NAV = [
  ['Executive Overview', LayoutGrid],
  ['Live P&L', BarChart3, true],
  ['Live Orders', ShoppingBag],
  ['Advertising Intelligence', Megaphone],
  ['Product Intelligence', Boxes],
  ['Buyer Intelligence', Users],
  ['Attribution Center', Route],
  ['GUARD Center', ShieldCheck],
  ['Decision & Approval Center', CheckSquare],
];

const GAPS = [
  ['Cost curier necunoscut', 'curier'],
  ['Rată de retur neconfigurată', 'retururi'],
  ['Costuri fixe nedeclarate', 'profit net'],
];

function Screen() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[200px_minmax(0,1fr)] bg-[#F8FAFC] text-left">
      <nav aria-label="Module (ilustrativ)" className="hidden md:block bg-[#0B1930] px-3 py-4">
        <p className="px-2 pb-3 text-[13px] font-extrabold text-white">Caty<span className="text-[#FF7900]">AI</span> <span className="font-semibold text-white/50">Admin</span></p>
        <ul className="space-y-0.5">
          {NAV.map(([label, icon, active]) => { const Icon = icon; return (
            <li key={label} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] ${active ? 'bg-white/10 font-bold text-white' : 'text-white/60'}`}><Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /><span className="truncate">{label}</span></li>
          ); })}
        </ul>
      </nav>
      <div className="min-w-0 p-4 md:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[16px] font-extrabold text-[#0B1930]">Live P&amp;L</p>
          <p className="flex gap-2 text-[11.5px] font-semibold text-[#475569]"><span className="rounded-md bg-white px-2 py-1 ring-1 ring-[#E2E8F0]">Magazin demonstrativ</span><span className="rounded-md bg-white px-2 py-1 ring-1 ring-[#E2E8F0]">{S.period}</span></p>
        </div>
        <div className="rounded-xl bg-white ring-1 ring-[#E2E8F0] p-4">
          <p className="text-[12.5px] font-bold text-[#0B1930] mb-3">Waterfall P&amp;L — fiecare valoare verificabilă până la sursă</p>
          <ul className="space-y-1.5">
            {[...WATERFALL, ...BELOW_CONTRIBUTION].map((r) => (
              <li key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[170px_minmax(0,1fr)_auto] items-center gap-3 text-[12px]">
                <span className={r.kind === 'total' || r.label === 'Profit net' ? 'font-bold text-[#0B1930]' : 'text-[#475569]'}>{r.label}</span>
                <span className="hidden sm:block h-2.5 rounded bg-[#F1F5F9]" aria-hidden="true">{r.value != null && <span className={`block h-full rounded ${r.value < 0 ? 'bg-[#F87171]' : r.accent ? 'bg-[#FF7900]' : 'bg-[#0B1930]'}`} style={{ width: `${Math.max((Math.abs(r.value) / S.revenue) * 100, 2)}%` }} />}</span>
                <span className="text-right font-bold tabular-nums text-[#0B1930]">{r.value == null ? <Unknown /> : lei(r.value)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-white ring-1 ring-[#E2E8F0] p-4">
          <p className="text-[12.5px] font-bold text-[#0B1930] mb-2">Goluri de date</p>
          <ul className="divide-y divide-[#F1F5F9]">
            {GAPS.map(([gap, affects]) => <li key={gap} className="flex justify-between gap-3 py-1.5 text-[12px]"><span className="text-[#C2410C]">{gap}</span><span className="text-[#64748B]">afectează: {affects}</span></li>)}
          </ul>
        </div>
        <p className="text-[11px] leading-relaxed text-[#64748B]">Sursă: comenzi · costuri pe SKU · cont de publicitate · Încredere: <strong className="text-[#B45309]">declarată</strong></p>
      </div>
    </div>
  );
}

function BrowserFrame({ children }) {
  return (
    <div className="rounded-[18px] bg-white ring-1 ring-black/10 overflow-hidden shadow-[0_50px_100px_-50px_rgba(7,18,34,0.7)]">
      <div className="flex items-center gap-3 bg-[#E9EDF2] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true"><span className="w-3 h-3 rounded-full bg-[#F87171]" /><span className="w-3 h-3 rounded-full bg-[#FBBF24]" /><span className="w-3 h-3 rounded-full bg-[#34D399]" /></span>
        <span className="mx-auto flex items-center gap-1.5 rounded-md bg-white px-3 py-1 text-[12px] text-[#475569] max-w-[60%] truncate"><Lock className="w-3 h-3 shrink-0" aria-hidden="true" />admin.catyai.io</span>
      </div>
      {children}
    </div>
  );
}

export default function CommandCenter() {
  const c = APPROVED_CAPTURE;
  return (
    <section aria-labelledby="pi-command" className="bg-[#F5F7FA] py-20 md:py-28 overflow-x-clip">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-16 items-end mb-10">
          <div>
            <Kicker>Admin Command Center</Kicker>
            <h2 id="pi-command" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Control comercial. Decizii explicabile. Date verificabile.</h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[#475569]">Profitul, comenzile, publicitatea și deciziile, în același loc. Fiecare indicator arată sursa, perioada și nivelul de încredere; ce nu se poate calcula este afișat ca necunoscut.</p>
        </div>
        <figure>
          <BrowserFrame>
            {c ? <img src={c.src} srcSet={c.srcSet} width={c.width} height={c.height} alt={c.alt} loading="lazy" className="block w-full h-auto" /> : <Screen />}
          </BrowserFrame>
          <figcaption className="mt-4 text-[13px] text-[#64748B]">{c ? 'Captură din Admin Command Center, cu datele comerciantului anonimizate.' : 'Reprezentare a ecranului Live P&L din Admin Command Center, cu date demonstrative.'}</figcaption>
        </figure>
      </div>
    </section>
  );
}
