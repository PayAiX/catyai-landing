import { Check, Minus } from 'lucide-react';
import { lei, dec } from '../../profit-intel/format';
import { ITEMS, ATTRIBUTES, QUALITY_MAX, INTENTS, growth, PNL, PERIOD, item } from './ccData';
import { Panel, Pill, Metric, ProductPhoto } from './ccUi';

// Modulele Product, Buyer și Profit Intelligence (simulare demonstrativă, același set de date).

/* ── Product Intelligence ─────────────────────────────────────────────── */

function QualityRing({ value, max }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className="w-24 h-24" role="img" aria-label={`Calitatea fișei: ${value} din ${max}`}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8" />
      <circle cx="50" cy="50" r={r} fill="none" stroke="#FF7900" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${(value / max) * c} ${c}`} transform="rotate(-90 50 50)" />
      <text x="50" y="49" textAnchor="middle" className="fill-white" fontSize="22" fontWeight="800">{value}/{max}</text>
      <text x="50" y="66" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="9">atribute</text>
    </svg>
  );
}

const eligibility = (i) => (i.breakEven == null ? { tone: 'bad', label: 'Cost necunoscut' } : { tone: 'good', label: 'Eligibil comercial' });

export function ProductModule() {
  const lead = item('hermes');
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-4">
      <Panel className="flex flex-col">
        <div className="grid place-items-center rounded-xl bg-white p-5">
          <img src={lead.img} srcSet={lead.srcSet} sizes="(min-width:1024px) 300px, 70vw" alt={`${lead.brand} ${lead.name}`} width="640" height="640" loading="lazy" className="h-[200px] md:h-[230px] w-full object-contain" />
        </div>
        <div className="mt-4 flex items-center gap-4">
          <QualityRing value={lead.quality} max={QUALITY_MAX} />
          <div className="min-w-0">
            <p className="text-[17px] font-bold text-white">{lead.brand}</p>
            <p className="text-[14px] text-white/65">{lead.name}</p>
            <p className="mt-2 flex flex-wrap items-center gap-2"><span className="text-[15px] font-bold text-white">{lead.price}</span><Pill tone="good">Eligibil comercial</Pill></p>
          </div>
        </div>
      </Panel>
      <div className="grid gap-4">
        <Panel title="Fișa de produs · Hermès">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {ATTRIBUTES.map((a) => {
              const ok = !lead.missing.includes(a);
              return (
                <li key={a} className={`flex items-center gap-2 text-[14px] ${ok ? 'text-white/85' : 'text-[#FCD34D]'}`}>
                  {ok ? <Check className="w-4 h-4 text-[#34D399]" aria-hidden="true" /> : <Minus className="w-4 h-4" aria-hidden="true" />}
                  {a}<span className="sr-only">{ok ? ': complet' : ': de completat'}</span>
                </li>
              );
            })}
          </ul>
        </Panel>
        <Panel title="Calitatea catalogului">
          <ul className="space-y-3">
            {ITEMS.map((i) => {
              const e = eligibility(i);
              return (
                <li key={i.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                  <ProductPhoto p={i} className="w-10 h-10" />
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-white">{i.brand}</p>
                    <div className="mt-1.5 flex gap-1" aria-label={`${i.quality} din ${QUALITY_MAX} atribute`}>
                      {Array.from({ length: QUALITY_MAX }, (_, k) => <span key={k} className={`h-1.5 flex-1 rounded-full ${k < i.quality ? 'bg-[#FF7900]' : 'bg-white/12'}`} />)}
                    </div>
                  </div>
                  <Pill tone={e.tone}>{e.label}</Pill>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

/* ── Buyer Intelligence ───────────────────────────────────────────────── */

const W = 560;
const H = 200;
const PAD = 28;

function DemandChart() {
  const n = INTENTS[0].series.length;
  const x = (k) => PAD + (k * (W - PAD * 2)) / (n - 1);
  const y = (v) => H - PAD - (v / 100) * (H - PAD * 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Indicele cererii pe 12 săptămâni, pe trei intenții de cumpărare">
      {[0, 50, 100].map((v) => (
        <g key={v}>
          <line x1={PAD} x2={W - PAD} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.08)" />
          <text x={PAD - 8} y={y(v) + 4} textAnchor="end" fontSize="13" fill="rgba(255,255,255,0.4)">{v}</text>
        </g>
      ))}
      {INTENTS.map((it) => (
        <polyline key={it.id} fill="none" stroke={it.color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" points={it.series.map((v, k) => `${x(k)},${y(v)}`).join(' ')} />
      ))}
      {[0, 5, 11].map((k) => <text key={k} x={x(k)} y={H - 6} textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.4)">S{k + 1}</text>)}
    </svg>
  );
}

export function BuyerModule() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-4">
      <Panel title="Indicele cererii · 12 săptămâni">
        <DemandChart />
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {INTENTS.map((it) => <li key={it.id} className="flex items-center gap-2 text-[13px] text-white/75"><span className="w-3 h-[3px] rounded-full" style={{ background: it.color }} aria-hidden="true" />„{it.query}”</li>)}
        </ul>
      </Panel>
      <Panel title="Intenție → produse din catalog">
        <ul className="divide-y divide-white/10">
          {INTENTS.map((it) => {
            const g = growth(it.series);
            return (
              <li key={it.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[14.5px] font-semibold text-white">„{it.query}”</p>
                  <p className={`text-[15px] font-extrabold tabular-nums ${g >= 0 ? 'text-[#6EE7B7]' : 'text-[#FCA5A5]'}`}>{g > 0 ? '+' : ''}{g}%</p>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  {it.match.map((id) => <ProductPhoto key={id} p={item(id)} className="w-9 h-9" />)}
                  <span className="ml-1 text-[12.5px] text-white/55">{it.match.length} {it.match.length === 1 ? 'produs potrivit' : 'produse potrivite'}</span>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 rounded-xl bg-[#FF7900]/12 px-4 py-3 text-[13.5px] leading-snug text-[#FFD0A8]">Cererea pentru „parfum de damă cadou” a crescut de {(100 / 38).toFixed(1).replace('.', ',')} ori. Hermès are marja confirmată și poate primi mai mult buget.</p>
      </Panel>
    </div>
  );
}

/* ── Profit Intelligence ──────────────────────────────────────────────── */

const STEPS = [
  { label: 'Venit net', value: PNL.revenue, kind: 'total' },
  { label: 'Costul produselor', value: -PNL.cogs, kind: 'minus' },
  { label: 'Costuri variabile', value: -PNL.variable, kind: 'minus' },
  { label: 'Contribuție înainte de Ads', value: PNL.beforeAds, kind: 'total' },
  { label: 'Publicitate', value: -PNL.ads, kind: 'minus' },
  { label: 'Contribuție după Ads', value: PNL.afterAds, kind: 'total', accent: true },
];

function Waterfall() {
  const rows = STEPS.reduce((acc, step) => {
    const level = acc.length ? acc[acc.length - 1].level : 0;
    const start = step.kind === 'total' ? 0 : level + step.value;
    const next = step.kind === 'total' ? step.value : level + step.value;
    return [...acc, { ...step, start, width: Math.abs(step.value), level: next }];
  }, []);
  const pct = (v) => `${(v / PNL.revenue) * 100}%`;
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[minmax(0,150px)_minmax(0,1fr)_auto] md:grid-cols-[180px_minmax(0,1fr)_110px] items-center gap-3">
          <span className={`text-[13.5px] ${r.kind === 'total' ? 'font-bold text-white' : 'text-white/65'}`}>{r.label}</span>
          <span className="relative h-5 rounded bg-white/[0.04]">
            <span className={`absolute inset-y-0 rounded ${r.kind === 'minus' ? 'bg-[#F87171]/70' : r.accent ? 'bg-[#FF7900]' : 'bg-white/85'}`} style={{ left: pct(r.start), width: pct(r.width) }} />
          </span>
          <span className={`text-right text-[14px] font-bold tabular-nums ${r.value < 0 ? 'text-[#FCA5A5]' : 'text-white'}`}>{lei(r.value)}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProfitModule() {
  const known = ITEMS.filter((i) => i.contribution != null);
  const max = Math.max(...known.map((i) => Math.abs(i.contribution)));
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl bg-white/[0.04] ring-1 ring-white/10 p-5">
        <Metric label="Venit net" value={lei(PNL.revenue)} sub={PERIOD} />
        <Metric label="Contribuție după Ads" value={lei(PNL.afterAds)} tone="good" />
        <Metric label="ROAS" value={dec(PNL.roas)} />
        <Metric label="Prag de rentabilitate" value={dec(PNL.breakEven)} sub="ROAS minim" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-4">
        <Panel title="De la venit la contribuție"><Waterfall /></Panel>
        <Panel title="Contribuția pe produs, după Ads">
          <ul className="space-y-3">
            {known.map((i) => (
              <li key={i.id}>
                <div className="flex justify-between text-[13.5px]"><span className="text-white/80">{i.brand}</span><span className={`font-bold tabular-nums ${i.contribution < 0 ? 'text-[#FCA5A5]' : 'text-[#6EE7B7]'}`}>{lei(i.contribution)}</span></div>
                <div className="mt-1.5 grid grid-cols-2 h-2">
                  <span className="flex justify-end">{i.contribution < 0 && <span className="h-full rounded-l bg-[#F87171]" style={{ width: `${(Math.abs(i.contribution) / max) * 100}%` }} />}</span>
                  <span className="border-l border-white/25">{i.contribution > 0 && <span className="block h-full rounded-r bg-[#34D399]" style={{ width: `${(i.contribution / max) * 100}%` }} />}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[12.5px] text-white/50">{PNL.excluded.map((i) => i.brand).join(', ')}: exclus, costul de achiziție lipsește. Rămâne necunoscut, nu zero.</p>
        </Panel>
      </div>
    </div>
  );
}
