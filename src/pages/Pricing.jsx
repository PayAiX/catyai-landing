import { ArrowRight, Plus } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import { PlanGrid, Matrix } from './home-commerce/PricingV2';
import { EnterpriseBand, OptionalServices, Conditions } from './home-commerce/PricingExtras';
import { FAQ_GROUPS } from './home-commerce/faqData';
import Rich from './home-commerce/Rich';
import CostEstimator from './pricing/CostEstimator';
import ValueStack from './pricing/ValueStack';
import Implementation from './pricing/Implementation';
import { HERO } from './pricing/pricingContent';
import { VAT_NOTE, COMMISSION, MIN_SETUP, MAX_SETUP, eur } from '../data/commercialOffer';
import { AUDIT_URL } from '../data/links';

// /pricing — pagina comercială completă. Toate valorile vin din src/data/commercialOffer.js,
// aceeași sursă ca secțiunea Prețuri de pe homepage (grila oficială din 14.10.2026).

const URL = 'https://catyai.io/pricing';
const TITLE = 'Prețuri CatyAI · Commercial Intelligence OS administrat';
const DESCRIPTION = `Patru planuri după mărimea catalogului, setup o singură dată între ${eur(MIN_SETUP)} și ${eur(MAX_SETUP)}, comision de ${COMMISSION.label} din vânzările aduse. ${VAT_NOTE}. Enterprise peste 50.000 de produse.`;
const FAQ_IDS = ['costuri', 'publicitate', 'contract'];

// Ordinea paginii (cerința ownerului, 9.12.2026): întâi valoarea comercială, apoi investiția,
// apoi detaliile contractuale. Hero-ul nu afișează prețuri.
function Hero() {
  return (
    <header className="bg-white">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 pt-16 pb-16 md:pt-24 md:pb-24">
        <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-6">{HERO.kicker}</p>
        <h1 className="cc-display max-w-[980px] text-[42px] md:text-[60px] lg:text-[68px] font-extrabold tracking-[-0.025em] leading-[1.04] !text-[#0B1930]">{HERO.title}</h1>
        <p className="mt-7 max-w-[760px] text-[18px] md:text-[20px] leading-relaxed text-[#475569]">{HERO.text}</p>
        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#0B1930] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1930] transition-colors">Solicită analiza catalogului <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
          <a href="#planuri" className="inline-flex items-center justify-center rounded-full ring-1 ring-inset ring-[#0B1930] px-8 py-4 text-[17px] font-bold text-[#0B1930] hover:bg-[#0B1930] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7900] transition-colors">Vezi planurile</a>
        </div>
      </div>
    </header>
  );
}

function Plans() {
  return (
    <section id="planuri" aria-labelledby="cc-plans" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-5">Investiția</p>
            <h2 id="cc-plans" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-[#0B1930]">Planuri după mărimea catalogului</h2>
          </div>
          <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#475569]">Planurile diferă doar prin capacitate: numărul de produse, setup-ul, abonamentul și produsele noi incluse pe lună. Prețuri fără TVA.</p>
        </div>
        <PlanGrid />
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
    <section aria-labelledby="cc-pcta" className="bg-[#0B1930] text-white">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-12 gap-8 items-center">
        <h2 id="cc-pcta" className="lg:col-span-8 cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-white">Începem cu analiza gratuită a catalogului. Apoi stabilim planul potrivit.</h2>
        <div className="lg:col-span-4 lg:text-right">
          <a href={AUDIT_URL} className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Solicită analiza <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function ContractDetails() {
  return (
    <div id="detalii" className="bg-white py-24 md:py-28 border-t border-[#EEF2F6]">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-20">
        <div className="[&>div]:mt-0"><Matrix /></div>
        <OptionalServices />
        <Conditions />
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <CommerceShell url={URL} title={TITLE} description={DESCRIPTION}>
      <Hero />
      <ValueStack />
      <Implementation />
      <Plans />
      <EnterpriseBand />
      <CostEstimator />
      <ContractDetails />
      <PricingFaq />
      <ClosingCta />
    </CommerceShell>
  );
}
