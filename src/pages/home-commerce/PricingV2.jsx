import { ArrowRight, Check, Minus } from 'lucide-react';
import { PLANS, ALWAYS, GRID_DATE, COMMISSION } from '../../data/commercialOffer';
import { EnterpriseBand, OptionalServices, Conditions } from './PricingExtras';
import { AUDIT_URL } from '../../data/links';

// Secțiunea Prețuri: patru planuri, matricea de comparație (doar diferențele din grila aprobată),
// Enterprise, opționale și condiții comerciale. Toate valorile vin din src/data/commercialOffer.js.

const MAX_CAP = PLANS[PLANS.length - 1].catalogMax;
const CTA = AUDIT_URL;

// Bară de capacitate pe scară logaritmică: arată vizual diferența reală dintre planuri (mărimea catalogului).
function Capacity({ cap }) {
  const pct = Math.max(8, Math.round((Math.log10(cap) / Math.log10(MAX_CAP)) * 100));
  return (
    <div aria-hidden="true" className="mt-5">
      <div className="h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden"><div className="h-full rounded-full bg-[#0B1930]" style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

function Plan({ p }) {
  return (
    <article className="cc-reveal group flex flex-col rounded-[28px] bg-white border border-[#E2E8F0] p-7 md:p-8 transition-[box-shadow,border-color] hover:border-[#0B1930]/25 hover:shadow-[0_40px_80px_-50px_rgba(11,25,48,0.55)]">
      <h3 className="cc-display text-[26px] font-extrabold tracking-tight !text-[#0B1930]">{p.name}</h3>
      <p className="mt-1 text-[16px] text-[#475569]">{p.size}</p>
      <Capacity cap={p.catalogMax} />
      <p className="mt-8 flex items-baseline gap-1.5">
        <span className="cc-display text-[44px] md:text-[48px] font-extrabold tracking-tight leading-none text-[#0B1930]">{p.monthlyLabel}</span>
        <span className="text-[16px] font-semibold text-[#64748B]">/ lună</span>
      </p>
      <p className="mt-3 text-[16px] text-[#334155]"><span className="font-bold text-[#0B1930]">{p.setupLabel}</span> setup, o singură dată</p>
      <div className="mt-6 rounded-2xl bg-[#F5F7FA] px-4 py-3.5">
        <p className="text-[15px] text-[#334155]"><span className="font-bold text-[#0B1930]">{p.includedLabel} produse noi</span> incluse pe lună</p>
      </div>
      <p className="mt-5 text-[15px] text-[#475569]">+ {COMMISSION.label} din vânzările aduse de canalele administrate de noi</p>
      <a href={CTA} className="mt-auto pt-8">
        <span className="flex items-center justify-center gap-2 rounded-full border-2 border-[#0B1930] py-3.5 text-[15.5px] font-bold text-[#0B1930] transition-colors group-hover:bg-[#0B1930] group-hover:text-white">Solicită analiza <ArrowRight className="w-4 h-4" aria-hidden="true" /></span>
      </a>
    </article>
  );
}

const MATRIX = [
  { label: 'Mărimea catalogului', values: PLANS.map((p) => p.sizeShort) },
  { label: 'Abonament lunar', values: PLANS.map((p) => p.monthlyLabel) },
  { label: 'Setup, o singură dată', values: PLANS.map((p) => p.setupLabel) },
  { label: 'Produse noi incluse pe lună', values: PLANS.map((p) => p.includedLabel) },
  ...ALWAYS.map((a) => ({ label: a, values: Array(PLANS.length).fill(true) })),
  { label: 'Comision din vânzările aduse', values: Array(PLANS.length).fill(COMMISSION.label) },
  { label: 'eMAG, Trendyol, facturare automată', values: Array(PLANS.length).fill('Opțional') },
];

function Cell({ v }) {
  if (v === true) return <><Check className="w-5 h-5 text-[#157347] mx-auto" strokeWidth={2.25} aria-hidden="true" /><span className="sr-only">Inclus</span></>;
  if (v === false) return <><Minus className="w-5 h-5 text-[#94A3B8] mx-auto" aria-hidden="true" /><span className="sr-only">Nu</span></>;
  return v;
}

export function Matrix() {
  const cols = PLANS.map((p) => p.name);
  return (
    <div className="cc-reveal mt-20">
      <h3 className="cc-display text-[28px] md:text-[36px] font-extrabold tracking-tight !text-[#0B1930]">Compară planurile</h3>
      <p className="mt-3 text-[17px] text-[#475569] max-w-3xl">Planurile diferă prin mărimea catalogului, setup, abonament și produsele noi incluse. Restul serviciului este același. Pentru peste 50.000 de produse, vezi Enterprise.</p>
      <div className="relative mt-8 overflow-x-auto rounded-[24px] border border-[#E2E8F0]">
        <table className="w-full min-w-[720px] text-left">
          <caption className="sr-only">Comparația planurilor CatyAI</caption>
          <thead>
            <tr className="bg-[#F5F7FA]">
              <th scope="col" className="sticky left-0 bg-[#F5F7FA] px-6 py-5 text-[14px] font-bold uppercase tracking-[0.08em] text-[#64748B] w-[30%]">Ce primești</th>
              {cols.map((c) => <th key={c} scope="col" className="px-4 py-5 text-center text-[17px] font-extrabold text-[#0B1930]">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {MATRIX.map((r) => (
              <tr key={r.label} className="border-t border-[#E2E8F0]">
                <th scope="row" className="sticky left-0 bg-white px-6 py-4 text-[16px] font-semibold text-[#0B1930]">{r.label}</th>
                {r.values.map((v, i) => <td key={i} className="px-4 py-4 text-center text-[15.5px] text-[#334155]"><Cell v={v} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function PlanGrid() {
  return (
    <>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {PLANS.map((p) => <Plan key={p.name} p={p} />)}
      </div>
      <div className="cc-reveal mt-6 rounded-[24px] bg-[#F5F7FA] p-6 md:p-7 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
        <p className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#64748B] shrink-0">Inclus în fiecare plan</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {ALWAYS.map((a) => <li key={a} className="flex items-center gap-2 text-[16px] font-semibold text-[#0B1930]"><Check className="w-5 h-5 text-[#157347]" strokeWidth={2.25} aria-hidden="true" />{a}</li>)}
        </ul>
      </div>
    </>
  );
}

export function Pricing() {
  return (
    <section id="preturi" aria-labelledby="cc-pricing">
      <div className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8">
          <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">Prețuri</p>
              <h2 id="cc-pricing" className="cc-display text-[40px] md:text-[56px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">Tehnologie enterprise. Investiție transparentă.</h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] md:text-[18px] leading-relaxed text-[#475569]">O infrastructură comercială inteligentă, adaptată dimensiunii și ambițiilor magazinului tău.</p>
              <p className="mt-3 text-[15px] text-[#64748B]">Prețuri fără TVA · grila oficială din {GRID_DATE}</p>
            </div>
          </div>
          <PlanGrid />
          <Matrix />
        </div>
      </div>
      <EnterpriseBand />
      <div className="bg-white py-24 md:py-28">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-20">
          <OptionalServices />
          <Conditions />
        </div>
      </div>
    </section>
  );
}
