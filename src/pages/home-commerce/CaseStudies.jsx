import { ArrowRight, BadgeCheck, ChevronDown, Check, X, Sparkles } from 'lucide-react';
import { PROOF, PROOF_EN } from './content';
import { AUDIT_URL } from '../../data/links';
import { useT } from '../../i18n';

// „Customer Success Stories”: GoTrendy.ro ca studiu principal (fotografii originale din catalogul lor),
// plus două cazuri anonime cu imagini ilustrative fără mărci. Cifrele vin din PROOF.cases (content.js),
// cu perioadă și sursă; aprobarea produselor nu e prezentată ca creștere de vânzări.

const casesById = (proof) => Object.fromEntries(proof.cases.map((c) => [c.id, c]));

const GT_SRC = ['furla', 'ruj', 'ceas', 'ajmal', 'colier'].map((n) => `/brand/img/cases/gt-${n}.webp`);

const SMALL_DATA = [
  { id: 'electrocasnice', image: 'caz-electro', big: '48/49', before: 0, after: 98 },
  { id: 'incuietori', image: 'caz-smart', big: '61/61', before: 0, after: 100 },
];

// Textele pe limbă (i18n, 9.12.2026): aceleași cifre, perioade și surse.
const COPY = {
  ro: {
    byId: casesById(PROOF),
    photos: ['Apă de parfum Furla Preziosa, 100 ml, din catalogul GoTrendy.ro', 'Ruj CTZN Code Red, din catalogul GoTrendy.ro', 'Ceas bărbătesc Maserati Traguardo, din catalogul GoTrendy.ro', 'Apă de parfum Ajmal Gold III, din catalogul GoTrendy.ro', 'Colier L’Atelier Emma & Chloé cu malachit, din catalogul GoTrendy.ro'],
    cols: ['Înainte', 'Ce am făcut', 'După'], full: 'Vezi studiul de caz complet',
    period: 'Perioada', source: 'Sursa', anon: ' Numele magazinului e omis.',
    photosCaption: 'Fotografii originale din catalogul GoTrendy.ro', approvedChip: '255 / 255 aprobate', sectors: 'Beauty · bijuterii · ceasuri',
    headline: 'Produse aprobate în Google Merchant Center', rate: '100% rată de aprobare', rateDetail: ' · 255 din 255 la 31 octombrie 2026',
    beforeTitle: 'Înainte · 13 oct', afterTitle: 'După · 31 oct', approved: 'Aprobate',
    beforePills: ['185 de produse neaprobate', 'Coduri de bare neverificate'], afterPills: ['255 aprobate, 0 respinse', 'Calitate magazin: Excelent'],
    featuredSource: 'Google Merchant Center · citire din 31 octombrie 2026',
    small: [
      { label: 'Home & lifestyle · electrocasnice mici', alt: 'Uscător de păr, aparat de tuns, storcător și set de cuțite, fără marcă, pe postamente de piatră', unit: 'Produse eligibile în Google Shopping Ads', note: 'De la 0 la aproximativ 98% eligibilitate, în 5 zile (19 – 24 oct 2026)', source: 'Google Merchant Center · 19 și 24 octombrie 2026' },
      { label: 'Smart home · încuietori inteligente', alt: 'Încuietoare inteligentă cu cititor de amprentă pe o ușă din lemn, fără marcă', unit: 'Produse aprobate în Google Merchant Center', note: '100% aprobare la 12 noiembrie 2026, de la 0 aprobate și 61 limitate', source: 'Google Merchant Center · 21 octombrie și 12 noiembrie 2026' },
    ],
    illustrative: 'Imagine ilustrativă · magazin anonim', before: 'Înainte', after: 'După',
    title: 'Tehnologie reală. Transformări măsurabile.',
    lead: 'Descoperă cum CatyAI transformă cataloagele comercianților în produse pregătite pentru Google Shopping, marketplace-uri și ecosistemele AI.',
    disclaimer: 'Rezultatele arată aprobarea și eligibilitatea produselor, nu creșteri de vânzări. Fiecare cifră are perioadă și sursă în studiul de caz complet.',
    next: 'Magazinul tău poate fi următorul.', cta: 'Solicită analiza magazinului',
  },
  en: {
    byId: casesById(PROOF_EN),
    photos: ['Furla Preziosa eau de parfum, 100 ml, from the GoTrendy.ro catalog', 'CTZN Code Red lipstick, from the GoTrendy.ro catalog', 'Maserati Traguardo men’s watch, from the GoTrendy.ro catalog', 'Ajmal Gold III eau de parfum, from the GoTrendy.ro catalog', 'L’Atelier Emma & Chloé malachite necklace, from the GoTrendy.ro catalog'],
    cols: ['Before', 'What we did', 'After'], full: 'View the full case study',
    period: 'Period', source: 'Source', anon: ' The store’s name is withheld.',
    photosCaption: 'Original photos from the GoTrendy.ro catalog', approvedChip: '255 / 255 approved', sectors: 'Beauty · jewellery · watches',
    headline: 'Products approved in Google Merchant Center', rate: '100% approval rate', rateDetail: ' · 255 of 255 on 31 October 2026',
    beforeTitle: 'Before · 13 Oct', afterTitle: 'After · 31 Oct', approved: 'Approved',
    beforePills: ['185 products not approved', 'Barcodes not verified'], afterPills: ['255 approved, 0 disapproved', 'Store quality: Excellent'],
    featuredSource: 'Google Merchant Center · reading of 31 October 2026',
    small: [
      { label: 'Home & lifestyle · small appliances', alt: 'Unbranded hair dryer, clipper, juicer and knife set on stone pedestals', unit: 'Products eligible for Google Shopping Ads', note: 'From 0 to roughly 98% eligibility in 5 days (19 – 24 Oct 2026)', source: 'Google Merchant Center · 19 and 24 October 2026' },
      { label: 'Smart home · smart locks', alt: 'Unbranded smart lock with fingerprint reader on a wooden door', unit: 'Products approved in Google Merchant Center', note: '100% approval on 12 November 2026, up from 0 approved and 61 limited', source: 'Google Merchant Center · 21 October and 12 November 2026' },
    ],
    illustrative: 'Illustrative image · anonymous store', before: 'Before', after: 'After',
    title: 'Real technology. Measurable transformations.',
    lead: 'See how CatyAI turns merchants’ catalogs into products ready for Google Shopping, marketplaces and AI ecosystems.',
    disclaimer: 'Results show product approval and eligibility, not sales growth. Every figure has a period and a source in the full case study.',
    next: 'Your store could be next.', cta: 'Request a store analysis',
  },
};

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
  const t = useT(COPY);
  const cols = [[t.cols[0], c.before, false], [t.cols[1], c.work, null], [t.cols[2], c.after, true]];
  return (
    <details className="cc-case-details group border-t border-[var(--cc-line)]">
      <summary className="flex items-center justify-between cursor-pointer list-none py-4 text-[14px] font-bold text-[var(--cc-navy)]">
        {t.full}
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
        <p className="md:col-span-3 text-[12px] text-[var(--cc-ink-mute)]">{t.period}: {c.period}. {t.source}: {c.source}.{c.store ? '' : t.anon}</p>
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
  const t = useT(COPY);
  const c = t.byId.cosmetice;
  const GT_PHOTOS = GT_SRC.map((src, i) => ({ src, alt: t.photos[i] }));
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
            <span>{t.photosCaption}</span>
            <span className="rounded-full bg-white px-2.5 py-1 font-bold text-[var(--cc-navy)] shadow-sm">{t.approvedChip}</span>
          </figcaption>
        </figure>

        <div className="p-7 md:p-10 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-6">
            <p className="cc-display text-[22px] font-extrabold tracking-tight">GoTrendy.ro</p>
            <span className="rounded-full bg-[var(--cc-cream)] px-3 py-1 text-[11.5px] font-bold text-[var(--cc-ink-soft)]">{t.sectors}</span>
          </div>
          <div className="flex items-end gap-4">
            <span className="cc-display text-5xl md:text-6xl font-extrabold text-[#b9c2cf] leading-none">0</span>
            <ArrowRight className="w-8 h-8 mb-2 text-[var(--cc-orange)]" strokeWidth={2.25} aria-hidden="true" />
            <span className="cc-display text-7xl md:text-8xl font-extrabold text-[var(--cc-orange)] leading-none tracking-tight">255</span>
          </div>
          <p className="mt-3 text-lg font-bold">{t.headline}</p>
          <p className="mt-1 text-[14px] text-[var(--cc-ink-soft)]"><strong className="text-[var(--cc-navy)]">{t.rate}</strong>{t.rateDetail}</p>

          <div className="mt-7 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--cc-line)] p-4">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ink-mute)] mb-3">{t.beforeTitle}</p>
              <TransformBar label={t.approved} pct={0} tone="before" />
              <ul className="mt-3 space-y-1.5">
                <StatePill ok={false}>{t.beforePills[0]}</StatePill>
                <StatePill ok={false}>{t.beforePills[1]}</StatePill>
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-[var(--cc-ok-soft)] p-4">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ok)] mb-3">{t.afterTitle}</p>
              <TransformBar label={t.approved} pct={100} tone="after" />
              <ul className="mt-3 space-y-1.5">
                <StatePill ok>{t.afterPills[0]}</StatePill>
                <StatePill ok>{t.afterPills[1]}</StatePill>
              </ul>
            </div>
          </div>

          <div className="mt-6"><SourceLine>{t.featuredSource}</SourceLine></div>
          <div className="mt-auto pt-4"><FullCase c={c} /></div>
        </div>
      </div>
    </article>
  );
}

function SmallCase({ s }) {
  const t = useT(COPY);
  const c = t.byId[s.id];
  return (
    <article className="cc-reveal rounded-[24px] bg-white text-[var(--cc-navy)] overflow-hidden flex flex-col shadow-[0_50px_100px_-70px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={`/brand/img/cases/${s.image}-960.webp`}
          srcSet={`/brand/img/cases/${s.image}-640.webp 640w, /brand/img/cases/${s.image}-960.webp 960w`}
          sizes="(min-width: 1024px) 560px, 100vw" alt={s.alt} width="960" height="720" loading="lazy"
          className="cc-case-photo w-full h-full object-cover"
        />
        <span className="absolute left-4 bottom-4 rounded-full bg-black/55 backdrop-blur px-2.5 py-1 text-[10.5px] font-semibold text-white/90">{t.illustrative}</span>
      </div>
      <div className="p-7 flex flex-col flex-1">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ink-mute)]">{s.label}</p>
        <p className="mt-3 cc-display text-6xl font-extrabold text-[var(--cc-orange)] leading-none tracking-tight">{s.big}</p>
        <p className="mt-3 text-[17px] font-bold">{s.unit}</p>
        <p className="mt-1 text-[13.5px] text-[var(--cc-ink-soft)]">{s.note}</p>
        <div className="mt-5 space-y-3">
          <TransformBar label={t.before} pct={s.before} tone="before" />
          <TransformBar label={t.after} pct={s.after} tone="after" />
        </div>
        <div className="mt-5"><SourceLine>{s.source}</SourceLine></div>
        <div className="mt-auto pt-3"><FullCase c={c} /></div>
      </div>
    </article>
  );
}

export function Proof() {
  const t = useT(COPY);
  const SMALL = SMALL_DATA.map((s, i) => ({ ...s, ...t.small[i] }));
  return (
    <section id="dovezi" className="cc-section bg-[var(--cc-navy)] text-white overflow-hidden" aria-labelledby="cc-proof">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-14">
          <p className="cc-kicker mb-4 !text-[var(--cc-orange)]">CatyAI · Customer Success Stories</p>
          <h2 id="cc-proof" className="cc-h2 !text-white mb-5">{t.title}</h2>
          <p className="text-lg leading-relaxed text-white/75">{t.lead}</p>
        </div>

        <FeaturedCase />
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {SMALL.map((s) => <SmallCase key={s.id} s={s} />)}
        </div>

        <p className="mt-6 text-[12px] text-white/50">{t.disclaimer}</p>

        <div className="cc-reveal mt-12 rounded-[24px] bg-[var(--cc-orange)] text-[var(--cc-navy)] px-7 py-8 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <span className="hidden sm:grid w-12 h-12 rounded-2xl bg-white/25 place-items-center" aria-hidden="true"><Sparkles className="w-6 h-6" strokeWidth={1.75} /></span>
            <p className="cc-display text-2xl md:text-3xl font-extrabold tracking-tight">{t.next}</p>
          </div>
          <a href={AUDIT_URL} className="cc-btn bg-[var(--cc-navy)] !text-white hover:bg-[var(--cc-navy-2)] justify-center">{t.cta} <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
