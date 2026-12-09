import { Cpu, FileCheck2, Network } from 'lucide-react';
import { ECOSYSTEM } from './brandEcosystem';

// „Ecosistemul tehnologic CatyAI” (mandat OFFICIAL BRAND ASSETS, 9.12.2026). Întâi tehnologia proprie,
// apoi cele patru grupuri, separate vizual. Logo-urile sunt fișiere locale (fără hotlinking), în culorile
// originale, fără efecte; proporțiile se păstrează (înălțime fixă, lățime automată).

const OWN_TECH = [
  { icon: Cpu, name: 'Commercial Intelligence OS', line: 'Platforma proprie care leagă catalogul, cumpărătorii, canalele și economia comenzilor.' },
  { icon: FileCheck2, name: 'Fișe de produs semnate digital', line: 'Fiecare fișă publicată poartă o semnătură EdDSA verificabilă public.' },
  { icon: Network, name: 'GEO Gateway', line: 'Catalogul, pregătit pentru căutarea din asistenții AI.' },
];

const DOT = { 'Integrare activă': 'bg-[#10B981]', 'Integrare parțială': 'bg-[#F59E0B]', Planificat: 'bg-[#CBD5E1]' };

function Logo({ item }) {
  if (!item.logo) return <span className="text-[17px] font-extrabold tracking-tight text-[#0B1930] text-center leading-tight">{item.name}</span>;
  const square = item.w / item.h < 1.6;
  return (
    <span className="flex items-center gap-2.5">
      <img src={item.logo} width={item.w} height={item.h} alt={item.label ? '' : item.name} loading="lazy" className={`${item.size || (square ? 'h-10' : 'h-7')} w-auto max-w-[150px] object-contain`} />
      {item.label && <span className="text-[18px] font-bold tracking-tight text-[#0B1930]">{item.label}</span>}
    </span>
  );
}

function Group({ group, index }) {
  return (
    <div className="border-t border-[#E2E8F0] pt-6">
      <h3 className="flex items-baseline gap-3 text-[15px] font-bold text-[#0B1930]"><span className="font-mono text-[12px] text-[#C2410C]">0{index + 1}</span>{group.title}</h3>
      <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {group.items.map((item) => (
          <li key={item.name} className="flex flex-col rounded-2xl bg-white ring-1 ring-[#E2E8F0]">
            <span className="flex-1 grid place-items-center min-h-[92px] px-4 py-4">
              <Logo item={item} />
            </span>
            <span className="flex items-center gap-1.5 border-t border-[#F1F5F9] px-4 py-2 text-[12.5px] text-[#475569]">
              {DOT[item.note] && <span className={`w-1.5 h-1.5 rounded-full ${DOT[item.note]}`} aria-hidden="true" />}
              {item.logo && !item.label ? <span><span className="sr-only">{item.name}: </span>{item.note}</span> : item.note}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechEcosystem() {
  return (
    <section aria-labelledby="tech-eco" className="bg-[#F5F7FA] py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12 lg:gap-16">
        <div>
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">Technology &amp; Partner Ecosystem</p>
          <h2 id="tech-eco" className="cc-display text-[32px] md:text-[40px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Ecosistemul tehnologic CatyAI</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-[#475569]">Tehnologie proprie, conectată la platformele pe care se vinde și la modelele AI pe care le folosește.</p>
          <ul className="mt-8 space-y-px rounded-2xl overflow-hidden bg-white/10 ring-1 ring-[#0B1930]">
            {OWN_TECH.map((t) => {
              const Icon = t.icon;
              return (
                <li key={t.name} className="bg-[#0B1930] p-5 text-white">
                  <p className="flex items-center gap-2.5 text-[15.5px] font-bold"><Icon className="w-5 h-5 text-[#FF7900]" strokeWidth={1.75} aria-hidden="true" />{t.name}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-white/65">{t.line}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="space-y-10">
          {ECOSYSTEM.map((g, i) => <Group key={g.id} group={g} index={i} />)}
          <p className="text-[12.5px] text-[#64748B]">Mărcile și logo-urile aparțin proprietarilor lor.</p>
        </div>
      </div>
    </section>
  );
}
