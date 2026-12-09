import { ShieldCheck, UserCheck } from 'lucide-react';
import { lei, dec } from '../profit-intel/format';
import { WATERFALL, BELOW_CONTRIBUTION } from '../profit-intel/data';
import { ROWS, KPIS, WEEKS, SCENARIO, VERDICT_COUNTS, DECISIONS, adAction } from './heroShowcaseData';

// Cele cinci ecrane ale vitrinei din hero. Toate cifrele sunt demonstrative (vezi heroShowcaseData.js).

const TONE = {
  good: 'bg-[#ECFDF5] text-[#047857]',
  info: 'bg-[#EFF6FF] text-[#1D4ED8]',
  warn: 'bg-[#FFFBEB] text-[#B45309]',
  bad: 'bg-[#FEF2F2] text-[#B91C1C]',
};
const DOT = { good: 'bg-[#10B981]', info: 'bg-[#3B82F6]', warn: 'bg-[#F59E0B]', bad: 'bg-[#EF4444]' };

const fmt = (k) => (k.kind === 'lei' ? lei(k.value) : dec(k.value));

function Pill({ tone, children }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-bold ${TONE[tone]}`}><span className={`w-1.5 h-1.5 rounded-full ${DOT[tone]}`} aria-hidden="true" />{children}</span>;
}

function Card({ title, children, className = '' }) {
  return (
    <div className={`rounded-xl bg-white ring-1 ring-[#E2E8F0] p-4 ${className}`}>
      {title && <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#64748B] mb-3">{title}</p>}
      {children}
    </div>
  );
}

function Thumb({ row, size = 'w-11 h-11' }) {
  return <img src={row.img} srcSet={row.srcSet} sizes="96px" alt="" width="640" height="640" loading="lazy" className={`${size} shrink-0 rounded-lg bg-white object-contain ring-1 ring-[#E2E8F0]`} />;
}

export function OverviewPanel() {
  const max = Math.max(...WEEKS.map((w) => w.revenue));
  return (
    <div className="grid gap-4">
      <ul className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {KPIS.map((k) => (
          <li key={k.label} className="rounded-xl bg-white ring-1 ring-[#E2E8F0] px-4 py-3 last:col-span-2 md:last:col-span-1">
            <p className="text-[12px] font-semibold text-[#64748B]">{k.label}</p>
            <p className={`mt-1 text-[20px] font-extrabold tracking-tight tabular-nums ${k.value < 0 ? 'text-[#B91C1C]' : 'text-[#0B1930]'}`}>{fmt(k)}</p>
          </li>
        ))}
      </ul>
      <div className="grid md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-4">
        <Card title={`Venit (bare) și contribuție (cifre) · ${SCENARIO.period}`}>
          <ul className="flex items-end gap-4 h-[150px]" aria-label="Venit și contribuție pe săptămână">
            {WEEKS.map((w) => (
              <li key={w.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className={`text-[11.5px] font-bold tabular-nums ${w.contribution < 0 ? 'text-[#B91C1C]' : 'text-[#047857]'}`}>{lei(w.contribution)}</span>
                <span className="w-full max-w-[56px] rounded-t-md bg-[#0B1930]" style={{ height: `${(w.revenue / max) * 96}px` }} title={lei(w.revenue)} />
                <span className="text-[12px] font-semibold text-[#64748B]">{w.label}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Verdictul produselor">
          <ul className="space-y-2.5">
            {VERDICT_COUNTS.map((v) => (
              <li key={v.key} className="flex items-center justify-between gap-3">
                <Pill tone={v.tone}>{v.label}</Pill>
                <span className="text-[15px] font-extrabold tabular-nums text-[#0B1930]">{v.count}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12.5px] leading-snug text-[#64748B]">ROAS {dec(SCENARIO.roas)}, peste pragul de {dec(SCENARIO.breakEvenRoas)}: contribuția lunară rămâne pozitivă, dar ultimele două săptămâni sunt pe minus.</p>
        </Card>
      </div>
    </div>
  );
}

export function ProductsPanel() {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {ROWS.map((r) => (
        <li key={r.id} className="flex gap-3 rounded-xl bg-white ring-1 ring-[#E2E8F0] p-3">
          <Thumb row={r} size="w-16 h-16" />
          <div className="min-w-0">
            <p className="text-[11.5px] font-semibold text-[#64748B]">{r.category}</p>
            <p className="text-[14px] font-bold leading-snug text-[#0B1930] truncate">{r.title}</p>
            <p className="mt-1.5"><Pill tone={r.tone}>{r.verdictLabel}</Pill></p>
            <p className="mt-1.5 text-[12px] leading-snug text-[#475569]">{r.reason}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ProfitPanel() {
  const rows = [...WATERFALL, ...BELOW_CONTRIBUTION];
  return (
    <Card>
      <table className="w-full text-[14px]">
        <caption className="sr-only">Contul de profit, {SCENARIO.period}</caption>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className={`border-b border-[#F1F5F9] last:border-0 ${r.kind === 'total' ? 'font-bold text-[#0B1930]' : 'text-[#475569]'}`}>
              <th scope="row" className="py-2 pr-4 text-left font-[inherit]">{r.label}{r.note && <span className="block text-[12px] font-normal text-[#94A3B8]">{r.note}</span>}</th>
              <td className={`py-2 text-right tabular-nums whitespace-nowrap ${r.value < 0 && r.accent ? 'text-[#B91C1C]' : ''}`}>
                {r.value == null ? <span className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11.5px] font-bold uppercase tracking-wide text-[#64748B]">Necunoscut</span> : lei(r.value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export function AdsPanel() {
  return (
    <Card className="!p-0 overflow-x-auto">
      <table className="w-full min-w-[560px] text-[14px]">
        <caption className="sr-only">ROAS curent comparat cu pragul fiecărui produs</caption>
        <thead>
          <tr className="text-left text-[12px] font-bold uppercase tracking-[0.1em] text-[#64748B] border-b border-[#E2E8F0]">
            <th scope="col" className="px-4 py-3">Produs</th>
            <th scope="col" className="px-4 py-3 text-right">ROAS</th>
            <th scope="col" className="px-4 py-3 text-right">Prag</th>
            <th scope="col" className="px-4 py-3">Recomandare</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => {
            const a = adAction(r);
            return (
              <tr key={r.id} className="border-b border-[#F1F5F9] last:border-0">
                <th scope="row" className="px-4 py-2.5 text-left font-semibold text-[#0B1930]"><span className="flex items-center gap-2.5"><Thumb row={r} size="w-9 h-9" />{r.title}</span></th>
                <td className="px-4 py-2.5 text-right tabular-nums">{dec(r.roas)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums">{r.breakEvenRoas == null ? '—' : dec(r.breakEvenRoas)}</td>
                <td className="px-4 py-2.5"><Pill tone={a.tone}>{a.label}</Pill></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}

export function DecisionPanel() {
  return (
    <ul className="grid gap-3">
      {DECISIONS.map((d) => (
        <li key={d.id} className="grid md:grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-xl bg-white ring-1 ring-[#E2E8F0] p-4">
          <div className="min-w-0">
            <p className="font-mono text-[12px] text-[#94A3B8]">{d.id}</p>
            <p className="text-[15px] font-bold leading-snug text-[#0B1930]">{d.action}</p>
            <p className="mt-1 text-[13px] text-[#475569]"><span className="font-semibold">Dovadă:</span> {d.evidence}</p>
            <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#475569]"><ShieldCheck className="w-4 h-4 text-[#0B1930] shrink-0" aria-hidden="true" />{d.guard}</p>
          </div>
          <div className="flex md:flex-col md:items-end gap-2">
            <Pill tone={d.tone}>{d.status}</Pill>
            <span className="inline-flex items-center gap-1 text-[12px] text-[#64748B]"><UserCheck className="w-3.5 h-3.5" aria-hidden="true" />Responsabil comercial</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
