import { Plus, ArrowRight } from 'lucide-react';
import { FAQ_GROUPS_BY_LOCALE } from './faqData';
import Rich from './Rich';
import { AUDIT_URL } from '../../data/links';
import { useT, useLocalize } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: {
    kicker: 'Întrebări frecvente', title: 'Tot ce trebuie să știi înainte de a începe.', nav: 'Categorii de întrebări',
    finalTitle: 'Următoarea etapă a afacerii tale începe cu inteligența comercială.',
    finalLead: 'Descoperă oportunitățile din catalogul tău, competitivitatea produselor și potențialul economic al investițiilor comerciale.',
    ctaPrimary: 'Solicită o analiză comercială', ctaSecondary: 'Descoperă CatyAI Commercial Intelligence OS',
  },
  en: {
    kicker: 'Frequently asked questions', title: 'Everything you need to know before you start.', nav: 'Question categories',
    finalTitle: 'The next stage of your business starts with commercial intelligence.',
    finalLead: 'Discover the opportunities in your catalog, the competitiveness of your products and the economic potential of your commercial investments.',
    ctaPrimary: 'Request a commercial analysis', ctaSecondary: 'Discover CatyAI Commercial Intelligence OS',
  },
};

// FAQ pe categorii (accordion cu <details> nativ: tastatură și cititoare de ecran fără JS) și CTA-ul final.

export function Faq() {
  const c = useT(COPY);
  const FAQ_GROUPS = useT(FAQ_GROUPS_BY_LOCALE);
  return (
    <section id="intrebari" className="py-24 md:py-32 bg-white" aria-labelledby="cc-faq">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-5">{c.kicker}</p>
            <h2 id="cc-faq" className="cc-display text-[40px] md:text-[52px] font-extrabold tracking-tight leading-[1.06] !text-[#0B1930]">{tightEnd(c.title)}</h2>
            <nav aria-label={c.nav} className="mt-10 hidden lg:block">
              <ul className="space-y-1">
                {FAQ_GROUPS.map((g) => (
                  <li key={g.id}><a href={`#faq-${g.id}`} className="flex items-center justify-between rounded-xl px-4 py-2.5 text-[15.5px] font-semibold text-[#475569] hover:bg-[#F5F7FA] hover:text-[#0B1930]">{g.title}<span className="text-[13px] text-[#5B6779]">{g.items.length}</span></a></li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="lg:col-span-8 space-y-14">
          {FAQ_GROUPS.map((g) => (
            <div key={g.id} id={`faq-${g.id}`} className="scroll-mt-28">
              <h3 className="text-[14px] font-bold uppercase tracking-[0.14em] text-[#4E5A6D] mb-4">{g.title}</h3>
              <div className="border-t border-[#E2E8F0]">
                {g.items.map((f) => (
                  <details key={f.q} className="cc-faq-item group border-b border-[#E2E8F0]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[19px] md:text-[21px] font-bold leading-snug text-[#0B1930] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7900] rounded-lg [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span className="grid place-items-center w-10 h-10 shrink-0 rounded-full border border-[#E2E8F0] transition-[transform,background-color,border-color] duration-300 group-open:rotate-45 group-open:bg-[#0B1930] group-open:border-[#0B1930] group-open:text-white"><Plus className="w-5 h-5" aria-hidden="true" /></span>
                    </summary>
                    <p className="cc-faq-body pb-7 pr-16 text-[17px] leading-relaxed text-[#475569] max-w-3xl"><Rich text={f.a} /></p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const c = useT(COPY);
  const localize = useLocalize();
  return (
    <section id="analiza" className="relative bg-[#0B1930] text-white overflow-hidden" aria-labelledby="cc-final">
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8 py-24 md:py-36 text-center">
        <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-6">CatyAI Commerce</p>
        <h2 id="cc-final" className="mx-auto max-w-5xl cc-display text-[40px] md:text-[56px] lg:text-[64px] font-extrabold tracking-tight leading-[1.04] !text-white">{c.finalTitle}</h2>
        <p className="mx-auto mt-7 max-w-3xl text-[18px] md:text-[20px] leading-relaxed text-white/70">{c.finalLead}</p>
        <div className="mt-11 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={AUDIT_URL} className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.ctaPrimary} <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
          <a href={localize('/commercial-intelligence-os')} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-[17px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.ctaSecondary}</a>
        </div>
      </div>
    </section>
  );
}
