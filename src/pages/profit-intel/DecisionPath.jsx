import { Check, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { PRODUCT_RECORD as R } from '../ci-os/commercialData';
import { JOURNEY_PRODUCT as J, CONFIDENCE } from './data';
import { Kicker, DemoBadge, VerdictPill, WindowBar } from './ui';
import { WRAP, lei2, dec } from './format';

// „De la date la decizie": același produs real (Tissot, fișa din catalog) pe toți cei cinci pași.
// Pasul 1 e real; pașii 2–5 folosesc scenariul demonstrativ din data.js.

const P = PRODUCTS[J.id];
const AFTER_ADS = J.beforeAds - J.adsPerOrder;
const ROAS = J.netPrice / J.adsPerOrder;

function Row({ k, v, strong = false, tone = '' }) {
  return <li className="flex items-baseline justify-between gap-4 py-2"><span className="text-[13.5px] text-[#64748B]">{k}</span><span className={`text-right text-[14px] tabular-nums whitespace-nowrap ${strong ? 'font-extrabold' : 'font-semibold'} ${tone || 'text-[#0B1930]'}`}>{v}</span></li>;
}

function Identify() {
  return (
    <div className="flex gap-4">
      <span className="w-[84px] h-[84px] shrink-0 rounded-xl bg-[#F8FAFC] grid place-items-center p-1.5"><img src={P.img} srcSet={P.srcSet} sizes="84px" alt={`${R.brand} ${R.model}`} width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" /></span>
      <div className="min-w-0">
        <p className="text-[12.5px] text-[#64748B]">{R.category.join(' › ')}</p>
        <p className="mt-0.5 text-[15.5px] font-bold text-[#0B1930]">{R.brand} {R.model}</p>
        <p className="mt-1 text-[13.5px] text-[#475569]">{R.price} · în stoc</p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#047857]"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />Fișă verificată {R.verifiedAt}</p>
      </div>
    </div>
  );
}

function CostDemand() {
  return (
    <ul className="divide-y divide-[#F1F5F9]">
      <Row k="Cost de achiziție" v={lei2(J.cost)} />
      <Row k="Proveniența costului" v="Verificat · pe SKU" tone="text-[#047857]" />
      <Row k="Intenție de cumpărare" v="Ridicată · termeni care numesc produsul" />
    </ul>
  );
}

function Profitability() {
  return (
    <ul className="divide-y divide-[#F1F5F9]">
      <Row k="Preț fără TVA" v={lei2(J.netPrice)} />
      <Row k="− Cost și costuri variabile" v={lei2(-(J.cost + J.variable))} tone="text-[#B91C1C]" />
      <Row k="= Contribuție înainte de Ads" v={lei2(J.beforeAds)} strong />
      <Row k="Prag ROAS" v={dec(J.breakEvenRoas)} strong tone="text-[#C2410C]" />
    </ul>
  );
}

function Advertising() {
  return (
    <ul className="divide-y divide-[#F1F5F9]">
      <Row k="Cost publicitar / comandă" v={lei2(J.adsPerOrder)} />
      <Row k="ROAS pe produs" v={`${dec(ROAS)} ≥ prag ${dec(J.breakEvenRoas)}`} />
      <Row k="= Contribuție după Ads" v={lei2(AFTER_ADS)} strong tone="text-[#047857]" />
    </ul>
  );
}

function Decision() {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3"><VerdictPill verdict={J.verdict} label="Eligibil" tone="good" /><span className="text-[13px] text-[#64748B]">Încredere: {CONFIDENCE[J.confidence].toLowerCase()}</span></div>
      <ul className="space-y-1.5 text-[13.5px] text-[#475569]">
        {['Propunere înregistrată, cu dovezile ei', 'Limitele GUARD verificate', 'Aprobată de responsabilul comercial'].map((t) => <li key={t} className="flex items-center gap-2"><Check className="w-4 h-4 text-[#10B981]" strokeWidth={3} aria-hidden="true" />{t}</li>)}
        <li className="flex items-center gap-2"><span className="w-4 h-4 grid place-items-center" aria-hidden="true"><span className="w-2 h-2 rounded-full bg-[#F59E0B]" /></span>Verificarea rezultatului după 14 zile: programată</li>
      </ul>
    </div>
  );
}

const STEPS = [
  { title: 'Identificarea produsului', window: 'Product Intelligence', body: Identify, real: true },
  { title: 'Verificarea costului și a cererii', window: 'Cost Truth · Buyer Intelligence', body: CostDemand },
  { title: 'Calculul rentabilității', window: 'PROFIT', body: Profitability },
  { title: 'Evaluarea investiției publicitare', window: 'Media Director · Anti-Bluff', body: Advertising },
  { title: 'Decizia comercială și verificarea rezultatului', window: 'Decision Registry · GUARD', body: Decision },
];

export default function DecisionPath() {
  return (
    <section id="de-la-date-la-decizie" aria-labelledby="pi-path" className="bg-white py-20 md:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12 lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Kicker>De la date la decizie</Kicker>
          <h2 id="pi-path" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Un produs. Cinci verificări. O decizie.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#475569]">Urmărește un ceas Tissot din catalog prin tot traseul: de la fișa produsului până la decizia de buget și verificarea ei.</p>
          <p className="mt-5"><DemoBadge>Pașii 2–5: scenariu demonstrativ</DemoBadge></p>
        </div>
        <ol className="relative space-y-5 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-[#E2E8F0]">
          {STEPS.map((s, i) => {
            const Body = s.body;
            return (
              <li key={s.title} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4">
                <span className="relative z-10 grid place-items-center w-10 h-10 rounded-full bg-[#0B1930] text-[15px] font-extrabold text-white">{i + 1}</span>
                <div>
                  <h3 className="pt-2 text-[17px] font-bold text-[#0B1930]">{s.title}</h3>
                  <div className="mt-3 rounded-[18px] bg-white ring-1 ring-[#E2E8F0] overflow-hidden shadow-[0_20px_40px_-35px_rgba(11,25,48,0.5)]">
                    <WindowBar title={`CatyAI · ${s.window}`}>{s.real && <span className="text-[11.5px] font-bold text-[#047857]">Date reale din catalog</span>}</WindowBar>
                    <div className="p-4 sm:p-5"><Body /></div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
