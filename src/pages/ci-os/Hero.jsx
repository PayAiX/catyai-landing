import { ArrowRight, Check, X, ShieldCheck, TrendingDown } from 'lucide-react';
import { AUDIT_URL } from '../../data/links';
import { PRODUCTS, COMPARISON, SNAPSHOT_DATE, localProduct } from '../home-commerce/shopShowcase';
import { HERO_RECORD, HERO_RECORD_EN, enDate } from './commercialData';
import { useLocale, useT } from '../../i18n';

// Hero CI OS (P0, 9.12.2026): produsul CatyAI, nu o schemă. Compoziția editorială e făcută din ferestre
// ale produsului cu date reale din catalogul CatyAI Shop: analiza ofertelor (Sony WH-1000XM5, 3 magazine,
// instantaneu SNAPSHOT_DATE) și fișa de calitate a unui produs (lookup public).
// Nu folosește capturi ACC (neacceptate încă) și nu afișează indicatori financiari fără sursă.

const OFFERS = COMPARISON.offers.map((id) => PRODUCTS[id]);
const toNumber = (price) => Number(price.replace(/[^\d,]/g, '').replace(',', '.'));
const BEST = OFFERS[0];
const HIGHEST = OFFERS[OFFERS.length - 1];
const GAP = Math.round(toNumber(HIGHEST.price) - toNumber(BEST.price));

const COPY = {
  ro: {
    offerWindow: 'CatyAI · Analiza ofertelor',
    label: COMPARISON.label,
    offersLine: (n) => `Același model · ${n} magazine · toate în stoc`,
    best: (merchant, gap) => <><strong className="font-bold">Cea mai bună ofertă: {merchant}</strong>, cu {gap} lei sub cel mai mare preț.</>,
    recordWindow: 'CatyAI · Fișă de produs',
    quality: 'Calitatea datelor',
    present: 'prezent',
    missing: 'lipsă',
    missingSuffix: ' — lipsă',
    verified: (d) => `Verificat ${d} · fișă semnată digital`,
    caption: (snap, d) => `Ferestre ale produsului CatyAI cu date reale din catalogul CatyAI Shop: oferte din ${snap}, fișa de produs verificată la ${d}.`,
    snapshot: SNAPSHOT_DATE,
    eyebrow: 'CatyAI Commercial Intelligence OS',
    h1: 'Mai multă inteligență comercială.',
    h1b: 'Decizii mai profitabile.',
    lead: 'Produse, cumpărători, concurență, publicitate și profitabilitate. O singură platformă care conectează întregul ecosistem comercial.',
    cta: 'Solicită o analiză comercială',
    cta2: 'Descoperă platforma',
  },
  en: {
    offerWindow: 'CatyAI · Offer analysis',
    label: 'Sony WH-1000XM5, silver',
    offersLine: (n) => `Same model · ${n} stores · all in stock`,
    best: (merchant, gap) => <><strong className="font-bold">Best offer: {merchant}</strong>, {gap} RON below the highest price.</>,
    recordWindow: 'CatyAI · Product record',
    quality: 'Data quality',
    present: 'present',
    missing: 'missing',
    missingSuffix: ' — missing',
    verified: (d) => `Verified ${d} · digitally signed record`,
    caption: (snap, d) => `CatyAI product windows with real data from the CatyAI Shop catalog: offers from ${snap}, product record verified on ${d}.`,
    snapshot: enDate(SNAPSHOT_DATE),
    eyebrow: 'CatyAI Commercial Intelligence OS',
    h1: 'More commercial intelligence.',
    h1b: 'More profitable decisions.',
    lead: 'Products, buyers, competition, advertising and profitability. One platform that connects your entire commercial ecosystem.',
    cta: 'Request a commercial analysis',
    cta2: 'Explore the platform',
  },
};

function WindowBar({ title }) {
  return (
    <div className="flex items-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
      <span className="flex gap-1.5" aria-hidden="true"><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /></span>
      <span className="text-[12.5px] font-semibold text-[#4E5A6D]">{title}</span>
    </div>
  );
}

function OfferWindow() {
  const c = useT(COPY);
  const locale = useLocale();
  const image = PRODUCTS[COMPARISON.image];
  return (
    <div className="rounded-[20px] bg-white overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)]">
      <WindowBar title={c.offerWindow} />
      <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[200px_minmax(0,1fr)]">
        <div className="bg-[#F8FAFC] grid place-items-center p-5">
          <img src={image.img} srcSet={image.srcSet} sizes="200px" alt={c.label} width="640" height="640" fetchPriority="high" className="w-[170px] h-auto object-contain mix-blend-multiply" />
        </div>
        <div className="min-w-0 p-5 sm:p-6">
          <p className="text-[13px] font-semibold text-[#4E5A6D]">{c.offersLine(OFFERS.length)}</p>
          <p className="mt-1 text-[20px] font-extrabold tracking-tight text-[#0B1930]">{c.label}</p>
          <ul className="mt-4 space-y-2">
            {OFFERS.map((offer) => localProduct(offer, locale)).map((o, i) => (
              <li key={o.id} className={`flex items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 ${i === 0 ? 'bg-[#ECFDF5] ring-1 ring-[#A7F3D0]' : 'bg-[#F8FAFC]'}`}>
                <span className="min-w-0">
                  <span className="block text-[14.5px] font-bold text-[#0B1930]">{o.merchant}</span>
                  <span className="block truncate text-[12.5px] text-[#4E5A6D]">{o.title}</span>
                </span>
                <span className="shrink-0 text-[16px] font-extrabold tabular-nums text-[#0B1930]">{o.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#FFF4EA] px-3.5 py-2.5 text-[14px] text-[#7C2D12]">
            <TrendingDown className="w-4 h-4 mt-0.5 shrink-0 text-[#FF7900]" aria-hidden="true" />
            <span>{c.best(BEST.merchant, GAP)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function RecordWindow() {
  const c = useT(COPY);
  const R = useT({ ro: HERO_RECORD, en: HERO_RECORD_EN });
  const image = PRODUCTS[R.image];
  const passed = R.quality.filter(([, ok]) => ok).length;
  return (
    <div className="rounded-[20px] bg-white overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/5">
      <WindowBar title={c.recordWindow} />
      <div className="p-4 flex gap-4">
        <div className="w-[76px] h-[76px] shrink-0 rounded-xl bg-[#F8FAFC] grid place-items-center p-1.5">
          <img src={image.img} srcSet={image.srcSet} sizes="76px" alt={R.name} width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" />
        </div>
        <div className="min-w-0">
          <p className="text-[12.5px] text-[#4E5A6D] truncate">{R.category.join(' › ')}</p>
          <p className="mt-0.5 text-[15px] font-bold leading-snug text-[#0B1930]">{R.name}</p>
          <p className="mt-1 text-[13px] text-[#4E5A6D]">{R.price} · {R.merchant}</p>
        </div>
      </div>
      <div className="border-t border-[#E2E8F0] px-4 py-3">
        <p className="flex items-baseline justify-between text-[13px]"><span className="font-bold text-[#0B1930]">{c.quality}</span><span className="font-extrabold tabular-nums text-[#0B1930]">{passed}/{R.quality.length}</span></p>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
          {R.quality.map(([label, ok]) => (
            <li key={label} className="flex items-center gap-1.5 text-[12.5px]">
              {ok ? <Check className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={3} aria-label={c.present} /> : <X className="w-3.5 h-3.5 text-[#C2410C]" strokeWidth={3} aria-label={c.missing} />}
              <span className={ok ? 'text-[#475569]' : 'font-bold text-[#C2410C]'}>{label}{ok ? '' : c.missingSuffix}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="flex items-center gap-1.5 bg-[#F8FAFC] px-4 py-2 text-[12px] text-[#4E5A6D]"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />{c.verified(R.verifiedAt)}</p>
    </div>
  );
}

function ProductComposition() {
  const c = useT(COPY);
  const R = useT({ ro: HERO_RECORD, en: HERO_RECORD_EN });
  return (
    <figure className="relative" aria-labelledby="ci-hero-caption">
      <div className="relative lg:pl-14 lg:pb-[215px]">
        <OfferWindow />
        <div className="mt-5 sm:max-w-[360px] lg:mt-0 lg:absolute lg:left-0 lg:bottom-0 lg:w-[268px]">
          <RecordWindow />
        </div>
      </div>
      <figcaption id="ci-hero-caption" className="mt-5 text-[13px] leading-relaxed text-white/55 lg:pl-[300px] lg:-mt-[150px] lg:min-h-[150px]">{c.caption(c.snapshot, R.verifiedAt)}</figcaption>
    </figure>
  );
}

export default function Hero() {
  const c = useT(COPY);
  return (
    <section aria-labelledby="os-hero" className="bg-[#0B1930] text-white">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 pt-14 pb-16 md:pt-20 md:pb-24 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] gap-12 lg:gap-14 items-center">
        <div>
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-6">{c.eyebrow}</p>
          <h1 id="os-hero" className="cc-display text-[38px] sm:text-[46px] lg:text-[44px] xl:text-[48px] font-extrabold tracking-tight leading-[1.05] !text-white">
            {c.h1}<span className="block text-white/70">{c.h1b}</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[17px] md:text-[19px] leading-relaxed text-white/70">{c.lead}</p>
          <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF7900] px-6 py-3.5 text-[16px] font-bold text-[#0B1930] hover:bg-[#F06E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            <a href="#ci-experiences" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-3.5 text-[16px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.cta2}</a>
          </div>
        </div>
        <ProductComposition />
      </div>
    </section>
  );
}
