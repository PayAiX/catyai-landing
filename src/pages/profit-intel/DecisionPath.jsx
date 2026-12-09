import { Check, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { PRODUCT_RECORD as R } from '../ci-os/commercialData';
import { useLocale, enMoney } from '../../i18n';
import { JOURNEY_PRODUCT as J } from './data';
import { piData } from './dataLocale';
import { Kicker, DemoBadge, VerdictPill, WindowBar } from './ui';
import { WRAP, dec, moneyFor } from './format';
import { tightEnd } from '../intel-shared/tightEnd';

// „De la date la decizie": același produs real (Tissot, fișa din catalog) pe toți cei cinci pași.
// Pasul 1 e real; pașii 2–5 folosesc scenariul demonstrativ din data.js.

const P = PRODUCTS[J.id];
const AFTER_ADS = J.beforeAds - J.adsPerOrder;
const ROAS = J.netPrice / J.adsPerOrder;

function Row({ k, v, strong = false, tone = '' }) {
  return <li className="flex items-baseline justify-between gap-4 py-2"><span className="text-[13.5px] text-[#4E5A6D]">{k}</span><span className={`text-right text-[14px] tabular-nums whitespace-nowrap ${strong ? 'font-extrabold' : 'font-semibold'} ${tone || 'text-[#0B1930]'}`}>{v}</span></li>;
}

function Identify({ c }) {
  return (
    <div className="flex gap-4">
      <span className="w-[84px] h-[84px] shrink-0 rounded-xl bg-[#F8FAFC] grid place-items-center p-1.5"><img src={P.img} srcSet={P.srcSet} sizes="84px" alt={`${R.brand} ${R.model}`} width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" /></span>
      <div className="min-w-0">
        <p className="text-[12.5px] text-[#4E5A6D]">{(c.category ?? R.category).join(' › ')}</p>
        <p className="mt-0.5 text-[15.5px] font-bold text-[#0B1930]">{R.brand} {R.model}</p>
        <p className="mt-1 text-[13.5px] text-[#475569]">{c.price(R.price)} · {c.inStock}</p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#047857]"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />{c.verified} {R.verifiedAt}</p>
      </div>
    </div>
  );
}

function CostDemand({ c, lei2 }) {
  return (
    <ul className="divide-y divide-[#F1F5F9]">
      <Row k={c.cost} v={lei2(J.cost)} />
      <Row k={c.provenance} v={c.provenanceV} tone="text-[#047857]" />
      <Row k={c.intent} v={c.intentV} />
    </ul>
  );
}

function Profitability({ c, lei2 }) {
  return (
    <ul className="divide-y divide-[#F1F5F9]">
      <Row k={c.netPrice} v={lei2(J.netPrice)} />
      <Row k={c.costs} v={lei2(-(J.cost + J.variable))} tone="text-[#B91C1C]" />
      <Row k={c.beforeAds} v={lei2(J.beforeAds)} strong />
      <Row k={c.breakEven} v={dec(J.breakEvenRoas)} strong tone="text-[#C2410C]" />
    </ul>
  );
}

function Advertising({ c, lei2 }) {
  return (
    <ul className="divide-y divide-[#F1F5F9]">
      <Row k={c.adCost} v={lei2(J.adsPerOrder)} />
      <Row k={c.productRoas} v={`${dec(ROAS)} ≥ ${c.threshold} ${dec(J.breakEvenRoas)}`} />
      <Row k={c.afterAds} v={lei2(AFTER_ADS)} strong tone="text-[#047857]" />
    </ul>
  );
}

function Decision({ c, confidence }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3"><VerdictPill label={c.eligible} tone="good" /><span className="text-[13px] text-[#4E5A6D]">{c.confidence}: {confidence[J.confidence].toLowerCase()}</span></div>
      <ul className="space-y-1.5 text-[13.5px] text-[#475569]">
        {c.checks.map((t) => <li key={t} className="flex items-center gap-2"><Check className="w-4 h-4 text-[#10B981]" strokeWidth={3} aria-hidden="true" />{t}</li>)}
        <li className="flex items-center gap-2"><span className="w-4 h-4 grid place-items-center" aria-hidden="true"><span className="w-2 h-2 rounded-full bg-[#F59E0B]" /></span>{c.followUp}</li>
      </ul>
    </div>
  );
}

const STEPS = [
  { window: 'Product Intelligence', body: Identify, real: true },
  { body: CostDemand },
  { window: 'Profit Intelligence', body: Profitability },
  { window: 'Advertising Intelligence', body: Advertising },
  { body: Decision },
];

const COPY = {
  ro: {
    price: (p) => p, inStock: 'în stoc', verified: 'Fișă verificată',
    cost: 'Cost de achiziție', provenance: 'Proveniența costului', provenanceV: 'Verificat · pe SKU',
    intent: 'Intenție de cumpărare', intentV: 'Ridicată · termeni care numesc produsul',
    netPrice: 'Preț fără TVA', costs: '− Cost și costuri variabile', beforeAds: '= Contribuție înainte de Ads', breakEven: 'Prag ROAS',
    adCost: 'Cost publicitar / comandă', productRoas: 'ROAS pe produs', threshold: 'prag', afterAds: '= Contribuție după Ads',
    eligible: 'Eligibil', confidence: 'Încredere',
    checks: ['Propunere înregistrată, cu dovezile ei', 'Limitele de protecție verificate', 'Aprobată de responsabilul comercial'],
    followUp: 'Verificarea rezultatului după 14 zile: programată',
    steps: [
      { title: 'Identificarea produsului' },
      { title: 'Verificarea costului și a cererii', window: 'Cost și cerere' },
      { title: 'Calculul rentabilității' },
      { title: 'Evaluarea investiției publicitare' },
      { title: 'Decizia comercială și verificarea rezultatului', window: 'Decizie și aprobare' },
    ],
    realData: 'Date reale din catalog',
    kicker: 'De la date la decizie', title: 'Un produs. Cinci verificări. O decizie.',
    text: 'Urmărește un ceas Tissot din catalog prin tot traseul: de la fișa produsului până la decizia de buget și verificarea ei.',
    demo: 'Pașii 2–5: scenariu demonstrativ',
  },
  en: {
    // Categoria și prețul fișei (date în română în commercialData.js) sunt traduse doar pentru afișare.
    category: ['Watches', 'Wristwatches', 'Automatic watches'],
    price: (p) => enMoney(p), inStock: 'in stock', verified: 'Listing verified',
    cost: 'Purchase cost', provenance: 'Cost provenance', provenanceV: 'Verified · per SKU',
    intent: 'Purchase intent', intentV: 'High · queries naming the product',
    netPrice: 'Price excl. VAT', costs: '− Cost and variable costs', beforeAds: '= Contribution before ads', breakEven: 'Break-even ROAS',
    adCost: 'Ad cost / order', productRoas: 'Product ROAS', threshold: 'break-even', afterAds: '= Contribution after ads',
    eligible: 'Eligible', confidence: 'Confidence',
    checks: ['Proposal recorded, with its evidence', 'Protection limits checked', 'Approved by the commercial owner'],
    followUp: 'Outcome review after 14 days: scheduled',
    steps: [
      { title: 'Identify the product' },
      { title: 'Verify cost and demand', window: 'Cost and demand' },
      { title: 'Calculate profitability' },
      { title: 'Assess the advertising investment' },
      { title: 'Commercial decision and outcome review', window: 'Decision and approval' },
    ],
    realData: 'Real catalog data',
    kicker: 'From data to decision', title: 'One product. Five checks. One decision.',
    text: 'Follow a Tissot watch from the catalog along the entire path: from the product listing to the budget decision and its review.',
    demo: 'Steps 2–5: demo scenario',
  },
};

export default function DecisionPath() {
  const locale = useLocale();
  const c = COPY[locale];
  const { CONFIDENCE } = piData(locale);
  const { lei2 } = moneyFor(locale);
  return (
    <section id="de-la-date-la-decizie" aria-labelledby="pi-path" className="bg-white py-20 md:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12 lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Kicker>{c.kicker}</Kicker>
          <h2 id="pi-path" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">{tightEnd(c.title)}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#475569]">{c.text}</p>
          <p className="mt-5"><DemoBadge>{c.demo}</DemoBadge></p>
        </div>
        <ol className="relative space-y-5 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-[#E2E8F0]">
          {STEPS.map((step, i) => {
            const s = { ...step, ...c.steps[i] };
            const Body = s.body;
            return (
              <li key={s.title} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4">
                <span className="relative z-10 grid place-items-center w-10 h-10 rounded-full bg-[#0B1930] text-[15px] font-extrabold text-white">{i + 1}</span>
                <div>
                  <h3 className="pt-2 text-[17px] font-bold text-[#0B1930]">{s.title}</h3>
                  <div className="mt-3 rounded-[18px] bg-white ring-1 ring-[#E2E8F0] overflow-hidden shadow-[0_20px_40px_-35px_rgba(11,25,48,0.5)]">
                    <WindowBar title={`CatyAI · ${s.window}`}>{s.real && <span className="text-[11.5px] font-bold text-[#047857]">{c.realData}</span>}</WindowBar>
                    <div className="p-4 sm:p-5"><Body c={c} lei2={lei2} confidence={CONFIDENCE} /></div>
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
