import { ArrowRight, Eye, Target, Info } from 'lucide-react';
import { SPLIT, OUTCOMES } from './data';
import { Kicker } from '../profit-intel/ui';
import { WRAP } from '../profit-intel/format';
import { Breadcrumbs } from '../intel-shared/PageEnd';
import { AUDIT_URL } from '../../data/links';

// Hero, separarea monitorizare / achiziție și rezultatele pentru /traffic-intelligence. Doar beneficii.

// Vizual de hero: din toate vizitele, puține sunt cerere comercială. Proporții ilustrative, nu date.
const DOTS = Array.from({ length: 84 }, (_, i) => i);
const BUYERS = new Set([5, 17, 30, 44, 51, 63, 78]);

export function Hero({ crumbs }) {
  return (
    <section aria-labelledby="tr-hero" className="relative overflow-hidden bg-[#0B1930] text-white">
      <div className="pointer-events-none absolute -left-40 -bottom-40 w-[640px] h-[640px] rounded-full bg-[#1D3B6E] blur-3xl opacity-60" aria-hidden="true" />
      <div className={`${WRAP} relative pt-8 pb-20 md:pb-28`}>
        <Breadcrumbs items={crumbs} dark />
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 items-center">
          <div>
            <Kicker dark>Traffic Intelligence</Kicker>
            <h1 id="tr-hero" className="cc-display text-[40px] md:text-[60px] font-extrabold tracking-tight leading-[1.02] !text-white">Nu orice vizitator este un cumpărător.</h1>
            <p className="mt-6 text-[22px] md:text-[26px] font-bold leading-snug text-[#FFB26B]">Mai puțin trafic inutil. Mai multe oportunități comerciale relevante.</p>
            <p className="mt-5 max-w-[40rem] text-[17px] leading-relaxed text-white/70">CatyAI te ajută să separi vizitele care doar trec de cererea reală pentru produsele tale, ca bugetul și atenția să meargă unde se poate vinde.</p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-6 py-3.5 text-[16px] font-bold text-[#0B1930] hover:bg-[#F06E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Descoperă oportunitățile comerciale <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
              <a href="#traseul-comercial" className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-[16px] font-bold text-white hover:bg-white/10 transition-colors">Vezi traseul comercial</a>
            </div>
          </div>
          <figure className="rounded-[24px] bg-white/[0.04] ring-1 ring-white/10 p-6 md:p-8">
            <ul className="grid grid-cols-12 gap-2.5" aria-hidden="true">
              {DOTS.map((i) => (
                <li key={i} className={`aspect-square rounded-full ${BUYERS.has(i) ? 'bg-[#FF7900] shadow-[0_0_18px_rgba(255,121,0,0.7)]' : 'bg-white/15'}`} />
              ))}
            </ul>
            <figcaption className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-white/70">
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-white/30" aria-hidden="true" />Vizite</span>
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#FF7900]" aria-hidden="true" />Cerere comercială reală</span>
              <span className="w-full text-[12px] text-white/45">Reprezentare ilustrativă, nu date reale.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Column({ icon, tone, data }) {
  const Icon = icon;
  return (
    <article className={`rounded-[22px] p-7 md:p-9 ${tone === 'dark' ? 'bg-[#0B1930] text-white' : 'bg-white ring-1 ring-[#E2E8F0]'}`}>
      <span className={`grid place-items-center w-11 h-11 rounded-xl ${tone === 'dark' ? 'bg-[#FF7900]/15 text-[#FF7900]' : 'bg-[#F5F7FA] text-[#0B1930]'}`}><Icon className="w-5 h-5" aria-hidden="true" /></span>
      <h3 className={`mt-6 text-[24px] font-extrabold tracking-tight ${tone === 'dark' ? '!text-white' : 'text-[#0B1930]'}`}>{data.title}</h3>
      <p className={`mt-1 text-[16px] ${tone === 'dark' ? 'text-white/65' : 'text-[#475569]'}`}>{data.lead}</p>
      <ul className="mt-6 space-y-3">
        {data.items.map((t) => (
          <li key={t} className={`flex gap-3 text-[15.5px] leading-snug ${tone === 'dark' ? 'text-white/85' : 'text-[#334155]'}`}><span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-[#FF7900]" aria-hidden="true" />{t}</li>
        ))}
      </ul>
    </article>
  );
}

export function Split() {
  return (
    <section aria-labelledby="tr-split" className="bg-white py-20 md:py-28">
      <div className={WRAP}>
        <div className="max-w-3xl mb-12">
          <Kicker>Două lucruri diferite</Kicker>
          <h2 id="tr-split" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Să vezi traficul nu înseamnă să câștigi cumpărători.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#475569]">Le tratăm separat, ca să știi mereu dacă te uiți la ce s-a întâmplat sau construiești ce urmează.</p>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2 gap-5">
          <Column icon={Eye} data={SPLIT.monitoring} />
          <Column icon={Target} tone="dark" data={SPLIT.acquisition} />
        </div>
        <p className="mt-6 flex gap-3 rounded-2xl bg-[#FFF7ED] px-5 py-4 text-[15px] leading-relaxed text-[#7C2D12]"><Info className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />CatyAI nu generează trafic automat și nu garantează un volum de vizitatori. Achiziția se face prin canale și campanii aprobate de tine.</p>
      </div>
    </section>
  );
}

export function Outcomes() {
  return (
    <section aria-labelledby="tr-out" className="bg-[#F5F7FA] py-20 md:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-16 items-start`}>
        <div>
          <Kicker>Ce câștigi</Kicker>
          <h2 id="tr-out" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Buget și atenție acolo unde se poate vinde.</h2>
          <p className="mt-6 text-[15px]"><a href="/profit-intelligence" className="font-bold text-[#C2410C] hover:underline">Vezi și Profit Intelligence →</a></p>
        </div>
        <ol className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
          {OUTCOMES.map(([title, text], i) => (
            <li key={title} className="cc-reveal grid grid-cols-[56px_minmax(0,1fr)] gap-4 py-7">
              <span className="cc-display text-[32px] font-extrabold text-[#FF7900] tabular-nums">0{i + 1}</span>
              <div><h3 className="text-[21px] font-extrabold tracking-tight text-[#0B1930]">{title}</h3><p className="mt-1.5 text-[16px] leading-relaxed text-[#475569]">{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
