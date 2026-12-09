import { CheckCircle2, Clock, TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react';
import { useT } from '../../i18n';

// Mockup ilustrativ al panoului de control. Toate cifrele sunt fictive,
// marcate „Date demonstrative” în interfață; nu provin din niciun magazin real.

const COPY = {
  ro: {
    demo: 'Date demonstrative',
    store: 'Magazin demo · ultimele 30 de zile',
    kpis: [
      { label: 'Venituri nete', value: '486.200 lei', delta: '+8,4%', up: true },
      { label: 'Contribuție după costuri', value: '71.900 lei', delta: '+5,1%', up: true },
      { label: 'Produse care cer atenție', value: '214', delta: '−63', up: false },
    ],
    chartTitle: 'Venituri pe canal',
    chartNote: 'Contribuția estimată, după costuri confirmate',
    channels: [
      { name: 'Google Shopping', revenue: 41, margin: 13 },
      { name: 'Marketplace-uri', revenue: 29, margin: 8 },
      { name: 'Magazin direct', revenue: 22, margin: 17 },
      { name: 'Asistenți AI', revenue: 8, margin: 15 },
    ],
    legendRevenue: 'Pondere în venituri',
    legendMargin: 'Marjă de contribuție',
    decisionsTitle: 'Decizii propuse',
    decisions: [
      { text: 'Corectează 38 de titluri incomplete în Google Shopping', state: 'Așteaptă aprobare' },
      { text: 'Reduce bugetul pe 12 produse cu contribuție negativă', state: 'Așteaptă aprobare' },
      { text: 'Actualizează prețul la 9 produse cu stoc redus', state: 'Aplicat' },
    ],
    approved: 'Aplicat',
  },
  en: {
    demo: 'Demo data',
    store: 'Demo store · last 30 days',
    kpis: [
      { label: 'Net revenue', value: '€97,600', delta: '+8.4%', up: true },
      { label: 'Contribution after costs', value: '€14,400', delta: '+5.1%', up: true },
      { label: 'Products needing attention', value: '214', delta: '−63', up: false },
    ],
    chartTitle: 'Revenue by channel',
    chartNote: 'Estimated contribution, after confirmed costs',
    channels: [
      { name: 'Google Shopping', revenue: 41, margin: 13 },
      { name: 'Marketplaces', revenue: 29, margin: 8 },
      { name: 'Direct store', revenue: 22, margin: 17 },
      { name: 'AI assistants', revenue: 8, margin: 15 },
    ],
    legendRevenue: 'Share of revenue',
    legendMargin: 'Contribution margin',
    decisionsTitle: 'Proposed decisions',
    decisions: [
      { text: 'Fix 38 incomplete titles in Google Shopping', state: 'Awaiting approval' },
      { text: 'Lower budget on 12 products with negative contribution', state: 'Awaiting approval' },
      { text: 'Update price on 9 low-stock products', state: 'Applied' },
    ],
    approved: 'Applied',
  },
};

const MAX_SHARE = 45;

function KpiTile({ kpi }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
      <p className="text-[12px] font-semibold text-[#4E5A6D]">{kpi.label}</p>
      <p className="mt-1.5 text-[22px] font-extrabold tracking-tight text-[#0B1930]">{kpi.value}</p>
      <p className="mt-1 inline-flex items-center gap-1 text-[12px] font-bold text-[#047857]">
        {kpi.up ? <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" /> : <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />}{kpi.delta}
      </p>
    </div>
  );
}

function ChannelChart({ c }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[14px] font-bold text-[#0B1930]">{c.chartTitle}</p>
        <p className="text-[11.5px] text-[#4E5A6D]">{c.chartNote}</p>
      </div>
      <ul className="mt-4 space-y-3.5">
        {c.channels.map((ch) => (
          <li key={ch.name}>
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-[#0B1930]">{ch.name}</span>
              <span className="text-[#4E5A6D]">{ch.revenue}% · <span className="font-bold text-[#C2410C]">{ch.margin}%</span></span>
            </div>
            <div className="mt-1.5 h-2.5 rounded-full bg-[#EEF2F7]">
              <div className="h-full rounded-full bg-[#0B1930]" style={{ width: `${(ch.revenue / MAX_SHARE) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex gap-4 text-[11.5px] text-[#4E5A6D]">
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#0B1930]" aria-hidden="true" />{c.legendRevenue}</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" aria-hidden="true" />{c.legendMargin}</span>
      </p>
    </div>
  );
}

function Decisions({ c }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
      <p className="flex items-center gap-2 text-[14px] font-bold text-[#0B1930]">
        <AlertTriangle className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />{c.decisionsTitle}
      </p>
      <ul className="mt-4 space-y-3">
        {c.decisions.map((d) => {
          const done = d.state === c.approved;
          return (
            <li key={d.text} className="border-t border-[#EEF2F7] pt-3 first:border-0 first:pt-0">
              <p className="text-[12.5px] leading-snug text-[#0B1930]">{d.text}</p>
              <p className={`mt-1 inline-flex items-center gap-1 text-[11.5px] font-bold ${done ? 'text-[#047857]' : 'text-[#B45309]'}`}>
                {done ? <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> : <Clock className="w-3.5 h-3.5" aria-hidden="true" />}{d.state}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function PanelMock() {
  const c = useT(COPY);
  return (
    <div className="p-5 md:p-7 bg-[#F8FAFC]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <p className="text-[13px] font-semibold text-[#4E5A6D]">{c.store}</p>
        <span className="rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#9A3412]">{c.demo}</span>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        {c.kpis.map((k) => <KpiTile key={k.label} kpi={k} />)}
      </div>
      <div className="mt-4 grid lg:grid-cols-[1.4fr_1fr] gap-4">
        <ChannelChart c={c} />
        <Decisions c={c} />
      </div>
    </div>
  );
}
