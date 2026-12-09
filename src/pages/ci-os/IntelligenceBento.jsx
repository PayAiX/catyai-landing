import { Fingerprint, Search, TrendingUp, Scale, Check, X, BadgeCheck } from 'lucide-react';
import { PRODUCTS, COMPARISON, CONVERSATION, SNAPSHOT_DATE } from '../home-commerce/shopShowcase';

// Bento: patru inteligențe, fiecare cu vizualul ei. Produsele, prețurile, magazinele și interogarea
// sunt reale (catalogul CatyAI Shop, instantaneu din SNAPSHOT_DATE). Atributele afișate pe card
// descriu ce verifică Product Intelligence; cererea e demonstrativă și e marcată ca atare.

const CATALOG = ['lancome', 'tissot', 'roborock', 'hue'].map((k) => PRODUCTS[k]);
const CHECKS = [['Identitate (brand, model)', true], ['GTIN / cod de bare', true], ['Categorie Google', false], ['Preț și stoc sincronizate', true]];
const DEMAND_WEEKS = [34, 38, 36, 44, 52, 49, 61, 58, 66, 74, 71, 83];

function Card({ icon, kicker, title, text, className = '', children }) {
  const Icon = icon;
  return (
    <article className={`cc-reveal flex flex-col rounded-[28px] bg-white border border-[#E2E8F0] overflow-hidden ${className}`}>
      <header className="p-7 md:p-8 pb-0">
        <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#4E5A6D]"><Icon className="w-4 h-4 text-[#FF7900]" strokeWidth={2} aria-hidden="true" />{kicker}</p>
        <h3 className="mt-3 text-[22px] md:text-[24px] font-extrabold tracking-tight leading-tight !text-[#0B1930]">{title}</h3>
        <p className="mt-2 text-[15.5px] leading-relaxed text-[#475569] max-w-xl">{text}</p>
      </header>
      <div className="flex-1 p-7 md:p-8">{children}</div>
    </article>
  );
}

function ProductCard() {
  return (
    <Card icon={Fingerprint} kicker="Product Intelligence" title="Fiecare produs, identificat și complet." text="Identitatea produsului, atributele, disponibilitatea și calitatea datelor din catalog, verificate produs cu produs." className="lg:col-span-7 lg:row-span-2">
      <div className="grid sm:grid-cols-[1.25fr_1fr] gap-5">
        <ul className="grid grid-cols-2 gap-3">
          {CATALOG.map((p) => (
            <li key={p.id} className="rounded-2xl border border-[#EEF2F6] bg-[#F8FAFC] p-3">
              <img src={p.img} srcSet={p.srcSet} sizes="160px" alt={`${p.brand} ${p.name}`} width="400" height="400" loading="lazy" decoding="async" className={`w-full aspect-square rounded-xl bg-white ${p.fit === 'cover' ? 'object-cover' : 'object-contain mix-blend-multiply p-2'}`} />
              <p className="mt-2.5 text-[13px] font-bold text-[#0B1930] leading-tight">{p.brand}</p>
              <p className="text-[12px] text-[#4E5A6D] leading-snug line-clamp-1">{p.name}</p>
              <p className="mt-1 text-[13px] font-bold text-[#0B1930]">{p.price}</p>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl bg-[#0B1930] p-5 text-white self-start">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">Fișa produsului</p>
          <p className="mt-2 text-[15px] font-bold leading-snug">{CATALOG[1].brand} {CATALOG[1].name}</p>
          <ul className="mt-4 space-y-2">
            {CHECKS.map(([k, ok]) => (
              <li key={k} className="flex items-center justify-between gap-3 text-[13px] text-white/75">{k}{ok ? <Check className="w-4 h-4 text-[#22C55E]" aria-label="complet" /> : <X className="w-4 h-4 text-[#F87171]" aria-label="de completat" />}</li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] text-white/40">Atribute ilustrative ale verificării</p>
        </div>
      </div>
    </Card>
  );
}

function BuyerCard() {
  return (
    <Card icon={Search} kicker="Buyer Intelligence" title="Ce caută cumpărătorul, în cuvintele lui." text="Căutarea în limbaj natural devine intenție, buget și criterii, asociate cu produsele potrivite." className="lg:col-span-5">
      <p className="rounded-2xl bg-[#0B1930] px-4 py-3.5 text-[14px] leading-snug text-white">„{CONVERSATION.query}”</p>
      <ul className="mt-3 space-y-2">
        {CONVERSATION.results.map((k) => {
          const p = PRODUCTS[k];
          return (
            <li key={k} className="flex items-center gap-3 rounded-xl border border-[#EEF2F6] p-2">
              <img src={p.img} srcSet={p.srcSet} sizes="48px" alt="" width="48" height="48" loading="lazy" className="w-11 h-11 rounded-lg object-contain mix-blend-multiply bg-white" />
              <span className="flex-1 min-w-0"><span className="block text-[13px] font-bold text-[#0B1930] truncate">{p.brand} {p.name}</span><span className="block text-[12px] text-[#4E5A6D]">{p.merchant}</span></span>
              <span className="text-[13px] font-bold text-[#0B1930] whitespace-nowrap">{p.price}</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function DemandCard() {
  const max = Math.max(...DEMAND_WEEKS);
  return (
    <Card icon={TrendingUp} kicker="Demand Intelligence" title="Cererea, înainte să devină vânzare." text="Semnale de cerere și tendințe pe categorii, pentru a ști unde merită investit." className="lg:col-span-5">
      <div className="flex items-end gap-1.5 h-[120px]" role="img" aria-label="Exemplu demonstrativ de cerere în creștere pe 12 săptămâni">
        {DEMAND_WEEKS.map((v, i) => <span key={i} className="ci-bar flex-1 rounded-t" style={{ height: `${(v / max) * 100}%`, background: i >= 9 ? '#FF7900' : '#CBD5E1', transitionDelay: `${i * 40}ms` }} />)}
      </div>
      <p className="mt-3 flex justify-between text-[12px] text-[#4E5A6D]"><span>12 săptămâni</span><span className="font-semibold text-[#B45309]">Date demonstrative</span></p>
    </Card>
  );
}

function CompetitiveCard() {
  const offers = COMPARISON.offers.map((k) => PRODUCTS[k]);
  const best = offers[0];
  return (
    <Card icon={Scale} kicker="Competitive Intelligence" title="Aceeași ofertă, la mai mulți comercianți." text="Comparația ofertelor comparabile: preț, stoc și poziționare." className="lg:col-span-12">
      <div className="grid md:grid-cols-[auto_1fr] gap-6 items-center">
        <div className="flex items-center gap-4">
          <img src={PRODUCTS[COMPARISON.image].img} srcSet={PRODUCTS[COMPARISON.image].srcSet} sizes="96px" alt={COMPARISON.label} width="96" height="96" loading="lazy" className="w-24 h-24 rounded-2xl object-contain mix-blend-multiply bg-[#F8FAFC] p-2" />
          <p className="text-[16px] font-bold text-[#0B1930] max-w-[180px]">{COMPARISON.label}<span className="block text-[13px] font-medium text-[#4E5A6D]">{offers.length} magazine · același model</span></p>
        </div>
        <ul className="grid sm:grid-cols-3 gap-3">
          {offers.map((o) => (
            <li key={o.id} className={`rounded-2xl border p-4 ${o === best ? 'border-[#157347] bg-[#F0FBF5]' : 'border-[#E2E8F0]'}`}>
              <p className="flex items-center justify-between text-[14px] font-bold text-[#0B1930]">{o.merchant}{o === best && <BadgeCheck className="w-4 h-4 text-[#157347]" aria-label="cel mai bun preț" />}</p>
              <p className="mt-2 cc-display text-[22px] font-extrabold text-[#0B1930]">{o.price}</p>
              <p className="mt-1 text-[12px] text-[#4E5A6D] line-clamp-1">{o.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

export default function IntelligenceBento() {
  return (
    <section aria-labelledby="ci-bento" className="bg-[#F5F7FA] py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#C2410C] mb-5">Product & Buyer Intelligence</p>
            <h2 id="ci-bento" className="cc-display text-[36px] md:text-[52px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">Produsul potrivit, pentru cumpărătorul potrivit, la prețul potrivit.</h2>
          </div>
          <p className="lg:col-span-5 text-[16px] leading-relaxed text-[#475569]">Produse, prețuri, magazine și căutări reale din catalogul CatyAI Shop, la {SNAPSHOT_DATE}. Graficul de cerere este demonstrativ.</p>
        </div>
        <div className="grid lg:grid-cols-12 gap-5">
          <ProductCard />
          <BuyerCard />
          <DemandCard />
          <CompetitiveCard />
        </div>
      </div>
    </section>
  );
}
