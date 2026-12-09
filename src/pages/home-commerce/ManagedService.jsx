import { useRef, useState } from 'react';
import { CatalogVisual, CommercialVisual, ChannelVisual, ProfitVisual } from './ManagedVisuals';

// „Tu conduci afacerea. CatyAI optimizează performanța comercială.” (mandat 9.12.2026): înlocuiește
// secțiunea „Un serviciu administrat”. Patru etape ale platformei; pe desktop = taburi (ARIA tablist),
// pe mobil și tabletă = toate etapele, una sub alta. Echipa CatyAI operează platforma, clientul aprobă.

const STAGES = [
  { id: 'catalog', name: 'Catalog Intelligence', line: 'Fiecare produs, verificat câmp cu câmp: atribute, coduri, categorii, imagini.', team: 'Corectăm fișele și completăm datele lipsă.', you: 'Aprobi modificările înainte de publicare.', Visual: CatalogVisual },
  { id: 'commercial', name: 'Commercial Intelligence', line: 'Prețul tău față de piață și intenția reală a cumpărătorilor.', team: 'Urmărim competitivitatea și cererea pe fiecare produs.', you: 'Decizi prețurile și prioritățile.', Visual: CommercialVisual },
  { id: 'channel', name: 'Channel Intelligence', line: 'Același catalog, corect, pe fiecare canal de vânzare.', team: 'Conectăm și sincronizăm canalele.', you: 'Alegi canalele și bugetele.', Visual: ChannelVisual },
  { id: 'profit', name: 'Profit Intelligence', line: 'Ce rămâne după costuri, comisioane și publicitate.', team: 'Calculăm contribuția și semnalăm pierderile.', you: 'Aprobi deciziile de buget.', Visual: ProfitVisual },
];

function Roles({ s, dark = false }) {
  const t = dark ? 'text-white/55' : 'text-[#64748B]';
  const v = dark ? 'text-white/90' : 'text-[#0B1930]';
  return (
    <dl className="grid grid-cols-2 gap-4 text-[14px] leading-snug">
      <div><dt className={`text-[11.5px] font-bold uppercase tracking-wide ${t}`}>Echipa CatyAI</dt><dd className={`mt-1 ${v}`}>{s.team}</dd></div>
      <div><dt className={`text-[11.5px] font-bold uppercase tracking-wide ${t}`}>Tu</dt><dd className={`mt-1 ${v}`}>{s.you}</dd></div>
    </dl>
  );
}

function TabList({ active, onSelect }) {
  const refs = useRef([]);
  const onKey = (e, i) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + STAGES.length) % STAGES.length;
    onSelect(next);
    refs.current[next]?.focus();
  };
  return (
    <div role="tablist" aria-orientation="vertical" aria-label="Etapele platformei" className="hidden lg:flex flex-col gap-2">
      {STAGES.map((s, i) => {
        const on = i === active;
        return (
          <button
            key={s.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`ms-tab-${s.id}`}
            aria-selected={on}
            aria-controls={`ms-panel-${s.id}`}
            tabIndex={on ? 0 : -1}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`group text-left rounded-2xl px-5 py-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930] ${on ? 'bg-[#0B1930] text-white' : 'hover:bg-[#F5F7FA]'}`}
          >
            <span className={`block font-mono text-[12px] ${on ? 'text-[#FF7900]' : 'text-[#94A3B8]'}`}>0{i + 1}</span>
            <span className={`block mt-0.5 text-[18px] font-extrabold tracking-tight ${on ? 'text-white' : 'text-[#0B1930]'}`}>{s.name}</span>
            <span className={`block mt-1 text-[14px] leading-snug ${on ? 'text-white/70' : 'text-[#64748B]'}`}>{s.line}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function ManagedService() {
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="ms-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-16 items-end mb-12">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">Platformă proprie, operată de echipa CatyAI</p>
            <h2 id="ms-title" className="cc-display text-[34px] md:text-[46px] font-extrabold tracking-tight leading-[1.06] text-[#0B1930]">Tu conduci afacerea. CatyAI optimizează performanța comercială.</h2>
          </div>
          <p className="text-[17px] leading-relaxed text-[#475569]">Conectăm catalogul, cumpărătorii, canalele de vânzare și datele economice într-un singur sistem de inteligență comercială, administrat de echipa noastră.</p>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-8 lg:gap-12 items-start">
          <TabList active={active} onSelect={setActive} />
          <div className="space-y-14 lg:space-y-0">
            {STAGES.map((s, i) => {
              const Visual = s.Visual;
              return (
                <div key={s.id} id={`ms-panel-${s.id}`} role="tabpanel" aria-labelledby={`ms-tab-${s.id}`} className={i === active ? '' : 'lg:hidden'}>
                  <div className="lg:hidden mb-5">
                    <p className="font-mono text-[12px] text-[#C2410C]">0{i + 1}</p>
                    <h3 className="mt-0.5 text-[24px] font-extrabold tracking-tight text-[#0B1930]">{s.name}</h3>
                    <p className="mt-1 text-[16px] text-[#475569]">{s.line}</p>
                  </div>
                  <Visual />
                  <div className="mt-5 rounded-2xl bg-[#F5F7FA] px-5 py-4"><Roles s={s} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
