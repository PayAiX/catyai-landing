import { ArrowRight, Check, ShieldCheck, TrendingDown, X } from 'lucide-react';
import { PRODUCTS, COMPARISON, SNAPSHOT_DATE } from './shopShowcase';
import { FASHION_RECORD as R, BUYER_SEARCH as B, LOOKUP_DATE } from '../ci-os/commercialData';
import { GROUPS, STATUS } from '../ci-os/channels';
import ChannelMark from '../ci-os/ChannelMark';
import { ACC_ROWS, SCENARIO } from '../profit-intel/data';
import { lei } from '../profit-intel/format';

// Vizualurile celor patru etape din „Tu conduci afacerea”. Etapele 1–3 = date reale din catalogul
// CatyAI Shop (lookup public) și canalele cu statutul real; etapa 4 = scenariul demonstrativ etichetat
// din pagina Profit Intelligence (nu există capturi financiare validate pentru publicare).

function Frame({ title, note, children }) {
  return (
    <figure className="rounded-[22px] bg-white ring-1 ring-[#E2E8F0] overflow-hidden shadow-[0_40px_80px_-50px_rgba(11,25,48,0.55)]">
      <div className="flex items-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3">
        <span className="flex gap-1.5" aria-hidden="true"><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /></span>
        <span className="min-w-0 truncate text-[13px] font-semibold text-[#64748B]">{title}</span>
      </div>
      <div className="p-5 md:p-7">{children}</div>
      <figcaption className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 text-[12.5px] text-[#64748B]">{note}</figcaption>
    </figure>
  );
}

function Img({ id, size, alt = '', priority = false }) {
  const p = PRODUCTS[id];
  return <img src={p.img} srcSet={p.srcSet} sizes={`${size}px`} alt={alt} width="640" height="640" loading={priority ? 'eager' : 'lazy'} className="w-full h-full object-contain mix-blend-multiply" />;
}

export function CatalogVisual() {
  const passed = R.quality.filter(([, ok]) => ok).length;
  return (
    <Frame title="CatyAI · Catalog Intelligence · fișă de produs" note={`Fișă reală din catalogul CatyAI Shop, verificată la ${R.verifiedAt}.`}>
      <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[220px_minmax(0,1fr)] gap-6">
        <div className="aspect-square rounded-2xl bg-[#F5F7FA] p-5"><Img id={R.image} size={220} alt={R.feedTitle} /></div>
        <div className="min-w-0">
          <p className="text-[13px] text-[#64748B]">{R.category.join(' › ')}</p>
          <p className="mt-1 text-[22px] font-extrabold tracking-tight text-[#0B1930]">{R.brand} {R.model}</p>
          <p className="mt-1 text-[17px] font-bold tabular-nums text-[#0B1930]">{R.price} <span className="text-[14px] font-semibold text-[#047857]">· în stoc</span></p>
          <ul className="mt-4 flex flex-wrap gap-1.5">{R.features.map((f) => <li key={f} className="rounded-lg bg-[#F5F7FA] px-2.5 py-1 text-[13px] text-[#334155]">{f}</li>)}</ul>
          <p className="mt-5 flex items-baseline justify-between text-[14px]"><span className="font-bold text-[#0B1930]">Calitatea datelor</span><span className="font-extrabold tabular-nums text-[#0B1930]">{passed}/{R.quality.length}</span></p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {R.quality.map(([label, ok]) => (
              <li key={label} className="flex items-center gap-1.5 text-[13px]">
                {ok ? <Check className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={3} aria-label="prezent" /> : <X className="w-3.5 h-3.5 text-[#EA580C]" strokeWidth={3} aria-label="lipsă" />}
                <span className={ok ? 'text-[#475569]' : 'font-bold text-[#C2410C]'}>{label}{ok ? '' : ' — de completat'}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] text-[#047857]"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />Fișă semnată digital ({R.signature})</p>
        </div>
      </div>
    </Frame>
  );
}

export function CommercialVisual() {
  const offers = COMPARISON.offers.map((id) => PRODUCTS[id]);
  return (
    <Frame title="CatyAI · Commercial Intelligence · oferte și intenție de cumpărare" note={`Date reale din catalogul CatyAI Shop: oferte din ${SNAPSHOT_DATE}, căutare din ${LOOKUP_DATE}.`}>
      <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-2 gap-6">
        <div className="min-w-0">
          <div className="flex items-center gap-4">
            <span className="w-[72px] h-[72px] shrink-0 rounded-xl bg-[#F5F7FA] p-2"><Img id={COMPARISON.image} size={72} alt={COMPARISON.label} /></span>
            <span><span className="block text-[13px] text-[#64748B]">Același model · {offers.length} magazine</span><span className="block text-[17px] font-extrabold text-[#0B1930]">{COMPARISON.label}</span></span>
          </div>
          <ul className="mt-4 space-y-2">
            {offers.map((o, i) => (
              <li key={o.id} className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 ${i === 0 ? 'bg-[#ECFDF5] ring-1 ring-[#A7F3D0]' : 'bg-[#F8FAFC]'}`}>
                <span className="text-[14px] font-bold text-[#0B1930]">{o.merchant}</span><span className="text-[15px] font-extrabold tabular-nums text-[#0B1930]">{o.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-start gap-2 text-[13px] text-[#7C2D12]"><TrendingDown className="w-4 h-4 mt-0.5 shrink-0 text-[#FF7900]" aria-hidden="true" />Diferența de preț dintre magazine, pe același produs.</p>
        </div>
        <div className="min-w-0 rounded-2xl bg-[#0B1930] p-4 text-white">
          <p className="text-[12px] font-bold uppercase tracking-wide text-white/50">Căutare de cumpărător</p>
          <p className="mt-1 text-[15px] font-semibold">„{B.query}”</p>
          <p className="text-[12.5px] text-white/60">Buget: {B.budget}</p>
          <ul className="mt-3 space-y-2">
            {B.results.map((r) => (
              <li key={r.name} className="flex items-center gap-3 rounded-xl bg-white p-2.5 text-[#0B1930]">
                <span className="w-11 h-11 shrink-0 rounded-lg bg-[#F5F7FA] p-1"><Img id={r.image} size={44} /></span>
                <span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-bold">{r.name}</span><span className="block truncate text-[12px] text-[#64748B]">{r.matches.slice(0, 2).join(' · ')}</span></span>
                <span className="shrink-0 text-[13.5px] font-extrabold tabular-nums">{r.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

export function ChannelVisual() {
  return (
    <Frame title="CatyAI · Channel Intelligence · canale conectate" note="Statutul real al fiecărei integrări. Mărcile aparțin proprietarilor lor.">
      <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 gap-x-8 gap-y-5">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <p className="text-[12px] font-bold uppercase tracking-wide text-[#64748B]">{g.title}</p>
            <ul className="mt-2 divide-y divide-[#F1F5F9]">
              {g.items.map((item) => {
                const s = STATUS[item.status];
                return (
                  <li key={item.name} className="flex items-center gap-3 py-2">
                    <span className={`grid place-items-center w-10 h-10 shrink-0 rounded-xl ${g.planned ? 'bg-[#F8FAFC]' : 'bg-[#F5F7FA]'} ${item.mark === 'woocommerce' ? '[&_svg]:w-9 [&_svg]:h-9' : '[&_svg]:w-6 [&_svg]:h-6'}`}><ChannelMark item={item} muted={g.planned} /></span>
                    <span className={`min-w-0 flex-1 text-[14.5px] font-bold ${g.planned ? 'text-[#64748B]' : 'text-[#0B1930]'}`}>{item.name}</span>
                    <span className={`inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold ${s.text}`}><span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} aria-hidden="true" />{s.label}</span>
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
  return (
    <Frame title="CatyAI · Profit Intelligence · Live P&L" note="Scenariu demonstrativ: structura reală a raportului, cifre ipotetice, nu ale unui comerciant.">
      <ul className="space-y-2">
        {ACC_ROWS.map((r) => (
          <li key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[190px_minmax(0,1fr)_100px] items-center gap-3 text-[13.5px]">
            <span className={r.kind === 'minus' ? 'text-[#475569]' : 'font-bold text-[#0B1930]'}>{r.sign ? `${r.sign} ` : ''}{r.label}</span>
            <span className="hidden sm:block h-3 rounded bg-[#F1F5F9]" aria-hidden="true">
              {r.value != null && !r.na && <span className={`block h-full rounded ${r.kind === 'revenue' ? 'bg-[#FF7900]' : r.kind === 'minus' ? 'bg-[#F87171]' : 'bg-[#0B1930]'}`} style={{ width: `${Math.max((Math.abs(r.value) / SCENARIO.revenue) * 100, 2)}%` }} />}
            </span>
            <span className="text-right font-bold tabular-nums text-[#0B1930]">
              {r.na ? <span className="text-[11px] uppercase tracking-wide text-[#94A3B8]">Nu se aplică</span> : r.value == null ? <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[11px] uppercase tracking-wide text-[#64748B]">Necunoscut</span> : lei(r.value)}
            </span>
          </li>
        ))}
      </ul>
      <a href="/profit-intelligence" className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-[#0B1930] hover:text-[#C2410C]">Descoperă Profit Intelligence <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
    </Frame>
  );
}
