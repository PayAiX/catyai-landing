import { Check, X, Search, ShieldCheck, MapPin, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { PRODUCT_RECORD, PRODUCT_RECORD_EN, BUYER_SEARCH, BUYER_SEARCH_EN, LOOKUP_DATE, LOOKUP_DATE_EN } from './commercialData';
import { useT } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: {
    product: PRODUCT_RECORD,
    buyer: BUYER_SEARCH,
    date: LOOKUP_DATE,
    introTitle: 'Inteligență comercială pentru fiecare decizie care contează.',
    introLead: 'De la produs și intenția de cumpărare până la competitivitate, profitabilitate și investiții publicitare. CatyAI conectează informațiile comerciale într-un singur sistem.',
    inStock: 'În stoc',
    at: 'la',
    features: 'Caracteristici extrase din descriere',
    intents: 'Intenții de cumpărare asociate',
    fromFeed: 'Din feed:',
    signed: (d, sig) => `Verificat ${d} · fișă semnată ${sig}`,
    qualityLabel: 'Calitatea datelor produsului',
    quality: 'Calitatea datelor',
    present: 'prezent',
    missing: 'lipsă',
    productTitle: 'Transformă catalogul într-un avantaj competitiv.',
    productLead: 'Fiecare produs din feed este citit, clasificat și completat cu caracteristicile și intențiile de cumpărare pe care le rezolvă. Ce lipsește se vede imediat, înainte să coste vizibilitate.',
    productPoints: [
      ['Date comerciale complete.', 'Categorie, atribute, preț și disponibilitate în aceeași fișă.'],
      ['Lipsurile semnalate, nu ghicite.', 'Un cod de bare absent apare ca absent, nu e completat din presupuneri.'],
      ['Informație verificabilă.', 'Fiecare fișă are sursă, dată de verificare și semnătură digitală.'],
    ],
    resultInStock: 'în stoc',
    whyMatch: 'De ce se potrivește',
    productIntent: 'Intenție asociată produsului:',
    searchLabel: 'CatyAI Shop · căutare în limbaj natural',
    budget: 'Buget:',
    resultsCount: (total, shown) => `${total} rezultate · afișate primele ${shown}`,
    searchCaption: (d) => `Rezultate reale din catalogul CatyAI Shop, ${d}. Prețurile și stocul sunt cele din feedul comerciantului la data interogării.`,
    buyerTitle: 'Înțelege ce vor să cumpere clienții.',
    buyerLead: 'Cumpărătorii nu mai caută după coduri de produs. Descriu o nevoie, un context și un buget. CatyAI leagă cererea de produsele care o rezolvă și arată de ce.',
    buyerPoints: [
      ['Cererea, în cuvintele clientului.', 'Nevoie, context și buget într-o singură căutare.'],
      ['Potrivire explicată.', 'Caracteristicile și intenția care leagă produsul de cerere.'],
      ['Ofertă reală.', 'Preț, comerciant și stoc din feed, la zi.'],
    ],
    tryShop: 'Încearcă în CatyAI Shop',
  },
  en: {
    product: PRODUCT_RECORD_EN,
    buyer: BUYER_SEARCH_EN,
    date: LOOKUP_DATE_EN,
    introTitle: 'Commercial intelligence for every decision that matters.',
    introLead: 'From products and purchase intent to competitiveness, profitability and advertising investment. CatyAI connects your commercial information in a single system.',
    inStock: 'In stock',
    at: 'at',
    features: 'Features extracted from the description',
    intents: 'Associated purchase intents',
    fromFeed: 'From the feed:',
    signed: (d, sig) => `Verified ${d} · record signed ${sig}`,
    qualityLabel: 'Product data quality',
    quality: 'Data quality',
    present: 'present',
    missing: 'missing',
    productTitle: 'Turn your catalog into a competitive advantage.',
    productLead: 'Every product in the feed is read, classified and enriched with the features and purchase intents it addresses. Gaps are visible immediately, before they cost you visibility.',
    productPoints: [
      ['Complete commercial data.', 'Category, attributes, price and availability in the same record.'],
      ['Gaps flagged, not guessed.', 'A missing barcode shows up as missing; it is not filled in from assumptions.'],
      ['Verifiable information.', 'Every record has a source, a verification date and a digital signature.'],
    ],
    resultInStock: 'in stock',
    whyMatch: 'Why it matches',
    productIntent: 'Intent associated with the product:',
    searchLabel: 'CatyAI Shop · natural-language search',
    budget: 'Budget:',
    resultsCount: (total, shown) => `${total} results · showing the first ${shown}`,
    searchCaption: (d) => `Real results from the CatyAI Shop catalog, ${d}. Prices and stock are those in the merchant's feed on the query date.`,
    buyerTitle: 'Understand what customers want to buy.',
    buyerLead: 'Buyers no longer search by product code. They describe a need, a context and a budget. CatyAI links that demand to the products that meet it, and shows why.',
    buyerPoints: [
      ['Demand, in the customer’s own words.', 'Need, context and budget in a single search.'],
      ['Explained matching.', 'The features and intent that link the product to the request.'],
      ['Real offers.', 'Price, merchant and stock from the feed, up to date.'],
    ],
    tryShop: 'Try it in CatyAI Shop',
  },
};

// Experiențele comerciale ale CI OS: fiecare inteligență are compoziția ei, cu date reale din catalog.
// Etapa de acceptanță (9.12.2026): Product și Buyer Intelligence; Competitive, Profit și Decision urmează.

function Eyebrow({ children }) {
  return <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#C2410C] mb-5">{children}</p>;
}

function Points({ items }) {
  return (
    <ul className="mt-8 space-y-4">
      {items.map(([title, text]) => (
        <li key={title} className="flex gap-3.5">
          <span className="mt-1 grid place-items-center w-6 h-6 shrink-0 rounded-full bg-[#0B1930]"><Check className="w-3.5 h-3.5 text-white" strokeWidth={3} aria-hidden="true" /></span>
          <span className="text-[17px] leading-relaxed text-[#334155]"><strong className="font-bold text-[#0B1930]">{title}</strong> {text}</span>
        </li>
      ))}
    </ul>
  );
}

function Img({ id, alt, className = '', sizes = '(min-width: 1024px) 420px, 80vw' }) {
  const p = PRODUCTS[id];
  return <img src={p.img} srcSet={p.srcSet} sizes={sizes} alt={alt} width="640" height="640" loading="lazy" decoding="async" className={className} />;
}

function Intro() {
  const c = useT(COPY);
  return (
    <header className="mx-auto max-w-[1360px] px-5 md:px-8 pt-24 md:pt-32 pb-16 md:pb-20">
      <div className="max-w-4xl">
        <Eyebrow>Commercial Intelligence</Eyebrow>
        <h2 id="ci-experiences" className="cc-display text-[40px] md:text-[64px] font-extrabold tracking-tight leading-[1.02] !text-[#0B1930]">{tightEnd(c.introTitle)}</h2>
        <p className="mt-7 max-w-3xl text-[19px] md:text-[21px] leading-relaxed text-[#475569]">{c.introLead}</p>
      </div>
    </header>
  );
}

function ProductRecordVisual() {
  const c = useT(COPY);
  const R = c.product;
  const passed = R.quality.filter(([, ok]) => ok).length;
  return (
    <figure className="relative">
      <div className="rounded-[32px] bg-white shadow-[0_40px_90px_-40px_rgba(11,25,48,0.35)] ring-1 ring-[#E2E8F0] overflow-hidden">
        <div className="grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative bg-[#F8FAFC] grid place-items-center p-8 sm:p-10 min-h-[300px]">
            <Img id={R.image} alt={R.feedTitle} className="w-[260px] max-w-full h-auto object-contain mix-blend-multiply" />
            <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-[#047857] ring-1 ring-[#A7F3D0]"><span className="w-2 h-2 rounded-full bg-[#10B981]" aria-hidden="true" />{c.inStock}</span>
          </div>
          <div className="p-7 sm:p-8">
            <p className="text-[13px] font-semibold text-[#4E5A6D]">{R.category.join(' › ')}</p>
            <h3 className="mt-2 text-[24px] font-extrabold tracking-tight leading-tight !text-[#0B1930]">{R.brand} {R.model}</h3>
            <p className="mt-3 flex items-baseline gap-3"><span className="text-[28px] font-extrabold text-[#0B1930] tabular-nums">{R.price}</span><span className="text-[15px] text-[#4E5A6D]">{c.at} {R.merchant}</span></p>
            <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.14em] text-[#5B6779]">{c.features}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {R.features.map((f) => <li key={f} className="rounded-full bg-[#F1F5F9] px-3.5 py-1.5 text-[14px] font-medium text-[#0B1930]">{f}</li>)}
            </ul>
            <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.14em] text-[#5B6779]">{c.intents}</p>
            <ul className="mt-3 space-y-2">
              {R.intents.map((q) => <li key={q} className="flex items-start gap-2 text-[15px] text-[#334155]"><Search className="w-4 h-4 mt-0.5 shrink-0 text-[#FF7900]" aria-hidden="true" />„{q}”</li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-7 sm:px-8 py-4 flex flex-col gap-1.5 text-[14px] text-[#475569] lg:pb-12">
          <span><span className="text-[#5B6779]">{c.fromFeed}</span> <span className="font-mono text-[13px] text-[#0B1930]">„{R.feedTitle}”</span></span>
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#0B1930]" aria-hidden="true" />{c.signed(R.verifiedAt, R.signature)}</span>
        </div>
      </div>
      <aside className="relative mt-5 lg:mt-0 lg:absolute lg:-right-8 lg:top-[calc(100%-56px)] w-full lg:w-[290px] rounded-[24px] bg-[#0B1930] p-6 text-white shadow-[0_30px_60px_-25px_rgba(7,18,34,0.6)]" aria-label={c.qualityLabel}>
        <p className="flex items-baseline justify-between"><span className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/60">{c.quality}</span><span className="text-[22px] font-extrabold tabular-nums">{passed}/{R.quality.length}</span></p>
        <ul className="mt-4 space-y-2.5">
          {R.quality.map(([label, ok]) => (
            <li key={label} className="flex items-center justify-between text-[14.5px]">
              <span className={ok ? 'text-white/80' : 'font-semibold text-white'}>{label}</span>
              {ok ? <Check className="w-4 h-4 text-[#34D399]" aria-label={c.present} /> : <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#FF9A3D]"><X className="w-4 h-4" aria-hidden="true" />{c.missing}</span>}
            </li>
          ))}
        </ul>
      </aside>
    </figure>
  );
}

function ProductExperience() {
  const c = useT(COPY);
  return (
    <article aria-labelledby="ci-product" className="bg-[#F5F7FA]">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 py-24 md:py-32 grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        <div className="cc-reveal lg:col-span-5">
          <Eyebrow>Product Intelligence</Eyebrow>
          <h3 id="ci-product" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.05] !text-[#0B1930]">{tightEnd(c.productTitle)}</h3>
          <p className="mt-6 text-[18px] leading-relaxed text-[#475569]">{c.productLead}</p>
          <Points items={c.productPoints} />
        </div>
        <div className="cc-reveal lg:col-span-7 lg:pb-[230px]">
          <ProductRecordVisual />
        </div>
      </div>
    </article>
  );
}

function BuyerResult({ r, first }) {
  const c = useT(COPY);
  return (
    <li className={`grid grid-cols-[96px_minmax(0,1fr)] sm:grid-cols-[132px_minmax(0,1fr)] gap-5 p-5 sm:p-6 ${first ? '' : 'border-t border-[#E2E8F0]'}`}>
      <div className="rounded-2xl bg-[#F8FAFC] grid place-items-center aspect-square p-3">
        <Img id={r.image} alt={`${r.name}, ${r.detail}`} sizes="132px" className="w-full h-full object-contain mix-blend-multiply" />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <div className="min-w-0">
            <p className="text-[18px] font-extrabold tracking-tight text-[#0B1930] leading-tight">{r.name}</p>
            <p className="mt-1 text-[14.5px] text-[#4E5A6D]">{r.detail}</p>
          </div>
          <p className="text-right"><span className="block text-[20px] font-extrabold text-[#0B1930] tabular-nums">{r.price}</span><span className="text-[13.5px] text-[#4E5A6D]">{r.merchant} · <span className="text-[#047857] font-semibold">{c.resultInStock}</span></span></p>
        </div>
        <p className="mt-4 text-[13px] font-bold uppercase tracking-[0.14em] text-[#5B6779]">{c.whyMatch}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {r.matches.map((m) => <li key={m} className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EA] px-3 py-1.5 text-[14px] font-medium text-[#9A3412]"><Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" />{m}</li>)}
        </ul>
        <p className="mt-3 text-[14.5px] text-[#475569]"><span className="text-[#5B6779]">{c.productIntent}</span> „{r.intent}”</p>
      </div>
    </li>
  );
}

function BuyerSearchVisual() {
  const c = useT(COPY);
  const B = c.buyer;
  return (
    <figure className="rounded-[32px] bg-white ring-1 ring-[#E2E8F0] shadow-[0_40px_90px_-40px_rgba(11,25,48,0.35)] overflow-hidden">
      <div className="bg-[#0B1930] p-5 sm:p-7">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-white/60"><MapPin className="w-4 h-4" aria-hidden="true" />{c.searchLabel}</p>
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white px-4 sm:px-5 py-4">
          <Search className="w-5 h-5 shrink-0 text-[#FF7900]" aria-hidden="true" />
          <span className="flex-1 text-[16px] sm:text-[18px] font-medium text-[#0B1930]">{B.query}</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[14px]">
          <span className="rounded-full bg-white/10 px-3.5 py-1.5 font-semibold text-white">{c.budget} {B.budget}</span>
          <span className="text-white/55">{c.resultsCount(B.total, B.results.length)}</span>
        </div>
      </div>
      <ul>{B.results.map((r, i) => <BuyerResult key={r.image} r={r} first={i === 0} />)}</ul>
      <figcaption className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3.5 text-[13.5px] text-[#4E5A6D]">{c.searchCaption(c.date)}</figcaption>
    </figure>
  );
}

function BuyerExperience() {
  const c = useT(COPY);
  return (
    <article aria-labelledby="ci-buyer" className="bg-white">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 py-24 md:py-32 grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        <div className="cc-reveal lg:col-span-7 order-2 lg:order-1">
          <BuyerSearchVisual />
        </div>
        <div className="cc-reveal lg:col-span-5 order-1 lg:order-2">
          <Eyebrow>Buyer Intelligence</Eyebrow>
          <h3 id="ci-buyer" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.05] !text-[#0B1930]">{tightEnd(c.buyerTitle)}</h3>
          <p className="mt-6 text-[18px] leading-relaxed text-[#475569]">{c.buyerLead}</p>
          <Points items={c.buyerPoints} />
          <a href="https://shop.catyai.io/" className="mt-9 inline-flex items-center gap-2 text-[16px] font-bold text-[#0B1930] underline decoration-[#FF7900] decoration-2 underline-offset-[6px] hover:text-[#FF7900] transition-colors">{c.tryShop} <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  );
}

export default function CommercialExperiences() {
  return (
    <section className="bg-white" aria-labelledby="ci-experiences">
      <Intro />
      <ProductExperience />
      <BuyerExperience />
    </section>
  );
}
