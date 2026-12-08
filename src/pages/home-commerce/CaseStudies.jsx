import { ArrowRight, BadgeCheck, ChevronDown, Check, X, Sparkles } from 'lucide-react';
import { PROOF } from './content';
import { AUDIT_URL } from '../../data/links';

// „Customer Success Stories”: GoTrendy.ro ca studiu principal (fotografii originale din catalogul lor),
// plus două cazuri anonime cu imagini ilustrative fără mărci. Cifrele vin din PROOF.cases (content.js),
// cu perioadă și sursă; aprobarea produselor nu e prezentată ca creștere de vânzări.

const byId = Object.fromEntries(PROOF.cases.map((c) => [c.id, c]));

const GT_PHOTOS = [
  { src: '/brand/img/cases/gt-furla.webp', alt: 'Apă de parfum Furla Preziosa, 100 ml, din catalogul GoTrendy.ro' },
  { src: '/brand/img/cases/gt-ruj.webp', alt: 'Ruj CTZN Code Red, din catalogul GoTrendy.ro' },
  { src: '/brand/img/cases/gt-ceas.webp', alt: 'Ceas bărbătesc Maserati Traguardo, din catalogul GoTrendy.ro' },
  { src: '/brand/img/cases/gt-ajmal.webp', alt: 'Apă de parfum Ajmal Gold III, din catalogul GoTrendy.ro' },
  { src: '/brand/img/cases/gt-colier.webp', alt: 'Colier L’Atelier Emma & Chloé cu malachit, din catalogul GoTrendy.ro' },
];

/* Bară înainte → după; se umple la intrarea în ecran (vezi .cc-bar în commerce.css). */
function TransformBar({ label, pct, tone }) {
  const color = tone === 'before' ? 'bg-[#e07a4f]' : 'bg-[var(--cc-ok)]';
  return (
    <div>
      <div className="flex items-center justify-between text-[12px] mb-1.5">
        <span className="font-semibold text-[var(--cc-ink-soft)]">{label}</span>
        <span className="font-extrabold tabular-nums">{pct}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-[var(--cc-cream-2)] overflow-hidden">
        <div className={`cc-bar h-full rounded-full ${color}`} style={{ width: `${Math.max(pct, 2)}%` }} />
      </div>
    </div>
  );
}

function StatePill({ ok, children }) {
  const Icon = ok ? Check : X;
  return (
    <li className={`flex items-center gap-2 rounded-xl px-3 py-2 text-[12.5px] font-semibold ${ok ? 'bg-[var(--cc-ok-soft)] text-[var(--cc-ok)]' : 'bg-[#fdebe2] text-[#a3411a]'}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={2.25} aria-hidden="true" />{children}
    </li>
  );
}

/* Panoul expandabil cu dovezile complete. */
function FullCase({ c }) {
  const cols = [['Înainte', c.before, false], ['Ce am făcut', c.work, null], ['După', c.after, true]];
  return (
    <details className="cc-case-details group border-t border-[var(--cc-line)]">
      <summary className="flex items-center justify-between cursor-pointer list-none py-4 text-[14px] font-bold text-[var(--cc-navy)]">
        Vezi studiul de caz complet
        <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" strokeWidth={2} aria-hidden="true" />
      </summary>
      <div className="pb-5 grid md:grid-cols-3 gap-5">
        {cols.map(([title, items, ok]) => (
          <div key={title}>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ink-mute)] mb-2">{title}</p>
            <ul className="space-y-1.5">
              {items.map((t) => (
                <li key={t} className="flex gap-2 text-[13px] text-[var(--cc-ink-soft)] leading-snug">
                  {ok === null ? <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[var(--cc-orange)]" strokeWidth={2} aria-hidden="true" /> : ok ? <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[var(--cc-ok)]" strokeWidth={2.25} aria-hidden="true" /> : <X className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#c2410c]" strokeWidth={2.25} aria-hidden="true" />}
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="md:col-span-3 text-[12px] text-[var(--cc-ink-mute)]">Perioada: {c.period}. Sursa: {c.source}.{c.store ? '' : ' Numele magazinului e omis.'}</p>
      </div>
    </details>
  );
}

function SourceLine({ children }) {
  return (
    <p className="flex items-center gap-2 text-[12px] text-[var(--cc-ink-mute)]">
      <BadgeCheck className="w-4 h-4 text-[var(--cc-ok)]" strokeWidth={1.75} aria-hidden="true" />{children}
    </p>
  );
}

function FeaturedCase() {
  const c = byId.cosmetice;
  return (
    <article className="cc-reveal rounded-[28px] bg-white text-[var(--cc-navy)] overflow-hidden shadow-[0_60px_120px_-70px_rgba(0,0,0,0.9)]">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <figure className="relative bg-[#f6f1ea] p-5 md:p-7 flex flex-col justify-center">
          <div className="grid grid-cols-4 grid-rows-2 gap-3 md:gap-4 aspect-[2/1] lg:aspect-[4/3]">
            {GT_PHOTOS.map((p, i) => (
              <div key={p.src} className={`cc-case-tile relative rounded-2xl bg-white overflow-hidden shadow-[0_18px_40px_-30px_rgba(11,35,66,0.6)] ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <img src={p.src} alt={p.alt} width="600" height="600" loading="lazy" className={`absolute inset-0 w-full h-full object-contain ${i === 0 ? 'p-4' : 'p-1.5'}`} />
              </div>
            ))}
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-3 text-[11.5px] text-[var(--cc-ink-mute)]">
            <span>Fotografii originale din catalogul GoTrendy.ro</span>
            <span className="rounded-full bg-white px-2.5 py-1 font-bold text-[var(--cc-navy)] shadow-sm">255 / 255 aprobate</span>
          </figcaption>
        </figure>

        <div className="p-7 md:p-10 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-6">
            <p className="cc-display text-[22px] font-extrabold tracking-tight">GoTrendy.ro</p>
            <span className="rounded-full bg-[var(--cc-cream)] px-3 py-1 text-[11.5px] font-bold text-[var(--cc-ink-soft)]">Beauty · bijuterii · ceasuri</span>
          </div>
          <div className="flex items-end gap-4">
            <span className="cc-display text-5xl md:text-6xl font-extrabold text-[#b9c2cf] leading-none">0</span>
            <ArrowRight className="w-8 h-8 mb-2 text-[var(--cc-orange)]" strokeWidth={2.25} aria-hidden="true" />
            <span className="cc-display text-7xl md:text-8xl font-extrabold text-[var(--cc-orange)] leading-none tracking-tight">255</span>
          </div>
          <p className="mt-3 text-lg font-bold">Produse aprobate în Google Merchant Center</p>
          <p className="mt-1 text-[14px] text-[var(--cc-ink-soft)]"><strong className="text-[var(--cc-navy)]">100% rată de aprobare</strong> · 255 din 255 la 31 octombrie 2026</p>

          <div className="mt-7 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--cc-line)] p-4">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ink-mute)] mb-3">Înainte · 13 oct</p>
              <TransformBar label="Aprobate" pct={0} tone="before" />
              <ul className="mt-3 space-y-1.5">
                <StatePill ok={false}>185 de produse neaprobate</StatePill>
                <StatePill ok={false}>Coduri de bare neverificate</StatePill>
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-[var(--cc-ok-soft)] p-4">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ok)] mb-3">După · 31 oct</p>
              <TransformBar label="Aprobate" pct={100} tone="after" />
              <ul className="mt-3 space-y-1.5">
                <StatePill ok>255 aprobate, 0 respinse</StatePill>
                <StatePill ok>Calitate magazin: Excelent</StatePill>
              </ul>
            </div>
          </div>

          <div className="mt-6"><SourceLine>Google Merchant Center · citire din 31 octombrie 2026</SourceLine></div>
          <div className="mt-auto pt-4"><FullCase c={c} /></div>
        </div>
      </div>
    </article>
  );
}

const SMALL = [
  {
    id: 'electrocasnice', label: 'Home & lifestyle · electrocasnice mici', image: 'caz-electro',
    alt: 'Uscător de păr, aparat de tuns, storcător și set de cuțite, fără marcă, pe postamente de piatră',
    big: '48/49', unit: 'Produse eligibile în Google Shopping Ads', note: 'De la 0 la aproximativ 98% eligibilitate, în 5 zile (19 – 24 oct 2026)',
    before: 0, after: 98, source: 'Google Merchant Center · 19 și 24 octombrie 2026',
  },
  {
    id: 'incuietori', label: 'Smart home · încuietori inteligente', image: 'caz-smart',
    alt: 'Încuietoare inteligentă cu cititor de amprentă pe o ușă din lemn, fără marcă',
    big: '61/61', unit: 'Produse aprobate în Google Merchant Center', note: '100% aprobare la 12 noiembrie 2026, de la 0 aprobate și 61 limitate',
    before: 0, after: 100, source: 'Google Merchant Center · 21 octombrie și 12 noiembrie 2026',
  },
];

function SmallCase({ s }) {
  const c = byId[s.id];
  return (
    <article className="cc-reveal rounded-[24px] bg-white text-[var(--cc-navy)] overflow-hidden flex flex-col shadow-[0_50px_100px_-70px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={`/brand/img/cases/${s.image}-960.webp`}
          srcSet={`/brand/img/cases/${s.image}-640.webp 640w, /brand/img/cases/${s.image}-960.webp 960w`}
          sizes="(min-width: 1024px) 560px, 100vw" alt={s.alt} width="960" height="720" loading="lazy"
          className="cc-case-photo w-full h-full object-cover"
        />
        <span className="absolute left-4 bottom-4 rounded-full bg-black/55 backdrop-blur px-2.5 py-1 text-[10.5px] font-semibold text-white/90">Imagine ilustrativă · magazin anonim</span>
      </div>
      <div className="p-7 flex flex-col flex-1">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ink-mute)]">{s.label}</p>
        <p className="mt-3 cc-display text-6xl font-extrabold text-[var(--cc-orange)] leading-none tracking-tight">{s.big}</p>
        <p className="mt-3 text-[17px] font-bold">{s.unit}</p>
        <p className="mt-1 text-[13.5px] text-[var(--cc-ink-soft)]">{s.note}</p>
        <div className="mt-5 space-y-3">
          <TransformBar label="Înainte" pct={s.before} tone="before" />
          <TransformBar label="După" pct={s.after} tone="after" />
        </div>
        <div className="mt-5"><SourceLine>{s.source}</SourceLine></div>
        <div className="mt-auto pt-3"><FullCase c={c} /></div>
      </div>
    </article>
  );
}

export function Proof() {
  return (
    <section id="dovezi" className="cc-section bg-[var(--cc-navy)] text-white overflow-hidden" aria-labelledby="cc-proof">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-14">
          <p className="cc-kicker mb-4 !text-[var(--cc-orange)]">CatyAI · Customer Success Stories</p>
          <h2 id="cc-proof" className="cc-h2 !text-white mb-5">Tehnologie reală. Transformări măsurabile.</h2>
          <p className="text-lg leading-relaxed text-white/75">Descoperă cum CatyAI transformă cataloagele comercianților în produse pregătite pentru Google Shopping, marketplace-uri și ecosistemele AI.</p>
        </div>

        <FeaturedCase />
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {SMALL.map((s) => <SmallCase key={s.id} s={s} />)}
        </div>

        <p className="mt-6 text-[12px] text-white/50">Rezultatele arată aprobarea și eligibilitatea produselor, nu creșteri de vânzări. Fiecare cifră are perioadă și sursă în studiul de caz complet.</p>

        <div className="cc-reveal mt-12 rounded-[24px] bg-[var(--cc-orange)] text-[var(--cc-navy)] px-7 py-8 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <span className="hidden sm:grid w-12 h-12 rounded-2xl bg-white/25 place-items-center" aria-hidden="true"><Sparkles className="w-6 h-6" strokeWidth={1.75} /></span>
            <p className="cc-display text-2xl md:text-3xl font-extrabold tracking-tight">Magazinul tău poate fi următorul.</p>
          </div>
          <a href={AUDIT_URL} className="cc-btn bg-[var(--cc-navy)] !text-white hover:bg-[var(--cc-navy-2)] justify-center">Solicită analiza magazinului <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
