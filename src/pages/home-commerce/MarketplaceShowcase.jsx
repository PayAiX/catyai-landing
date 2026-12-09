import {
  ArrowUpRight, ArrowRight, MessageSquareText, LayoutGrid, Scale, Store, ShoppingCart, Search, Sparkles,
  FileSearch, Bot, Gauge, Building2, Map,
} from 'lucide-react';
import { BrowserMock, PhoneMock, ComparisonCard } from './MarketplaceStage';
import { SNAPSHOT_DATE } from './shopShowcase';
import { PRODUCT_COUNT, MERCHANT_COUNT, CATEGORY_COUNT, AI_READY_COUNT, STATS_FETCHED_AT } from '../../lib/catalogStats';
import { useT, useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// „CatyAI Shop — Agentic Commerce”: scena marketplace-ului, banda de cifre (din sursa live, la build),
// parcursul cumpărătorului și, separat, CTA-ul pentru auditul automat (instrument B2B).

const NUMBER_LOCALE = { ro: 'ro-RO', en: 'en-GB' };
const STAT_VALUES = [PRODUCT_COUNT, MERCHANT_COUNT, CATEGORY_COUNT, AI_READY_COUNT];
const JOURNEY_ICONS = [MessageSquareText, LayoutGrid, Scale, Store, ShoppingCart];
const AUDIT_ICONS = [Map, FileSearch, Bot, Gauge, Building2];

const COPY = {
  ro: {
    stats: ['produse comparate', 'magazine conectate', 'categorii comerciale', 'produse cu fișă structurată pentru asistenți AI'],
    statsNote: (d) => `Din catalogul live CatyAI Shop, actualizat la fiecare publicare a site-ului${d ? ` (ultima: ${d})` : ''}.`,
    journey: [
      { title: 'Căutare în limbaj natural', text: '„Căști pentru birou, sub 1.200 lei.” Cumpărătorul descrie nevoia, nu ghicește cuvinte cheie.' },
      { title: 'Descoperire', text: 'Produse potrivite cererii, cu prețul și stocul afișate de magazin.' },
      { title: 'Comparație de oferte', text: 'Același model la mai multe magazine, pe același ecran.' },
      { title: 'Alegerea magazinului', text: 'Preț, disponibilitate și magazinul care vinde, la vedere.' },
      { title: 'Cumpărare', text: 'Comanda se plasează pe site-ul magazinului. Plata nu trece prin CatyAI.' },
    ],
    journeyTitle: 'De la o întrebare la comandă, fără zeci de taburi deschise.',
    journeyLead: 'Parcursul unui cumpărător în CatyAI Shop, cu exemplul de mai sus.',
    classic: 'Căutare tradițională', classicQuery: 'casti wireless',
    classicText: 'Cuvinte cheie, pagini lungi de rezultate și filtre puse de mână. Prețurile se compară deschizând fiecare magazin separat.',
    ai: 'Descoperire asistată de AI', aiQuery: 'Căști wireless cu anulare a zgomotului, pentru birou, sub 1.200 lei',
    aiText: 'Cererea descrie situația și bugetul. Rezultatele vin cu prețul și stocul fiecărui magazin, gata de comparat.',
    apiNote: 'Catalogul poate fi interogat și de asistenții AI, printr-un API public de căutare și un server MCP. ChatGPT, Claude și Perplexity sunt menționate ca exemple de asistenți; nu avem un parteneriat cu furnizorii lor și nu garantăm cum își aleg răspunsurile.',
    shopTitle: 'Milioane de produse. O nouă generație de cumpărători.',
    shopLead: 'CatyAI Shop conectează magazinele online, produsele și ofertele comerciale într-un ecosistem construit pentru comparația inteligentă a prețurilor și descoperirea produselor prin asistenți AI.',
    shopCta: 'Explorează CatyAI Shop',
    shopNote: (d) => `Interfață reconstruită pe site după shop.catyai.io, nu captură de ecran. Produsele, prețurile, stocul și magazinele sunt reale, din catalog, la ${d}; rezultatele de pe telefon sunt cele întoarse de căutarea CatyAI pentru cererea afișată. Logo-urile magazinelor nu sunt folosite; numele apar ca text.`,
    auditKicker: 'Audit automat · gratuit · fără cont',
    auditTitle: 'Descoperă cât de pregătit este magazinul tău pentru comerțul asistat de AI.',
    auditLead: 'Introduci adresa magazinului și, în aproximativ un minut, vezi ce găsesc Google Shopping și asistenții AI când îți citesc produsele. Fiecare cifră vine dintr-o verificare pe site-ul tău, nu dintr-o estimare.',
    auditCta: 'Analizează magazinul tău', auditChecksTitle: 'Ce verifică auditul',
    auditChecks: [
      'robots.txt și sitemap-urile: câte produse ai',
      'datele structurate pe până la 20 de pagini de produs: preț, monedă, disponibilitate, GTIN, brand, imagine',
      'ce le permiți crawlerelor ChatGPT, Claude, Perplexity și Gemini',
      'viteza pe mobil, prin Google PageSpeed',
      'firma din spatele site-ului, din datele publice ANAF',
    ],
    auditNote: 'Citim doar paginile publice, cu maximum 30 de cereri. Nu cerem parole și nu ne conectăm la niciun cont.',
  },
  en: {
    stats: ['products compared', 'connected stores', 'commercial categories', 'products with a structured record for AI assistants'],
    statsNote: (d) => `From the live CatyAI Shop catalog, refreshed every time the site is published${d ? ` (latest: ${d})` : ''}.`,
    journey: [
      { title: 'Natural-language search', text: '“Office headphones, under 1,200 RON.” Buyers describe what they need instead of guessing keywords.' },
      { title: 'Discovery', text: 'Products that match the request, with price and stock as shown by the store.' },
      { title: 'Offer comparison', text: 'The same model across several stores, on a single screen.' },
      { title: 'Choosing the store', text: 'Price, availability and the selling store, in plain view.' },
      { title: 'Purchase', text: 'The order is placed on the store’s own website. Payment never goes through CatyAI.' },
    ],
    journeyTitle: 'From a question to an order, without dozens of open tabs.',
    journeyLead: 'A buyer’s journey in CatyAI Shop, using the example above.',
    classic: 'Traditional search', classicQuery: 'wireless headphones',
    classicText: 'Keywords, long result pages and manual filters. Prices are compared by opening each store separately.',
    ai: 'AI-assisted discovery', aiQuery: 'Wireless noise-cancelling headphones for the office, under 1,200 RON',
    aiText: 'The request describes the situation and the budget. Results arrive with each store’s price and stock, ready to compare.',
    apiNote: 'The catalog can also be queried by AI assistants, through a public search API and an MCP server. ChatGPT, Claude and Perplexity are mentioned as examples of assistants; we have no partnership with their providers and do not guarantee how they choose their answers.',
    shopTitle: 'Millions of products. A new generation of buyers.',
    shopLead: 'CatyAI Shop connects online stores, products and commercial offers in an ecosystem built for intelligent price comparison and product discovery through AI assistants.',
    shopCta: 'Explore CatyAI Shop',
    shopNote: (d) => `Interface rebuilt for this site based on shop.catyai.io, not a screenshot. Products, prices, stock and stores are real, from the catalog, as of ${d}; the results on the phone are those returned by CatyAI search for the request shown. Store logos are not used; names appear as text.`,
    auditKicker: 'Automated audit · free · no account',
    auditTitle: 'Find out how ready your store is for AI-assisted commerce.',
    auditLead: 'Enter your store’s address and, in about a minute, see what Google Shopping and AI assistants find when they read your products. Every figure comes from a check on your own site, not from an estimate.',
    auditCta: 'Analyse your store', auditChecksTitle: 'What the audit checks',
    auditChecks: [
      'robots.txt and sitemaps: how many products you have',
      'structured data on up to 20 product pages: price, currency, availability, GTIN, brand, image',
      'what you allow the ChatGPT, Claude, Perplexity and Gemini crawlers to do',
      'mobile speed, via Google PageSpeed',
      'the company behind the site, from public ANAF (Romanian tax authority) records',
    ],
    auditNote: 'We read public pages only, with a maximum of 30 requests. We never ask for passwords and never connect to any account.',
  },
};

function StatsBand() {
  const c = useT(COPY);
  const locale = useLocale();
  const numberLocale = NUMBER_LOCALE[locale] ?? NUMBER_LOCALE.ro;
  const fmt = (n) => new Intl.NumberFormat(numberLocale).format(n);
  const fetchedOn = STATS_FETCHED_AT ? new Date(STATS_FETCHED_AT).toLocaleDateString(numberLocale) : null;
  const STATS = STAT_VALUES.map((value, i) => ({ value, label: c.stats[i] })).filter((x) => Number.isFinite(x.value) && x.value > 0);
  if (!STATS.length) return null;
  return (
    <div className="cc-reveal mt-16 rounded-[28px] border border-[#E2E8F0] bg-white">
      <dl className={`grid grid-cols-1 sm:grid-cols-2 ${STATS.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} divide-y sm:divide-y-0 divide-[#E2E8F0]`}>
        {STATS.map((s, i) => (
          <div key={s.label} className={`flex flex-col-reverse justify-end px-7 py-8 lg:py-10 ${i > 0 ? 'lg:border-l border-[#E2E8F0]' : ''} ${i % 2 === 1 ? 'sm:border-l' : ''} ${i > 1 ? 'sm:border-t lg:border-t-0' : ''}`}>
            <dt className="text-[14px] md:text-[15px] text-[#4E5A6D] leading-snug mt-2">{s.label}</dt>
            <dd className="cc-display text-[34px] md:text-[44px] font-extrabold tracking-tight leading-none text-[#0B1930]">{fmt(s.value)}</dd>
          </div>
        ))}
      </dl>
      <p className="px-7 py-3 border-t border-[#E2E8F0] text-[12.5px] text-[#4E5A6D]">{c.statsNote(fetchedOn)}</p>
    </div>
  );
}

function Journey() {
  const c = useT(COPY);
  const JOURNEY = c.journey.map((step, i) => ({ ...step, icon: JOURNEY_ICONS[i] }));
  return (
    <div className="mt-24">
      <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-10">
        <h3 className="lg:col-span-7 cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.08] !text-[#0B1930]">{c.journeyTitle}</h3>
        <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#475569]">{c.journeyLead}</p>
      </div>
      <ol className="cc-reveal grid grid-cols-1 md:grid-cols-5 gap-4">
        {JOURNEY.map((s, i) => (
          <li key={s.title} className="relative rounded-[24px] bg-[#F5F7FA] p-6">
            <div className="flex items-center justify-between mb-5">
              <span className={`grid place-items-center w-11 h-11 rounded-xl ${i === JOURNEY.length - 1 ? 'bg-[#FF7900]' : 'bg-[#0B1930]'} text-white`}><s.icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /></span>
              <span className="text-[13px] font-bold text-[#5B6779]">0{i + 1}</span>
            </div>
            <p className="text-[17px] font-bold text-[#0B1930] leading-snug">{s.title}</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#4E5A6D]">{s.text}</p>
            {i < JOURNEY.length - 1 && <ArrowRight className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 w-5 h-5 text-[#CBD5E1] z-10" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="cc-reveal mt-6 grid lg:grid-cols-2 gap-4">
        <div className="rounded-[24px] border border-[#E2E8F0] p-7">
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#4E5A6D]"><Search className="w-4 h-4" strokeWidth={2} aria-hidden="true" />{c.classic}</p>
          <p className="mt-4 rounded-xl bg-[#F5F7FA] px-4 py-3 font-mono text-[14px] text-[#334155]">{c.classicQuery}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">{c.classicText}</p>
        </div>
        <div className="rounded-[24px] bg-[#0B1930] p-7 text-white">
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#FF9A3D]"><Sparkles className="w-4 h-4" strokeWidth={2} aria-hidden="true" />{c.ai}</p>
          <p className="mt-4 rounded-xl bg-white/[0.08] border border-white/10 px-4 py-3 text-[14px] text-white/90">{c.aiQuery}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-white/75">{c.aiText}</p>
        </div>
      </div>
      <p className="cc-reveal mt-5 text-[13.5px] leading-relaxed text-[#4E5A6D] max-w-4xl">{c.apiNote}</p>
    </div>
  );
}

export function Shop() {
  const c = useT(COPY);
  return (
    <section id="shop" className="py-24 md:py-32 bg-white overflow-hidden" aria-labelledby="cc-shop">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12">
        <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-5">CatyAI Shop — Agentic Commerce</p>
            <h2 id="cc-shop" className="cc-display text-[40px] md:text-[56px] lg:text-[64px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">{tightEnd(c.shopTitle)}</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[17px] md:text-[18px] leading-relaxed text-[#475569]">{c.shopLead}</p>
            <a href="https://shop.catyai.io/" target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B1930] px-6 py-3.5 text-[15px] font-bold text-white hover:bg-[#13284a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7900] transition-colors">{c.shopCta} <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
        <ShopStage />
        <p className="mt-5 text-[12.5px] leading-relaxed text-[#4E5A6D]">{c.shopNote(SNAPSHOT_DATE)}</p>
        <StatsBand />
        <Journey />
      </div>
    </section>
  );
}

function ShopStage() {
  return (
    <div className="cc-reveal relative rounded-[40px] bg-[#0B1930] px-4 sm:px-8 lg:px-12 pt-10 lg:pt-14 pb-10 lg:pb-14">
      <div className="pointer-events-none absolute inset-0 rounded-[40px] overflow-hidden" aria-hidden="true">
      </div>
      <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start">
        <BrowserMock />
        <div className="min-w-0 flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-center justify-center gap-8 lg:pt-6">
          <ComparisonCard />
          <div className="lg:-mt-2"><PhoneMock /></div>
        </div>
      </div>
    </div>
  );
}

export function AuditCta() {
  const c = useT(COPY);
  const AUDIT_CHECKS = c.auditChecks.map((text, i) => ({ text, icon: AUDIT_ICONS[i] }));
  return (
    <section id="audit" className="py-20 md:py-28 bg-[#0B1930] text-white" aria-labelledby="cc-audit">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="cc-reveal lg:col-span-6">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">{c.auditKicker}</p>
          <h2 id="cc-audit" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.08] !text-white">{tightEnd(c.auditTitle)}</h2>
          <p className="mt-6 text-[17px] md:text-[18px] leading-relaxed text-white/70">{c.auditLead}</p>
          <a href="https://shop.catyai.io/audit/" target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-7 py-4 text-[16px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{c.auditCta} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
        </div>
        <div className="cc-reveal lg:col-span-6 rounded-[28px] bg-[#12264A] border border-white/10 p-7 md:p-9">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/50 mb-5">{c.auditChecksTitle}</p>
          <ul className="space-y-3">
            {AUDIT_CHECKS.map((c) => (
              <li key={c.text} className="flex items-start gap-4 rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3.5">
                <span className="grid place-items-center w-9 h-9 shrink-0 rounded-xl bg-[#FF7900]/15 text-[#FF9A3D]"><c.icon className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" /></span>
                <span className="text-[15px] leading-snug text-white/85 pt-1.5">{c.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[12.5px] text-white/60">{c.auditNote}</p>
        </div>
      </div>
    </section>
  );
}
