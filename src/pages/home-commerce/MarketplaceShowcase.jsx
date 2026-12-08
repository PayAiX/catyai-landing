import {
  ArrowUpRight, ArrowRight, MessageSquareText, LayoutGrid, Scale, Store, ShoppingCart, Search, Sparkles,
  FileSearch, Bot, Gauge, Building2, Map,
} from 'lucide-react';
import { BrowserMock, PhoneMock, ComparisonCard } from './MarketplaceStage';
import { SNAPSHOT_DATE } from './shopShowcase';
import { PRODUCT_COUNT, MERCHANT_COUNT, CATEGORY_COUNT, AI_READY_COUNT, STATS_FETCHED_AT } from '../../lib/catalogStats';

// „CatyAI Shop — Agentic Commerce”: scena marketplace-ului, banda de cifre (din sursa live, la build),
// parcursul cumpărătorului și, separat, CTA-ul pentru auditul automat (instrument B2B).

const fmt = (n) => new Intl.NumberFormat('ro-RO').format(n);
const fetchedOn = STATS_FETCHED_AT ? new Date(STATS_FETCHED_AT).toLocaleDateString('ro-RO') : null;

const STATS = [
  { value: PRODUCT_COUNT, label: 'produse comparate' },
  { value: MERCHANT_COUNT, label: 'magazine conectate' },
  { value: CATEGORY_COUNT, label: 'categorii comerciale' },
  { value: AI_READY_COUNT, label: 'produse cu fișă structurată pentru asistenți AI' },
].filter((s) => Number.isFinite(s.value) && s.value > 0);

const JOURNEY = [
  { icon: MessageSquareText, title: 'Căutare în limbaj natural', text: '„Căști pentru birou, sub 1.200 lei.” Cumpărătorul descrie nevoia, nu ghicește cuvinte cheie.' },
  { icon: LayoutGrid, title: 'Descoperire', text: 'Produse potrivite cererii, cu prețul și stocul afișate de magazin.' },
  { icon: Scale, title: 'Comparație de oferte', text: 'Același model la mai multe magazine, pe același ecran.' },
  { icon: Store, title: 'Alegerea magazinului', text: 'Preț, disponibilitate și magazinul care vinde, la vedere.' },
  { icon: ShoppingCart, title: 'Cumpărare', text: 'Comanda se plasează pe site-ul magazinului. Plata nu trece prin CatyAI.' },
];

const AUDIT_CHECKS = [
  { icon: Map, text: 'robots.txt și sitemap-urile: câte produse ai' },
  { icon: FileSearch, text: 'datele structurate pe până la 20 de pagini de produs: preț, monedă, disponibilitate, GTIN, brand, imagine' },
  { icon: Bot, text: 'ce le permiți crawlerelor ChatGPT, Claude, Perplexity și Gemini' },
  { icon: Gauge, text: 'viteza pe mobil, prin Google PageSpeed' },
  { icon: Building2, text: 'firma din spatele site-ului, din datele publice ANAF' },
];

function StatsBand() {
  if (!STATS.length) return null;
  return (
    <div className="cc-reveal mt-16 rounded-[28px] border border-[#E2E8F0] bg-white">
      <dl className={`grid grid-cols-1 sm:grid-cols-2 ${STATS.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} divide-y sm:divide-y-0 divide-[#E2E8F0]`}>
        {STATS.map((s, i) => (
          <div key={s.label} className={`flex flex-col-reverse justify-end px-7 py-8 lg:py-10 ${i > 0 ? 'lg:border-l border-[#E2E8F0]' : ''} ${i % 2 === 1 ? 'sm:border-l' : ''} ${i > 1 ? 'sm:border-t lg:border-t-0' : ''}`}>
            <dt className="text-[14px] md:text-[15px] text-[#64748B] leading-snug mt-2">{s.label}</dt>
            <dd className="cc-display text-[34px] md:text-[44px] font-extrabold tracking-tight leading-none text-[#0B1930]">{fmt(s.value)}</dd>
          </div>
        ))}
      </dl>
      <p className="px-7 py-3 border-t border-[#E2E8F0] text-[12.5px] text-[#64748B]">Din catalogul live CatyAI Shop, actualizat la fiecare publicare a site-ului{fetchedOn ? ` (ultima: ${fetchedOn})` : ''}.</p>
    </div>
  );
}

function Journey() {
  return (
    <div className="mt-24">
      <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-10">
        <h3 className="lg:col-span-7 cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.08] !text-[#0B1930]">De la o întrebare la comandă, fără zeci de taburi deschise.</h3>
        <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#475569]">Parcursul unui cumpărător în CatyAI Shop, cu exemplul de mai sus.</p>
      </div>
      <ol className="cc-reveal grid grid-cols-1 md:grid-cols-5 gap-4">
        {JOURNEY.map((s, i) => (
          <li key={s.title} className="relative rounded-[24px] bg-[#F5F7FA] p-6">
            <div className="flex items-center justify-between mb-5">
              <span className={`grid place-items-center w-11 h-11 rounded-xl ${i === JOURNEY.length - 1 ? 'bg-[#FF7900]' : 'bg-[#0B1930]'} text-white`}><s.icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /></span>
              <span className="text-[13px] font-bold text-[#94A3B8]">0{i + 1}</span>
            </div>
            <p className="text-[17px] font-bold text-[#0B1930] leading-snug">{s.title}</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#64748B]">{s.text}</p>
            {i < JOURNEY.length - 1 && <ArrowRight className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 w-5 h-5 text-[#CBD5E1] z-10" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="cc-reveal mt-6 grid lg:grid-cols-2 gap-4">
        <div className="rounded-[24px] border border-[#E2E8F0] p-7">
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#64748B]"><Search className="w-4 h-4" strokeWidth={2} aria-hidden="true" />Căutare tradițională</p>
          <p className="mt-4 rounded-xl bg-[#F5F7FA] px-4 py-3 font-mono text-[14px] text-[#334155]">casti wireless</p>
          <p className="mt-4 text-[16px] leading-relaxed text-[#475569]">Cuvinte cheie, pagini lungi de rezultate și filtre puse de mână. Prețurile se compară deschizând fiecare magazin separat.</p>
        </div>
        <div className="rounded-[24px] bg-[#0B1930] p-7 text-white">
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#FF9A3D]"><Sparkles className="w-4 h-4" strokeWidth={2} aria-hidden="true" />Descoperire asistată de AI</p>
          <p className="mt-4 rounded-xl bg-white/[0.08] border border-white/10 px-4 py-3 text-[14px] text-white/90">Căști wireless cu anulare a zgomotului, pentru birou, sub 1.200 lei</p>
          <p className="mt-4 text-[16px] leading-relaxed text-white/75">Cererea descrie situația și bugetul. Rezultatele vin cu prețul și stocul fiecărui magazin, gata de comparat.</p>
        </div>
      </div>
      <p className="cc-reveal mt-5 text-[13.5px] leading-relaxed text-[#64748B] max-w-4xl">Catalogul poate fi interogat și de asistenții AI, printr-un API public de căutare și un server MCP. ChatGPT, Claude și Perplexity sunt menționate ca exemple de asistenți; nu avem un parteneriat cu furnizorii lor și nu garantăm cum își aleg răspunsurile.</p>
    </div>
  );
}

export function Shop() {
  return (
    <section id="shop" className="py-24 md:py-32 bg-white overflow-hidden" aria-labelledby="cc-shop">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12">
        <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">CatyAI Shop — Agentic Commerce</p>
            <h2 id="cc-shop" className="cc-display text-[40px] md:text-[56px] lg:text-[64px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">Milioane de produse. O nouă generație de cumpărători.</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[17px] md:text-[18px] leading-relaxed text-[#475569]">CatyAI Shop conectează magazinele online, produsele și ofertele comerciale într-un ecosistem construit pentru comparația inteligentă a prețurilor și descoperirea produselor prin asistenți AI.</p>
            <a href="https://shop.catyai.io/" target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B1930] px-6 py-3.5 text-[15px] font-bold text-white hover:bg-[#13284a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7900] transition-colors">Explorează CatyAI Shop <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
        <ShopStage />
        <p className="mt-5 text-[12.5px] leading-relaxed text-[#64748B]">Interfață reconstruită pe site după shop.catyai.io, nu captură de ecran. Produsele, prețurile, stocul și magazinele sunt reale, din catalog, la {SNAPSHOT_DATE}; rezultatele de pe telefon sunt cele întoarse de căutarea CatyAI pentru cererea afișată. Logo-urile magazinelor nu sunt folosite; numele apar ca text.</p>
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
        <div className="absolute -top-48 left-1/3 w-[900px] h-[520px] rounded-full bg-[#FF7900]/[0.16] blur-[120px]" />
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
  return (
    <section id="audit" className="py-20 md:py-28 bg-[#071222] text-white" aria-labelledby="cc-audit">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="cc-reveal lg:col-span-6">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">Audit automat · gratuit · fără cont</p>
          <h2 id="cc-audit" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.08] !text-white">Descoperă cât de pregătit este magazinul tău pentru comerțul asistat de AI.</h2>
          <p className="mt-6 text-[17px] md:text-[18px] leading-relaxed text-white/70">Introduci adresa magazinului și, în aproximativ un minut, vezi ce găsesc Google Shopping și asistenții AI când îți citesc produsele. Fiecare cifră vine dintr-o verificare pe site-ul tău, nu dintr-o estimare.</p>
          <a href="https://shop.catyai.io/audit/" target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-7 py-4 text-[16px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">Analizează magazinul tău <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
        </div>
        <div className="cc-reveal lg:col-span-6 rounded-[28px] bg-[#0B1930] border border-white/10 p-7 md:p-9">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/50 mb-5">Ce verifică auditul</p>
          <ul className="space-y-3">
            {AUDIT_CHECKS.map((c) => (
              <li key={c.text} className="flex items-start gap-4 rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3.5">
                <span className="grid place-items-center w-9 h-9 shrink-0 rounded-xl bg-[#FF7900]/15 text-[#FF9A3D]"><c.icon className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" /></span>
                <span className="text-[15px] leading-snug text-white/85 pt-1.5">{c.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[12.5px] text-white/45">Citim doar paginile publice, cu maximum 30 de cereri. Nu cerem parole și nu ne conectăm la niciun cont.</p>
        </div>
      </div>
    </section>
  );
}
