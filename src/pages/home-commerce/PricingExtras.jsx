import { ArrowRight, Percent, Wrench, Wallet, Receipt, CalendarClock, Building2 } from 'lucide-react';
import { ENTERPRISE, OPTIONS, CONDITIONS, GRID_DATE } from '../../data/commercialOffer';

// Enterprise (bandă Deep Navy, full-width), servicii opționale și condiții comerciale.
// Numele platformelor apar ca text: logo-urile oficiale se adaugă doar cu acordul titularilor.

const CONDITION_ICONS = { commission: Percent, setup: Wrench, ads: Wallet, vat: Receipt, term: CalendarClock };

export function EnterpriseBand() {
  return (
    <div className="relative bg-[#071222] text-white overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 w-[720px] h-[720px] rounded-full bg-[#FF7900]/[0.14] blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1360px] px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-12 gap-12 items-center">
        <div className="cc-reveal lg:col-span-7">
          <p className="flex items-center gap-2 text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5"><Building2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />{ENTERPRISE.name}</p>
          <h3 className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-white">Pentru cataloage extinse și operațiuni comerciale complexe.</h3>
          <p className="mt-6 text-[17px] md:text-[18px] leading-relaxed text-white/70 max-w-2xl">Peste 50.000 de produse. Setup-ul, abonamentul și numărul de produse incluse se stabilesc într-o ofertă personalizată, după analiza catalogului.</p>
          <a href="mailto:contact@catyai.io?subject=CatyAI%20Enterprise" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-7 py-4 text-[16px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Discută cu echipa CatyAI <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
        </div>
        <div className="cc-reveal lg:col-span-5 rounded-[28px] bg-white/[0.04] border border-white/10 p-7 md:p-9">
          <p className="cc-display text-[56px] md:text-[72px] font-extrabold tracking-tight leading-none text-white">50.000<span className="text-[#FF7900]">+</span></p>
          <p className="mt-2 text-[16px] text-white/60">produse în catalog</p>
          <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-[16px]">
            <div className="flex justify-between gap-4"><dt className="text-white/60">Setup</dt><dd className="font-semibold text-white">{ENTERPRISE.setup}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-white/60">Abonament</dt><dd className="font-semibold text-white">{ENTERPRISE.monthly}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-white/60">Produse noi incluse</dt><dd className="font-semibold text-white">{ENTERPRISE.included}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export function OptionalServices() {
  return (
    <div>
      <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-10">
        <h3 className="lg:col-span-7 cc-display text-[28px] md:text-[40px] font-extrabold tracking-tight leading-tight !text-[#0B1930]">Servicii opționale</h3>
        <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#475569]">Se adaugă la orice plan, când magazinul are nevoie de ele.</p>
      </div>
      <ul className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {OPTIONS.map((o) => (
          <li key={o.name} className="cc-reveal flex flex-col rounded-[28px] border border-[#E2E8F0] p-7">
            <p className="cc-display text-[24px] font-extrabold tracking-tight text-[#0B1930]">{o.brand}</p>
            <p className="mt-1 text-[16px] text-[#475569]">{o.name}</p>
            <p className="mt-8 flex items-baseline gap-1.5"><span className="cc-display text-[36px] font-extrabold tracking-tight leading-none text-[#0B1930]">{o.priceLabel}</span><span className="text-[15px] font-semibold text-[#64748B]">{o.unit}</span></p>
            <p className="mt-3 text-[15px] text-[#334155] min-h-[1.5em]">{o.setupLabel ? <>+ {o.setupLabel}</> : 'Fără setup'}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[14px] text-[#64748B]">eMAG, Trendyol, SmartBill și FGO sunt mărci ale titularilor lor și apar aici doar ca nume.</p>
    </div>
  );
}

export function Conditions() {
  return (
    <div className="cc-reveal rounded-[32px] bg-[#F5F7FA] p-7 md:p-12">
      <h3 className="cc-display text-[28px] md:text-[40px] font-extrabold tracking-tight leading-tight !text-[#0B1930]">Condiții comerciale, la vedere</h3>
      <p className="mt-3 text-[17px] text-[#475569] max-w-3xl">Tot ce plătești, fără costuri ascunse în note de subsol.</p>
      <ul className="mt-10 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {CONDITIONS.map((c) => {
          const Icon = CONDITION_ICONS[c.key];
          return (
            <li key={c.key} className="rounded-[24px] bg-white p-7">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-[#0B1930] text-white"><Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /></span>
              <p className="mt-5 text-[19px] font-bold text-[#0B1930]">{c.title}</p>
              <p className="mt-2 text-[16px] leading-relaxed text-[#475569]">{c.text}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-[15px] text-[#64748B]">Grila oficială din {GRID_DATE}.</p>
    </div>
  );
}
