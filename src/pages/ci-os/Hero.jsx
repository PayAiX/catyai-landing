import { ArrowRight, Check, X, ShieldCheck, TrendingDown } from 'lucide-react';
import { AUDIT_URL } from '../../data/links';
import { PRODUCTS, COMPARISON, SNAPSHOT_DATE } from '../home-commerce/shopShowcase';
import { HERO_RECORD as R } from './commercialData';

// Hero CI OS (P0, 9.12.2026): produsul CatyAI, nu o schemă. Compoziția editorială e făcută din ferestre
// ale produsului cu date reale din catalogul CatyAI Shop: analiza ofertelor (Sony WH-1000XM5, 3 magazine,
// instantaneu SNAPSHOT_DATE) și fișa de calitate a unui produs (lookup public).
// Nu folosește capturi ACC (neacceptate încă) și nu afișează indicatori financiari fără sursă.

const OFFERS = COMPARISON.offers.map((id) => PRODUCTS[id]);
const toNumber = (price) => Number(price.replace(/[^\d,]/g, '').replace(',', '.'));
const BEST = OFFERS[0];
const HIGHEST = OFFERS[OFFERS.length - 1];
const GAP = Math.round(toNumber(HIGHEST.price) - toNumber(BEST.price));

function WindowBar({ title }) {
  return (
    <div className="flex items-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
      <span className="flex gap-1.5" aria-hidden="true"><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /></span>
      <span className="text-[12.5px] font-semibold text-[#64748B]">{title}</span>
    </div>
  );
}

function OfferWindow() {
  const image = PRODUCTS[COMPARISON.image];
  return (
    <div className="rounded-[20px] bg-white overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)]">
      <WindowBar title="CatyAI · Analiza ofertelor" />
      <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[200px_minmax(0,1fr)]">
        <div className="bg-[#F8FAFC] grid place-items-center p-5">
          <img src={image.img} srcSet={image.srcSet} sizes="200px" alt={COMPARISON.label} width="640" height="640" fetchPriority="high" className="w-[170px] h-auto object-contain mix-blend-multiply" />
        </div>
        <div className="min-w-0 p-5 sm:p-6">
          <p className="text-[13px] font-semibold text-[#64748B]">Același model · {OFFERS.length} magazine · toate în stoc</p>
          <p className="mt-1 text-[20px] font-extrabold tracking-tight text-[#0B1930]">{COMPARISON.label}</p>
          <ul className="mt-4 space-y-2">
            {OFFERS.map((o, i) => (
              <li key={o.id} className={`flex items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 ${i === 0 ? 'bg-[#ECFDF5] ring-1 ring-[#A7F3D0]' : 'bg-[#F8FAFC]'}`}>
                <span className="min-w-0">
                  <span className="block text-[14.5px] font-bold text-[#0B1930]">{o.merchant}</span>
                  <span className="block truncate text-[12.5px] text-[#64748B]">{o.title}</span>
                </span>
                <span className="shrink-0 text-[16px] font-extrabold tabular-nums text-[#0B1930]">{o.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#FFF4EA] px-3.5 py-2.5 text-[14px] text-[#7C2D12]">
            <TrendingDown className="w-4 h-4 mt-0.5 shrink-0 text-[#FF7900]" aria-hidden="true" />
            <span><strong className="font-bold">Cea mai bună ofertă: {BEST.merchant}</strong>, cu {GAP} lei sub cel mai mare preț.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function RecordWindow() {
  const image = PRODUCTS[R.image];
  const passed = R.quality.filter(([, ok]) => ok).length;
  return (
    <div className="rounded-[20px] bg-white overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/5">
      <WindowBar title="CatyAI · Fișă de produs" />
      <div className="p-4 flex gap-4">
        <div className="w-[76px] h-[76px] shrink-0 rounded-xl bg-[#F8FAFC] grid place-items-center p-1.5">
          <img src={image.img} srcSet={image.srcSet} sizes="76px" alt={R.name} width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" />
        </div>
        <div className="min-w-0">
          <p className="text-[12.5px] text-[#64748B] truncate">{R.category.join(' › ')}</p>
          <p className="mt-0.5 text-[15px] font-bold leading-snug text-[#0B1930]">{R.name}</p>
          <p className="mt-1 text-[13px] text-[#64748B]">{R.price} · {R.merchant}</p>
        </div>
      </div>
      <div className="border-t border-[#E2E8F0] px-4 py-3">
        <p className="flex items-baseline justify-between text-[13px]"><span className="font-bold text-[#0B1930]">Calitatea datelor</span><span className="font-extrabold tabular-nums text-[#0B1930]">{passed}/{R.quality.length}</span></p>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
          {R.quality.map(([label, ok]) => (
            <li key={label} className="flex items-center gap-1.5 text-[12.5px]">
              {ok ? <Check className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={3} aria-label="prezent" /> : <X className="w-3.5 h-3.5 text-[#EA580C]" strokeWidth={3} aria-label="lipsă" />}
              <span className={ok ? 'text-[#475569]' : 'font-bold text-[#C2410C]'}>{label}{ok ? '' : ' — lipsă'}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="flex items-center gap-1.5 bg-[#F8FAFC] px-4 py-2 text-[12px] text-[#64748B]"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />Verificat {R.verifiedAt} · fișă semnată digital</p>
    </div>
  );
}

function ProductComposition() {
  return (
    <figure className="relative" aria-labelledby="ci-hero-caption">
      <div className="relative lg:pl-14 lg:pb-[215px]">
        <OfferWindow />
        <div className="mt-5 sm:max-w-[360px] lg:mt-0 lg:absolute lg:left-0 lg:bottom-0 lg:w-[268px]">
          <RecordWindow />
        </div>
      </div>
      <figcaption id="ci-hero-caption" className="mt-5 text-[13px] leading-relaxed text-white/55 lg:pl-[300px] lg:-mt-[150px] lg:min-h-[150px]">Ferestre ale produsului CatyAI cu date reale din catalogul CatyAI Shop: oferte din {SNAPSHOT_DATE}, fișa de produs verificată la {R.verifiedAt}.</figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="os-hero" className="bg-[#0B1930] text-white">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 pt-14 pb-16 md:pt-20 md:pb-24 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] gap-12 lg:gap-14 items-center">
        <div>
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-6">CatyAI Commercial Intelligence OS</p>
          <h1 id="os-hero" className="cc-display text-[38px] sm:text-[46px] lg:text-[44px] xl:text-[48px] font-extrabold tracking-tight leading-[1.05] !text-white">
            Mai multă inteligență comercială.<span className="block text-white/70">Decizii mai profitabile.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[17px] md:text-[19px] leading-relaxed text-white/70">Produse, cumpărători, concurență, publicitate și profitabilitate. O singură platformă care conectează întregul ecosistem comercial.</p>
          <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF7900] px-6 py-3.5 text-[16px] font-bold text-[#0B1930] hover:bg-[#F06E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Solicită o analiză comercială <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            <a href="#ci-experiences" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-3.5 text-[16px] font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Descoperă platforma</a>
          </div>
        </div>
        <ProductComposition />
      </div>
    </section>
  );
}
