import { ArrowRight, LayoutDashboard, Lock } from 'lucide-react';
import { PANEL_MODULES, PANEL_MODULES_EN } from './data';
import { AUDIT_URL } from '../../data/links';
import { useT } from '../../i18n';

const COPY = {
  ro: {
    modules: PANEL_MODULES,
    eyebrow: 'Panoul de control',
    title: 'Un singur centru de comandă pentru inteligența comercială.',
    lead: 'Imaginea comercială și operațională a magazinelor, într-un singur loc. Fiecare indicator va avea perioadă, proveniență, ultima actualizare și nivel de încredere; acțiunile se aplică doar după aprobare.',
    navLabel: 'Modulele panoului de control',
    navTitle: 'Module',
    devTitle: 'Interfață în dezvoltare',
    devText: 'Capturile reale, anonimizate, se publică după aprobarea interfeței. Până atunci nu afișăm un dashboard ilustrativ drept produs disponibil.',
    note: 'Structura modulelor este cea planificată; disponibilitatea fiecărui modul se confirmă la lansare.',
    finalTitle: 'Mai multă inteligență. Mai puțină risipă. Decizii comerciale mai bune.',
    cta: 'Solicită o analiză comercială',
    mailSubject: 'Discu%C8%9Bie%20CatyAI%20Commercial%20Intelligence%20OS',
    talk: 'Discută cu echipa CatyAI',
  },
  en: {
    modules: PANEL_MODULES_EN,
    eyebrow: 'Control panel',
    title: 'One command center for commercial intelligence.',
    lead: 'The commercial and operational picture of your stores, in one place. Every indicator will show its period, provenance, last update and confidence level; actions are applied only after approval.',
    navLabel: 'Control panel modules',
    navTitle: 'Modules',
    devTitle: 'Interface in development',
    devText: 'Real, anonymized screenshots will be published once the interface is approved. Until then, we do not present an illustrative dashboard as an available product.',
    note: 'The module structure shown is the planned one; availability of each module is confirmed at launch.',
    finalTitle: 'More intelligence. Less waste. Better commercial decisions.',
    cta: 'Request a commercial analysis',
    mailSubject: 'CatyAI%20Commercial%20Intelligence%20OS%20conversation',
    talk: 'Talk to the CatyAI team',
  },
};

// Panoul de control (previzualizare, fără capturi) și CTA final.

export function CommandCenter() {
  const c = useT(COPY);
  return (
    <section aria-labelledby="ci-acc" className="bg-[#F5F7FA] py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">{c.eyebrow}</p>
            <h2 id="ci-acc" className="cc-display text-[36px] md:text-[52px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">{c.title}</h2>
          </div>
          <p className="lg:col-span-5 text-[16px] leading-relaxed text-[#475569]">{c.lead}</p>
        </div>
        <figure className="cc-reveal rounded-[24px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_50px_100px_-60px_rgba(11,25,48,0.6)]">
          <div className="flex items-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
            <span className="flex gap-1.5" aria-hidden="true"><span className="w-3 h-3 rounded-full bg-[#F87171]" /><span className="w-3 h-3 rounded-full bg-[#FBBF24]" /><span className="w-3 h-3 rounded-full bg-[#34D399]" /></span>
            <span className="mx-auto flex items-center gap-1.5 rounded-lg bg-white border border-[#E2E8F0] px-4 py-1 text-[12px] text-[#64748B]"><Lock className="w-3 h-3" aria-hidden="true" />CatyAI</span>
            <span className="rounded-full bg-[#FFF7ED] px-2.5 py-0.5 text-[11px] font-bold text-[#B45309]">PREVIEW</span>
          </div>
          <div className="grid md:grid-cols-[240px_1fr] min-h-[420px]">
            <nav aria-label={c.navLabel} className="bg-[#0B1930] p-4">
              <p className="flex items-center gap-2 px-2 pb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-white/45"><LayoutDashboard className="w-4 h-4" aria-hidden="true" />{c.navTitle}</p>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-0.5">
                {c.modules.map((m, i) => <li key={m} className={`rounded-lg px-2.5 py-1.5 text-[12.5px] ${i === 0 ? 'bg-white/10 font-bold text-white' : 'text-white/60'}`}>{m}</li>)}
              </ul>
            </nav>
            <div className="relative p-6 md:p-8 bg-[#F8FAFC]">
              <div className="grid grid-cols-3 gap-4 opacity-60" aria-hidden="true">
                {[0, 1, 2].map((i) => <div key={i} className="h-24 rounded-2xl border border-dashed border-[#CBD5E1] bg-white" />)}
                <div className="col-span-2 h-56 rounded-2xl border border-dashed border-[#CBD5E1] bg-white" />
                <div className="h-56 rounded-2xl border border-dashed border-[#CBD5E1] bg-white" />
              </div>
              <div className="absolute inset-0 grid place-items-center p-6">
                <p className="max-w-md rounded-2xl bg-white/95 border border-[#E2E8F0] px-6 py-5 text-center text-[14.5px] leading-relaxed text-[#475569] shadow-sm">
                  <span className="block text-[15px] font-bold text-[#0B1930] mb-1">{c.devTitle}</span>
                  {c.devText}
                </p>
              </div>
            </div>
          </div>
        </figure>
        <p className="mt-4 text-[13px] text-[#64748B]">{c.note}</p>
      </div>
    </section>
  );
}

export function FinalCta() {
  const c = useT(COPY);
  return (
    <section aria-labelledby="ci-final" className="relative overflow-hidden bg-[#0B1930] text-white">
      <div className="ci-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8 py-24 md:py-36 text-center">
        <h2 id="ci-final" className="mx-auto max-w-5xl cc-display text-[38px] md:text-[60px] font-extrabold tracking-tight leading-[1.04] !text-white">{c.finalTitle}</h2>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={AUDIT_URL} className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#071222] hover:bg-[#FF8D26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.cta} <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
          <a href={`mailto:contact@catyai.io?subject=${c.mailSubject}`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-[17px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.talk}</a>
        </div>
      </div>
    </section>
  );
}
