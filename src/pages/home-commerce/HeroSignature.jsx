import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AUDIT_URL } from '../../data/links';
import { HERO_COPY as C, SIGNATURE_PRODUCTS as PRODUCTS, SOURCE_NOTE, TONE_DOT } from './heroSignatureData';

// HERO „Signature” (mandat SIGNATURE HERO REDESIGN, 9.12.2026): asimetric 42 / 58, Deep Navy #071222.
// Două variante pentru alegerea ownerului: A „Raftul comercial” și B „Produsul în lumină”.
// Fotografii reale de produs (ambalaj și identitate păstrate); informațiile comerciale sunt discrete.

function HeroText() {
  return (
    <div className="max-w-[620px]">
      <p className="text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">{C.kicker}</p>
      <h1 id="cc-hero-title" className="cc-display text-[40px] sm:text-[52px] lg:text-[56px] xl:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.05] !text-white">{C.title}</h1>
      <p className="mt-6 text-[18px] md:text-[20px] font-semibold text-[#FFB26B]">{C.promise}</p>
      <p className="mt-4 text-[17px] md:text-[19px] leading-relaxed text-white/75 text-pretty">{C.text}</p>
      <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-1">
        <a href={AUDIT_URL} className="cc-btn justify-center whitespace-nowrap bg-[#FF7900] text-[#071222] hover:bg-[#FF8F2B] focus-visible:!outline-white">
          {C.ctaPrimary} <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" />
        </a>
        <a href={C.secondaryHref} className="cc-btn justify-center whitespace-nowrap !px-5 text-white ring-1 ring-inset ring-white/35 sm:ring-0 hover:bg-white/10 focus-visible:!outline-white">{C.ctaSecondary} <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
      </div>
    </div>
  );
}

function Shell({ children, variant }) {
  return (
    <section aria-labelledby="cc-hero-title" data-hero-variant={variant} className="relative overflow-hidden bg-[#071222]">
      {/* iluminare discretă: un singur gradient rece, fără glow portocaliu */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_78%_45%,#16305A_0%,rgba(7,18,34,0)_70%)]" />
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

function Verdict({ v, dark = false }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold ${dark ? 'text-white/85' : 'text-[#0B1930]'}`}>
      <span className={`w-2 h-2 rounded-full ${TONE_DOT[v.tone]}`} aria-hidden="true" />{v.label}
    </span>
  );
}

/* ── Varianta A: „Raftul comercial” — compoziție editorială de cinci produse, cu citiri discrete ── */

const SHELF = [
  { id: 'lancome', cell: 'col-span-2 row-span-2 sm:col-span-1 sm:row-span-2', img: 'h-[220px] sm:h-[280px] lg:h-[300px]' },
  { id: 'tissot', cell: 'col-span-1', img: 'h-[110px] lg:h-[120px]' },
  { id: 'hue', cell: 'col-span-1', img: 'h-[110px] lg:h-[120px]' },
  { id: 'sony', cell: 'col-span-1', img: 'h-[110px] lg:h-[120px]' },
  { id: 'ruj', cell: 'col-span-1', img: 'h-[110px] lg:h-[120px]' },
];

function ShelfTile({ p, cell, img, priority }) {
  return (
    <li className={`group relative flex flex-col rounded-2xl bg-white p-4 ${cell}`}>
      <div className="flex-1 grid place-items-center"><Photo p={p} sizes="(min-width:1024px) 320px, 50vw" className={`w-full ${img}`} priority={priority} /></div>
      <div className="mt-3 border-t border-[#EEF2F7] pt-3">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">{p.category}</p>
        <p className="text-[14px] font-bold leading-snug text-[#0B1930] line-clamp-2 min-h-[2.75em]">{p.brand} {p.name}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[14px] font-extrabold tabular-nums text-[#0B1930]">{p.price}</span>
          <Verdict v={p.verdict} />
        </p>
      </div>
    </li>
  );
}

export function HeroShelf() {
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const lead = byId.lancome;
  return (
    <Shell variant="a">
      <figure>
        <ul className="grid grid-cols-2 sm:grid-cols-3 sm:grid-rows-2 gap-3 md:gap-4" aria-label="Produse reale din catalog, cu citirea comercială">
          {SHELF.map((s, i) => <ShelfTile key={s.id} p={byId[s.id]} cell={s.cell} img={s.img} priority={i === 0} />)}
        </ul>
        <div className="mt-4 rounded-2xl bg-[#0D1D38] ring-1 ring-white/10 px-5 py-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">Citire comercială · {lead.brand} {lead.name}</p>
          <dl className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-3">
            {[['Cerere', lead.demand], ['Preț', lead.price], ['Disponibilitate', lead.stock], ['Eligibilitate', lead.verdict.label]].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[12px] text-white/50">{k}</dt>
                <dd className="text-[14px] font-bold text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figcaption className="mt-3 text-[12px] text-white/50">{SOURCE_NOTE}</figcaption>
      </figure>
    </Shell>
  );
}

/* ── Varianta B: „Produsul în lumină” — un produs pe scenă, patru alternative selectabile ── */

export function HeroSpotlight() {
  const [activeId, setActiveId] = useState(PRODUCTS[0].id);
  const p = PRODUCTS.find((x) => x.id === activeId);
  const facts = [
    ['Cerere', p.demand],
    ['Preț', p.price, p.priceNote],
    ['Disponibilitate', p.stock || 'Sincronizată din magazin'],
  ];
  return (
    <Shell variant="b">
      <figure>
        <div className="grid md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] overflow-hidden rounded-[28px] bg-white">
          <div className="grid place-items-center bg-white p-6 md:p-10">
            <Photo key={p.id} p={p} sizes="(min-width:1024px) 440px, 80vw" priority className="w-full h-[240px] sm:h-[320px] lg:h-[360px]" />
          </div>
          <div className="flex flex-col p-6 md:p-7 border-t md:border-t-0 md:border-l border-[#EEF2F7]" aria-live="polite">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">{p.category}</p>
            <p className="mt-1 text-[22px] font-extrabold leading-tight tracking-tight text-[#0B1930]">{p.brand}</p>
            <p className="text-[15px] text-[#475569]">{p.name}</p>
            <dl className="mt-5 divide-y divide-[#EEF2F7] border-y border-[#EEF2F7]">
              {facts.map(([k, v, note]) => (
                <div key={k} className="py-3">
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">{k}</dt>
                  <dd className="mt-0.5 text-[16px] font-bold text-[#0B1930]">{v}{note && <span className="block text-[12.5px] font-normal text-[#64748B]">{note}</span>}</dd>
                </div>
              ))}
              <div className="py-3">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">Eligibilitate economică</dt>
                <dd className="mt-1"><Verdict v={p.verdict} /></dd>
              </div>
            </dl>
          </div>
        </div>
        <ul className="mt-4 flex gap-3 overflow-x-auto pb-1" aria-label="Alege produsul">
          {PRODUCTS.map((x) => (
            <li key={x.id} className="shrink-0">
              <button type="button" onClick={() => setActiveId(x.id)} aria-pressed={x.id === activeId}
                className={`flex items-center gap-3 rounded-2xl p-2 pr-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#FF7900] ${x.id === activeId ? 'bg-white' : 'bg-white/[0.06] hover:bg-white/[0.12]'}`}>
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-white"><Photo p={x} sizes="48px" className="w-10 h-10" /></span>
                <span className={`text-[13px] font-semibold whitespace-nowrap ${x.id === activeId ? 'text-[#0B1930]' : 'text-white/80'}`}>{x.brand}</span>
              </button>
            </li>
          ))}
        </ul>
        <figcaption className="mt-3 text-[12px] text-white/50">{SOURCE_NOTE}</figcaption>
      </figure>
    </Shell>
  );
}
