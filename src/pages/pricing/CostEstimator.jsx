import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { PLANS, OPTIONS, CONTRACT, COMMISSION, eur } from '../../data/commercialOffer';

// Estimator orientativ: doar aritmetică pe valorile din grila oficială (commercialOffer.js).
// Nu include comisionul (depinde de vânzări), bugetul de reclame (plătit direct platformelor) și TVA.

const ADDONS = OPTIONS.filter((o) => o.unit === '/ lună');
const EXTRA = OPTIONS.find((o) => o.id === 'extra-products');
const EXTRA_VARIANT_PRICE = 8;
const MAX_EXTRA = 5000;

function estimate({ planId, addons, extra, variants }) {
  const plan = PLANS.find((p) => p.id === planId);
  const chosen = ADDONS.filter((o) => addons.includes(o.id));
  const setup = plan.setup + chosen.reduce((s, o) => s + (o.setup ?? 0), 0);
  const extraCost = extra * (variants ? EXTRA_VARIANT_PRICE : EXTRA.price);
  const monthly = plan.monthly + chosen.reduce((s, o) => s + o.price, 0);
  return { setup, monthly, extraCost, firstTerm: setup + CONTRACT.months * monthly };
}

function Row({ label, value, strong }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3 border-b border-white/10 last:border-0">
      <dt className="text-[15.5px] text-white/65">{label}</dt>
      <dd className={strong ? 'cc-display text-[30px] font-extrabold tracking-tight text-white' : 'text-[17px] font-bold text-white'}>{value}</dd>
    </div>
  );
}

export default function CostEstimator() {
  const [planId, setPlanId] = useState(PLANS[0].id);
  const [addons, setAddons] = useState([]);
  const [extra, setExtra] = useState(0);
  const [variants, setVariants] = useState(false);
  const r = useMemo(() => estimate({ planId, addons, extra, variants }), [planId, addons, extra, variants]);

  const toggle = (id) => setAddons((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const onExtra = (e) => {
    const v = Number.parseInt(e.target.value, 10);
    setExtra(Number.isFinite(v) ? Math.min(Math.max(v, 0), MAX_EXTRA) : 0);
  };

  return (
    <section id="estimare" aria-labelledby="cc-est" className="bg-[#F5F7FA] py-24 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-2 text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5"><Calculator className="w-4 h-4" strokeWidth={2} aria-hidden="true" />Estimare</p>
          <h2 id="cc-est" className="cc-display text-[36px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-[#0B1930]">Calculează costul fix al configurației tale.</h2>
          <fieldset className="mt-10">
            <legend className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#64748B] mb-3">Planul, după mărimea catalogului</legend>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
              {PLANS.map((p) => (
                <label key={p.id} className="cursor-pointer rounded-2xl border-2 bg-white px-4 py-4 transition-colors has-[:checked]:border-[#0B1930] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#FF7900] border-[#E2E8F0] hover:border-[#0B1930]/40">
                  <input type="radio" name="plan" value={p.id} checked={planId === p.id} onChange={() => setPlanId(p.id)} className="sr-only" />
                  <span className="block text-[17px] font-bold text-[#0B1930]">{p.name}</span>
                  <span className="block text-[14px] text-[#64748B]">{p.sizeShort}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-8">
            <legend className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#64748B] mb-3">Servicii opționale</legend>
            <div className="grid sm:grid-cols-3 gap-3">
              {ADDONS.map((o) => (
                <label key={o.id} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-4 has-[:checked]:border-[#0B1930]">
                  <input type="checkbox" checked={addons.includes(o.id)} onChange={() => toggle(o.id)} className="mt-1 h-4 w-4 accent-[#0B1930]" />
                  <span><span className="block text-[16px] font-bold text-[#0B1930]">{o.brand}</span><span className="block text-[14px] text-[#64748B]">{o.priceLabel} {o.unit}{o.setup ? ` + ${eur(o.setup)} setup` : ''}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-8 grid sm:grid-cols-2 gap-3 items-end">
            <label className="block">
              <span className="block text-[14px] font-bold uppercase tracking-[0.12em] text-[#64748B] mb-3">Produse peste cota inclusă, într-o lună</span>
              <input type="number" inputMode="numeric" min="0" max={MAX_EXTRA} value={extra} onChange={onExtra} className="w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-[17px] font-semibold text-[#0B1930] focus:outline focus:outline-2 focus:outline-[#FF7900]" />
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-4">
              <input type="checkbox" checked={variants} onChange={(e) => setVariants(e.target.checked)} className="h-4 w-4 accent-[#0B1930]" />
              <span className="text-[15.5px] text-[#334155]">Produse cu variante ({eur(EXTRA_VARIANT_PRICE)} / produs)</span>
            </label>
          </div>
        </div>
        <aside className="lg:col-span-5" aria-live="polite">
          <div className="lg:sticky lg:top-28 rounded-[28px] bg-[#071222] p-7 md:p-9 text-white shadow-[0_40px_80px_-50px_rgba(7,18,34,0.8)]">
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-white/50">Configurația ta · fără TVA</p>
            <dl className="mt-4">
              <Row label="Setup, o singură dată" value={eur(r.setup)} />
              <Row label="Abonament lunar" value={eur(r.monthly)} />
              {r.extraCost > 0 && <Row label="Produse suplimentare (luna respectivă)" value={eur(r.extraCost)} />}
              <Row label={`Primele ${CONTRACT.months} luni (setup + abonament)`} value={eur(r.firstTerm)} strong />
            </dl>
            <p className="mt-6 text-[14px] leading-relaxed text-white/55">Estimare orientativă. Se adaugă comisionul de {COMMISSION.label} din vânzările aduse de canalele administrate de noi, iar bugetul de reclame se plătește separat, direct platformelor. Oferta finală se stabilește în contract.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
