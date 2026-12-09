import { ArrowRight, ArrowDown, RotateCcw } from 'lucide-react';
import { LOOP, LOOP_EN } from './data';
import { useT } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: {
    loop: LOOP,
    eyebrow: 'Bucla comercială',
    title: 'De la semnal la rezultat măsurat. Apoi din nou.',
    lead: 'Nicio decizie nu ajunge în canale fără calculul economic și fără aprobarea ta. Rezultatele reale alimentează următoarea evaluare. Nu promitem identificarea persoanelor care vor cumpăra și nici controlul licitațiilor platformelor.',
    feedback: 'Bucla de feedback:',
    feedbackText: 'rezultatul verificat schimbă următoarea recomandare.',
  },
  en: {
    loop: LOOP_EN,
    eyebrow: 'The commercial loop',
    title: 'From signal to measured outcome. Then again.',
    lead: 'No decision reaches your channels without the economic calculation and without your approval. Real outcomes feed the next evaluation. We do not promise to identify the people who will buy, nor to control platform auctions.',
    feedback: 'Feedback loop:',
    feedbackText: 'the verified outcome shapes the next recommendation.',
  },
};

// Bucla comercială, din perspectiva comerciantului: ce obține la fiecare etapă.
// Desktop: orizontal; mobil/tabletă: vertical.

function Stage({ s, i, total }) {
  const isGuard = s.id === 'guard';
  return (
    <li className="cc-reveal relative flex flex-col">
      <article className={`flex-1 rounded-[22px] border p-5 ${isGuard ? 'border-[#FF7900] bg-[#FFF7F0]' : 'border-[#E2E8F0] bg-white'}`}>
        <p className="text-[11px] font-bold tabular-nums text-[#5B6779]">0{i + 1}</p>
        <h3 className={`mt-1 text-[17px] font-extrabold tracking-tight !text-[#0B1930] ${isGuard ? '!text-[#C2410C]' : ''}`}>{s.name}</h3>
        <p className="text-[12.5px] text-[#4E5A6D]">{s.ro}</p>
        <p className="mt-4 text-[13.5px] leading-snug font-semibold text-[#0B1930]">{s.out}</p>
      </article>
      {i < total - 1 && (
        <span className="grid place-items-center text-[#FF7900] xl:absolute xl:right-[-14px] xl:top-1/2 xl:-translate-y-1/2 xl:z-10 py-1.5 xl:py-0 " aria-hidden="true">
          <ArrowRight className="hidden xl:block w-5 h-5" /><ArrowDown className="xl:hidden w-5 h-5" />
        </span>
      )}
    </li>
  );
}

export default function DecisionLoop() {
  const c = useT(COPY);
  return (
    <section aria-labelledby="ci-loop" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#C2410C] mb-5">{c.eyebrow}</p>
            <h2 id="ci-loop" className="cc-display text-[36px] md:text-[52px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">{tightEnd(c.title)}</h2>
          </div>
          <p className="lg:col-span-5 text-[16.5px] leading-relaxed text-[#475569]">{c.lead}</p>
        </div>
        <ol className="grid xl:grid-cols-7 gap-0 xl:gap-4">
          {c.loop.map((s, i) => <Stage key={s.id} s={s} i={i} total={c.loop.length} />)}
        </ol>
        <div className="mt-6 xl:mt-8 flex items-center gap-3 rounded-2xl border border-dashed border-[#94A3B8] px-5 py-4 text-[14px] text-[#475569]">
          <RotateCcw className="w-5 h-5 shrink-0 text-[#FF7900]" aria-hidden="true" />
          <p><span className="font-bold text-[#0B1930]">{c.feedback}</span> {c.feedbackText}</p>
        </div>
      </div>
    </section>
  );
}
