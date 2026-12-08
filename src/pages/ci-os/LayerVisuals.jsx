import { Check, X, Lock, Search } from 'lucide-react';

// Vizualuri mici, specifice fiecărui strat. Conținut ilustrativ (marcat în secțiune), nu date de producție.

function Market() {
  const intents = [['comparare', 72], ['cumpărare', 54], ['informare', 31]];
  return (
    <div className="space-y-3">
      <p className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-2 text-[12.5px] text-white/80"><Search className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />„căști birou anulare zgomot sub 1.200 lei”</p>
      {intents.map(([k, v]) => (
        <div key={k} className="flex items-center gap-3 text-[11.5px] text-white/55">
          <span className="w-20">{k}</span>
          <span className="h-1.5 flex-1 rounded-full bg-white/10"><span className="block h-full rounded-full bg-[#3B82F6]" style={{ width: `${v}%` }} /></span>
        </div>
      ))}
    </div>
  );
}

function Product() {
  const attrs = [['GTIN', true], ['Brand', true], ['Categorie Google', false], ['Preț = site', true], ['Imagine principală', true]];
  return (
    <ul className="grid grid-cols-1 gap-1.5">
      {attrs.map(([k, ok]) => (
        <li key={k} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-1.5 text-[12px] text-white/75">
          {k}{ok ? <Check className="w-3.5 h-3.5 text-[#22C55E]" aria-label="complet" /> : <X className="w-3.5 h-3.5 text-[#F87171]" aria-label="lipsă" />}
        </li>
      ))}
    </ul>
  );
}

function Economics() {
  const bars = [['Venit', 100, '#64748B'], ['Cost', 54, '#475569'], ['Ads', 18, '#475569'], ['Contrib.', 14, '#FF7900']];
  return (
    <div className="flex items-end gap-3 h-[112px]">
      {bars.map(([k, v, c]) => (
        <div key={k} className="flex-1 flex flex-col items-center gap-1.5">
          <span className="ci-bar w-full rounded-t-md" style={{ height: `${v}px`, background: c }} />
          <span className="text-[10.5px] text-white/50">{k}</span>
        </div>
      ))}
    </div>
  );
}

function Decision() {
  const rows = [['Investește', 'marjă pozitivă, cerere confirmată', '#22C55E'], ['Menține', 'date incomplete — se semnalează', '#F59E0B'], ['Oprește', 'cheltuială fără contribuție', '#F87171']];
  return (
    <div className="space-y-2">
      {rows.map(([k, t, c]) => (
        <div key={k} className="flex items-center gap-3 rounded-lg border border-white/10 px-3 py-2">
          <span className="w-2 h-2 rounded-full" style={{ background: c }} aria-hidden="true" />
          <span className="text-[12px] font-bold text-white w-[72px]">{k}</span>
          <span className="text-[11px] text-white/50">{t}</span>
        </div>
      ))}
      <p className="flex items-center gap-2 pt-1 text-[11px] text-[#A78BFA]"><Lock className="w-3.5 h-3.5" aria-hidden="true" />GUARD: nimic peste limitele autorizate</p>
    </div>
  );
}

function Execution() {
  const log = [['REGISTRY', 'decizie înregistrată'], ['GUARD', 'în limite · aprobat'], ['DISPATCHER', 'trimis spre canal'], ['FLUX', 'jurnalizat · verificat']];
  return (
    <div className="rounded-xl bg-black/30 border border-white/10 p-3 font-mono text-[11px] leading-relaxed">
      {log.map(([k, v]) => <p key={k}><span className="text-[#94A3B8]">{k.padEnd(10, ' ')}</span> <span className="text-white/70">{v}</span></p>)}
    </div>
  );
}

const VISUALS = { market: Market, product: Product, economics: Economics, decision: Decision, execution: Execution };

export default function LayerVisual({ id }) {
  const Visual = VISUALS[id];
  return Visual ? <Visual /> : null;
}
