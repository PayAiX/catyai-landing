import { ArrowRight, ArrowDown, Fingerprint, Search, TrendingUp, Coins, Crosshair, ShieldCheck, Workflow } from 'lucide-react';
import { AUDIT_URL } from '../../data/links';

// Hero: vizualul arhitecturii reale (specificația aprobată, secțiunea 4):
// produs → economie; produs + cumpărători + cerere + economie → decizie → GUARD → execuție;
// rezultatul măsurat se întoarce în inteligență (bucla punctată).

const W = 600;
const H = 480;
const NODES = [
  { id: 'product', x: 96, y: 86, icon: Fingerprint, name: 'Product Intelligence', sub: 'identitate · catalog' },
  { id: 'buyer', x: 96, y: 222, icon: Search, name: 'Buyer Intelligence', sub: 'intenție de căutare' },
  { id: 'demand', x: 96, y: 358, icon: TrendingUp, name: 'Demand Intelligence', sub: 'cerere · tendințe' },
  { id: 'profit', x: 318, y: 86, icon: Coins, name: 'Profit Intelligence', sub: 'contribuție economică', accent: true },
  { id: 'decision', x: 318, y: 262, icon: Crosshair, name: 'Commercial Decision', sub: 'unde se investește' },
  { id: 'guard', x: 510, y: 262, icon: ShieldCheck, name: 'GUARD', sub: 'limite autorizate', accent: true },
  { id: 'exec', x: 510, y: 412, icon: Workflow, name: 'Execuție', sub: 'jurnalizată · verificată', small: true },
];

// Coordonate în viewBox; muchiile urmează fluxul descris în specificație.
const EDGES = [
  'M168 86 H246',
  'M318 120 V228',
  'M168 222 C230 222 230 262 246 262',
  'M168 358 C230 358 230 262 246 262',
  'M390 262 H446',
  'M510 296 V378',
];
const FEEDBACK = 'M510 448 V466 H12 V86 H22';

function Node({ n }) {
  const Icon = n.icon;
  return (
    <div
      className={`ci-node absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border backdrop-blur-sm px-3 py-2.5 md:px-3.5 md:py-3 ${n.small ? 'w-[118px] md:w-[136px]' : 'w-[128px] md:w-[150px]'} ${n.accent ? 'border-[#FF7900]/50 bg-[#FF7900]/[0.08] shadow-[0_0_40px_-12px_rgba(255,121,0,0.55)]' : 'border-white/12 bg-[#0B1930]/85'}`}
      style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}
    >
      <span className="flex items-center gap-2">
        <Icon className={`w-4 h-4 shrink-0 ${n.accent ? 'text-[#FF7900]' : 'text-white/70'}`} strokeWidth={1.75} aria-hidden="true" />
        <span className="text-[11px] md:text-[12.5px] font-bold leading-tight text-white">{n.name}</span>
      </span>
      <span className="mt-1 hidden sm:block text-[10px] md:text-[11px] leading-tight text-white/45">{n.sub}</span>
    </div>
  );
}

function ArchitectureVisual() {
  return (
    <figure className="relative w-full max-w-[640px] mx-auto" aria-labelledby="ci-hero-fig">
      <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <marker id="ci-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#FF7900" /></marker>
          </defs>
          {EDGES.map((d) => <path key={d} d={d} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />)}
          {EDGES.map((d) => <path key={`f-${d}`} d={d} fill="none" stroke="#FF7900" strokeWidth="1.5" className="ci-flow" markerEnd="url(#ci-arrow)" />)}
          <path d={FEEDBACK} fill="none" stroke="rgba(148,163,184,0.55)" strokeWidth="1.25" className="ci-flow-slow" />
          <text x="40" y="456" fill="rgba(148,163,184,0.8)" fontSize="11" fontFamily="Inter, sans-serif" letterSpacing="1.5">MĂSURARE → URMĂTOAREA EVALUARE</text>
        </svg>
        {NODES.map((n) => <Node key={n.id} n={n} />)}
      </div>
      <figcaption id="ci-hero-fig" className="mt-4 text-[12.5px] text-white/40 text-center">Arhitectura circuitului comercial CatyAI. Schemă conceptuală, nu captură din producție.</figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-[#071222] text-white">
      <div className="ci-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute right-[-10%] top-[-20%] w-[760px] h-[760px] rounded-full bg-[#FF7900]/[0.10] blur-[160px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1360px] px-5 md:px-8 pt-32 pb-20 md:pt-40 md:pb-28 grid lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-10 items-center">
        <div>
          <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-6">CatyAI Commercial Intelligence OS</p>
          <h1 id="os-hero" className="cc-display text-[42px] md:text-[64px] xl:text-[72px] font-extrabold tracking-tight leading-[1.02] !text-white">Transformăm complexitatea comerțului în avantaj competitiv.</h1>
          <p className="mt-7 max-w-xl text-[18px] md:text-[19px] leading-relaxed text-white/65">Un singur sistem leagă produsele, cumpărătorii, cererea și economia reală a fiecărei comenzi. Deciziile sunt explicabile, autorizate și verificate înainte să ajungă în canale.</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#071222] hover:bg-[#FF8D26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Solicită o analiză comercială <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
            <a href="#arhitectura" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-[17px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Explorează arhitectura tehnologică <ArrowDown className="w-5 h-5" aria-hidden="true" /></a>
          </div>
        </div>
        <ArchitectureVisual />
      </div>
    </header>
  );
}
