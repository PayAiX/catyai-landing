import { ArrowRight, Check } from 'lucide-react';
import { PLANS, ALWAYS, GRID_DATE, COMMISSION, OPTIONS } from '../../data/commercialOffer';
import { EnterpriseBand, OptionalServices, Conditions } from './PricingExtras';
import { AUDIT_URL } from '../../data/links';

// Secțiunea Prețuri: patru planuri, matricea de comparație (doar diferențele din grila aprobată),
// Enterprise, opționale și condiții comerciale. Toate valorile vin din src/data/commercialOffer.js.

const CTA = AUDIT_URL;
const FEATURED = 'growth'; // evidențiere vizuală, fără etichetă de tip „cel mai popular”

function Plan({ p }) {
  const dark = p.id === FEATURED;
  const ink = dark ? 'text-white' : 'text-[#0B1930]';
  const soft = dark ? 'text-white/70' : 'text-[#475569]';
  return (
    <article className={`cc-reveal relative flex flex-col rounded-[24px] p-7 md:p-8 ${dark ? 'bg-[#0B1930]' : 'bg-white ring-1 ring-[#E2E8F0] hover:ring-[#0B1930]/30'} transition-[box-shadow]`}>
      {dark && <span aria-hidden="true" className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-[#FF7900]" />}
      <h3 className={`cc-display text-[24px] font-extrabold tracking-tight ${dark ? '!text-white' : '!text-[#0B1930]'}`}>{p.name}</h3>
      <p className={`mt-1 text-[15.5px] ${soft}`}>{p.size}</p>
      <p className="mt-8 flex items-baseline gap-1.5">
        <span className={`cc-display text-[42px] md:text-[44px] font-extrabold tracking-tight leading-none tabular-nums ${ink}`}>{p.monthlyLabel}</span>
        <span className={`text-[15px] font-semibold ${dark ? 'text-white/60' : 'text-[#64748B]'}`}>/ lună</span>
      </p>
      <dl className={`mt-6 divide-y ${dark ? 'divide-white/10 border-white/10' : 'divide-[#EEF2F7] border-[#EEF2F7]'} border-y text-[15px]`}>
        <div className="flex justify-between gap-4 py-3"><dt className={soft}>Setup, o singură dată</dt><dd className={`font-bold tabular-nums ${ink}`}>{p.setupLabel}</dd></div>
        <div className="flex justify-between gap-4 py-3"><dt className={soft}>Produse noi incluse / lună</dt><dd className={`font-bold tabular-nums ${ink}`}>{p.includedLabel}</dd></div>
        <div className="flex justify-between gap-4 py-3"><dt className={soft}>Comision din vânzările aduse</dt><dd className={`font-bold ${ink}`}>{COMMISSION.label}</dd></div>
      </dl>
      <a href={CTA} className={`mt-auto pt-8 group/cta focus-visible:outline-none`}>
        <span className={`flex items-center justify-center gap-2 rounded-full py-3.5 text-[15.5px] font-bold transition-colors group-focus-visible/cta:outline group-focus-visible/cta:outline-2 group-focus-visible/cta:outline-offset-4 group-focus-visible/cta:outline-[#FF7900] ${dark ? 'bg-[#FF7900] text-[#0B1930] hover:bg-[#FF8F2B]' : 'ring-1 ring-inset ring-[#0B1930] text-[#0B1930] hover:bg-[#0B1930] hover:text-white'}`}>Solicită analiza <ArrowRight className="w-4 h-4" aria-hidden="true" /></span>
      </a>
    </article>
  );
}

// Tabelul comparativ, grupat. Rândurile identice între planuri rămân identice (fără diferențe inventate).
const all = (v) => Array(PLANS.length).fill(v);
const opt = (id) => OPTIONS.find((o) => o.id === id);
const optLabel = (o) => `Opțional · ${o.priceLabel} ${o.unit}${o.setupLabel ? ` + ${o.setupLabel}` : ''}`;

const GROUPS = [
  {
    title: 'Catalog și implementare',
    rows: [
      { label: 'Mărimea catalogului', values: PLANS.map((p) => p.sizeShort) },
      { label: 'Setup, o singură dată', values: PLANS.map((p) => p.setupLabel) },
      { label: ALWAYS[0], values: all(true) },
      { label: 'Produse noi incluse pe lună', values: PLANS.map((p) => p.includedLabel) },
    ],
  },
  {
    title: 'Distribuție comercială',
    rows: [
      { label: ALWAYS[1], values: all(true) },
      { label: ALWAYS[2], values: all(true) },
      { label: 'Comision din vânzările aduse de canalele administrate', values: all(COMMISSION.label) },
    ],
  },
  {
    title: 'Inteligență comercială',
    rows: [
      { label: 'Capabilitățile Commercial Intelligence OS (cerere, publicitate, profit, decizie)', values: all('Discutate separat') },
    ],
  },
  {
    title: 'Monitorizare și raportare',
    rows: [{ label: ALWAYS[3], values: all(true) }],
  },
  {
    title: 'Servicii suplimentare',
    rows: [
      { label: opt('emag').name, values: all(optLabel(opt('emag'))) },
      { label: opt('trendyol').name, values: all(optLabel(opt('trendyol'))) },
      { label: `${opt('invoicing').name} (${opt('invoicing').brand})`, values: all(optLabel(opt('invoicing'))) },
      { label: opt('extra-products').name, values: all(`${opt('extra-products').priceLabel} ${opt('extra-products').unit}`) },
    ],
  },
];

function Cell({ v }) {
  if (v === true) return <><Check className="w-5 h-5 text-[#157347] mx-auto" strokeWidth={2.25} aria-hidden="true" /><span className="sr-only">Inclus</span></>;
  return v;
}

export function Matrix() {
  return (
    <div className="cc-reveal mt-20">
      <h3 className="cc-display text-[28px] md:text-[36px] font-extrabold tracking-tight !text-[#0B1930]">Compară planurile</h3>
      <p className="mt-3 text-[17px] text-[#475569] max-w-3xl">Planurile diferă prin mărimea catalogului, setup, abonament și produsele noi incluse. Restul serviciului este același în toate planurile.</p>
      <div className="relative mt-8 overflow-x-auto rounded-[24px] ring-1 ring-[#E2E8F0]">
        <table className="w-full min-w-[820px] text-left">
          <caption className="sr-only">Comparația planurilor CatyAI</caption>
          <thead>
            <tr className="bg-[#0B1930]">
              <th scope="col" className="sticky left-0 z-10 bg-[#0B1930] px-6 py-5 text-[13px] font-bold uppercase tracking-[0.12em] text-white/60 w-[32%]">Plan</th>
              {PLANS.map((p) => (
                <th key={p.id} scope="col" className="px-4 py-5 text-center">
                  <span className="block text-[17px] font-extrabold text-white">{p.name}</span>
                  <span className="block text-[14px] font-semibold text-white/65 tabular-nums">{p.monthlyLabel} / lună</span>
                </th>
              ))}
            </tr>
          </thead>
          {GROUPS.map((g) => (
            <tbody key={g.title}>
              <tr className="bg-[#F5F7FA]">
                <th scope="colgroup" colSpan={PLANS.length + 1} className="sticky left-0 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-[#475569]">{g.title}</th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label} className="border-t border-[#EEF2F7]">
                  <th scope="row" className="sticky left-0 z-10 bg-white px-6 py-4 text-[15.5px] font-semibold text-[#0B1930]">{r.label}</th>
                  {r.values.map((v, i) => <td key={i} className={`px-4 py-4 text-center text-[14.5px] ${PLANS[i].id === FEATURED ? 'bg-[#F8FAFC]' : ''} text-[#334155]`}><Cell v={v} /></td>)}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-4 text-[14px] text-[#64748B]">Pentru peste 50.000 de produse, vezi Enterprise. Prețuri fără TVA.</p>
    </div>
  );
}

export function PlanGrid() {
  return (
    <>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
        {PLANS.map((p) => <Plan key={p.id} p={p} />)}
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
