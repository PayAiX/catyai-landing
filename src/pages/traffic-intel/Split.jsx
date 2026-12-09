import { Info } from 'lucide-react';
import { SPLIT } from './data';
import { WRAP } from '../profit-intel/format';
import { useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: { kicker: 'Două lucruri diferite', h2: 'Să vezi traficul nu înseamnă să câștigi cumpărători.', past: 'Ce s-a întâmplat', next: 'Ce construiești', note: 'CatyAI nu generează trafic automat și nu garantează vânzări sau un volum de vizitatori. Achiziția se face prin canale și campanii aprobate de tine.' },
  en: { kicker: 'Two different things', h2: 'Seeing traffic is not the same as winning buyers.', past: 'What happened', next: 'What you build', note: 'CatyAI does not generate traffic automatically and does not guarantee sales or a number of visitors. Acquisition happens through channels and campaigns you approve.' },
};

// Analiza traficului ≠ achiziția cumpărătorilor: un singur panou, două jumătăți distincte.

function Half({ data, dark = false, n }) {
  return (
    <div className={`p-7 md:p-10 ${dark ? 'bg-[#0B1930] text-white' : 'bg-white'}`}>
      <p className={`text-[12.5px] font-bold uppercase tracking-[0.14em] ${dark ? 'text-[#FFB26B]' : 'text-[#C2410C]'}`}>{n}</p>
      <h3 className={`mt-2 cc-display text-[26px] md:text-[32px] font-extrabold tracking-tight ${dark ? '!text-white' : 'text-[#0B1930]'}`}>{data.title}</h3>
      <p className={`mt-1 text-[16.5px] ${dark ? 'text-white/70' : 'text-[#475569]'}`}>{data.lead}</p>
      <ul className="mt-7 space-y-4">
        {data.items.map((t) => (
          <li key={t} className={`flex gap-3 text-[16px] leading-snug ${dark ? 'text-white/90' : 'text-[#1E293B]'}`}><span className="mt-[7px] w-2 h-2 shrink-0 rounded-full bg-[#FF7900]" aria-hidden="true" />{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Split() {
  const locale = useLocale();
  const c = COPY[locale];
  const split = SPLIT[locale];
  return (
    <section aria-labelledby="tr-split" className="bg-white py-16 md:py-24">
      <div className={WRAP}>
        <div className="max-w-3xl mb-10">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">{c.kicker}</p>
          <h2 id="tr-split" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.06] text-[#0B1930]">{tightEnd(c.h2)}</h2>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2 rounded-[28px] overflow-hidden ring-1 ring-[#E2E8F0]">
          <Half data={split.analysis} n={c.past} />
          <Half data={split.acquisition} n={c.next} dark />
        </div>
        <p className="mt-5 flex gap-3 text-[15px] leading-relaxed text-[#475569]"><Info className="w-5 h-5 mt-0.5 shrink-0 text-[#C2410C]" aria-hidden="true" />{c.note}</p>
      </div>
    </section>
  );
}
