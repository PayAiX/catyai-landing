import {
  Database, ScanSearch, Share2, LineChart, Layers, FileSearch, ShoppingBag, Store, Bot, ShieldCheck, Lightbulb,
  Check, X, ArrowRight, ToggleRight, TrendingUp, Megaphone,
} from 'lucide-react';
import { SOLUTION, SERVICES, SOCIAL } from './content';
import { IconTile } from './ui';
import { ServiceVisual } from './ServiceVisuals';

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

// Iconița și rezultatul fiecărei componente; miniatura vine din ServiceVisuals.
const SERVICE_META = {
  'catalog-core': { icon: Layers, result: 'Fișă unică verificată pe produs' },
  'site-seo': { icon: FileSearch, result: 'Fișe ușor de citit pentru oameni și motoare' },
  'google-shopping': { icon: ShoppingBag, result: 'Produse aprobate în Merchant Center' },
  marketplace: { icon: Store, result: 'Preț și stoc aliniate între canale' },
  'geo-gateway': { icon: Bot, result: 'Catalog citibil de asistenții AI' },
  'trust-gateway': { icon: ShieldCheck, result: 'Date verificate înainte de publicare' },
  'commerce-intelligence': { icon: Lightbulb, result: 'Ce să corectezi sau să promovezi întâi' },
  social: { icon: Megaphone, result: 'Reclame sociale pe același catalog corect', badge: 'Extensie' },
};

function ServiceCard({ s, meta, featured }) {
  return (
    <article id={s.id} className="cc-reveal cc-card cc-card-lift overflow-hidden flex flex-col">
      <div className="bg-[var(--cc-cream)] px-6 py-6 border-b border-[var(--cc-line)] min-h-[214px] flex items-center justify-center" aria-hidden="true">
        <div className="w-full max-w-[400px]"><ServiceVisual id={s.id} /></div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-3">
          <IconTile icon={meta.icon} tone={featured ? 'orange' : 'navy'} size="sm" />
          <h3 className="text-[18px] font-extrabold leading-tight">{s.name}</h3>
          {meta.badge && <span className="ml-auto rounded-full border border-dashed border-[var(--cc-ink-mute)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--cc-ink-mute)]">{meta.badge}</span>}
        </div>
        <p className="text-[14.5px] text-[var(--cc-ink-soft)] leading-relaxed">{s.line}</p>
        <p className="mt-3 text-[13.5px] font-semibold flex items-start gap-1.5"><ArrowRight className="w-4 h-4 mt-0.5 text-[var(--cc-orange)] shrink-0" strokeWidth={2} aria-hidden="true" />Primești: {meta.result}</p>
        <div className="flex-1 min-h-4" aria-hidden="true" />
        <dl className="pt-4 border-t border-[var(--cc-line)] grid sm:grid-cols-2 gap-3">
          <div><dt className="cc-tag cc-tag-ok mb-1"><span className="cc-tag-dot" />Disponibil acum</dt><dd className="text-[12.5px] text-[var(--cc-ink-soft)] leading-snug">{s.now}</dd></div>
          {s.next && <div><dt className="cc-tag cc-tag-plan mb-1"><span className="cc-tag-dot" />Urmează</dt><dd className="text-[12.5px] text-[var(--cc-ink-soft)] leading-snug">{s.next}</dd></div>}
        </dl>
      </div>
    </article>
  );
}

export function Services() {
  return (
    <section id="servicii" className="cc-section cc-cream" aria-labelledby="cc-services">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-12">
          <p className="cc-kicker mb-4">Servicii</p>
          <h2 id="cc-services" className="cc-h2 mb-5">Șapte componente, un singur serviciu.</h2>
          <p className="cc-lead">Fiecare componentă arată ce livrăm azi, ce primești și ce urmează. Plus extensia pentru rețelele sociale.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => <ServiceCard key={s.id} s={s} meta={SERVICE_META[s.id]} featured={i === 0} />)}
          <ServiceCard s={SOCIAL} meta={SERVICE_META.social} />
        </div>
        <p className="text-sm text-[var(--cc-ink-mute)] mt-8">Interfețele din carduri sunt ilustrative, cu date demonstrative. Lucrăm cu magazine din orice categorie: modă, încălțăminte, electronice, casă, cosmetice, cadouri.</p>
      </div>
    </section>
  );
}
