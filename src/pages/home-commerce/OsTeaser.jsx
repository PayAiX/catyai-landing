import {
  ArrowRight, LayoutDashboard, Package, Crosshair, Coins, Scale, TrendingUp, Megaphone, ShieldCheck,
  ShoppingBasket, Link2, Leaf, Activity, CheckCircle2, Clock3,
} from 'lucide-react';
import { DemoBadge, IconTile } from './ui';

// Secțiunea de pe pagina principală care prezintă CatyAI Commercial Intelligence OS.
// Dashboardul e un CONCEPT în HTML/CSS (interfața independentă e în dezvoltare), cu date demonstrative.

const MODULES = [
  { name: 'Admin Command Center', icon: LayoutDashboard },
  { name: 'Product Intelligence', icon: Package },
  { name: 'Buyer Sniper', icon: Crosshair },
  { name: 'Profit Intelligence', icon: Coins },
  { name: 'Compare', icon: Scale },
  { name: 'Demand Intelligence', icon: TrendingUp },
  { name: 'Media Director', icon: Megaphone },
  { name: 'GUARD', icon: ShieldCheck },
  { name: 'Basket Intelligence', icon: ShoppingBasket },
  { name: 'Attribution Recovery', icon: Link2 },
  { name: 'Organic Buyer Acquisition', icon: Leaf },
  { name: 'Traffic Engine', icon: Activity },
];

const KPIS = [
  { label: 'Contribuție după Ads', value: '20.000 lei', note: 'înainte de costuri fixe' },
  { label: 'Produse cu date complete', value: '1.184 / 1.402', note: 'cost confirmat sau declarat' },
  { label: 'Decizii în așteptare', value: '7', note: 'necesită aprobarea ta' },
];

const ROWS = [
  { product: 'Pantofi sport albi', signal: 'Cerere în creștere', decision: 'Promovează', tone: 'ok' },
  { product: 'Căști wireless X2', signal: 'Contribuție negativă', decision: 'Oprește din Ads', tone: 'bad' },
  { product: 'Set cadou 3 piese', signal: 'Cost necunoscut', decision: 'Cere costul', tone: 'plan' },
  { product: 'Rucsac piele 15"', signal: 'Preț peste piață', decision: 'Verifică prețul', tone: 'plan' },
];

const TONE = {
  ok: 'bg-[var(--cc-ok-soft)] text-[var(--cc-ok)]',
  plan: 'bg-[var(--cc-plan-soft)] text-[var(--cc-plan)]',
  bad: 'bg-[#fde4d8] text-[#a3341a]',
};

function DashboardConcept() {
  return (
    <figure className="cc-reveal relative" aria-label="Concept de interfață CatyAI Admin Command Center, cu date demonstrative">
      <div className="rounded-[22px] border border-[var(--cc-line)] bg-white shadow-[0_50px_90px_-60px_rgba(11,35,66,0.7)] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[var(--cc-line)] bg-[var(--cc-cream)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e5d9c8]" /><span className="w-2.5 h-2.5 rounded-full bg-[#e5d9c8]" /><span className="w-2.5 h-2.5 rounded-full bg-[#e5d9c8]" />
          <span className="ml-3 text-[11px] text-[var(--cc-ink-mute)]">Admin Command Center · concept</span>
        </div>
        <div className="grid md:grid-cols-[170px_1fr]">
          <nav className="hidden md:block border-r border-[var(--cc-line)] p-3 space-y-0.5" aria-hidden="true">
            {MODULES.slice(0, 9).map((m, i) => (
              <p key={m.name} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11.5px] ${i === 0 ? 'bg-[var(--cc-navy)] text-white font-semibold' : 'text-[var(--cc-ink-soft)]'}`}>
                <m.icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />{m.name}
              </p>
            ))}
          </nav>
          <div className="p-4 md:p-5 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {KPIS.map((k) => (
                <div key={k.label} className="rounded-xl border border-[var(--cc-line)] p-3">
                  <p className="text-[10.5px] text-[var(--cc-ink-mute)] leading-tight">{k.label}</p>
                  <p className="cc-display text-[17px] font-extrabold mt-1">{k.value}</p>
                  <p className="text-[10px] text-[var(--cc-ink-mute)]">{k.note}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[var(--cc-line)] p-3">
              <div className="flex items-center justify-between mb-2"><p className="text-[12px] font-bold">Venituri vs. contribuție</p><p className="text-[10px] text-[var(--cc-ink-mute)]">ultimele 30 de zile</p></div>
              <svg viewBox="0 0 300 70" className="w-full h-16" aria-hidden="true">
                <polyline points="0,50 30,44 60,46 90,36 120,38 150,28 180,30 210,22 240,24 270,14 300,12" fill="none" stroke="#1c3a63" strokeWidth="2.5" />
                <polyline points="0,62 30,60 60,61 90,56 120,58 150,52 180,55 210,49 240,51 270,45 300,44" fill="none" stroke="#f26a0f" strokeWidth="2.5" />
              </svg>
            </div>
            <table className="w-full text-[11.5px]">
              <thead><tr className="text-left text-[var(--cc-ink-mute)]"><th className="font-semibold pb-1.5">Produs</th><th className="font-semibold pb-1.5">Semnal</th><th className="font-semibold pb-1.5 text-right">Decizie propusă</th></tr></thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.product} className="border-t border-[var(--cc-line)]">
                    <td className="py-1.5 font-semibold">{r.product}</td>
                    <td className="py-1.5 text-[var(--cc-ink-soft)]">{r.signal}</td>
                    <td className="py-1.5 text-right"><span className={`rounded-full px-2 py-0.5 font-semibold ${TONE[r.tone]}`}>{r.decision}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="flex items-center gap-2 text-[11px] text-[var(--cc-ink-soft)]"><ShieldCheck className="w-3.5 h-3.5 text-[var(--cc-ok)]" strokeWidth={1.75} aria-hidden="true" />GUARD: nicio acțiune nu se execută fără aprobare<Clock3 className="w-3.5 h-3.5 ml-auto" strokeWidth={1.75} aria-hidden="true" />actualizat acum 12 min</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center gap-2">
        <DemoBadge>Concept · în dezvoltare</DemoBadge>
        <span className="text-xs text-[var(--cc-ink-mute)]">Interfață ilustrativă cu date demonstrative, nu rezultate ale unui client.</span>
      </figcaption>
    </figure>
  );
}

export function OsTeaser() {
  return (
    <section id="platforma" className="cc-section" aria-labelledby="cc-os">
      <div className="cc-wrap">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center mb-14">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">CatyAI Commercial Intelligence OS</p>
            <h2 id="cc-os" className="cc-h2 mb-5">În spatele serviciului: un sistem de decizie comercială.</h2>
            <p className="cc-lead mb-4">Un magazin online nu are nevoie doar de mai multe clickuri. Are nevoie să știe ce produse merită promovate, unde există cerere, cât poate investi și ce contribuție economică rămâne după vânzare.</p>
            <p className="cc-lead mb-8">CatyAI conectează aceste întrebări într-un circuit comun. Datele incomplete sunt semnalate, nu transformate în certitudini, iar acțiunile trec prin aprobare.</p>
            <div className="flex flex-wrap gap-3">
              <a href="/commercial-intelligence-os" className="cc-btn cc-btn-primary">Descoperă Commercial Intelligence OS <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
              <a href="/profit-intelligence" className="cc-btn cc-btn-ghost">ROAS nu este profit</a>
            </div>
          </div>
          <DashboardConcept />
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MODULES.map((m) => (
            <li key={m.name} className="cc-reveal flex items-center gap-3 rounded-2xl border border-[var(--cc-line)] bg-white px-4 py-3 hover:border-[var(--cc-navy-2)] transition-colors">
              <IconTile icon={m.icon} tone="cream" size="sm" />
              <span className="text-[14px] font-semibold leading-tight">{m.name}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-[var(--cc-ink-mute)] mt-6 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />Disponibilitatea fiecărui modul diferă în funcție de magazin și integrare; o confirmăm la analiza catalogului.</p>
      </div>
    </section>
  );
}
