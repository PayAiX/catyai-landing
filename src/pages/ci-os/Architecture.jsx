import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { LAYERS } from './data';
import LayerVisual from './LayerVisuals';

// Arhitectura pe straturi: datele urcă de la piață și produs spre economie, decizie și execuție.
// Axul din stânga e conexiunea dintre straturi (circuitul aprobat), nu un ornament.

function Engine({ e, tone }) {
  const Icon = e.icon;
  return (
    <li className="flex gap-3">
      <span className="grid place-items-center w-9 h-9 shrink-0 rounded-xl border" style={{ borderColor: `${tone}55`, background: `${tone}14` }}>
        <Icon className="w-4 h-4" style={{ color: tone }} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span>
        <span className="block text-[14.5px] font-bold text-white leading-tight">{e.name}{e.alias && <span className="font-semibold text-white/45"> · {e.alias}</span>}</span>
        <span className="block mt-1 text-[13.5px] leading-snug text-white/55">{e.text}</span>
      </span>
    </li>
  );
}

function Layer({ l, last }) {
  return (
    <li className="cc-reveal relative pl-12 md:pl-20">
      <span className="absolute left-[15px] md:left-[31px] top-8 grid place-items-center w-4 h-4 -translate-x-1/2 rounded-full border-2" style={{ borderColor: l.tone, background: '#071222' }} aria-hidden="true">
        <span className="ci-pulse w-1.5 h-1.5 rounded-full" style={{ background: l.tone }} />
      </span>
      {!last && <span className="absolute left-[15px] md:left-[31px] top-12 bottom-[-28px] w-px -translate-x-1/2" style={{ background: `linear-gradient(${l.tone}, rgba(255,255,255,0.08))` }} aria-hidden="true" />}
      <article className="ci-layer rounded-[28px] border border-white/10 bg-white/[0.02] p-6 md:p-8 grid lg:grid-cols-[0.9fr_1.3fr_0.9fr] gap-8 lg:gap-10" style={{ boxShadow: `inset 3px 0 0 ${l.tone}` }}>
        <header>
          <p className="text-[12px] font-bold tracking-[0.18em] uppercase" style={{ color: l.tone }}>Layer {l.n}</p>
          <h3 className="mt-3 cc-display text-[22px] md:text-[26px] font-extrabold tracking-tight leading-tight !text-white">{l.name}</h3>
          <p className="mt-1 text-[14px] text-white/45">{l.ro}</p>
          <p className="mt-4 text-[15.5px] leading-relaxed text-white/70">{l.pitch}</p>
        </header>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-5 content-start">
          {l.engines.map((e) => <Engine key={e.name} e={e} tone={l.tone} />)}
        </ul>
        <div className="rounded-2xl bg-[#0B1930] border border-white/8 p-4 self-start" aria-hidden="true">
          <LayerVisual id={l.id} />
        </div>
      </article>
    </li>
  );
}

export default function Architecture() {
  const ref = useRef(null);
  // Linkurile spre #arhitectura (ex. din hero) deschid secțiunea pliată.
  useEffect(() => {
    const open = () => { if (window.location.hash === '#arhitectura' && ref.current) ref.current.open = true; };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  return (
    <section id="arhitectura" aria-labelledby="ci-arch-summary" className="relative bg-[#F5F7FA] scroll-mt-20">
      <details ref={ref} className="group mx-auto max-w-[1360px] px-5 md:px-8 py-10">
        <summary id="ci-arch-summary" className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[24px] bg-white px-7 py-6 ring-1 ring-[#E2E8F0] hover:ring-[#0B1930]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1930] transition [&::-webkit-details-marker]:hidden">
          <span>
            <span className="block text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900]">Pentru echipele tehnice</span>
            <span className="mt-2 block text-[22px] md:text-[26px] font-extrabold tracking-tight text-[#0B1930]">Explorează arhitectura tehnologică</span>
            <span className="mt-1 block text-[16px] text-[#475569]">Cele cinci straturi ale sistemului și motoarele care le alimentează.</span>
          </span>
          <ChevronDown className="w-7 h-7 shrink-0 text-[#0B1930] transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
      <div className="mt-6 rounded-[28px] bg-[#071222] text-white px-5 md:px-10 pt-12 pb-14">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14 md:mb-16">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">Commercial Intelligence Architecture</p>
            <h3 id="ci-arch" className="cc-display text-[30px] md:text-[40px] font-extrabold tracking-tight leading-[1.04] !text-white">Cinci straturi tehnologice, un singur sistem.</h3>
          </div>
          <p className="lg:col-span-5 text-[17px] leading-relaxed text-white/60">Motoarele nu sunt produse separate: fiecare strat folosește rezultatul celui de dedesubt și îl predă celui de deasupra, până la execuția autorizată.</p>
        </div>
        <ol className="space-y-7">
          {LAYERS.map((l, i) => <Layer key={l.id} l={l} last={i === LAYERS.length - 1} />)}
        </ol>
        <p className="mt-8 text-[13px] text-white/40">Vizualurile din dreapta fiecărui strat sunt exemple ilustrative. Disponibilitatea fiecărei funcții diferă în funcție de comerciant și integrare.</p>
      </div>
      </details>
    </section>
  );
}
