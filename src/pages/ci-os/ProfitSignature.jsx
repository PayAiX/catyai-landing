import { ArrowRight, AlertTriangle } from 'lucide-react';
import { WATERFALL, PROVENANCE, WATERFALL_EN, PROVENANCE_EN } from './data';
import { useLocalize, useT } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// Secțiunea-semnătură Profit Intelligence: waterfall pe o comandă ilustrativă, cu proveniența
// fiecărei cifre (VERIFIED / DECLARED / ESTIMATED / UNKNOWN). Cifre demonstrative, nu rezultate reale.
// Indicatorii sunt calculați din aceleași rânduri, ca să arate de ce ROAS-ul nu e profit.

const eur = (n) => `${new Intl.NumberFormat('ro-RO').format(Math.abs(n))} €`;
const REVENUE = WATERFALL[0].value;
const ADS = -WATERFALL.find((r) => r.label === 'Cost publicitar').value;
const CONTRIBUTION = WATERFALL[WATERFALL.length - 1].value;
const BEFORE_ADS = CONTRIBUTION + ADS;
const ROAS = (REVENUE / ADS).toFixed(1).replace('.', ',');
const BREAK_EVEN_ROAS = (REVENUE / BEFORE_ADS).toFixed(1).replace('.', ',');
const MARGIN = Math.round((CONTRIBUTION / REVENUE) * 100);

const COPY = {
  ro: {
    rows: WATERFALL,
    prov: PROVENANCE,
    figTitle: 'O comandă · contribuție economică',
    demo: 'Exemplu ilustrativ · cifre demonstrative',
    chartLabel: `Exemplu ilustrativ: din ${eur(REVENUE)} venit net rămân ${eur(CONTRIBUTION)} contribuție economică după cost marfă, costuri operaționale, publicitate și retururi.`,
    unknownText: 'costul de depozitare nu a fost furnizat. Este semnalat ca lipsă, nu inventat, iar contribuția se raportează cu nivel de încredere redus.',
    title: 'Veniturile nu sunt profit. CatyAI analizează diferența.',
    lead: 'Ce rămâne după costul mărfii, costurile operaționale atribuibile, publicitate și retururi. Fiecare cifră își declară proveniența; datele lipsă sunt semnalate, nu completate din presupuneri.',
    roasNote: 'arată bine…',
    contribution: 'Contribuție economică',
    contributionNote: `…dar rămân ${eur(CONTRIBUTION)}`,
    breakEven: 'Prag de rentabilitate',
    breakEvenNote: 'sub el, reclama pierde bani',
    maxBudget: 'Buget maxim fără pierdere',
    maxBudgetNote: 'pe această comandă',
    cta: 'Descoperă Profit Intelligence',
  },
  en: {
    rows: WATERFALL_EN,
    prov: PROVENANCE_EN,
    figTitle: 'One order · economic contribution',
    demo: 'Illustrative example · demo figures',
    chartLabel: `Illustrative example: of ${eur(REVENUE)} net revenue, ${eur(CONTRIBUTION)} of economic contribution remains after cost of goods, operating costs, advertising and returns.`,
    unknownText: 'the storage cost was not provided. It is flagged as missing, not invented, and the contribution is reported with a lower confidence level.',
    title: 'Revenue is not profit. CatyAI analyzes the difference.',
    lead: 'What remains after cost of goods, attributable operating costs, advertising and returns. Every figure declares its provenance; missing data is flagged, not filled in with assumptions.',
    roasNote: 'looks good…',
    contribution: 'Economic contribution',
    contributionNote: `…but only ${eur(CONTRIBUTION)} remains`,
    breakEven: 'Break-even point',
    breakEvenNote: 'below it, the ad loses money',
    maxBudget: 'Maximum budget without loss',
    maxBudgetNote: 'on this order',
    cta: 'Explore Profit Intelligence',
  },
};

const CHART_H = 260;
const scale = (v) => (Math.abs(v) / REVENUE) * CHART_H;

function bars(rows) {
  let level = REVENUE;
  return rows.map((r) => {
    if (r.kind === 'total') return { ...r, top: 0, h: scale(r.value) };
    if (r.kind === 'result') return { ...r, top: CHART_H - scale(r.value), h: scale(r.value) };
    const top = CHART_H - scale(level);
    level += r.value;
    return { ...r, top, h: scale(r.value) };
  });
}

function Waterfall() {
  const c = useT(COPY);
  const items = bars(c.rows);
  return (
    <figure className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:p-8">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/50">{c.figTitle}</span>
        <span className="rounded-full bg-[#F59E0B]/15 px-3 py-1 text-[12px] font-bold text-[#FBBF24]">{c.demo}</span>
      </figcaption>
      <div className="relative grid grid-cols-6 gap-2 md:gap-4" style={{ height: CHART_H }} role="img" aria-label={c.chartLabel}>
        <span className="absolute left-0 right-0 border-t border-dashed border-white/15" style={{ top: CHART_H - scale(BEFORE_ADS) }} aria-hidden="true" />
        {items.map((b) => (
          <div key={b.label} className="relative">
            <span className="ci-bar absolute left-0 right-0 rounded-md" style={{ top: b.top, height: Math.max(b.h, 3), background: b.kind === 'result' ? '#FF7900' : b.kind === 'total' ? '#E2E8F0' : '#334155', boxShadow: `inset 0 -3px 0 ${c.prov[b.prov].color}` }} />
            <span className="absolute left-0 right-0 text-center text-[12px] md:text-[13px] font-bold text-white" style={{ top: Math.max(b.top - 20, 0) }}>{b.value < 0 ? '−' : ''}{eur(b.value)}</span>
          </div>
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-6 gap-2 md:gap-4">
        {c.rows.map((r) => (
          <li key={r.label} className="text-[11px] md:text-[12px] leading-tight">
            <span className="block font-semibold text-white/80">{r.label}</span>
            <span className="mt-1 inline-flex items-center gap-1 font-bold" style={{ color: c.prov[r.prov].color }}><span className="w-1.5 h-1.5 rounded-full" style={{ background: c.prov[r.prov].color }} aria-hidden="true" />{r.prov}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-start gap-2 rounded-xl bg-white/[0.04] px-4 py-3 text-[12.5px] text-white/60">
        <AlertTriangle className="w-4 h-4 shrink-0 text-[#5B6779] mt-0.5" aria-hidden="true" />
        <span><span className="font-bold text-[#CBD5E1]">UNKNOWN:</span> {c.unknownText}</span>
      </p>
    </figure>
  );
}

function Kpi({ label, value, note, accent }) {
  return (
    <div className="border-t border-white/10 pt-5">
      <dt className="text-[13px] text-white/50">{label}</dt>
      <dd className={`mt-1 cc-display text-[34px] md:text-[40px] font-extrabold tracking-tight ${accent ? 'text-[#FF7900]' : 'text-white'}`}>{value}</dd>
      <dd className="text-[13px] text-white/60">{note}</dd>
    </div>
  );
}

export default function ProfitSignature() {
  const c = useT(COPY);
  const localize = useLocalize();
  return (
    <section aria-labelledby="ci-profit" className="relative overflow-hidden bg-[#0B1930] text-white py-24 md:py-32">
      <div className="relative mx-auto max-w-[1360px] px-5 md:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
        <div className="cc-reveal">
          <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">Profit Intelligence</p>
          <h2 id="ci-profit" className="cc-display text-[38px] md:text-[56px] font-extrabold tracking-tight leading-[1.03] !text-white">{tightEnd(c.title)}</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-white/65">{c.lead}</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6">
            <Kpi label="ROAS" value={ROAS} note={c.roasNote} />
            <Kpi label={c.contribution} value={`${MARGIN}%`} note={c.contributionNote} accent />
            <Kpi label={c.breakEven} value={`ROAS ${BREAK_EVEN_ROAS}`} note={c.breakEvenNote} />
            <Kpi label={c.maxBudget} value={eur(BEFORE_ADS)} note={c.maxBudgetNote} />
          </dl>
          <ul className="mt-10 grid grid-cols-2 gap-3">
            {Object.entries(c.prov).map(([k, p]) => (
              <li key={k} className="flex items-start gap-2 text-[13px]"><span className="mt-1.5 w-2 h-2 shrink-0 rounded-full" style={{ background: p.color }} aria-hidden="true" /><span><span className="font-bold text-white">{p.label}</span> <span className="text-white/50">— {p.ro}</span></span></li>
            ))}
          </ul>
          <a href={localize('/profit-intelligence')} className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-7 py-4 text-[16px] font-bold text-[#071222] hover:bg-[#FF8D26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.cta} <ArrowRight className="w-5 h-5" aria-hidden="true" /></a>
        </div>
        <div className="cc-reveal min-w-0 overflow-x-auto"><div className="min-w-[560px]"><Waterfall /></div></div>
      </div>
    </section>
  );
}
