import { Cpu, FileCheck2, Network, ShoppingBag } from 'lucide-react';
import { PARTNER_MARKS } from './partnerMarks';

// Technology & Partner Ecosystem (mandat 9.12.2026). CatyAI apare întâi ca tehnologie proprie;
// parteneriatele vin după, separat vizual.
//
// Parteneriatele Anthropic și OpenAI sunt confirmate de owner (9.12.2026). Se afișează marca oficială a
// companiei + statutul; dacă ownerul trimite insigna oficială de partener, se pune în `badge` și o înlocuiește.
const PARTNERS = [
  { id: 'anthropic', name: 'Anthropic', models: 'Modelele Claude', badge: null },
  { id: 'openai', name: 'OpenAI', models: 'Modelele GPT', badge: null },
];

const OWN_TECH = [
  { icon: Cpu, name: 'Commercial Intelligence OS', line: 'Platforma proprie care leagă catalogul, cumpărătorii, canalele și economia comenzilor.' },
  { icon: FileCheck2, name: 'Fișe de produs semnate digital', line: 'Fiecare fișă publicată poartă o semnătură EdDSA verificabilă public.' },
  { icon: Network, name: 'GEO Gateway', line: 'Catalogul, pregătit pentru căutarea din asistenții AI.' },
];

function Partners() {
  return (
    <div>
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/45">Parteneriate oficiale</p>
      <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 gap-4">
        {PARTNERS.map((p) => (
          <li key={p.id} className="flex items-center gap-4 rounded-2xl bg-white/[0.04] ring-1 ring-white/10 px-5 py-4">
            {p.badge
              ? <img src={p.badge.src} width={p.badge.width} height={p.badge.height} alt={`${p.name} — insignă de partener`} loading="lazy" className="h-12 w-auto" />
              : <svg viewBox="0 0 24 24" className="w-9 h-9 shrink-0" fill="#FFFFFF" role="img" aria-label={`Logo ${p.name}`}><path d={PARTNER_MARKS[p.id]} /></svg>}
            <span>
              <span className="block text-[18px] font-bold tracking-tight">{p.name}</span>
              <span className="block text-[13.5px] text-white/65">Partener · {p.models} în motoarele CatyAI</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechEcosystem() {
  return (
    <section aria-labelledby="tech-eco" className="bg-[#071222] text-white py-16 md:py-20">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-16">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-4">Technology &amp; Partner Ecosystem</p>
            <h2 id="tech-eco" className="cc-display text-[28px] md:text-[34px] font-extrabold tracking-tight leading-[1.1] !text-white">Tehnologie proprie. Integrată în ecosistemul comercial.</h2>
          </div>
          <div className="space-y-10">
            <ul className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-3 gap-px rounded-2xl overflow-hidden bg-white/10 ring-1 ring-white/10">
              {OWN_TECH.map((t) => {
                const Icon = t.icon;
                return (
                  <li key={t.name} className="bg-[#0B1930] p-6">
                    <Icon className="w-6 h-6 text-[#FF7900]" strokeWidth={1.75} aria-hidden="true" />
                    <p className="mt-4 text-[16px] font-bold">{t.name}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-white/65">{t.line}</p>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-t border-white/10 pt-8">
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-white/[0.06]"><ShoppingBag className="w-6 h-6 text-white" strokeWidth={1.75} aria-hidden="true" /></span>
              <div>
                <p className="text-[16px] font-bold">Comparison Shopping Service (CSS) în Google Shopping</p>
                <p className="text-[14px] text-white/65">CatyAI listează produsele în Google Shopping ca serviciu de comparare a prețurilor.</p>
              </div>
            </div>
            <Partners />
          </div>
        </div>
      </div>
    </section>
  );
}
