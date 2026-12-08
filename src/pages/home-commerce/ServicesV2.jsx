import { Database, ScanSearch, Share2, LineChart, Check, X, ArrowRight, ToggleRight, TrendingUp } from 'lucide-react';
import { SOLUTION } from './content';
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
