import { ArrowRight, Mail, Plus } from 'lucide-react';
import { WRAP } from '../profit-intel/format';
import { useLocale } from '../../i18n';
import { tightEnd } from './tightEnd';

// Finalul comun al paginilor Catalog / Traffic Intelligence: întrebări frecvente și CTA.

export function Faq({ id, items }) {
  const title = useLocale() === 'en' ? 'Frequently asked questions' : 'Întrebări frecvente';
  return (
    <section aria-labelledby={id} className="bg-white py-16 md:py-20">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-16`}>
        <h2 id={id} className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">{tightEnd(title)}</h2>
        <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
          {items.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-bold text-[#0B1930] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930] rounded [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="w-5 h-5 shrink-0 text-[#FF7900] transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pb-6 pr-10 text-[16px] leading-relaxed text-[#475569]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ id, title, text, cta, href }) {
  return (
    <section aria-labelledby={id} className="bg-[#0B1930] text-white py-16 md:py-20">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] gap-10 items-end`}>
        <div>
          <h2 id={id} className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-white max-w-[52rem]">{tightEnd(title)}</h2>
          <p className="mt-5 max-w-[40rem] text-[17px] leading-relaxed text-white/70">{text}</p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <a href={href} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-6 py-3.5 text-[16px] font-bold text-[#0B1930] hover:bg-[#F06E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{cta} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          <a href="mailto:contact@catyai.io" className="inline-flex items-center gap-2 font-semibold text-white/80 hover:text-white"><Mail className="w-4 h-4" aria-hidden="true" />contact@catyai.io</a>
        </div>
      </div>
    </section>
  );
}

// Fir de navigare vizibil (BreadcrumbList JSON-LD îl emite SEO prin prop-ul `breadcrumbs`).
export function Breadcrumbs({ items, dark = false }) {
  const label = useLocale() === 'en' ? 'Breadcrumb' : 'Fir de navigare';
  const muted = dark ? 'text-white/55 hover:text-white' : 'text-[#4E5A6D] hover:text-[#0B1930]';
  const current = dark ? 'text-white' : 'text-[#0B1930]';
  return (
    <nav aria-label={label} className="text-[13px]">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((b, i) => (
          <li key={b.url} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true" className={dark ? 'text-white/30' : 'text-[#CBD5E1]'}>/</span>}
            {i === items.length - 1
              ? <span aria-current="page" className={`font-semibold ${current}`}>{b.name}</span>
              : <a href={b.path} className={`${muted} transition-colors`}>{b.name}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
