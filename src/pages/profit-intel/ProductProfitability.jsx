import { PRODUCTS, SNAPSHOT_DATE, localProduct } from '../home-commerce/shopShowcase';
import { useLocale } from '../../i18n';
import { PRODUCT_ROWS, VAT } from './data';
import { piData } from './dataLocale';
import { Kicker, DemoBadge, Unknown, VerdictPill } from './ui';
import { WRAP, dec, moneyFor } from './format';
import { tightEnd } from '../intel-shared/tightEnd';

// „Nu toate produsele merită același buget": produse și prețuri reale din catalog, economia
// (cost, publicitate) e scenariul demonstrativ din data.js. Verdictele = ADS_ELIGIBILITY din backend.

const COPY = {
  ro: {
    noRoas: 'Niciun ROAS',
    head: ['Produs', 'Preț de vânzare', 'Cost de achiziție', 'Marjă brută', 'Publicitate / comandă', 'Prag ROAS', 'Încredere', 'Verdict comercial'],
    caption: 'Rentabilitatea produselor, scenariu demonstrativ',
    kicker: 'Rentabilitatea produselor', title: 'Nu toate produsele merită același buget.',
    text: 'Pragul ROAS se calculează pe produs, din preț, cost și costuri variabile. Verdictul arată dacă produsul poate primi buget și de ce nu, atunci când nu poate.',
    demo: 'Scenariu demonstrativ',
    note: (date, vat) => `Produsele și prețurile sunt reale, din catalogul CatyAI Shop la ${date}. Costurile de achiziție și cheltuielile publicitare sunt ipotetice și nu aparțin magazinelor care vând produsele. Marja și pragul ROAS se calculează pe prețul fără TVA (${vat}%), după costuri variabile.`,
  },
  en: {
    noRoas: 'No ROAS',
    head: ['Product', 'Selling price', 'Purchase cost', 'Gross margin', 'Advertising / order', 'Break-even ROAS', 'Confidence', 'Commercial verdict'],
    caption: 'Product profitability, demo scenario',
    kicker: 'Product profitability', title: 'Not every product deserves the same budget.',
    text: 'Break-even ROAS is calculated per product, from price, cost and variable costs. The verdict shows whether a product can receive budget and, when it cannot, why not.',
    demo: 'Demo scenario',
    note: (date, vat) => `Products and prices are real, taken from the CatyAI Shop catalog on ${date}. Purchase costs and advertising spend are hypothetical and do not belong to the stores selling these products. Margin and break-even ROAS are calculated on the price excluding VAT (${vat}%), after variable costs.`,
  },
};

const margin = (r) => (r.margin == null ? <Unknown /> : `${dec(r.margin)}%`);

function breakEven(r, c) {
  if (r.cost == null) return <Unknown />;
  if (r.breakEvenRoas == null) return <span className="text-[13px] font-bold text-[#B91C1C]">{c.noRoas}</span>;
  return dec(r.breakEvenRoas);
}

function Cost({ r, d, lei2 }) {
  if (r.cost == null) return <Unknown />;
  return (
    <span className="block">
      <span className="block tabular-nums">{lei2(r.cost)}</span>
      <span className={`text-[12px] ${r.costBasis === 'VERIFIED' ? 'text-[#047857]' : 'text-[#B45309]'}`}>{d.COST_BASIS[r.costBasis]}</span>
    </span>
  );
}

function Product({ r, locale, size = 56 }) {
  const p = localProduct(PRODUCTS[r.id], locale);
  return (
    <span className="flex items-center gap-3 min-w-0">
      <span className="shrink-0 rounded-xl bg-[#F8FAFC] ring-1 ring-[#E2E8F0] grid place-items-center p-1" style={{ width: size, height: size }}>
        <img src={p.img} srcSet={p.srcSet} sizes={`${size}px`} alt="" width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" />
      </span>
      <span className="min-w-0">
        <span className="block text-[14.5px] font-bold leading-snug text-[#0B1930]">{p.brand} {p.name}</span>
        <span className="block font-mono text-[12px] text-[#4E5A6D]">{r.sku}</span>
      </span>
    </span>
  );
}

function Verdict({ r, d }) {
  const v = d.VERDICT[r.verdict];
  return (
    <span className="block">
      <VerdictPill label={v.label} tone={v.tone} />
      {r.reasons.map((code) => <span key={code} className="mt-1 block text-[12px] leading-snug text-[#4E5A6D]">{d.REASONS[code]}</span>)}
    </span>
  );
}

function useRows() {
  const locale = useLocale();
  return { locale, c: COPY[locale], d: piData(locale), ...moneyFor(locale) };
}

function DesktopTable() {
  const { locale, c, d, lei2 } = useRows();
  return (
    <div className="hidden lg:block overflow-hidden rounded-[20px] bg-white ring-1 ring-[#E2E8F0] shadow-[0_30px_60px_-45px_rgba(11,25,48,0.45)]">
      <table className="w-full text-left text-[14px] text-[#0B1930]">
        <caption className="sr-only">{c.caption}</caption>
        <thead className="bg-[#F8FAFC] text-[12px] font-bold uppercase tracking-wide text-[#4E5A6D]">
          <tr>{c.head.map((h, i) => <th key={h} scope="col" className={`px-4 py-3 align-bottom ${i === 0 ? 'w-[300px]' : ''}`}>{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {PRODUCT_ROWS.map((r) => (
            <tr key={r.id} className="align-top hover:bg-[#F8FAFC] transition-colors">
              <th scope="row" className="px-4 py-4 font-normal"><Product r={r} locale={locale} /></th>
              <td className="px-4 py-4 tabular-nums font-semibold">{localProduct(PRODUCTS[r.id], locale).price}</td>
              <td className="px-4 py-4"><Cost r={r} d={d} lei2={lei2} /></td>
              <td className="px-4 py-4 tabular-nums">{margin(r)}</td>
              <td className="px-4 py-4 tabular-nums">{lei2(r.adsPerOrder)}</td>
              <td className="px-4 py-4 tabular-nums font-bold">{breakEven(r, c)}</td>
              <td className="px-4 py-4 text-[13px]">{d.CONFIDENCE[r.confidence]}<span className="block font-mono text-[11px] text-[#5B6779]">{r.confidence}</span></td>
              <td className="px-4 py-4"><Verdict r={r} d={d} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MobileCards() {
  const { locale, c, d, lei2 } = useRows();
  const [, price, cost, marginH, ads, be, conf] = c.head;
  return (
    <ul className="lg:hidden space-y-4">
      {PRODUCT_ROWS.map((r) => (
        <li key={r.id} className="rounded-[18px] bg-white ring-1 ring-[#E2E8F0] p-4">
          <Product r={r} locale={locale} size={64} />
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[14px]">
            {[[price, localProduct(PRODUCTS[r.id], locale).price], [cost, <Cost key="c" r={r} d={d} lei2={lei2} />], [marginH, margin(r)], [ads, lei2(r.adsPerOrder)], [be, breakEven(r, c)], [conf, d.CONFIDENCE[r.confidence]]].map(([t, v]) => (
              <div key={t}><dt className="text-[12px] text-[#4E5A6D]">{t}</dt><dd className="font-semibold tabular-nums text-[#0B1930]">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-4 border-t border-[#E2E8F0] pt-3"><Verdict r={r} d={d} /></div>
        </li>
      ))}
    </ul>
  );
}

export default function ProductProfitability() {
  const { c } = useRows();
  return (
    <section aria-labelledby="pi-products" className="bg-[#F5F7FA] py-20 md:py-28">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-16 items-end mb-10">
          <div>
            <Kicker>{c.kicker}</Kicker>
            <h2 id="pi-products" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">{tightEnd(c.title)}</h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[#475569]">{c.text}</p>
        </div>
        <DesktopTable />
        <MobileCards />
        <div className="mt-5 flex flex-col sm:flex-row sm:items-start gap-3">
          <DemoBadge>{c.demo}</DemoBadge>
          <p className="text-[13px] leading-relaxed text-[#4E5A6D]">{c.note(SNAPSHOT_DATE, VAT * 100)}</p>
        </div>
      </div>
    </section>
  );
}
