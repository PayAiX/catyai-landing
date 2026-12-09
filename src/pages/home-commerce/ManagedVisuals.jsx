import { ArrowRight, Check, ShieldCheck, TrendingDown, X } from 'lucide-react';
import { FASHION_RECORD as R, BUYER_SEARCH as B, LOOKUP_DATE } from '../ci-os/commercialData';
import { GROUPS, STATUS } from '../ci-os/channels';
import ChannelMark from '../ci-os/ChannelMark';
import { PNL_ROWS, SCENARIO } from '../profit-intel/data';
import { lei } from '../profit-intel/format';
import { useLocale, useLocalize, enMoney } from '../../i18n';
import { PRODUCTS, COMPARISON, SNAPSHOT_DATE, localProduct } from './shopShowcase';

// Vizualurile celor patru etape din „Tu conduci afacerea”. Etapele 1–3 = date reale din catalogul
// CatyAI Shop (lookup public) și canalele cu statutul real; etapa 4 = scenariul demonstrativ etichetat
// din pagina Profit Intelligence (nu există capturi financiare validate pentru publicare).

// English (i18n, 9.12.2026): traducere locală a textelor din datele importate (ci-os, profit-intel),
// pe cheia textului românesc; un text fără traducere rămâne cel original. Titlul din feed rămâne neschimbat.
const EN_TEXT = {
  // fișa de produs (FASHION_RECORD)
  'Genți': 'Bags', 'Piele naturală': 'Genuine leather', 'Culoare: bej': 'Colour: beige', 'Model de umăr': 'Shoulder style',
  'Stil elegant': 'Elegant style', 'Închidere cu fermoar': 'Zip closure',
  Brand: 'Brand', Categorie: 'Category', 'Preț': 'Price', Disponibilitate: 'Availability', Imagine: 'Image', Descriere: 'Description',
  'GTIN / cod de bare': 'GTIN / barcode',
  // căutarea cumpărătorului (BUYER_SEARCH)
  'căști wireless cu anulare a zgomotului pentru birou': 'wireless noise-cancelling headphones for the office',
  'până la 1.200 lei': 'up to 1,200 RON',
  'Noise-canceling': 'Noise-cancelling', 'Microfon dual': 'Dual microphone', '20 de ore autonomie': '20-hour battery life',
  'Anulare activă a zgomotului': 'Active noise cancellation', 'Wireless USB și Bluetooth': 'USB wireless and Bluetooth',
  'Microfon unidirecțional': 'Unidirectional microphone', '50 de ore autonomie': '50-hour battery life',
  // comparația (shopShowcase.COMPARISON)
  'Sony WH-1000XM5, argintiu': 'Sony WH-1000XM5, silver',
  // canale (ci-os/channels)
  'Publicitate și distribuție': 'Advertising and distribution', 'Platforme eCommerce': 'eCommerce platforms',
  'Direcții de extindere': 'Expansion directions', 'Meta: Facebook și Instagram': 'Meta: Facebook and Instagram',
  'ChatGPT Ads: raportare': 'ChatGPT Ads: reporting',
  'Integrare activă': 'Active integration', 'Disponibil la cerere': 'Available on request', 'Integrare parțială': 'Partial integration', Planificat: 'Planned',
  // Live P&L (profit-intel/data)
  'Venit net': 'Net revenue', 'Profit brut': 'Gross profit', Curier: 'Courier', 'Comisioane plată': 'Payment fees',
  Retururi: 'Returns', 'Comisioane marketplace': 'Marketplace fees', 'Contribuție': 'Contribution',
  'Contribuție după Ads': 'Contribution after ads', 'Costuri fixe': 'Fixed costs', 'Profit net': 'Net profit',
};

const COPY = {
  ro: {
    catalogTitle: 'CatyAI · Catalog Intelligence · fișă de produs', catalogNote: (d) => `Fișă reală din catalogul CatyAI Shop, verificată la ${d}.`,
    inStock: '· în stoc', quality: 'Calitatea datelor', present: 'prezent', missing: 'lipsă', toFill: ' — de completat', signed: 'Fișă semnată digital',
    commercialTitle: 'CatyAI · Commercial Intelligence · oferte și intenție de cumpărare', commercialNote: (a, b) => `Date reale din catalogul CatyAI Shop: oferte din ${a}, căutare din ${b}.`,
    sameModel: (n) => `Același model · ${n} magazine`, quote: (q) => `„${q}”`, priceGap: 'Diferența de preț dintre magazine, pe același produs.', buyerSearch: 'Căutare de cumpărător', budget: 'Buget',
    channelTitle: 'CatyAI · Channel Intelligence · canale conectate', channelNote: 'Statutul real al fiecărei integrări. Mărcile aparțin proprietarilor lor.',
    profitTitle: 'CatyAI · Profit Intelligence · Live P&L', profitNote: 'Scenariu demonstrativ: structura reală a raportului, cifre ipotetice, nu ale unui comerciant.',
    na: 'Nu se aplică', unknown: 'Necunoscut', profitLink: 'Descoperă Profit Intelligence',
  },
  en: {
    catalogTitle: 'CatyAI · Catalog Intelligence · product record', catalogNote: (d) => `A real record from the CatyAI Shop catalog, verified on ${d}.`,
    inStock: '· in stock', quality: 'Data quality', present: 'present', missing: 'missing', toFill: ' — to complete', signed: 'Digitally signed record',
    commercialTitle: 'CatyAI · Commercial Intelligence · offers and purchase intent', commercialNote: (a, b) => `Real data from the CatyAI Shop catalog: offers from ${a}, search from ${b}.`,
    sameModel: (n) => `Same model · ${n} stores`, quote: (q) => `“${q}”`, priceGap: 'The price gap between stores, for the same product.', buyerSearch: 'Buyer search', budget: 'Budget',
    channelTitle: 'CatyAI · Channel Intelligence · connected channels', channelNote: 'The real status of each integration. Trademarks belong to their respective owners.',
    profitTitle: 'CatyAI · Profit Intelligence · Live P&L', profitNote: 'Demo scenario: the report’s real structure, hypothetical figures, not a merchant’s.',
    na: 'Not applicable', unknown: 'Unknown', profitLink: 'Discover Profit Intelligence',
  },
};

// Textele de afișare și moneda în limba curentă.
function useCopy() {
  const locale = useLocale();
  const en = locale === 'en';
  return {
    locale,
    c: COPY[locale] ?? COPY.ro,
    tr: (text) => (en ? EN_TEXT[text] ?? text : text),
    money: (text) => (en && typeof text === 'string' ? enMoney(text) : text),
  };
}

function Frame({ title, note, children }) {
  return (
    <figure className="rounded-[22px] bg-white ring-1 ring-[#E2E8F0] overflow-hidden shadow-[0_40px_80px_-50px_rgba(11,25,48,0.55)]">
      <div className="flex items-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3">
        <span className="flex gap-1.5" aria-hidden="true"><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /></span>
        <span className="min-w-0 truncate text-[13px] font-semibold text-[#4E5A6D]">{title}</span>
      </div>
      <div className="p-5 md:p-7">{children}</div>
      <figcaption className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 text-[12.5px] text-[#4E5A6D]">{note}</figcaption>
    </figure>
  );
}

function Img({ id, size, alt = '', priority = false }) {
  const p = PRODUCTS[id];
  return <img src={p.img} srcSet={p.srcSet} sizes={`${size}px`} alt={alt} width="640" height="640" loading={priority ? 'eager' : 'lazy'} className="w-full h-full object-contain mix-blend-multiply" />;
}

export function CatalogVisual() {
  const { c, tr, money } = useCopy();
  const passed = R.quality.filter(([, ok]) => ok).length;
  return (
    <Frame title={c.catalogTitle} note={c.catalogNote(R.verifiedAt)}>
      <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[220px_minmax(0,1fr)] gap-6">
        <div className="aspect-square rounded-2xl bg-[#F5F7FA] p-5"><Img id={R.image} size={220} alt={R.feedTitle} /></div>
        <div className="min-w-0">
          <p className="text-[13px] text-[#4E5A6D]">{R.category.map(tr).join(' › ')}</p>
          <p className="mt-1 text-[22px] font-extrabold tracking-tight text-[#0B1930]">{R.brand} {R.model}</p>
          <p className="mt-1 text-[17px] font-bold tabular-nums text-[#0B1930]">{money(R.price)} <span className="text-[14px] font-semibold text-[#047857]">{c.inStock}</span></p>
          <ul className="mt-4 flex flex-wrap gap-1.5">{R.features.map((f) => <li key={f} className="rounded-lg bg-[#F5F7FA] px-2.5 py-1 text-[13px] text-[#334155]">{tr(f)}</li>)}</ul>
          <p className="mt-5 flex items-baseline justify-between text-[14px]"><span className="font-bold text-[#0B1930]">{c.quality}</span><span className="font-extrabold tabular-nums text-[#0B1930]">{passed}/{R.quality.length}</span></p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {R.quality.map(([label, ok]) => (
              <li key={label} className="flex items-center gap-1.5 text-[13px]">
                {ok ? <Check className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={3} aria-label={c.present} /> : <X className="w-3.5 h-3.5 text-[#C2410C]" strokeWidth={3} aria-label={c.missing} />}
                <span className={ok ? 'text-[#475569]' : 'font-bold text-[#C2410C]'}>{tr(label)}{ok ? '' : c.toFill}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] text-[#047857]"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />{c.signed} ({R.signature})</p>
        </div>
      </div>
    </Frame>
  );
}

export function CommercialVisual() {
  const { c, tr, money, locale } = useCopy();
  const offers = COMPARISON.offers.map((id) => localProduct(PRODUCTS[id], locale));
  return (
    <Frame title={c.commercialTitle} note={c.commercialNote(SNAPSHOT_DATE, LOOKUP_DATE)}>
      <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-2 gap-6">
        <div className="min-w-0">
          <div className="flex items-center gap-4">
            <span className="w-[72px] h-[72px] shrink-0 rounded-xl bg-[#F5F7FA] p-2"><Img id={COMPARISON.image} size={72} alt={tr(COMPARISON.label)} /></span>
            <span><span className="block text-[13px] text-[#4E5A6D]">{c.sameModel(offers.length)}</span><span className="block text-[17px] font-extrabold text-[#0B1930]">{tr(COMPARISON.label)}</span></span>
          </div>
          <ul className="mt-4 space-y-2">
            {offers.map((o, i) => (
              <li key={o.id} className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 ${i === 0 ? 'bg-[#ECFDF5] ring-1 ring-[#A7F3D0]' : 'bg-[#F8FAFC]'}`}>
                <span className="text-[14px] font-bold text-[#0B1930]">{o.merchant}</span><span className="text-[15px] font-extrabold tabular-nums text-[#0B1930]">{o.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-start gap-2 text-[13px] text-[#7C2D12]"><TrendingDown className="w-4 h-4 mt-0.5 shrink-0 text-[#FF7900]" aria-hidden="true" />{c.priceGap}</p>
        </div>
        <div className="min-w-0 rounded-2xl bg-[#0B1930] p-4 text-white">
          <p className="text-[12px] font-bold uppercase tracking-wide text-white/50">{c.buyerSearch}</p>
          <p className="mt-1 text-[15px] font-semibold">{c.quote(tr(B.query))}</p>
          <p className="text-[12.5px] text-white/60">{c.budget}: {tr(B.budget)}</p>
          <ul className="mt-3 space-y-2">
            {B.results.map((r) => (
              <li key={r.name} className="flex items-center gap-3 rounded-xl bg-white p-2.5 text-[#0B1930]">
                <span className="w-11 h-11 shrink-0 rounded-lg bg-[#F5F7FA] p-1"><Img id={r.image} size={44} /></span>
                <span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-bold">{r.name}</span><span className="block truncate text-[12px] text-[#4E5A6D]">{r.matches.slice(0, 2).map(tr).join(' · ')}</span></span>
                <span className="shrink-0 text-[13.5px] font-extrabold tabular-nums">{money(r.price)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

export function ChannelVisual() {
  const { c, tr } = useCopy();
  return (
    <Frame title={c.channelTitle} note={c.channelNote}>
      <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 gap-x-8 gap-y-5">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <p className="text-[12px] font-bold uppercase tracking-wide text-[#4E5A6D]">{tr(g.title)}</p>
            <ul className="mt-2 divide-y divide-[#F1F5F9]">
              {g.items.map((item) => {
                const s = STATUS[item.status];
                return (
                  <li key={item.name} className="flex items-center gap-3 py-2">
                    <span className={`grid place-items-center w-10 h-10 shrink-0 rounded-xl ${g.planned ? 'bg-[#F8FAFC]' : 'bg-[#F5F7FA]'} ${item.mark === 'woocommerce' ? '[&_svg]:w-9 [&_svg]:h-9' : '[&_svg]:w-6 [&_svg]:h-6'}`}><ChannelMark item={{ ...item, name: tr(item.name) }} muted={g.planned} /></span>
                    <span className={`min-w-0 flex-1 text-[14.5px] font-bold ${g.planned ? 'text-[#4E5A6D]' : 'text-[#0B1930]'}`}>{tr(item.name)}</span>
                    <span className={`inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold ${s.text}`}><span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} aria-hidden="true" />{tr(s.label)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ProfitVisual() {
  const { c, tr, money } = useCopy();
  const localize = useLocalize();
  return (
    <Frame title={c.profitTitle} note={c.profitNote}>
      <ul className="space-y-2">
        {PNL_ROWS.map((r) => (
          <li key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[190px_minmax(0,1fr)_100px] items-center gap-3 text-[13.5px]">
            <span className={r.kind === 'minus' ? 'text-[#475569]' : 'font-bold text-[#0B1930]'}>{r.sign ? `${r.sign} ` : ''}{tr(r.label)}</span>
            <span className="hidden sm:block h-3 rounded bg-[#F1F5F9]" aria-hidden="true">
              {r.value != null && !r.na && <span className={`block h-full rounded ${r.kind === 'revenue' ? 'bg-[#FF7900]' : r.kind === 'minus' ? 'bg-[#F87171]' : 'bg-[#0B1930]'}`} style={{ width: `${Math.max((Math.abs(r.value) / SCENARIO.revenue) * 100, 2)}%` }} />}
            </span>
            <span className="text-right font-bold tabular-nums text-[#0B1930]">
              {r.na ? <span className="text-[11px] uppercase tracking-wide text-[#5B6779]">{c.na}</span> : r.value == null ? <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[11px] uppercase tracking-wide text-[#4E5A6D]">{c.unknown}</span> : money(lei(r.value))}
            </span>
          </li>
        ))}
      </ul>
      <a href={localize('/profit-intelligence')} className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-[#0B1930] hover:text-[#C2410C]">{c.profitLink} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
    </Frame>
  );
}
