import { PRODUCTS, localProduct } from '../home-commerce/shopShowcase';
import { READINGS, SNAPSHOT } from './data';
import { DemoBadge } from '../profit-intel/ui';
import { WRAP } from '../profit-intel/format';
import { useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: { kicker: 'Oportunități comerciale', h2: 'Nu toată cererea se tratează la fel.', lead: 'Trei situații reale din catalog. Fiecare cere altă decizie comercială.', badge: 'Verdicte demonstrative', note: (d) => `Căutările sunt exemple. Produsele, prețurile și magazinele sunt reale, din catalogul CatyAI Shop la ${d}. Verdictele sunt ilustrative.` },
  en: { kicker: 'Commercial opportunities', h2: 'Not all demand should be treated the same way.', lead: 'Three real situations from the catalog. Each calls for a different commercial decision.', badge: 'Demo verdicts', note: (d) => `The searches are examples. Products, prices and stores are real, from the CatyAI Shop catalog on ${d}. The verdicts are illustrative.` },
};

// Demonstrația comercială: trei oportunități reale citite comercial, compoziție editorială pe rânduri
// mari, cu fotografia produsului ca element dominant. Verdictele sunt exemple, nu reguli.

const TONE = { good: 'bg-[#ECFDF5] text-[#047857]', warn: 'bg-[#FFFBEB] text-[#B45309]', info: 'bg-[#EFF6FF] text-[#1D4ED8]' };

// Bara = cât de aproape e prețul de cel mai mic (cel mai mic = bară plină).
function Ladder({ rows, currency, locale }) {
  const fmt = new Intl.NumberFormat(locale === 'en' ? 'en-GB' : 'ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const min = Math.min(...rows.map(([, price]) => price));
  return (
    <ol className="mt-6 space-y-2.5">
      {rows.map(([m, price], i) => (
        <li key={m} className="flex items-center gap-4">
          <span className="w-28 shrink-0 text-[15px] font-semibold text-[#0B1930]">{m}</span>
          <span className="h-2.5 flex-1 rounded-full bg-[#EEF1F5]"><span className={`block h-full rounded-full ${i === 0 ? 'bg-[#10B981]' : 'bg-[#CBD5E1]'}`} style={{ width: `${(min / price) * 100}%` }} /></span>
          <span className="w-28 shrink-0 text-right text-[16px] font-extrabold tabular-nums text-[#0B1930]">{fmt.format(price)} {currency}</span>
        </li>
      ))}
    </ol>
  );
}

function Facts({ rows }) {
  return (
    <dl className="mt-6 grid sm:grid-cols-3 gap-x-8 gap-y-4 border-t border-[#E2E8F0] pt-5">
      {rows.map(([k, v]) => <div key={k}><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#5B6779]">{k}</dt><dd className="mt-1 text-[15.5px] font-semibold text-[#0B1930]">{v}</dd></div>)}
    </dl>
  );
}

export default function Readings() {
  const locale = useLocale();
  const c = COPY[locale];
  return (
    <section aria-labelledby="tr-read" className="bg-[#F5F7FA] py-16 md:py-24">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-5 lg:gap-16 items-end mb-10 md:mb-12">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">{c.kicker}</p>
            <h2 id="tr-read" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.06] text-[#0B1930]">{tightEnd(c.h2)}</h2>
          </div>
          <div>
            <p className="text-[16.5px] leading-relaxed text-[#475569]">{c.lead}</p>
            <p className="mt-3"><DemoBadge>{c.badge}</DemoBadge></p>
          </div>
        </div>
        <ol className="space-y-5">
          {READINGS[locale].map((r, i) => {
            const p = localProduct(PRODUCTS[r.product], locale);
            return (
              <li key={r.id} className={`grid grid-cols-[minmax(0,1fr)] ${i % 2 ? 'md:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]' : 'md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]'} rounded-[26px] bg-white ring-1 ring-[#E2E8F0] overflow-hidden`}>
                <div className={`grid place-items-center p-8 bg-[radial-gradient(circle_at_50%_45%,#FFFFFF_0%,#F1F4F8_80%)] ${i % 2 ? 'md:order-2' : ''}`}>
                  <img src={p.img} srcSet={p.srcSet} sizes="(min-width: 768px) 340px, 70vw" alt={`${p.brand} ${p.name}`} width="640" height="640" loading="lazy" className="w-[62%] md:w-full max-w-[280px] aspect-square object-contain mix-blend-multiply" />
                </div>
                <div className="p-6 md:p-10 flex flex-col justify-center">
                  <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#C2410C]">0{i + 1} · {r.label}</p>
                  <h3 className="mt-2 cc-display text-[24px] md:text-[30px] font-extrabold tracking-tight leading-[1.12] text-[#0B1930]">{r.headline}</h3>
                  {r.ladder ? <Ladder rows={r.ladder} currency={r.currency} locale={locale} /> : <Facts rows={r.facts} />}
                  <p className={`mt-6 self-start rounded-full px-4 py-2 text-[15px] font-bold ${TONE[r.tone]}`}>{r.verdict}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-[13px] text-[#4E5A6D]">{c.note(SNAPSHOT)}</p>
      </div>
    </section>
  );
}
