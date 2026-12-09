import { Boxes, Calculator, Megaphone, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { ENGINE_GROUPS, SCENARIO as S, JOURNEY_PRODUCT as J } from './data';
import { Kicker } from './ui';
import { WRAP, dec, lei2 } from './format';

// Motoarele CatyAI în patru componente. Fiecare are un fragment de interfață care arată ce
// analizează; valorile din fragmente sunt cele ale scenariului demonstrativ.

const ICONS = { product: Boxes, economics: Calculator, advertising: Megaphone, decision: ShieldCheck };

function Signal({ k, v, tone = 'text-[#0B1930]' }) {
  return <li className="flex items-center justify-between gap-3 py-1.5"><span className="font-mono text-[12px] text-[#64748B]">{k}</span><span className={`font-mono text-[12.5px] font-bold ${tone}`}>{v}</span></li>;
}

function ProductFragment() {
  const p = PRODUCTS[J.id];
  return (
    <div className="flex gap-4">
      <span className="w-[72px] h-[72px] shrink-0 rounded-xl bg-[#F8FAFC] grid place-items-center p-1.5"><img src={p.img} srcSet={p.srcSet} sizes="72px" alt="" width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" /></span>
      <ul className="min-w-0 flex-1 divide-y divide-[#F1F5F9]">
        <Signal k="intent" v="HIGH" tone="text-[#047857]" />
        <Signal k="price" v="COMPARABLE" />
        <Signal k="stock" v="IN_STOCK" />
      </ul>
    </div>
  );
}

// Statusurile de cost = COST_STATUS din profit-engine.js, plus lipsa costului.
const BASES = [['VERIFIED', 'Verificat', 'bg-[#10B981]'], ['MERCHANT_DECLARED', 'Declarat', 'bg-[#60A5FA]'], ['ESTIMATED', 'Estimat', 'bg-[#F59E0B]'], ['UNKNOWN', 'Necunoscut', 'bg-[#CBD5E1]']];

function EconomicsFragment() {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {BASES.map(([code, label, dot]) => (
        <li key={code} className="flex items-center gap-2 rounded-lg bg-[#F8FAFC] px-3 py-2">
          <span className={`w-2 h-2 rounded-full ${dot}`} aria-hidden="true" />
          <span className="text-[13px] font-semibold text-[#0B1930]">{label}</span>
          <span className="ml-auto hidden sm:inline truncate font-mono text-[10px] text-[#94A3B8]">{code}</span>
        </li>
      ))}
    </ul>
  );
}

function AdvertisingFragment() {
  const scale = 6;
  return (
    <div>
      <div className="relative h-3 rounded-full bg-[#F1F5F9]" aria-hidden="true">
        <span className="absolute inset-y-0 left-0 rounded-full bg-[#0B1930]" style={{ width: `${(S.roas / scale) * 100}%` }} />
        <span className="absolute -inset-y-1.5 w-0.5 bg-[#FF7900]" style={{ left: `${(S.breakEvenRoas / scale) * 100}%` }} />
      </div>
      <p className="mt-3 flex justify-between text-[13px]"><span className="text-[#475569]">ROAS <strong className="tabular-nums text-[#0B1930]">{dec(S.roas)}</strong></span><span className="text-[#C2410C]">Prag <strong className="tabular-nums">{dec(S.breakEvenRoas)}</strong></span></p>
      <p className="mt-2 text-[12.5px] text-[#64748B]">Transmiterea valorii economice a comenzilor către Google Ads este în dezvoltare și validare.</p>
    </div>
  );
}

function DecisionFragment() {
  return (
    <ul className="divide-y divide-[#F1F5F9] text-[13px]">
      <li className="flex justify-between gap-3 py-1.5"><span className="text-[#64748B]">Propunere</span><span className="font-semibold text-[#0B1930] text-right">Buget pe {PRODUCTS[J.id].brand}, plafon {lei2(J.adsPerOrder)} / comandă</span></li>
      <li className="flex justify-between gap-3 py-1.5"><span className="text-[#64748B]">GUARD</span><span className="font-bold text-[#047857]">Limite respectate</span></li>
      <li className="flex justify-between gap-3 py-1.5"><span className="text-[#64748B]">Aprobare</span><span className="font-bold text-[#B45309]">Așteaptă aprobarea</span></li>
    </ul>
  );
}

const FRAGMENTS = { product: ProductFragment, economics: EconomicsFragment, advertising: AdvertisingFragment, decision: DecisionFragment };
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

export default function Engines() {
  return (
    <section aria-labelledby="pi-engines" className="bg-[#0B1930] text-white py-20 md:py-28">
      <div className={WRAP}>
        <div className="max-w-3xl mb-12">
          <Kicker dark>Commercial Intelligence Engines</Kicker>
          <h2 id="pi-engines" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] !text-white">Patru componente. O singură logică economică.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-white/65">Motoarele CatyAI lucrează pe aceleași date: produsul, costul lui, cererea, publicitatea și decizia. Fiecare componentă știe ce a calculat cealaltă.</p>
        </div>
        <ul className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 gap-5">
          {ENGINE_GROUPS.map((g, i) => {
            const Icon = ICONS[g.id];
            const Fragment = FRAGMENTS[g.id];
            return (
              <li key={g.id} className={`${SPANS[i]} rounded-[22px] bg-[#12264A] ring-1 ring-white/10 p-6 md:p-8 flex flex-col`}>
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#FF7900]/15 text-[#FF7900]"><Icon className="w-5 h-5" aria-hidden="true" /></span>
                  <h3 className="text-[20px] font-extrabold tracking-tight !text-white">{g.title}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Motoare">
                  {g.engines.map((e) => <li key={e} className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[11.5px] text-white/80">{e}</li>)}
                </ul>
                <dl className="mt-5 space-y-3 text-[15px] leading-relaxed">
                  <div><dt className="text-[12px] font-bold uppercase tracking-wide text-white/45">Analizează</dt><dd className="text-white/80">{g.analyzes}</dd></div>
                  <div><dt className="text-[12px] font-bold uppercase tracking-wide text-white/45">Valoare comercială</dt><dd className="text-white">{g.value}</dd></div>
                </dl>
                <div className="mt-6 lg:mt-auto lg:pt-6"><div className="rounded-2xl bg-white p-4"><Fragment /></div></div>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-[13px] text-white/45">Fragmentele de interfață folosesc valorile scenariului demonstrativ.</p>
      </div>
    </section>
  );
}
