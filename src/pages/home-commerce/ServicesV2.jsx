import {
  Database, ScanSearch, Share2, LineChart, Layers, FileSearch, ShoppingBag, Store, Bot, ShieldCheck, Lightbulb,
  Check, X, ArrowRight, ToggleRight, TrendingUp,
} from 'lucide-react';
import { SOLUTION, SERVICES } from './content';
import { IconTile } from './ui';

// „Un serviciu administrat” (4 etape) și „Șapte componente” — fiecare cu iconiță Lucide
// și o micro-interfață HTML care arată rezultatul. Valorile din micro-interfețe sunt ilustrative.

function Row({ ok, children }) {
  return (
    <li className="flex items-center gap-2 text-[12px]">
      {ok ? <Check className="w-3.5 h-3.5 text-[var(--cc-ok)]" strokeWidth={2} aria-hidden="true" /> : <X className="w-3.5 h-3.5 text-[#b4441a]" strokeWidth={2} aria-hidden="true" />}
      <span className={ok ? '' : 'text-[var(--cc-ink-soft)]'}>{children}</span>
    </li>
  );
}

const STAGE_UI = [
  () => (
    <ul className="space-y-1.5">
      {['Titlu', 'Descriere', 'Cod de bare', 'Categorie', 'Imagini'].map((f, i) => <Row key={f} ok={i !== 2}>{f}</Row>)}
    </ul>
  ),
  () => (
    <ul className="space-y-1.5">
      <Row ok>Titlu rescris</Row><Row ok>GTIN validat</Row><Row ok>Categorie Google</Row><Row ok>Atribute completate</Row>
    </ul>
  ),
  () => (
    <ul className="space-y-2 text-[12px]">
      {['Google Shopping', 'eMAG', 'Trendyol', 'Asistenți AI'].map((c) => (
        <li key={c} className="flex items-center justify-between"><span>{c}</span><ToggleRight className="w-5 h-5 text-[var(--cc-ok)]" strokeWidth={1.75} aria-hidden="true" /></li>
      ))}
    </ul>
  ),
  () => (
    <div>
      <svg viewBox="0 0 120 44" className="w-full h-12" aria-hidden="true">
        <polyline points="0,38 20,34 40,30 60,24 80,20 100,12 120,8" fill="none" stroke="#f26a0f" strokeWidth="2.5" strokeLinecap="round" />
        <polyline points="0,40 20,39 40,37 60,36 80,33 100,31 120,29" fill="none" stroke="#c9d2de" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <p className="mt-1 flex items-center gap-1 text-[12px] text-[var(--cc-ink-soft)]"><TrendingUp className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />Produse active în feed, lunar</p>
    </div>
  ),
];
const STAGE_ICONS = [Database, ScanSearch, Share2, LineChart];
const STAGE_HINTS = ['Ce vine din platforma magazinului', 'Munca noastră, înainte de publicare', 'Doar canalele aprobate de tine', 'Raport și decizii pe date'];

export function Solution() {
  return (
    <section className="cc-section" aria-labelledby="cc-solution">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-12">
          <p className="cc-kicker mb-4">{SOLUTION.kicker}</p>
          <h2 id="cc-solution" className="cc-h2 mb-5">{SOLUTION.title}</h2>
          <p className="cc-lead">{SOLUTION.body}</p>
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SOLUTION.steps.map((s, i) => {
            const Ui = STAGE_UI[i];
            const featured = i === 1;
            return (
              <li key={s} className={`cc-reveal relative rounded-[var(--cc-radius)] p-6 flex flex-col ${featured ? 'bg-[var(--cc-navy)] text-white' : 'bg-[var(--cc-cream)]'}`}>
                <div className="flex items-center justify-between mb-5">
                  <IconTile icon={STAGE_ICONS[i]} tone={featured ? 'orange' : 'navy'} />
                  <span className={`text-[11px] font-bold tracking-[0.14em] uppercase ${featured ? 'text-white/60' : 'text-[var(--cc-ink-mute)]'}`}>Etapa {i + 1}</span>
                </div>
                <h3 className={`text-lg font-extrabold leading-snug ${featured ? '!text-white' : ''}`}>{s}</h3>
                <p className={`text-[13px] mt-1 mb-5 ${featured ? 'text-white/70' : 'text-[var(--cc-ink-soft)]'}`}>{STAGE_HINTS[i]}</p>
                <div className="mt-auto rounded-xl bg-white text-[var(--cc-navy)] p-4 shadow-[0_14px_30px_-24px_rgba(11,35,66,0.6)]"><Ui /></div>
                {i < 3 && <ArrowRight className="hidden lg:block absolute top-9 -right-[18px] w-7 h-7 p-1.5 rounded-full bg-white text-[var(--cc-orange)] shadow z-10" strokeWidth={2} aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

// Miniatura fiecărei componente: o bucată de interfață care arată rezultatul pentru comerciant.
const SERVICE_META = {
  'catalog-core': { icon: Layers, result: 'Fișă unică verificată pe produs', mini: () => <MiniBars labels={['Complete', 'De corectat', 'Oprite']} values={[78, 16, 6]} /> },
  'site-seo': { icon: FileSearch, result: 'Fișe ușor de citit pentru oameni și motoare', mini: () => <MiniChecks items={['Date structurate', 'Titlu și meta', 'Viteză verificată']} /> },
  'google-shopping': { icon: ShoppingBag, result: 'Produse aprobate în Merchant Center', mini: () => <MiniStatus rows={[['Aprobate', 'ok'], ['În verificare', 'plan'], ['Respinse', 'bad']]} /> },
  marketplace: { icon: Store, result: 'Preț și stoc aliniate între canale', mini: () => <MiniSync /> },
  'geo-gateway': { icon: Bot, result: 'Catalog citibil de asistenții AI', mini: () => <MiniChecks items={['Feed pentru asistenți AI', 'Fișiere pentru roboții AI']} /> },
  'trust-gateway': { icon: ShieldCheck, result: 'Date verificate înainte de publicare', mini: () => <MiniChecks items={['Preț verificat', 'Stoc verificat', 'Răspuns semnat']} /> },
  'commerce-intelligence': { icon: Lightbulb, result: 'Ce să corectezi sau să promovezi întâi', mini: () => <MiniStatus rows={[['Bestseller', 'ok'], ['Sezon', 'plan'], ['Fără vânzări', 'bad']]} /> },
};

function MiniBars({ labels, values }) {
  return (
    <ul className="space-y-1.5">
      {labels.map((l, i) => (
        <li key={l} className="grid grid-cols-[78px_1fr] items-center gap-2 text-[11px] text-[var(--cc-ink-soft)]">
          {l}<span className="h-1.5 rounded-full bg-[var(--cc-cream-2)] overflow-hidden"><span className={`block h-full rounded-full ${i === 0 ? 'bg-[var(--cc-navy)]' : 'bg-[var(--cc-orange)]'}`} style={{ width: `${values[i]}%` }} /></span>
        </li>
      ))}
    </ul>
  );
}
function MiniChecks({ items }) {
  return <ul className="space-y-1">{items.map((t) => <Row key={t} ok>{t}</Row>)}</ul>;
}
function MiniStatus({ rows }) {
  const dot = { ok: 'bg-[var(--cc-ok)]', plan: 'bg-[#d9a21b]', bad: 'bg-[#c2410c]' };
  return <ul className="space-y-1">{rows.map(([t, s]) => <li key={t} className="flex items-center gap-2 text-[12px]"><span className={`w-2 h-2 rounded-full ${dot[s]}`} aria-hidden="true" />{t}</li>)}</ul>;
}
function MiniSync() {
  return (
    <div className="flex items-center justify-between text-[11px] font-semibold">
      <span className="rounded-md bg-[var(--cc-cream)] px-2 py-1">Magazin</span>
      <span className="flex-1 mx-2 border-t-2 border-dashed border-[var(--cc-orange)]" aria-hidden="true" />
      <span className="rounded-md bg-[var(--cc-cream)] px-2 py-1">eMAG · Trendyol</span>
    </div>
  );
}

export function Services() {
  return (
    <section id="servicii" className="cc-section cc-cream" aria-labelledby="cc-services">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-12">
          <p className="cc-kicker mb-4">Servicii</p>
          <h2 id="cc-services" className="cc-h2 mb-5">Șapte componente, un singur serviciu.</h2>
          <p className="cc-lead">Fiecare componentă spune ce livrăm azi, ce primești și ce e încă în dezvoltare.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {SERVICES.map((s, i) => {
            const meta = SERVICE_META[s.id];
            const Mini = meta.mini;
            return (
              <article key={s.id} id={s.id} className={`cc-reveal cc-card cc-card-lift p-6 flex flex-col ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
                <div className="flex items-start gap-4 mb-4">
                  <IconTile icon={meta.icon} tone={i === 0 ? 'orange' : 'navy'} />
                  <div>
                    <h3 className="text-lg font-extrabold leading-tight">{s.name}</h3>
                    <p className="text-[14px] text-[var(--cc-ink-soft)] leading-relaxed mt-1">{s.line}</p>
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--cc-line)] bg-[var(--cc-white)] p-3.5 mb-4" aria-hidden="true"><Mini /></div>
                <p className="text-[13px] font-semibold mb-3 flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-[var(--cc-orange)]" strokeWidth={2} aria-hidden="true" />Primești: {meta.result}</p>
                <div className="mt-auto space-y-2 pt-3 border-t border-[var(--cc-line)]">
                  <p className="text-[12.5px] text-[var(--cc-ink-soft)]"><span className="cc-tag cc-tag-ok mr-2"><span className="cc-tag-dot" />Disponibil acum</span>{s.now}</p>
                  {s.next && <p className="text-[12.5px] text-[var(--cc-ink-soft)]"><span className="cc-tag cc-tag-plan mr-2"><span className="cc-tag-dot" />În dezvoltare</span>{s.next}</p>}
                </div>
              </article>
            );
          })}
        </div>
        <p className="text-sm text-[var(--cc-ink-mute)] mt-8">Reclamele Meta (Facebook și Instagram) le livrează partenerul nostru, contractate separat. Miniaturile sunt ilustrative.</p>
      </div>
    </section>
  );
}
