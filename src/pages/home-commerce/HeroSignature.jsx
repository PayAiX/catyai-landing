import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AUDIT_URL } from '../../data/links';
import {
  HERO_COPY, HERO_COPY_EN, SIGNATURE_PRODUCTS, SIGNATURE_PRODUCTS_EN, SOURCE_NOTE, SOURCE_NOTE_EN, TONE_DOT,
} from './heroSignatureData';
import { useT, useLocalize } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: { hero: HERO_COPY, products: SIGNATURE_PRODUCTS, source: SOURCE_NOTE, demand: 'Cerere', price: 'Preț', stock: 'Disponibilitate', eligibility: 'Eligibilitate economică', pick: 'Alege produsul' },
  en: { hero: HERO_COPY_EN, products: SIGNATURE_PRODUCTS_EN, source: SOURCE_NOTE_EN, demand: 'Demand', price: 'Price', stock: 'Availability', eligibility: 'Economic eligibility', pick: 'Choose a product' },
};

// HERO „Signature” (mandat SIGNATURE HERO REDESIGN, 9.12.2026): asimetric 42 / 58, Navy #0B1930.
// Varianta aleasă de owner: B „Produsul în lumină” (A a fost scoasă, 9.12.2026).
// Fotografii reale de produs (ambalaj și identitate păstrate); informațiile comerciale sunt discrete.

function HeroText() {
  const C = useT(COPY).hero;
  const localize = useLocalize();
  return (
    <div className="max-w-[620px]">
      <p className="text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">{C.kicker}</p>
      <h1 id="cc-hero-title" className="cc-display text-[40px] sm:text-[52px] lg:text-[56px] xl:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.05] !text-white">{tightEnd(C.title)}</h1>
      <p className="mt-6 text-[18px] md:text-[20px] font-semibold text-[#FFB26B]">{C.promise}</p>
      <p className="mt-4 text-[17px] md:text-[19px] leading-relaxed text-white/75 text-pretty">{C.text}</p>
      <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-1">
        <a href={AUDIT_URL} className="cc-btn justify-center whitespace-nowrap !px-6 text-[15px] bg-[#FF7900] text-[#0B1930] hover:bg-[#FF8F2B] focus-visible:!outline-white">
          {C.ctaPrimary} <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" />
        </a>
        <a href={localize(C.secondaryHref)} className="cc-btn justify-center whitespace-nowrap !px-5 text-[15px] text-white ring-1 ring-inset ring-white/35 sm:ring-0 hover:bg-white/10 focus-visible:!outline-white">{C.ctaSecondary} <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
      </div>
    </div>
  );
}

function Shell({ children }) {
  return (
    <section aria-labelledby="cc-hero-title" className="relative overflow-hidden bg-[#0B1930]">
      {/* iluminare discretă: un singur gradient rece, fără glow portocaliu */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_78%_45%,#1D3B6E_0%,rgba(11,25,48,0)_70%)]" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8 py-14 md:py-20 lg:py-24 grid lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] gap-12 lg:gap-14 items-center">
        <HeroText />
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Photo({ p, sizes, className = '', priority = false }) {
  return (
    <img src={p.img} srcSet={p.srcSet || undefined} sizes={p.srcSet ? sizes : undefined} alt={p.alt} width={p.w} height={p.h}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} className={`object-contain ${className}`} />
  );
}

function Verdict({ v }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0B1930]`}>
      <span className={`w-2 h-2 rounded-full ${TONE_DOT[v.tone]}`} aria-hidden="true" />{v.label}
    </span>
  );
}

/* ── Varianta B: „Produsul în lumină” — un produs pe scenă, patru alternative selectabile ── */

export function HeroSpotlight() {
  const c = useT(COPY);
  const PRODUCTS = c.products;
  const [activeId, setActiveId] = useState(PRODUCTS[0].id);
  const p = PRODUCTS.find((x) => x.id === activeId);
  const facts = [
    [c.demand, p.demand],
    [c.price, p.price, p.priceNote],
    ...(p.stock ? [[c.stock, p.stock]] : []),
  ];
  return (
    <Shell>
      <figure>
        <div className="grid md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] overflow-hidden rounded-[28px] bg-white">
          <div className="grid place-items-center bg-white p-6 md:p-10">
            <Photo key={p.id} p={p} sizes="(min-width:1024px) 440px, 80vw" priority className="w-full h-[240px] sm:h-[320px] lg:h-[360px]" />
          </div>
          <div className="flex flex-col p-6 md:p-7 border-t md:border-t-0 md:border-l border-[#EEF2F7]" aria-live="polite">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4E5A6D]">{p.category}</p>
            <p className="mt-1 text-[22px] font-extrabold leading-tight tracking-tight text-[#0B1930]">{p.brand}</p>
            <p className="text-[15px] text-[#475569]">{p.name}</p>
            <dl className="mt-5 divide-y divide-[#EEF2F7] border-y border-[#EEF2F7]">
              {facts.map(([k, v, note]) => (
                <div key={k} className="py-3">
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5B6779]">{k}</dt>
                  <dd className="mt-0.5 text-[16px] font-bold text-[#0B1930]">{v}{note && <span className="block text-[12.5px] font-normal text-[#4E5A6D]">{note}</span>}</dd>
                </div>
              ))}
              <div className="py-3">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5B6779]">{c.eligibility}</dt>
                <dd className="mt-1"><Verdict v={p.verdict} /></dd>
              </div>
            </dl>
          </div>
        </div>
        <ul className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2 md:gap-3" aria-label={c.pick}>
          {PRODUCTS.map((x) => (
            <li key={x.id}>
              <button type="button" onClick={() => setActiveId(x.id)} aria-pressed={x.id === activeId} aria-label={`${x.short} — ${x.brand} ${x.name}`}
                className={`w-full flex flex-col items-center gap-2 rounded-2xl p-2 pb-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF7900] ${x.id === activeId ? 'bg-white' : 'bg-white/[0.07] hover:bg-white/[0.14]'}`}>
                <span className="grid place-items-center w-full aspect-square rounded-xl bg-white"><Photo p={x} sizes="96px" className="w-[82%] h-[82%]" /></span>
                <span className={`text-[12.5px] font-semibold ${x.id === activeId ? 'text-[#0B1930]' : 'text-white/80'}`}>{x.short}</span>
              </button>
            </li>
          ))}
        </ul>
        <figcaption className="mt-3 text-[12px] text-white/50">{c.source}</figcaption>
      </figure>
    </Shell>
  );
}
