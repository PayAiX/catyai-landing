import { PRODUCTS, SNAPSHOT_DATE } from '../home-commerce/shopShowcase';
import { PRODUCT_ROWS, VERDICT, CONFIDENCE, COST_BASIS, REASONS, VAT } from './data';
import { Kicker, DemoBadge, Unknown, VerdictPill } from './ui';
import { WRAP, lei2, dec } from './format';

// „Nu toate produsele merită același buget": produse și prețuri reale din catalog, economia
// (cost, publicitate) e scenariul demonstrativ din data.js. Verdictele = ADS_ELIGIBILITY din backend.

const margin = (r) => (r.margin == null ? <Unknown /> : `${dec(r.margin)}%`);

function breakEven(r) {
  if (r.cost == null) return <Unknown />;
  if (r.breakEvenRoas == null) return <span className="text-[13px] font-bold text-[#B91C1C]">Niciun ROAS</span>;
  return dec(r.breakEvenRoas);
}

function Cost({ r }) {
  if (r.cost == null) return <Unknown />;
  return (
    <span className="block">
      <span className="block tabular-nums">{lei2(r.cost)}</span>
      <span className={`text-[12px] ${r.costBasis === 'VERIFIED' ? 'text-[#047857]' : 'text-[#B45309]'}`}>{COST_BASIS[r.costBasis]}</span>
    </span>
  );
}

function Product({ r, size = 56 }) {
  const p = PRODUCTS[r.id];
  return (
    <span className="flex items-center gap-3 min-w-0">
      <span className="shrink-0 rounded-xl bg-[#F8FAFC] ring-1 ring-[#E2E8F0] grid place-items-center p-1" style={{ width: size, height: size }}>
        <img src={p.img} srcSet={p.srcSet} sizes={`${size}px`} alt="" width="640" height="640" loading="lazy" className="w-full h-full object-contain mix-blend-multiply" />
      </span>
      <span className="min-w-0">
        <span className="block text-[14.5px] font-bold leading-snug text-[#0B1930]">{p.brand} {p.name}</span>
        <span className="block font-mono text-[12px] text-[#64748B]">{r.sku}</span>
      </span>
    </span>
  );
}

function Verdict({ r }) {
  const v = VERDICT[r.verdict];
  return (
    <span className="block">
      <VerdictPill verdict={r.verdict} label={v.label} tone={v.tone} />
      {r.reasons.map((code) => <span key={code} className="mt-1 block text-[12px] leading-snug text-[#64748B]">{REASONS[code]}</span>)}
    </span>
  );
}

const HEAD = ['Produs', 'Preț de vânzare', 'Cost de achiziție', 'Marjă brută', 'Publicitate / comandă', 'Prag ROAS', 'Încredere', 'Verdict comercial'];

function DesktopTable() {
  return (
    <div className="hidden lg:block overflow-hidden rounded-[20px] bg-white ring-1 ring-[#E2E8F0] shadow-[0_30px_60px_-45px_rgba(11,25,48,0.45)]">
      <table className="w-full text-left text-[14px] text-[#0B1930]">
        <caption className="sr-only">Rentabilitatea produselor, scenariu demonstrativ</caption>
        <thead className="bg-[#F8FAFC] text-[12px] font-bold uppercase tracking-wide text-[#64748B]">
          <tr>{HEAD.map((h, i) => <th key={h} scope="col" className={`px-4 py-3 align-bottom ${i === 0 ? 'w-[300px]' : ''}`}>{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {PRODUCT_ROWS.map((r) => (
            <tr key={r.id} className="align-top hover:bg-[#F8FAFC] transition-colors">
              <th scope="row" className="px-4 py-4 font-normal"><Product r={r} /></th>
              <td className="px-4 py-4 tabular-nums font-semibold">{PRODUCTS[r.id].price}</td>
              <td className="px-4 py-4"><Cost r={r} /></td>
              <td className="px-4 py-4 tabular-nums">{margin(r)}</td>
              <td className="px-4 py-4 tabular-nums">{lei2(r.adsPerOrder)}</td>
              <td className="px-4 py-4 tabular-nums font-bold">{breakEven(r)}</td>
              <td className="px-4 py-4 text-[13px]">{CONFIDENCE[r.confidence]}<span className="block font-mono text-[11px] text-[#94A3B8]">{r.confidence}</span></td>
              <td className="px-4 py-4"><Verdict r={r} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MobileCards() {
  return (
    <ul className="lg:hidden space-y-4">
      {PRODUCT_ROWS.map((r) => (
        <li key={r.id} className="rounded-[18px] bg-white ring-1 ring-[#E2E8F0] p-4">
          <Product r={r} size={64} />
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[14px]">
            {[['Preț de vânzare', PRODUCTS[r.id].price], ['Cost de achiziție', <Cost key="c" r={r} />], ['Marjă brută', margin(r)], ['Publicitate / comandă', lei2(r.adsPerOrder)], ['Prag ROAS', breakEven(r)], ['Încredere', CONFIDENCE[r.confidence]]].map(([t, v]) => (
              <div key={t}><dt className="text-[12px] text-[#64748B]">{t}</dt><dd className="font-semibold tabular-nums text-[#0B1930]">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-4 border-t border-[#E2E8F0] pt-3"><Verdict r={r} /></div>
        </li>
      ))}
    </ul>
  );
}

export default function ProductProfitability() {
  return (
    <section aria-labelledby="pi-products" className="bg-[#F5F7FA] py-20 md:py-28">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-16 items-end mb-10">
          <div>
            <Kicker>Rentabilitatea produselor</Kicker>
            <h2 id="pi-products" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Nu toate produsele merită același buget.</h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[#475569]">Pragul ROAS se calculează pe produs, din preț, cost și costuri variabile. Verdictul arată dacă produsul poate primi buget și de ce nu, atunci când nu poate.</p>
        </div>
        <DesktopTable />
        <MobileCards />
        <div className="mt-5 flex flex-col sm:flex-row sm:items-start gap-3">
          <DemoBadge>Scenariu demonstrativ</DemoBadge>
          <p className="text-[13px] leading-relaxed text-[#64748B]">Produsele și prețurile sunt reale, din catalogul CatyAI Shop la {SNAPSHOT_DATE}. Costurile de achiziție și cheltuielile publicitare sunt ipotetice și nu aparțin magazinelor care vând produsele. Marja și pragul ROAS se calculează pe prețul fără TVA ({VAT * 100}%), după costuri variabile. Verdictele folosesc taxonomia sistemului: ELIGIBLE, ELIGIBLE_PROVISIONAL, HOLD, BLOCK.</p>
        </div>
      </div>
    </section>
  );
}
