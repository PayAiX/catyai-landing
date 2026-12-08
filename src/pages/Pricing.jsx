import { ArrowRight, Wrench, Repeat, Percent, Plus } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import { PlanGrid, Matrix } from './home-commerce/PricingV2';
import { EnterpriseBand, OptionalServices, Conditions } from './home-commerce/PricingExtras';
import { FAQ_GROUPS } from './home-commerce/faqData';
import Rich from './home-commerce/Rich';
import CostEstimator from './pricing/CostEstimator';
import { GRID_DATE, VAT_NOTE, COMMISSION, CONTRACT, MIN_SETUP, MAX_SETUP, fromPrice, eur } from '../data/commercialOffer';
import { AUDIT_URL } from '../data/links';

// /pricing — pagina comercială completă. Toate valorile vin din src/data/commercialOffer.js,
// aceeași sursă ca secțiunea Prețuri de pe homepage (grila oficială din 14.10.2026).

const URL = 'https://catyai.io/pricing';
const TITLE = `Prețuri CatyAI Commerce · ${fromPrice()} · grila ${GRID_DATE}`;
const DESCRIPTION = `Patru planuri după mărimea catalogului, setup o singură dată între ${eur(MIN_SETUP)} și ${eur(MAX_SETUP)}, comision de ${COMMISSION.label} din vânzările aduse. ${VAT_NOTE}. Enterprise peste 50.000 de produse.`;
const FAQ_IDS = ['costuri', 'publicitate', 'contract'];

const PARTS = [
  { icon: Wrench, title: 'Setup, o singură dată', text: `Între ${eur(MIN_SETUP)} și ${eur(MAX_SETUP)}, după plan. Acoperă auditul, corectarea catalogului și conectarea canalelor. Se plătește ${CONTRACT.setupDue}.` },
  { icon: Repeat, title: 'Abonament lunar', text: 'Depinde doar de mărimea catalogului. Include feedurile, raportul lunar și un număr de produse noi pe lună.' },
  { icon: Percent, title: `Comision ${COMMISSION.label}`, text: COMMISSION.text },
];

function Hero() {
  return (
    <header className="relative bg-[#071222] text-white overflow-hidden">
      <div className="pointer-events-none absolute -left-40 -top-48 w-[820px] h-[620px] rounded-full bg-[#FF7900]/[0.14] blur-[140px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1360px] px-5 md:px-8 pt-36 pb-20 md:pt-44 md:pb-28 grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-6">Prețuri</p>
          <h1 className="cc-display text-[44px] md:text-[64px] lg:text-[72px] font-extrabold tracking-tight leading-[1.02] !text-white">Tehnologie enterprise. Investiție transparentă.</h1>
          <p className="mt-7 max-w-2xl text-[18px] md:text-[20px] leading-relaxed text-white/70">Plătești după mărimea catalogului, nu după numărul de funcții. Fiecare plan include aceleași servicii de bază.</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Solicită analiza catalogului <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
            <a href="#estimare" className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 text-[17px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Calculează costul</a>
          </div>
        </div>
        <dl className="lg:col-span-4 rounded-[28px] bg-white/[0.04] border border-white/10 p-7 md:p-8 space-y-5">
          <div><dt className="text-[14px] text-white/55">Abonament</dt><dd className="cc-display text-[36px] font-extrabold tracking-tight">{fromPrice()}</dd></div>
          <div className="border-t border-white/10 pt-5"><dt className="text-[14px] text-white/55">Contract</dt><dd className="text-[17px] font-semibold">{CONTRACT.months} luni, reînnoire automată</dd></div>
          <div className="border-t border-white/10 pt-5"><dt className="text-[14px] text-white/55">Grila oficială</dt><dd className="text-[17px] font-semibold">{GRID_DATE} · fără TVA</dd></div>
        </dl>
      </div>
    </header>
  );
}

function HowItWorks() {
  return (
    <section aria-labelledby="cc-model" className="bg-white pt-24 md:pt-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <h2 id="cc-model" className="cc-reveal cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-[#0B1930] max-w-3xl">Trei componente. Nimic ascuns.</h2>
        <ol className="mt-12 grid md:grid-cols-3 gap-px rounded-[28px] overflow-hidden bg-[#E2E8F0] border border-[#E2E8F0]">
          {PARTS.map((part, i) => <Part key={part.title} part={part} i={i} />)}
        </ol>
      </div>
    </section>
  );
}

function Part({ part, i }) {
  const { icon: Icon, title, text } = part;
  return (
    <li className="cc-reveal bg-white p-8 md:p-10">
      <div className="flex items-center justify-between">
        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-[#0B1930] text-white"><Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /></span>
        <span className="cc-display text-[44px] font-extrabold text-[#E2E8F0] tabular-nums" aria-hidden="true">0{i + 1}</span>
      </div>
      <h3 className="mt-8 text-[21px] font-bold !text-[#0B1930]">{title}</h3>
      <p className="mt-3 text-[16px] leading-relaxed text-[#475569]">{text}</p>
    </li>
  );
}

function Plans() {
  return (
    <section id="planuri" aria-labelledby="cc-plans" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-14">
          <h2 id="cc-plans" className="lg:col-span-7 cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-[#0B1930]">Planuri după mărimea catalogului</h2>
          <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#475569]">Planurile diferă doar prin capacitate: numărul de produse, setup-ul, abonamentul și produsele noi incluse pe lună.</p>
        </div>
        <PlanGrid />
        <Matrix />
      </div>
    </section>
  );
}

function PricingFaq() {
  const groups = FAQ_GROUPS.filter((g) => FAQ_IDS.includes(g.id));
  return (
    <section aria-labelledby="cc-pfaq" className="bg-white py-24 md:py-28 border-t border-[#EEF2F6]">
      <div className="mx-auto max-w-[1100px] px-5 md:px-8">
        <h2 id="cc-pfaq" className="cc-display text-[34px] md:text-[44px] font-extrabold tracking-tight leading-tight !text-[#0B1930]">Întrebări despre costuri și contract</h2>
        <div className="mt-10 border-t border-[#E2E8F0]">
          {groups.flatMap((g) => g.items).map((f) => (
            <details key={f.q} className="cc-faq-item group border-b border-[#E2E8F0]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[19px] md:text-[20px] font-bold leading-snug text-[#0B1930] rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7900] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid place-items-center w-10 h-10 shrink-0 rounded-full border border-[#E2E8F0] transition-[transform,background-color,border-color] duration-300 group-open:rotate-45 group-open:bg-[#0B1930] group-open:border-[#0B1930] group-open:text-white"><Plus className="w-5 h-5" aria-hidden="true" /></span>
              </summary>
              <p className="cc-faq-body pb-7 pr-16 text-[17px] leading-relaxed text-[#475569]"><Rich text={f.a} /></p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-[16px] text-[#475569]">Toate întrebările sunt în <a href="/#intrebari" className="font-semibold text-[#0B1930] underline decoration-[#FF7900] underline-offset-4">secțiunea de întrebări frecvente</a>.</p>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section aria-labelledby="cc-pcta" className="bg-[#071222] text-white">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-12 gap-8 items-center">
        <h2 id="cc-pcta" className="lg:col-span-8 cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-white">Începem cu analiza gratuită a catalogului. Apoi stabilim planul potrivit.</h2>
        <div className="lg:col-span-4 lg:text-right">
          <a href={AUDIT_URL} className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Solicită analiza <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

export default function Pricing() {
  return (
    <CommerceShell url={URL} title={TITLE} description={DESCRIPTION}>
      <Hero />
      <HowItWorks />
      <Plans />
      <CostEstimator />
      <EnterpriseBand />
      <div className="bg-white py-24 md:py-28">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-20">
          <OptionalServices />
          <Conditions />
        </div>
      </div>
      <PricingFaq />
      <ClosingCta />
    </CommerceShell>
  );
}
