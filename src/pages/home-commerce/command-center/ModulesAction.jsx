import { ShieldCheck, ArrowRight } from 'lucide-react';
import { lei, lei2, dec } from '../../profit-intel/format';
import { ITEMS, ALLOCATION, SPEND_NOW, SPEND_NEXT, MONTHLY_CAP, MAX_SHIFT, MARKET, DECISIONS, adVerdict } from './ccData';
import { Panel, Pill, Metric, ProductPhoto } from './ccUi';
import { TONE } from './ccTone';

// Modulele Advertising, Marketplace și Decision & GUARD (simulare demonstrativă, același set de date).

/* ── Advertising Intelligence ─────────────────────────────────────────── */

const SW = 520;
const SH = 330;
const PL = 40;
const PR = 24;
const PT = 16;
const PB = 52;
const AX = { min: 2, max: 4.5 }; // pragul de rentabilitate (x)
const AY = { min: 1.5, max: 6 }; // ROAS (y)

function RoasScatter() {
  const known = ITEMS.filter((i) => i.breakEven != null);
  const x = (v) => PL + ((v - AX.min) / (AX.max - AX.min)) * (SW - PL - PR);
  const y = (v) => SH - PB - ((v - AY.min) / (AY.max - AY.min)) * (SH - PT - PB);
  const maxSpend = Math.max(...known.map((i) => i.spend));
  return (
    <svg viewBox={`0 0 ${SW} ${SH}`} className="w-full h-auto" role="img" aria-label="ROAS realizat comparat cu pragul de rentabilitate al fiecărui produs">
      <polygon points={`${x(AX.min)},${y(AX.min)} ${x(AX.max)},${y(AX.max)} ${x(AX.max)},${y(AY.max)} ${x(AX.min)},${y(AY.max)}`} fill="rgba(52,211,153,0.07)" />
      <line x1={x(AX.min)} y1={y(AX.min)} x2={x(AX.max)} y2={y(AX.max)} stroke="rgba(255,255,255,0.45)" strokeDasharray="5 5" />
      <text x={x(4.3)} y={y(4.3) + 24} fontSize="13" fill="rgba(255,255,255,0.55)" textAnchor="middle">ROAS = prag</text>
      <text x={x(2.1)} y={y(5.7)} fontSize="13" fill="rgba(110,231,183,0.9)">zona profitabilă</text>
      <line x1={PL} x2={SW - PR} y1={SH - PB} y2={SH - PB} stroke="rgba(255,255,255,0.15)" />
      {[2, 3, 4].map((v) => <text key={v} x={x(v)} y={SH - PB + 20} fontSize="13" fill="rgba(255,255,255,0.4)" textAnchor="middle">{v}</text>)}
      {[2, 4, 6].map((v) => <text key={v} x={PL - 10} y={y(v) + 4} fontSize="13" fill="rgba(255,255,255,0.4)" textAnchor="end">{v}</text>)}
      <text x={SW / 2} y={SH - 8} fontSize="13" fill="rgba(255,255,255,0.45)" textAnchor="middle">prag de rentabilitate (ROAS minim)</text>
      {known.map((i) => {
        const v = adVerdict(i);
        const color = { good: '#34D399', info: '#60A5FA', warn: '#FBBF24' }[v.tone];
        return (
          <g key={i.id}>
            <circle cx={x(i.breakEven)} cy={y(i.roas)} r={8 + (i.spend / maxSpend) * 10} fill={color} fillOpacity="0.85" />
            <text x={x(i.breakEven) + 22} y={y(i.roas) + 4} fontSize="14" fontWeight="700" fill="#fff">{i.brand.split(' ').pop()}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function AdsModule() {
  const max = Math.max(...ALLOCATION.map((a) => Math.max(a.current, a.recommended)));
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] gap-4">
      <Panel title="ROAS realizat față de prag">
        <RoasScatter />
        <p className="mt-2 text-[12.5px] text-white/50">Mărimea cercului = bugetul lunar. Sub linie, fiecare vânzare consumă bani.</p>
      </Panel>
      <Panel title="Alocarea capitalului · luna următoare">
        <ul className="space-y-3.5">
          {ALLOCATION.map((a) => (
            <li key={a.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2.5"><ProductPhoto p={ITEMS.find((i) => i.id === a.id)} className="w-8 h-8" /><span className="text-[14px] font-semibold text-white">{a.brand}</span></span>
                <Pill tone={a.verdict.tone}>{a.verdict.label}</Pill>
              </div>
              <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="space-y-1">
                  <span className="block h-1.5 rounded-full bg-white/25" style={{ width: `${(a.current / max) * 100}%` }} />
                  <span className={`block h-1.5 rounded-full ${TONE[a.verdict.tone].dot}`} style={{ width: `${Math.max((a.recommended / max) * 100, 1)}%` }} />
                </div>
                <span className="text-[12.5px] tabular-nums text-white/70 whitespace-nowrap">{lei(a.current)} → <b className="text-white">{lei(a.recommended)}</b></span>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
          <Metric label="Buget actual" value={lei(SPEND_NOW)} />
          <Metric label="Buget recomandat" value={lei(SPEND_NEXT)} tone="good" sub={`${lei(MONTHLY_CAP - SPEND_NEXT)} rămân în rezervă`} />
        </div>
      </Panel>
    </div>
  );
}

/* ── Marketplace Intelligence ─────────────────────────────────────────── */

export function MarketModule() {
  const prices = MARKET.offers.map((o) => o.price);
  const lo = Math.min(...prices) * 0.97;
  const hi = Math.max(...prices) * 1.02;
  const pos = (v) => `${((v - lo) / (hi - lo)) * 100}%`;
  const sorted = [...MARKET.offers].sort((a, b) => a.price - b.price);
  const you = MARKET.offers.find((o) => o.you);
  const best = sorted[0];
  const rank = sorted.indexOf(you) + 1;
  const gap = you.price - best.price;
  return (
    <div className="grid gap-4">
      <Panel>
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <ProductPhoto p={MARKET.photo} className="w-24 h-24" />
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/45">Același model, patru oferte</p>
            <p className="mt-1 text-[20px] font-bold text-white">{MARKET.product}</p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <Metric label="Poziția ta" value={`${rank} / ${sorted.length}`} />
            <Metric label="Față de minim" value={`+${lei2(gap)}`} tone="warn" sub={`+${dec((gap / best.price) * 100)}%`} />
            <Metric label="Cel mai mic preț" value={lei2(best.price)} sub={best.name} />
          </div>
        </div>
      </Panel>
      <Panel title="Scara de preț">
        <div className="relative mx-2 mt-10 mb-12 h-2 rounded-full bg-gradient-to-r from-[#34D399]/60 via-[#FBBF24]/50 to-[#F87171]/60">
          {sorted.map((o, k) => (
            <span key={o.name} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: pos(o.price) }}>
              <span className={`block rounded-full ring-4 ring-[#0B1930] ${o.you ? 'w-5 h-5 bg-[#FF7900]' : 'w-3.5 h-3.5 bg-white'}`} />
              <span className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[12.5px] ${k % 2 ? 'top-6' : 'bottom-6'} ${o.you ? 'font-bold text-[#FFB26B]' : 'text-white/75'}`}>{o.name} · {lei2(o.price)}</span>
            </span>
          ))}
        </div>
        <table className="w-full text-[14px]">
          <caption className="sr-only">Ofertele pentru același model</caption>
          <thead><tr className="text-left text-[12px] uppercase tracking-[0.12em] text-white/45"><th scope="col" className="pb-2 font-bold">Magazin</th><th scope="col" className="pb-2 font-bold text-right">Preț</th><th scope="col" className="pb-2 font-bold text-right">Față de tine</th><th scope="col" className="pb-2 font-bold text-right">Sursa</th></tr></thead>
          <tbody>
            {sorted.map((o) => (
              <tr key={o.name} className={`border-t border-white/10 ${o.you ? 'text-[#FFB26B] font-semibold' : 'text-white/85'}`}>
                <th scope="row" className="py-2.5 text-left font-[inherit]">{o.name}</th>
                <td className="py-2.5 text-right tabular-nums">{lei2(o.price)}</td>
                <td className="py-2.5 text-right tabular-nums">{o.you ? '—' : `${o.price - you.price > 0 ? '+' : '−'}${lei2(Math.abs(o.price - you.price))}`}</td>
                <td className="py-2.5 text-right text-white/55">{o.real ? 'preț real, 8.12.2026' : 'simulat'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-[13.5px] leading-relaxed text-white/70">CatyAI recomandă alinierea la cel mai mic preț doar dacă după ea contribuția produsului rămâne pozitivă.</p>
      </Panel>
    </div>
  );
}

/* ── Decision & GUARD ─────────────────────────────────────────────────── */

const FLOW = ['Recomandare', 'Dovezi', 'GUARD', 'Aprobare', 'Execuție'];

export function DecisionModule() {
  const used = SPEND_NEXT / MONTHLY_CAP;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-4">
      <Panel title="Registrul deciziilor">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 mb-5" aria-label="Fluxul unei decizii">
          {FLOW.map((f, k) => (
            <li key={f} className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-[12.5px] font-semibold ${k < 3 ? 'bg-white text-[#0B1930]' : k === 3 ? 'bg-[#FF7900] text-[#0B1930]' : 'bg-white/10 text-white/60'}`}>{f}</span>
              {k < FLOW.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-white/35" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <ul className="divide-y divide-white/10">
          {DECISIONS.map((d) => (
            <li key={d.id} className="py-3.5 first:pt-0 last:pb-0 grid md:grid-cols-[minmax(0,1fr)_auto] items-start gap-2 md:gap-4">
              <div className="min-w-0">
                <p className="text-[14.5px] font-semibold text-white"><span className="font-mono text-[12px] text-white/40 mr-2">{d.id}</span>{d.brand}: {lei(d.from)} → {lei(d.to)}</p>
                <p className="mt-0.5 text-[13px] text-white/60">{d.evidence}</p>
              </div>
              <span className="self-start"><Pill tone={d.status.startsWith('Blocată') ? 'bad' : 'warn'}>{d.status}</Pill></span>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="GUARD · protecția capitalului">
        <div className="flex items-center gap-3"><ShieldCheck className="w-8 h-8 text-[#FF7900]" aria-hidden="true" /><p className="text-[15px] font-semibold text-white">Bugetul recomandat respectă toate limitele.</p></div>
        <div className="mt-5">
          <div className="flex justify-between text-[13px] text-white/65"><span>Plafon lunar</span><span className="tabular-nums">{lei(SPEND_NEXT)} din {lei(MONTHLY_CAP)}</span></div>
          <div className="mt-2 h-2.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#FF7900]" style={{ width: `${used * 100}%` }} /></div>
        </div>
        <ul className="mt-5 space-y-2.5 text-[13.5px] text-white/80">
          <li className="flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-[#34D399]" aria-hidden="true" />Modificare maximă pe produs: ±{MAX_SHIFT * 100}% pe lună</li>
          <li className="flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-[#34D399]" aria-hidden="true" />Zero buget pe produse cu cost necunoscut</li>
          <li className="flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-[#34D399]" aria-hidden="true" />Nicio execuție fără aprobare înregistrată</li>
        </ul>
      </Panel>
    </div>
  );
}
