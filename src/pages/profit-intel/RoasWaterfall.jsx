import { useLocale } from '../../i18n';
import { piData } from './dataLocale';
import { Kicker, DemoBadge, Unknown } from './ui';
import { WRAP, moneyFor } from './format';
import { tightEnd } from '../intel-shared/tightEnd';

// „Un ROAS ridicat nu garantează profitul": waterfall real (barele de scădere pornesc de la totalul
// anterior), contribuția separată de profitul net, costurile necunoscute afișate ca necunoscute.

function steps(WATERFALL) {
  let running = 0;
  return WATERFALL.map((row) => {
    if (row.kind === 'total') {
      running = row.value;
      return { ...row, from: 0, to: row.value };
    }
    const from = running + row.value;
    const bar = { ...row, from, to: running };
    running = from;
    return bar;
  });
}

const BAR = { total: 'bg-[#0B1930]', minus: 'bg-[#F87171]' };

const COPY = {
  ro: {
    waterfall: 'Waterfall comercial', demo: 'Scenariu demonstrativ',
    netNote: 'Contribuția comercială nu este profit net. Fără costurile fixe, profitul net rămâne necunoscut, nu zero.',
    kicker: 'ROAS nu este profit', title: 'Un ROAS ridicat nu garantează profitul.',
    text: 'Costul produselor, transportul, comisioanele și retururile schimbă rezultatul fiecărei comenzi. CatyAI calculează contribuția economică și pragul ROAS de la care publicitatea începe să coste bani.',
    reported: 'ROAS raportat', breakEven: 'Prag ROAS', remains: 'Rămâne după Ads',
    scenario: (roas, after, rev) => `În scenariu, un ROAS de ${roas} lasă doar ${after} din ${rev} venit net. Costurile necunoscute sunt marcate ca atare, nu tratate ca zero.`,
  },
  en: {
    waterfall: 'Commercial waterfall', demo: 'Demo scenario',
    netNote: 'Commercial contribution is not net profit. Without fixed costs, net profit remains unknown, not zero.',
    kicker: 'ROAS is not profit', title: 'A high ROAS does not guarantee profit.',
    text: 'Cost of goods, shipping, fees and returns change the outcome of every order. CatyAI calculates the economic contribution and the break-even ROAS below which advertising starts to cost money.',
    reported: 'Reported ROAS', breakEven: 'Break-even ROAS', remains: 'Left after ads',
    scenario: (roas, after, rev) => `In this scenario, a ROAS of ${roas} leaves only ${after} out of ${rev} in net revenue. Unknown costs are flagged as such, not treated as zero.`,
  },
};

function Waterfall({ c, d, lei }) {
  const { SCENARIO: S, BELOW_CONTRIBUTION } = d;
  const max = S.revenue;
  return (
    <figure className="rounded-[20px] bg-white ring-1 ring-[#E2E8F0] shadow-[0_30px_60px_-45px_rgba(11,25,48,0.45)] p-5 sm:p-7">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <span className="text-[15px] font-bold text-[#0B1930]">{c.waterfall} · {S.period}</span>
        <DemoBadge>{c.demo}</DemoBadge>
      </figcaption>
      <ol className="space-y-2.5">
        {steps(d.WATERFALL).map((r) => (
          <li key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[200px_minmax(0,1fr)_110px] items-center gap-x-4 gap-y-1">
            <span className={`text-[14px] leading-snug ${r.kind === 'total' ? 'font-bold text-[#0B1930]' : 'text-[#475569]'}`}>
              {r.kind === 'minus' ? '− ' : '= '}{r.label}
              {r.note && <span className="block text-[12px] text-[#5B6779]">{r.note}</span>}
            </span>
            <span className="order-3 col-span-2 sm:order-none sm:col-span-1 relative h-[22px] rounded bg-[#F1F5F9]" aria-hidden="true">
              <span className={`absolute inset-y-0 rounded ${r.accent ? 'bg-[#FF7900]' : BAR[r.kind]}`} style={{ left: `${(r.from / max) * 100}%`, width: `${Math.max(((r.to - r.from) / max) * 100, 0.6)}%` }} />
            </span>
            <span className={`text-right text-[14.5px] font-bold tabular-nums ${r.value < 0 ? 'text-[#B91C1C]' : 'text-[#0B1930]'}`}>{lei(r.value)}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5 border-t border-dashed border-[#CBD5E1] pt-4 space-y-2">
        {BELOW_CONTRIBUTION.map((r, i) => (
          <p key={r.label} className="flex items-center justify-between text-[14px] text-[#475569]"><span>{i === BELOW_CONTRIBUTION.length - 1 ? '= ' : '− '}{r.label}</span><Unknown /></p>
        ))}
        <p className="text-[12.5px] text-[#4E5A6D]">{c.netNote}</p>
      </div>
    </figure>
  );
}

export default function RoasWaterfall() {
  const locale = useLocale();
  const c = COPY[locale];
  const d = piData(locale);
  const S = d.SCENARIO;
  const { lei, dec } = moneyFor(locale);
  const share = ((S.afterAds / S.revenue) * 100).toLocaleString('ro-RO', { maximumFractionDigits: 1 });
  return (
    <section id="roas" aria-labelledby="pi-roas" className="bg-white py-20 md:py-28 scroll-mt-20">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-center`}>
        <div>
          <Kicker>{c.kicker}</Kicker>
          <h2 id="pi-roas" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">{tightEnd(c.title)}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#475569]">{c.text}</p>
          <dl className="mt-8 grid grid-cols-3 border-y border-[#E2E8F0] divide-x divide-[#E2E8F0]">
            {[[c.reported, dec(S.roas)], [c.breakEven, dec(S.breakEvenRoas)], [c.remains, `${share}%`]].map(([t, v], i) => (
              <div key={t} className={`py-4 ${i ? 'pl-4' : ''}`}>
                <dt className="text-[12.5px] font-semibold text-[#4E5A6D]">{t}</dt>
                <dd className={`mt-1 text-[26px] md:text-[30px] font-extrabold tracking-tight tabular-nums ${i === 2 ? 'text-[#C2410C]' : 'text-[#0B1930]'}`}>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[14px] leading-relaxed text-[#4E5A6D]">{c.scenario(dec(S.roas), lei(S.afterAds), lei(S.revenue))}</p>
        </div>
        <Waterfall c={c} d={d} lei={lei} />
      </div>
    </section>
  );
}
