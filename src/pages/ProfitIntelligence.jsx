import { ArrowRight, Mail, Plus } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import Hero from './profit-intel/Hero';
import RoasWaterfall from './profit-intel/RoasWaterfall';
import ProductProfitability from './profit-intel/ProductProfitability';
import Engines from './profit-intel/Engines';
import DecisionPath from './profit-intel/DecisionPath';
import CommandCenter from './profit-intel/CommandCenter';
import { FAQ } from './profit-intel/data';
import { WRAP } from './profit-intel/format';
import { AUDIT_URL } from '../data/links';

// Pagina /profit-intelligence — redesign enterprise (mandat 9.12.2026, PR #150).
// Produsele și prețurile sunt reale (catalogul CatyAI Shop); costurile și rezultatele sunt un scenariu
// demonstrativ etichetat ca atare. Nu se revendică marca POAS® și nu se garantează ROAS sau profit.

const TITLE = 'CatyAI Profit Intelligence | Vânzările nu sunt profit';
const DESCRIPTION = 'CatyAI conectează produsele, comenzile, costurile și investițiile publicitare pentru a identifica oportunitățile comerciale și a fundamenta deciziile pe rentabilitate.';

function Faq() {
  return (
    <section aria-labelledby="pi-faq" className="bg-white py-20 md:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-16`}>
        <h2 id="pi-faq" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Întrebări frecvente</h2>
        <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
          {FAQ.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-bold text-[#0B1930] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930] rounded [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="w-5 h-5 shrink-0 text-[#FF7900] transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pb-6 pr-10 text-[16px] leading-relaxed text-[#475569]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section aria-labelledby="pi-cta" className="bg-[#0B1930] text-white py-20 md:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] gap-10 items-end`}>
        <div>
          <h2 id="pi-cta" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-white max-w-[52rem]">Descoperă unde câștigi și unde pierzi bani în comerțul tău.</h2>
          <p className="mt-5 max-w-[40rem] text-[17px] leading-relaxed text-white/70">Începe cu o analiză a datelor comerciale și a campaniilor existente. Identificăm împreună oportunitățile și datele care lipsesc pentru o decizie economică solidă.</p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF7900] px-6 py-3.5 text-[16px] font-bold text-[#0B1930] hover:bg-[#F06E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Solicită o analiză comercială <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          <a href="mailto:contact@catyai.io" className="inline-flex items-center gap-2 font-semibold text-white/80 hover:text-white"><Mail className="w-4 h-4" aria-hidden="true" />contact@catyai.io</a>
        </div>
      </div>
    </section>
  );
}

export default function ProfitIntelligence() {
  return (
    <CommerceShell url="https://catyai.io/profit-intelligence" title={TITLE} description={DESCRIPTION}>
      <Hero />
      <RoasWaterfall />
      <ProductProfitability />
      <Engines />
      <DecisionPath />
      <CommandCenter />
      <Faq />
      <FinalCta />
    </CommerceShell>
  );
}
