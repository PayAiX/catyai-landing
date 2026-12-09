import { ArrowRight, Database } from 'lucide-react';
import { AUDIT_URL } from '../../data/links';
import { useLocale, useT } from '../../i18n';
import { piData } from './dataLocale';
import { WindowBar, DemoBadge } from './ui';
import { WRAP, moneyFor } from './format';

// Hero Profit Intelligence: consola de profit a produsului, cu scenariul demonstrativ din data.js.
// Nu arată cifrele vreunui comerciant.

const COPY = {
  ro: {
    kpis: ['Venit net', 'Costul produselor', 'Profit brut', 'Contribuție înainte de Ads', 'Cheltuieli publicitare', 'Contribuție după Ads'],
    trend: 'Evoluție săptămânală', revenue: 'Venit net', after: 'Contribuție după Ads',
    srWeek: (w, rev, con) => `${w}: venit net ${rev}, contribuție după Ads ${con}`,
    trendNote: 'Venitul crește în săptămânile 3–4, contribuția devine negativă.',
    window: 'CatyAI · Profit Intelligence · ultimele 30 de zile', breakEven: 'Prag ROAS',
    provenance: 'Proveniență: comenzi · costuri pe SKU · cont de publicitate. Profitul net rămâne necunoscut fără costurile fixe.',
    caption: 'Interfața Profit Intelligence cu un scenariu demonstrativ. Cifrele nu aparțin unui comerciant.',
    title: 'Vânzările nu sunt profit.', subtitle: 'Află ce câștigi cu adevărat.',
    text: 'CatyAI conectează produsele, comenzile, costurile și investițiile publicitare pentru a identifica oportunitățile comerciale și a fundamenta deciziile pe rentabilitate.',
    cta: 'Solicită o analiză comercială', secondary: 'Descoperă Profit Intelligence',
  },
  en: {
    kpis: ['Net revenue', 'Cost of goods', 'Gross profit', 'Contribution before ads', 'Advertising spend', 'Contribution after ads'],
    trend: 'Weekly trend', revenue: 'Net revenue', after: 'Contribution after ads',
    srWeek: (w, rev, con) => `${w}: net revenue ${rev}, contribution after ads ${con}`,
    trendNote: 'Revenue grows in weeks 3–4 while contribution turns negative.',
    window: 'CatyAI · Profit Intelligence · last 30 days', breakEven: 'Break-even ROAS',
    provenance: 'Provenance: orders · costs per SKU · ad account. Net profit remains unknown without fixed costs.',
    caption: 'The Profit Intelligence interface with a demo scenario. The figures do not belong to any merchant.',
    title: 'Sales are not profit.', subtitle: 'See what you really earn.',
    text: 'CatyAI connects products, orders, costs and advertising investment to identify commercial opportunities and ground every decision in profitability.',
    cta: 'Request a commercial analysis', secondary: 'Explore Profit Intelligence',
  },
};

function kpis(S, labels) {
  const values = [S.revenue, -S.cogs, S.gross, S.beforeAds, -S.ads, S.afterAds];
  return values.map((value, i) => ({ label: labels[i], value, accent: i === values.length - 1 }));
}

function WeeklyTrend({ c, WEEKS, lei }) {
  const maxRev = Math.max(...WEEKS.map((w) => w.revenue));
  const maxAbs = Math.max(...WEEKS.map((w) => Math.abs(w.contribution)));
  return (
    <figure className="rounded-xl border border-[#E2E8F0] p-4">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
        <span className="font-bold text-[#0B1930]">{c.trend}</span>
        <span className="flex gap-3 text-[#64748B]"><span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#CBD5E1]" />{c.revenue}</span><span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#0B1930]" />{c.after}</span></span>
      </figcaption>
      <div className="mt-3 grid grid-cols-4 gap-3" aria-hidden="true">
        {WEEKS.map((w) => (
          <div key={w.label} className="flex flex-col items-stretch">
            <div className="h-[64px] flex items-end"><div className="w-full rounded-t bg-[#CBD5E1]" style={{ height: `${(w.revenue / maxRev) * 100}%` }} /></div>
            <div className="relative h-[34px] border-t border-[#94A3B8]">
              <div className={`absolute left-1/4 right-1/4 ${w.contribution >= 0 ? 'bottom-full bg-[#0B1930]' : 'top-0 bg-[#DC2626]'}`} style={{ height: `${(Math.abs(w.contribution) / maxAbs) * 26}px` }} />
            </div>
            <p className="text-center text-[11.5px] font-semibold text-[#64748B]">{w.label}</p>
            <p className={`text-center text-[11.5px] font-bold tabular-nums ${w.contribution >= 0 ? 'text-[#0B1930]' : 'text-[#B91C1C]'}`}>{lei(w.contribution)}</p>
          </div>
        ))}
      </div>
      <p className="sr-only">{WEEKS.map((w) => c.srWeek(w.label, lei(w.revenue), lei(w.contribution))).join('; ')}.</p>
      <p className="mt-2 text-[12px] text-[#64748B]">{c.trendNote}</p>
    </figure>
  );
}

function ProfitConsole({ c }) {
  const locale = useLocale();
  const { SCENARIO: S, WEEKS } = piData(locale);
  const { lei, dec } = moneyFor(locale);
  return (
    <figure aria-labelledby="pi-console-caption">
      <div className="rounded-[20px] bg-white overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
        <WindowBar title={c.window}><DemoBadge /></WindowBar>
        <div className="p-4 sm:p-5 space-y-4">
          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-px rounded-xl overflow-hidden bg-[#E2E8F0] ring-1 ring-[#E2E8F0]">
            {kpis(S, c.kpis).map((k) => (
              <div key={k.label} className={`p-3.5 ${k.accent ? 'bg-[#0B1930]' : 'bg-white'}`}>
                <dt className={`text-[12px] font-semibold leading-snug ${k.accent ? 'text-white/70' : 'text-[#64748B]'}`}>{k.label}</dt>
                <dd className={`mt-1 text-[18px] sm:text-[20px] font-extrabold tracking-tight tabular-nums ${k.accent ? 'text-[#FF7900]' : 'text-[#0B1930]'}`}>{lei(k.value)}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid grid-cols-3 gap-3 text-center">
            {[['ROAS', dec(S.roas)], [c.breakEven, dec(S.breakEvenRoas)], ['POAS', dec(S.poas)]].map(([t, v]) => (
              <div key={t} className="rounded-xl bg-[#F5F7FA] px-2 py-2.5">
                <dt className="text-[11.5px] font-bold tracking-wide uppercase text-[#64748B]">{t}</dt>
                <dd className="text-[18px] font-extrabold tabular-nums text-[#0B1930]">{v}</dd>
              </div>
            ))}
          </dl>
          <WeeklyTrend c={c} WEEKS={WEEKS} lei={lei} />
        </div>
        <p className="flex items-start gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-[12px] leading-relaxed text-[#64748B]">
          <Database className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{c.provenance}</span>
        </p>
      </div>
      <figcaption id="pi-console-caption" className="mt-4 text-[13px] leading-relaxed text-white/55">{c.caption}</figcaption>
    </figure>
  );
}

export default function Hero() {
  const c = useT(COPY);
  return (
    <section aria-labelledby="pi-hero" className="bg-[#0B1930] text-white">
      <div className={`${WRAP} pt-14 pb-16 md:pt-20 md:pb-24 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] gap-12 lg:gap-14 items-center`}>
        <div>
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-6">CatyAI Profit Intelligence</p>
          <h1 id="pi-hero" className="cc-display text-[36px] sm:text-[44px] lg:text-[40px] xl:text-[48px] font-extrabold tracking-tight leading-[1.05] !text-white">
            {c.title}<span className="block text-white/70">{c.subtitle}</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[17px] md:text-[19px] leading-relaxed text-white/70">{c.text}</p>
          <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF7900] px-6 py-3.5 text-[16px] font-bold text-[#0B1930] hover:bg-[#F06E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            <a href="#roas" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-3.5 text-[16px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.secondary}</a>
          </div>
        </div>
        <ProfitConsole c={c} />
      </div>
    </section>
  );
}
