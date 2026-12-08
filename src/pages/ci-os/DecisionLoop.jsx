import { ArrowRight, ArrowDown, RotateCcw } from 'lucide-react';
import { LOOP } from './data';

// Circuitul de decizie: SIGNALS → … → MEASUREMENT, cu bucla de feedback spre INTELLIGENCE.
// Desktop: orizontal; mobil/tabletă: vertical. Fiecare etapă: ce intră, ce procesează, ce produce.

function Stage({ s, i }) {
  const isGuard = s.id === 'guard';
  return (
    <li className="cc-reveal relative flex flex-col">
      <article className={`flex-1 rounded-[22px] border p-5 ${isGuard ? 'border-[#FF7900] bg-[#FFF7F0]' : 'border-[#E2E8F0] bg-white'}`}>
        <p className="text-[11px] font-bold tabular-nums text-[#94A3B8]">0{i + 1}</p>
        <h3 className={`mt-1 text-[17px] font-extrabold tracking-tight !text-[#0B1930] ${isGuard ? '!text-[#C2410C]' : ''}`}>{s.name}</h3>
        <p className="text-[12.5px] text-[#64748B]">{s.ro}</p>
        <dl className="mt-4 space-y-2.5 text-[12.5px] leading-snug">
          <div><dt className="font-bold uppercase tracking-[0.1em] text-[10.5px] text-[#94A3B8]">Intră</dt><dd className="text-[#334155]">{s.in}</dd></div>
          <div><dt className="font-bold uppercase tracking-[0.1em] text-[10.5px] text-[#94A3B8]">Procesează</dt><dd className="text-[#334155]">{s.does}</dd></div>
          <div><dt className="font-bold uppercase tracking-[0.1em] text-[10.5px] text-[#FF7900]">Produce</dt><dd className="font-semibold text-[#0B1930]">{s.out}</dd></div>
        </dl>
      </article>
      {i < LOOP.length - 1 && (
        <span className="grid place-items-center text-[#FF7900] xl:absolute xl:right-[-14px] xl:top-1/2 xl:-translate-y-1/2 xl:z-10 py-1.5 xl:py-0 " aria-hidden="true">
          <ArrowRight className="hidden xl:block w-5 h-5" /><ArrowDown className="xl:hidden w-5 h-5" />
        </span>
      )}
    </li>
  );
}

export default function DecisionLoop() {
  return (
    <section aria-labelledby="ci-loop" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">Commercial Decision Loop</p>
            <h2 id="ci-loop" className="cc-display text-[36px] md:text-[52px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">De la semnal la rezultat măsurat. Apoi din nou.</h2>
          </div>
          <p className="lg:col-span-5 text-[16.5px] leading-relaxed text-[#475569]">Nicio decizie nu ajunge în canale fără economie și fără GUARD. Rezultatele reale alimentează următoarea evaluare. Nu promitem identificarea persoanelor care vor cumpăra și nici controlul licitațiilor platformelor.</p>
        </div>
        <ol className="grid xl:grid-cols-7 gap-0 xl:gap-4">
          {LOOP.map((s, i) => <Stage key={s.id} s={s} i={i} />)}
        </ol>
        <div className="mt-6 xl:mt-8 flex items-center gap-3 rounded-2xl border border-dashed border-[#94A3B8] px-5 py-4 text-[14px] text-[#475569]">
          <RotateCcw className="w-5 h-5 shrink-0 text-[#FF7900]" aria-hidden="true" />
          <p><span className="font-bold text-[#0B1930]">Bucla de feedback:</span> rezultatul verificat din Measurement se întoarce în Intelligence și schimbă următoarea decizie.</p>
        </div>
      </div>
    </section>
  );
}
