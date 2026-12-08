import { ArrowRight, CircleCheck, CircleDashed, Clock, LayoutDashboard, Lock } from 'lucide-react';
import { CHANNELS, ACC_MODULES } from './data';
import { AUDIT_URL } from '../../data/links';

// Canale (cu statut), Admin Command Center (preview — fără capturi aprobate încă) și CTA final.
// Numele canalelor apar ca text: logo-urile oficiale se folosesc doar cu acordul titularilor.

const TIERS = [
  { key: 'operational', title: 'Integrări operaționale', note: 'Parte din ecosistemul existent. Funcțiile disponibile diferă în funcție de comerciant.', icon: CircleCheck, color: '#157347', bg: '#F0FBF5' },
  { key: 'partial', title: 'Integrări parțiale', note: 'Integrare de platformă; compatibilitatea se confirmă în analiza inițială.', icon: CircleDashed, color: '#B45309', bg: '#FFF7ED' },
  { key: 'planned', title: 'Planificate', note: 'Direcții de extindere, nu integrări active.', icon: Clock, color: '#64748B', bg: '#F5F7FA' },
];

export function Channels() {
  return (
    <section aria-labelledby="ci-channels" className="bg-white py-24 md:py-32 border-t border-[#EEF2F6]">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">Channel Intelligence</p>
            <h2 id="ci-channels" className="cc-display text-[36px] md:text-[52px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">Canalele comerciale, cu statutul lor real.</h2>
          </div>
          <p className="lg:col-span-5 text-[16px] leading-relaxed text-[#475569]">Separăm ce funcționează azi de ce urmează. Numele platformelor sunt mărci ale titularilor lor și nu indică un parteneriat.</p>
        </div>
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr] gap-5">
          {TIERS.map((t) => (
            <article key={t.key} className="cc-reveal rounded-[28px] border border-[#E2E8F0] p-7 flex flex-col">
              <p className="flex items-center gap-2 text-[14px] font-bold" style={{ color: t.color }}><t.icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />{t.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">{t.note}</p>
              <ul className={`mt-6 grid gap-2.5 ${t.key === 'operational' ? 'sm:grid-cols-2' : ''}`}>
                {CHANNELS[t.key].map((c) => (
                  <li key={c.name} className="rounded-2xl px-4 py-3.5" style={{ background: t.bg }}>
                    <span className="block text-[17px] font-extrabold tracking-tight text-[#0B1930]">{c.name}</span>
                    <span className="block text-[12.5px] text-[#64748B]">{c.kind}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CommandCenter() {
  return (
    <section aria-labelledby="ci-acc" className="bg-[#F5F7FA] py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">Admin Command Center</p>
            <h2 id="ci-acc" className="cc-display text-[36px] md:text-[52px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">Un singur centru de comandă pentru inteligența comercială.</h2>
          </div>
          <p className="lg:col-span-5 text-[16px] leading-relaxed text-[#475569]">Imaginea comercială și operațională a magazinelor, într-un singur loc. Fiecare indicator va avea perioadă, proveniență, ultima actualizare și nivel de încredere; acțiunile trec prin mecanismele existente de autorizare.</p>
        </div>
        <figure className="cc-reveal rounded-[24px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_50px_100px_-60px_rgba(11,25,48,0.6)]">
          <div className="flex items-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
            <span className="flex gap-1.5" aria-hidden="true"><span className="w-3 h-3 rounded-full bg-[#F87171]" /><span className="w-3 h-3 rounded-full bg-[#FBBF24]" /><span className="w-3 h-3 rounded-full bg-[#34D399]" /></span>
            <span className="mx-auto flex items-center gap-1.5 rounded-lg bg-white border border-[#E2E8F0] px-4 py-1 text-[12px] text-[#64748B]"><Lock className="w-3 h-3" aria-hidden="true" />Admin Command Center</span>
            <span className="rounded-full bg-[#FFF7ED] px-2.5 py-0.5 text-[11px] font-bold text-[#B45309]">PREVIEW</span>
          </div>
          <div className="grid md:grid-cols-[240px_1fr] min-h-[420px]">
            <nav aria-label="Modulele Admin Command Center" className="bg-[#0B1930] p-4">
              <p className="flex items-center gap-2 px-2 pb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-white/45"><LayoutDashboard className="w-4 h-4" aria-hidden="true" />Module</p>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-0.5">
                {ACC_MODULES.map((m, i) => <li key={m} className={`rounded-lg px-2.5 py-1.5 text-[12.5px] ${i === 0 ? 'bg-white/10 font-bold text-white' : 'text-white/60'}`}>{m}</li>)}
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
                  <span className="block text-[15px] font-bold text-[#0B1930] mb-1">Interfață în dezvoltare</span>
                  Capturile reale, anonimizate, se publică după aprobarea interfeței. Până atunci nu afișăm un dashboard ilustrativ drept produs disponibil.
                </p>
              </div>
            </div>
          </div>
        </figure>
        <p className="mt-4 text-[13px] text-[#64748B]">Structura modulelor este cea planificată; disponibilitatea fiecărui modul se confirmă la lansare.</p>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="ci-final" className="relative overflow-hidden bg-[#071222] text-white">
      <div className="ci-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8 py-24 md:py-36 text-center">
        <h2 id="ci-final" className="mx-auto max-w-5xl cc-display text-[38px] md:text-[60px] font-extrabold tracking-tight leading-[1.04] !text-white">Mai multă inteligență. Mai puțină risipă. Decizii comerciale mai bune.</h2>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={AUDIT_URL} className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#071222] hover:bg-[#FF8D26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Solicită o analiză comercială <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
          <a href="mailto:contact@catyai.io?subject=Discu%C8%9Bie%20CatyAI%20Commercial%20Intelligence%20OS" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-[17px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Discută cu echipa CatyAI</a>
        </div>
      </div>
    </section>
  );
}
