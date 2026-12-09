import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { HERO_RECORD } from './data';
import { Breadcrumbs } from '../intel-shared/PageEnd';
import { WRAP } from '../profit-intel/format';
import { AUDIT_URL } from '../../data/links';
import { useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// Hero Catalog Intelligence: compoziție editorială cu produsul real (Anna Fellini Gerda) și fișa
// comercială rezultată. Arată rezultatul final, nu procesul.

const COPY = {
  ro: {
    h1: 'Transformă catalogul tău într-un avantaj comercial.',
    sub: 'Produse mai bine înțelese, mai ușor de descoperit și pregătite pentru distribuție comercială.',
    cta: 'Solicită analiza catalogului',
    secondary: 'Vezi diferența pe un produs real',
    sheet: 'Fișa comercială a produsului',
    sheetTitle: 'Fișă comercială',
    readyFor: 'Pregătită pentru',
    ready: ['Magazin online', 'Google Shopping', 'Marketplace', 'Asistenți AI'],
    alt: 'geantă din piele naturală bej',
    stock: 'În stoc',
  },
  en: {
    h1: 'Turn your catalog into a commercial advantage.',
    sub: 'Products that are better understood, easier to discover and ready for commercial distribution.',
    cta: 'Request a catalog analysis',
    secondary: 'See the difference on a real product',
    sheet: 'Commercial product sheet',
    sheetTitle: 'Commercial sheet',
    readyFor: 'Ready for',
    ready: ['Online store', 'Google Shopping', 'Marketplace', 'AI assistants'],
    alt: 'beige genuine leather bag',
    stock: 'In stock',
  },
};

function ProductStage({ c, r }) {
  const P = PRODUCTS[r.image];
  return (
    <div className="relative">
      <div className="relative rounded-[28px] bg-white shadow-[0_60px_120px_-50px_rgba(0,0,0,0.75)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,#FFFFFF_0%,#F3F5F8_70%)]" aria-hidden="true" />
        <img src={P.img} srcSet={P.srcSet} sizes="(min-width: 1024px) 460px, 80vw" alt={`${r.brand} ${r.model}, ${c.alt}`} width="640" height="640" fetchPriority="high"
          className="relative mx-auto w-[78%] aspect-square object-contain mix-blend-multiply py-6" />
        <div className="relative flex items-end justify-between gap-4 border-t border-[#EEF1F5] px-6 py-5">
          <div className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5B6779]">{r.category.join(' › ')}</p>
            <p className="mt-1 text-[20px] font-extrabold tracking-tight text-[#0B1930]">{r.brand} {r.model}</p>
          </div>
          <p className="shrink-0 text-right"><span className="block text-[22px] font-extrabold tabular-nums text-[#0B1930]">{r.price}</span><span className="text-[12.5px] text-[#047857] font-semibold">{c.stock} · {r.merchant}</span></p>
        </div>
      </div>
      <aside aria-label={c.sheet} className="relative mt-4 lg:mt-0 lg:absolute lg:-left-16 lg:bottom-28 lg:w-[290px] rounded-[20px] bg-[#071222]/95 ring-1 ring-white/15 backdrop-blur p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
        <p className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#FFB26B]"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />{c.sheetTitle}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {r.features.slice(0, 5).map((f) => <li key={f} className="rounded-full bg-white/10 px-2.5 py-1 text-[12.5px] font-semibold text-white">{f}</li>)}
        </ul>
        <p className="mt-4 text-[11.5px] font-bold uppercase tracking-[0.14em] text-white/60">{c.readyFor}</p>
        <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
          {c.ready.map((x) => <li key={x} className="flex items-center gap-1.5 text-[13px] text-white/85"><Check className="w-3.5 h-3.5 text-[#34D399]" strokeWidth={3} aria-hidden="true" />{x}</li>)}
        </ul>
      </aside>
    </div>
  );
}

export default function Hero({ crumbs }) {
  const locale = useLocale();
  const c = COPY[locale];
  const r = HERO_RECORD[locale];
  return (
    <section aria-labelledby="cat-hero" className="relative overflow-hidden bg-[#0B1930] text-white">
      <div className="pointer-events-none absolute right-[-10%] top-[-30%] w-[760px] h-[760px] rounded-full bg-[radial-gradient(circle,#24477F_0%,transparent_65%)] opacity-70" aria-hidden="true" />
      <div className={`${WRAP} relative pt-7 pb-16 md:pb-20`}>
        <Breadcrumbs items={crumbs} dark />
        <div className="mt-10 lg:mt-14 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">Catalog Intelligence</p>
            <h1 id="cat-hero" className="cc-display text-[40px] sm:text-[50px] lg:text-[60px] font-extrabold tracking-tight leading-[1.02] !text-white">{tightEnd(c.h1)}</h1>
            <p className="mt-6 max-w-[34rem] text-[19px] md:text-[21px] leading-relaxed text-white/75">{c.sub}</p>
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <a href={AUDIT_URL} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-7 py-4 text-[16px] font-bold text-[#0B1930] hover:bg-[#FF8D26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
              <a href="#inainte-dupa" className="inline-flex items-center justify-center gap-2 px-2 py-2 text-[16px] font-bold text-white/85 hover:text-white underline-offset-4 hover:underline">{c.secondary}</a>
            </div>
          </div>
          <ProductStage c={c} r={r} />
        </div>
      </div>
    </section>
  );
}
