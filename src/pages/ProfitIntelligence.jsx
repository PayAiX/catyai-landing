import { ArrowRight, Mail, Plus } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import RelatedPages from './intel-shared/RelatedPages';
import Hero from './profit-intel/Hero';
import RoasWaterfall from './profit-intel/RoasWaterfall';
import ProductProfitability from './profit-intel/ProductProfitability';
import Engines from './profit-intel/Engines';
import DecisionPath from './profit-intel/DecisionPath';
import CommandCenter from './profit-intel/CommandCenter';
import { piData } from './profit-intel/dataLocale';
import { WRAP } from './profit-intel/format';
import { useLocale } from '../i18n';
import { serviceId, serviceNode, softwareNode } from '../seo/graph';
import { AUDIT_URL } from '../data/links';
import { tightEnd } from './intel-shared/tightEnd';

// Pagina /profit-intelligence — redesign enterprise (mandat 9.12.2026, PR #150).
// Produsele și prețurile sunt reale (catalogul CatyAI Shop); costurile și rezultatele sunt un scenariu
// demonstrativ etichetat ca atare. Nu se revendică marca POAS® și nu se garantează ROAS sau profit.

const COPY = {
  ro: {
    title: 'CatyAI Profit Intelligence | Vânzările nu sunt profit',
    description: 'CatyAI conectează produsele, comenzile, costurile și investițiile publicitare pentru a identifica oportunitățile comerciale și a fundamenta deciziile pe rentabilitate.',
    faq: 'Întrebări frecvente',
    ctaTitle: 'Descoperă unde câștigi și unde pierzi bani în comerțul tău.',
    ctaText: 'Începe cu o analiză a datelor comerciale și a campaniilor existente. Identificăm împreună oportunitățile și datele care lipsesc pentru o decizie economică solidă.',
    cta: 'Solicită o analiză comercială',
  },
  en: {
    title: 'CatyAI Profit Intelligence | Sales are not profit',
    description: 'CatyAI connects products, orders, costs and advertising investment to identify commercial opportunities and ground every decision in profitability.',
    faq: 'Frequently asked questions',
    ctaTitle: 'See where your commerce makes money and where it loses it.',
    ctaText: 'Start with an analysis of your commercial data and existing campaigns. Together we identify the opportunities and the data still missing for a sound economic decision.',
    cta: 'Request a commercial analysis',
  },
};

function Faq({ c, FAQ }) {
  return (
    <section aria-labelledby="pi-faq" className="bg-white py-20 md:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-16`}>
        <h2 id="pi-faq" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">{tightEnd(c.faq)}</h2>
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

function FinalCta({ c }) {
  return (
    <section aria-labelledby="pi-cta" className="bg-[#0B1930] text-white py-20 md:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] gap-10 items-end`}>
        <div>
          <h2 id="pi-cta" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-white max-w-[52rem]">{tightEnd(c.ctaTitle)}</h2>
          <p className="mt-5 max-w-[40rem] text-[17px] leading-relaxed text-white/70">{c.ctaText}</p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF7900] px-6 py-3.5 text-[16px] font-bold text-[#0B1930] hover:bg-[#F06E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          <a href="mailto:contact@catyai.io" className="inline-flex items-center gap-2 font-semibold text-white/80 hover:text-white"><Mail className="w-4 h-4" aria-hidden="true" />contact@catyai.io</a>
        </div>
      </div>
    </section>
  );
}

export default function ProfitIntelligence() {
  const locale = useLocale();
  const c = COPY[locale];
  return (
    <CommerceShell url="https://catyai.io/profit-intelligence/" title={c.title} description={c.description} seo={{
      faq: piData(locale).FAQ.map((f) => ({ question: f.q, answer: f.a })),
      about: ({ url }) => serviceId(url),
      graph: ({ url, description }) => [serviceNode({ url, name: 'CatyAI Profit Intelligence', description, locale }), softwareNode(locale)],
    }}>
      <Hero />
      <RoasWaterfall />
      <ProductProfitability />
      <Engines />
      <DecisionPath />
      <CommandCenter />
      <Faq c={c} FAQ={piData(locale).FAQ} />
      <RelatedPages />
      <FinalCta c={c} />
    </CommerceShell>
  );
}
