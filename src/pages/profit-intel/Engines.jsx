import { Boxes, Calculator, Megaphone, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { useLocale } from '../../i18n';
import { SCENARIO as S, JOURNEY_PRODUCT as J } from './data';
import { piData } from './dataLocale';
import { Kicker } from './ui';
import { WRAP, dec, moneyFor } from './format';
import { tightEnd } from '../intel-shared/tightEnd';

// Ce rezolvă CatyAI, în patru arii. Fiecare are un fragment de interfață ilustrativ;
// valorile din fragmente sunt cele ale scenariului demonstrativ.

const ICONS = { product: Boxes, economics: Calculator, advertising: Megaphone, decision: ShieldCheck };

function Signal({ k, v, tone = 'text-[#0B1930]' }) {
  return <li className="flex items-center justify-between gap-3 py-1.5"><span className="font-mono text-[12px] text-[#4E5A6D]">{k}</span><span className={`font-mono text-[12.5px] font-bold ${tone}`}>{v}</span></li>;
}

function ProductFragment({ c }) {
  const p = PRODUCTS[J.id];
  return (
    <div className="flex gap-4">
      <span className="w-[72px] h-[72px] shrink-0 rounded-xl bg-[#F8FAFC] grid place-items-center p-1.5"><img src={p.img} srcSet={p.srcSet} sizes="72px" alt="" width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" /></span>
      <ul className="min-w-0 flex-1 divide-y divide-[#F1F5F9]">
        {c.signals.map(([k, v], i) => <Signal key={k} k={k} v={v} tone={i === 0 ? 'text-[#047857]' : undefined} />)}
      </ul>
    </div>
  );
}

// Cum e marcat fiecare cost (etichete publice).
const BASE_DOTS = ['bg-[#10B981]', 'bg-[#60A5FA]', 'bg-[#F59E0B]', 'bg-[#CBD5E1]'];

function EconomicsFragment({ c }) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {c.bases.map((label, i) => [label, BASE_DOTS[i]]).map(([label, dot]) => (
        <li key={label} className="flex items-center gap-2 rounded-lg bg-[#F8FAFC] px-3 py-2">
          <span className={`w-2 h-2 rounded-full ${dot}`} aria-hidden="true" />
          <span className="text-[13px] font-semibold text-[#0B1930]">{label}</span>
        </li>
      ))}
    </ul>
  );
}

function AdvertisingFragment({ c }) {
  const scale = 6;
  return (
    <div>
      <div className="relative h-3 rounded-full bg-[#F1F5F9]" aria-hidden="true">
        <span className="absolute inset-y-0 left-0 rounded-full bg-[#0B1930]" style={{ width: `${(S.roas / scale) * 100}%` }} />
        <span className="absolute -inset-y-1.5 w-0.5 bg-[#FF7900]" style={{ left: `${(S.breakEvenRoas / scale) * 100}%` }} />
      </div>
      <p className="mt-3 flex justify-between text-[13px]"><span className="text-[#475569]">ROAS <strong className="tabular-nums text-[#0B1930]">{dec(S.roas)}</strong></span><span className="text-[#C2410C]">{c.threshold} <strong className="tabular-nums">{dec(S.breakEvenRoas)}</strong></span></p>
      <p className="mt-2 text-[12.5px] text-[#4E5A6D]">{c.adsNote}</p>
    </div>
  );
}

function DecisionFragment({ c, lei2 }) {
  return (
    <ul className="divide-y divide-[#F1F5F9] text-[13px]">
      <li className="flex justify-between gap-3 py-1.5"><span className="text-[#4E5A6D]">{c.proposal}</span><span className="font-semibold text-[#0B1930] text-right">{c.proposalText(PRODUCTS[J.id].brand, lei2(J.adsPerOrder))}</span></li>
      <li className="flex justify-between gap-3 py-1.5"><span className="text-[#4E5A6D]">{c.protection}</span><span className="font-bold text-[#047857]">{c.withinLimits}</span></li>
      <li className="flex justify-between gap-3 py-1.5"><span className="text-[#4E5A6D]">{c.approval}</span><span className="font-bold text-[#B45309]">{c.pending}</span></li>
    </ul>
  );
}

const FRAGMENTS = { product: ProductFragment, economics: EconomicsFragment, advertising: AdvertisingFragment, decision: DecisionFragment };
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

const COPY = {
  ro: {
    signals: [['Cerere', 'Ridicată'], ['Preț', 'Comparabil'], ['Stoc', 'În stoc']],
    bases: ['Verificat', 'Declarat', 'Estimat', 'Necunoscut'],
    threshold: 'Prag',
    adsNote: 'Transmiterea valorii economice a comenzilor către Google Ads este în dezvoltare și validare.',
    proposal: 'Propunere', proposalText: (brand, cap) => `Buget pe ${brand}, plafon ${cap} / comandă`,
    protection: 'Protecția bugetului', withinLimits: 'Limite respectate', approval: 'Aprobare', pending: 'Așteaptă aprobarea',
    kicker: 'Ce rezolvă CatyAI', title: 'Patru întrebări comerciale. Un singur răspuns economic.',
    text: 'Produsul, costul lui, cererea, publicitatea și decizia sunt privite împreună, pe aceleași cifre. Nu mai compari rapoarte care se contrazic.',
    analyzes: 'Analizează', value: 'Valoare comercială',
    footnote: 'Fragmentele de interfață folosesc valorile scenariului demonstrativ.',
  },
  en: {
    signals: [['Demand', 'High'], ['Price', 'Comparable'], ['Stock', 'In stock']],
    bases: ['Verified', 'Declared', 'Estimated', 'Unknown'],
    threshold: 'Break-even',
    adsNote: 'Passing the economic value of orders to Google Ads is in development and validation.',
    proposal: 'Proposal', proposalText: (brand, cap) => `Budget on ${brand}, capped at ${cap} / order`,
    protection: 'Budget protection', withinLimits: 'Within limits', approval: 'Approval', pending: 'Awaiting approval',
    kicker: 'What CatyAI solves', title: 'Four commercial questions. One economic answer.',
    text: 'The product, its cost, demand, advertising and the decision are viewed together, on the same figures. No more comparing reports that contradict each other.',
    analyzes: 'Analyzes', value: 'Commercial value',
    footnote: 'Interface fragments use the demo scenario values.',
  },
};

export default function Engines() {
  const locale = useLocale();
  const c = COPY[locale];
  const { CAPABILITIES } = piData(locale);
  const { lei2 } = moneyFor(locale);
  return (
    <section aria-labelledby="pi-engines" className="bg-[#0B1930] text-white py-20 md:py-28">
      <div className={WRAP}>
        <div className="max-w-3xl mb-12">
          <Kicker dark>{c.kicker}</Kicker>
          <h2 id="pi-engines" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] !text-white">{tightEnd(c.title)}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-white/65">{c.text}</p>
        </div>
        <ul className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 gap-5">
          {CAPABILITIES.map((g, i) => {
            const Icon = ICONS[g.id];
            const Fragment = FRAGMENTS[g.id];
            return (
              <li key={g.id} className={`${SPANS[i]} rounded-[22px] bg-[#12264A] ring-1 ring-white/10 p-6 md:p-8 flex flex-col`}>
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#FF7900]/15 text-[#FF7900]"><Icon className="w-5 h-5" aria-hidden="true" /></span>
                  <h3 className="text-[20px] font-extrabold tracking-tight !text-white">{g.title}</h3>
                </div>
                <dl className="mt-5 space-y-3 text-[15px] leading-relaxed">
                  <div><dt className="text-[12px] font-bold uppercase tracking-wide text-white/60">{c.analyzes}</dt><dd className="text-white/80">{g.analyzes}</dd></div>
                  <div><dt className="text-[12px] font-bold uppercase tracking-wide text-white/60">{c.value}</dt><dd className="text-white">{g.value}</dd></div>
                </dl>
                <div className="mt-6 lg:mt-auto lg:pt-6"><div className="rounded-2xl bg-white p-4"><Fragment c={c} lei2={lei2} /></div></div>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-[13px] text-white/60">{c.footnote}</p>
      </div>
    </section>
  );
}
