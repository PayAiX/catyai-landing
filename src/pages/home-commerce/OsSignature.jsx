import {
  ArrowRight, Package, Crosshair, TrendingUp, Coins, Megaphone, ShieldCheck, Target, Check, X, Clock3,
} from 'lucide-react';
import { useT, useLocalize } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// Secțiunea emblematică „Commercial Intelligence OS”: fundal Deep Navy, dashboard mare ca element dominant.
// Concept de interfață cu date demonstrative.

const ENGINES = [
  { name: 'Product Intelligence', icon: Package, x: 16, y: 18 },
  { name: 'Buyer Intelligence', icon: Crosshair, x: 50, y: 8 },
  { name: 'Demand Intelligence', icon: TrendingUp, x: 84, y: 18 },
  { name: 'Profit Intelligence', icon: Coins, x: 84, y: 82 },
  { name: 'Advertising Intelligence', icon: Megaphone, x: 50, y: 92 },
  { name: 'GUARD', icon: ShieldCheck, x: 16, y: 82 },
];

const SIGNAL_DATA = [['+24%', 'ok'], ['−8%', 'ok'], [null, 'ok'], [null, 'warn']];
const WATERFALL_DATA = [[100, '#FFFFFF'], [-46, '#64748B'], [-18, '#64748B'], [-12, '#64748B'], [24, '#FF7900']];

const COPY = {
  ro: {
    roles: ['Ce produse sunt complete, vandabile și competitive', 'Cine caută acum și cu ce intenție', 'Unde crește cererea, pe categorii și sezon', 'Ce rămâne după cost, transport, reclame și retururi', 'Cât să investești și pe ce canal', 'Nicio acțiune fără reguli și aprobare'],
    signals: ['Cerere „parfum oriental”', 'Preț vs. piață', 'Contribuție după reclame', 'Stoc disponibil'], perOrder: '+31 lei / comandă', units: '9 buc.',
    waterfall: ['Venit', 'Cost produs', 'Reclame', 'Transport și comisioane', 'Contribuție'],
    decision: 'Promovează · buget +15%', approve: 'Aprobă', reject: 'Respinge',
    badge: 'Concept · în dezvoltare', signalsTitle: 'Semnale pentru decizie', economics: 'Economia unei comenzi',
    guard: 'GUARD: bugetul crește doar după aprobarea ta.',
    caption: 'Concept de interfață cu date demonstrative, nu captură din producție. Motoarele de produs, cerere și profit rulează azi pe datele magazinelor; interfața unificată e în dezvoltare.',
    title: 'Inteligența din spatele fiecărei decizii comerciale.',
    lead: 'CatyAI Commercial Intelligence OS conectează datele produselor, intenția de cumpărare, performanța publicității și economia comenzilor pentru a susține decizii comerciale profitabile.',
    ctaOs: 'Descoperă Commercial Intelligence OS', ctaProfit: 'Descoperă Profit Intelligence',
  },
  en: {
    roles: ['Which products are complete, sellable and competitive', 'Who is searching right now, and with what intent', 'Where demand is growing, by category and season', 'What remains after cost, shipping, ads and returns', 'How much to invest, and on which channel', 'No action without rules and approval'],
    signals: ['Demand for “oriental perfume”', 'Price vs. market', 'Contribution after ads', 'Available stock'], perOrder: '+31 RON / order', units: '9 units',
    waterfall: ['Revenue', 'Product cost', 'Ads', 'Shipping and fees', 'Contribution'],
    decision: 'Promote · budget +15%', approve: 'Approve', reject: 'Reject',
    badge: 'Concept · in development', signalsTitle: 'Decision signals', economics: 'The economics of one order',
    guard: 'GUARD: the budget increases only after you approve it.',
    caption: 'Interface concept with demo data, not a production screenshot. The product, demand and profit engines already run on store data today; the unified interface is in development.',
    title: 'The intelligence behind every commercial decision.',
    lead: 'CatyAI Commercial Intelligence OS connects product data, purchase intent, advertising performance and order economics to support profitable commercial decisions.',
    ctaOs: 'Discover Commercial Intelligence OS', ctaProfit: 'Discover Profit Intelligence',
  },
};

function DecisionCard() {
  const c = useT(COPY);
  return (
    <div className="rounded-3xl bg-white text-[#0B1930] p-5 shadow-[0_40px_80px_-30px_rgba(255,121,0,0.45)] ring-4 ring-[#FF7900]/30">
      <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#C2410C]"><Target className="w-4 h-4" strokeWidth={2} aria-hidden="true" />Decision Center</p>
      <div className="mt-3 flex items-center gap-3">
        <img src="/brand/img/cases/gt-ajmal.webp" alt="" width="600" height="600" loading="lazy" className="w-14 h-14 rounded-xl object-contain bg-white border border-[#E2E8F0] p-1 shrink-0" />
        <div className="min-w-0"><p className="text-[14px] font-bold leading-snug">Ajmal Gold III, 100 ml</p><p className="text-[12.5px] text-[#4E5A6D]">{c.decision}</p></div>
      </div>
      <div className="mt-4 flex gap-2">
        <span className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1930] py-2 text-[12.5px] font-bold text-white"><Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />{c.approve}</span>
        <span className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] py-2 text-[12.5px] font-bold"><X className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />{c.reject}</span>
      </div>
    </div>
  );
}

function Network() {
  const c = useT(COPY);
  return (
    <div className="relative hidden sm:block h-[520px]">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {ENGINES.map((e) => (
          <line key={e.name} x1={e.x} y1={e.y} x2="50" y2="50" stroke="#FF7900" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="5 6" className="cc-flow-line" vectorEffect="non-scaling-stroke" />
        ))}
        <circle cx="50" cy="50" r="26" fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {ENGINES.map((e, i) => (
        <div key={e.name} className="absolute -translate-x-1/2 -translate-y-1/2 w-[200px]" style={{ left: `${e.x}%`, top: `${e.y}%` }}>
          <div className="rounded-2xl bg-[#0F2240] border border-white/10 px-3.5 py-3 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.9)]">
            <p className="flex items-center gap-2 text-[13.5px] font-bold text-white"><e.icon className="w-4 h-4 text-[#FF7900] shrink-0" strokeWidth={1.75} aria-hidden="true" />{e.name}</p>
            <p className="mt-1 text-[12px] leading-snug text-white/55">{c.roles[i]}</p>
          </div>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px]">
        <DecisionCard />
      </div>
    </div>
  );
}

function NetworkMobile() {
  return (
    <div className="sm:hidden space-y-4">
      <DecisionCard />
      <ul className="grid grid-cols-2 gap-2">
        {ENGINES.map((e) => (
          <li key={e.name} className="rounded-xl bg-[#0F2240] border border-white/10 px-3 py-2.5">
            <p className="flex items-center gap-2 text-[13px] font-bold text-white"><e.icon className="w-4 h-4 text-[#FF7900] shrink-0" strokeWidth={1.75} aria-hidden="true" />{e.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Dashboard() {
  const c = useT(COPY);
  const signals = SIGNAL_DATA.map(([v, tone], i) => [c.signals[i], v ?? (i === 2 ? c.perOrder : c.units), tone]);
  const waterfall = WATERFALL_DATA.map(([v, color], i) => [c.waterfall[i], v, color]);
  return (
    <figure className="cc-reveal rounded-[32px] bg-[#12264A] border border-white/10 overflow-hidden shadow-[0_80px_160px_-80px_rgba(0,0,0,1)]">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10">
        <span className="flex gap-1.5" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className="w-2.5 h-2.5 rounded-full bg-white/15" />)}</span>
        <span className="text-[13px] font-semibold text-white/70 truncate">CatyAI · Decision Center</span>
        <span className="ml-auto rounded-full bg-[#FF7900]/15 px-3 py-1 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.08em] text-[#FF9A3D]">{c.badge}</span>
      </div>
      <div className="grid xl:grid-cols-12">
        <div className="xl:col-span-8 p-4 md:p-6 border-b xl:border-b-0 xl:border-r border-white/10"><Network /><NetworkMobile /></div>
        <aside className="xl:col-span-4 p-6 space-y-6">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/50 mb-3">{c.signalsTitle}</p>
            <ul className="space-y-2">
              {signals.map(([k, v, tone]) => (
                <li key={k} className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3">
                  <span className="text-[14px] text-white/75">{k}</span>
                  <span className={`text-[14px] font-bold ${tone === 'ok' ? 'text-[#5FD39A]' : 'text-[#FFB55C]'}`}>{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/50 mb-3">{c.economics}</p>
            <ul className="space-y-2">
              {waterfall.map(([k, v, color]) => (
                <li key={k} className="grid grid-cols-[130px_1fr_44px] items-center gap-3 text-[13px]">
                  <span className="text-white/70">{k}</span>
                  <span className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden"><span className="cc-bar block h-full rounded-full" style={{ width: `${Math.abs(v)}%`, background: color }} /></span>
                  <span className="text-right font-bold text-white">{v}%</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-[13px] text-white/70"><ShieldCheck className="w-4 h-4 text-[#5FD39A] shrink-0" strokeWidth={1.75} aria-hidden="true" />{c.guard}<Clock3 className="w-4 h-4 ml-auto text-white/40" strokeWidth={1.75} aria-hidden="true" /></p>
        </aside>
      </div>
      <figcaption className="px-6 py-3 border-t border-white/10 text-[12px] text-white/60">{c.caption}</figcaption>
    </figure>
  );
}

export function OsTeaser() {
  const c = useT(COPY);
  const localize = useLocalize();
  return (
    <section id="platforma" className="py-24 md:py-32 bg-[#0B1930] text-white overflow-hidden" aria-labelledby="cc-os">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-8">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">CatyAI Commercial Intelligence OS</p>
            <h2 id="cc-os" className="cc-display text-[40px] md:text-[56px] lg:text-[64px] font-extrabold tracking-tight leading-[1.04] !text-white">{tightEnd(c.title)}</h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[17px] md:text-[18px] leading-relaxed text-white/70">{c.lead}</p>
          </div>
        </div>
        <Dashboard />
        <div className="cc-reveal mt-10 flex flex-wrap items-center gap-4">
          <a href={localize('/commercial-intelligence-os')} className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-7 py-4 text-[16px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.ctaOs} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          <a href={localize('/profit-intelligence')} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-[16px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.ctaProfit}</a>
        </div>
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <a href={localize('/catalog-intelligence')} className="font-semibold text-white/75 hover:text-white underline-offset-4 hover:underline">Catalog Intelligence →</a>
          <a href={localize('/traffic-intelligence')} className="font-semibold text-white/75 hover:text-white underline-offset-4 hover:underline">Traffic Intelligence →</a>
        </p>
      </div>
    </section>
  );
}
