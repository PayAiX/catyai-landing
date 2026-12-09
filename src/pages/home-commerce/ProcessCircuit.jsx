import { ScanSearch, Target, Wand2, Share2, Activity, ArrowDown } from 'lucide-react';
import { STEPS, STEPS_EN } from './content';
import { useT } from '../../i18n';
import { AuditVisual, MatrixVisual, TransformVisual, DistributionVisual, CommandVisual } from './ProcessVisuals';
import { tightEnd } from '../intel-shared/tightEnd';

// „De la catalog la performanță comercială”: cinci etape legate într-un circuit vertical.
// Fiecare etapă: nod numerotat pe axa centrală, text scurt + „Noi facem / Tu aprobi”, interfață HTML/SVG.

const STAGES = [
  { icon: ScanSearch, Visual: AuditVisual },
  { icon: Target, Visual: MatrixVisual },
  { icon: Wand2, Visual: TransformVisual },
  { icon: Share2, Visual: DistributionVisual },
  { icon: Activity, Visual: CommandVisual },
];

const COPY = {
  ro: {
    steps: STEPS,
    stages: [
      { title: 'Audit inteligent', lead: 'Citim tot catalogul și canalele. Fiecare produs primește un diagnostic: coduri, atribute, categorii, probleme comerciale.' },
      { title: 'Strategie și prioritizare', lead: 'Așezăm produsele pe o matrice de cerere, competitivitate și contribuție. Corectăm întâi ce aduce cel mai mult.' },
      { title: 'Transformarea catalogului', lead: 'Fișa devine completă: fotografie, titlu optimizat, atribute structurate, cod de bare validat.' },
      { title: 'Distribuție multicanal', lead: 'O singură fișă verificată alimentează Google Shopping, marketplace-urile și asistenții AI. Fiecare canal are starea lui reală.' },
      { title: 'Optimizare continuă', lead: 'Motoarele CatyAI urmăresc cererea, prețul și contribuția și propun decizii. Nimic nu pleacă fără aprobarea ta.' },
    ],
    stage: 'Etapa', us: 'Noi facem', you: 'Tu aprobi', kicker: 'Cum funcționează', title: 'De la catalog la performanță comercială.',
    leadA: 'Cinci etape conectate prin', loop: 'Circuitul se reia lunar, pe datele noi ale magazinului.',
    note: 'Produsele sunt fotografii originale din catalogul GoTrendy.ro. Valorile din interfețe sunt demonstrative; panoul de control e un concept în dezvoltare.',
  },
  en: {
    steps: STEPS_EN,
    stages: [
      { title: 'Intelligent audit', lead: 'We read your entire catalog and every channel. Each product gets a diagnosis: codes, attributes, categories, commercial issues.' },
      { title: 'Strategy and prioritisation', lead: 'We place products on a matrix of demand, competitiveness and contribution. We fix what brings in the most first.' },
      { title: 'Catalog transformation', lead: 'The product record becomes complete: photo, optimised title, structured attributes, validated barcode.' },
      { title: 'Multichannel distribution', lead: 'A single verified record feeds Google Shopping, marketplaces and AI assistants. Each channel shows its real status.' },
      { title: 'Continuous optimisation', lead: 'CatyAI tracks demand, price and contribution and proposes decisions. Nothing goes live without your approval.' },
    ],
    stage: 'Stage', us: 'We do', you: 'You approve', kicker: 'How it works', title: 'From catalog to commercial performance.',
    leadA: 'Five stages connected through', loop: 'The cycle repeats every month, on the store’s latest data.',
    note: 'Products are original photos from the GoTrendy.ro catalog. Interface values are demo data; the control panel is a concept in development.',
  },
};

function Stage({ stage, step, index }) {
  const c = useT(COPY);
  const { icon: Icon, title, lead, Visual } = stage;
  const flip = index % 2 === 1;
  return (
    <li className="cc-reveal relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_88px_minmax(0,1.15fr)] gap-6 lg:gap-0 items-center">
      <div className={`min-w-0 pl-16 lg:pl-0 ${flip ? 'lg:order-3 lg:pl-10' : 'lg:pr-10'}`}>
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--cc-orange)] mb-2">{c.stage} {index + 1}</p>
        <h3 className="cc-display text-2xl md:text-[28px] font-extrabold leading-tight mb-3">{tightEnd(title)}</h3>
        <p className="text-[15.5px] text-[var(--cc-ink-soft)] leading-relaxed mb-5 max-w-md">{lead}</p>
        <dl className="max-w-md divide-y divide-[var(--cc-line)] rounded-2xl border border-[var(--cc-line)] bg-white text-[13px]">
          <div className="flex gap-3 px-4 py-2.5"><dt className="w-20 shrink-0 font-bold text-[var(--cc-navy)]">{c.us}</dt><dd className="text-[var(--cc-ink-soft)]">{step.us}</dd></div>
          <div className="flex gap-3 px-4 py-2.5"><dt className="w-20 shrink-0 font-bold text-[#a3471a]">{c.you}</dt><dd className="text-[var(--cc-ink-soft)]">{step.you}</dd></div>
        </dl>
      </div>
      <div className="absolute left-0 top-0 lg:static lg:order-2 flex justify-center" aria-hidden="true">
        <span className="relative z-10 grid place-items-center w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-[var(--cc-navy)] text-white shadow-[0_0_0_8px_#fff,0_20px_40px_-20px_rgba(11,35,66,0.8)]">
          <Icon className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={1.75} />
          <span className="absolute -top-2 -right-2 grid place-items-center w-6 h-6 rounded-full bg-[var(--cc-orange)] text-[11px] font-extrabold text-[var(--cc-navy)]">{index + 1}</span>
        </span>
      </div>
      <div className={`min-w-0 pl-16 lg:pl-0 ${flip ? 'lg:order-1 lg:pr-10' : 'lg:order-3 lg:pl-10'}`}><Visual /></div>
    </li>
  );
}

export function Steps() {
  const c = useT(COPY);
  return (
    <section id="cum-lucram" className="cc-section relative overflow-hidden" aria-labelledby="cc-steps">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-16">
          <p className="cc-kicker mb-4">{c.kicker}</p>
          <h2 id="cc-steps" className="cc-h2 mb-5">{c.title}</h2>
          <p className="cc-lead">{c.leadA} <strong className="text-[var(--cc-navy)]">CatyAI Commercial Intelligence OS</strong>.</p>
        </div>
        <div className="relative">
          <span className="absolute left-6 lg:left-1/2 lg:-translate-x-[calc(50%-0px)] top-6 bottom-6 w-[3px] rounded-full bg-gradient-to-b from-[var(--cc-navy)] via-[var(--cc-navy-2)] to-[var(--cc-orange)] lg:hidden" aria-hidden="true" />
          <span className="hidden lg:block absolute top-8 bottom-8 w-[3px] rounded-full bg-gradient-to-b from-[var(--cc-navy)] via-[var(--cc-navy-2)] to-[var(--cc-orange)]" style={{ left: 'calc((100% - 88px) * 1 / 2.15 + 44px - 1.5px)' }} aria-hidden="true" />
          <ol className="space-y-20 lg:space-y-24">
            {STAGES.map((stage, i) => <Stage key={i} stage={{ ...stage, ...c.stages[i] }} step={c.steps[i]} index={i} />)}
          </ol>
          <p className="cc-reveal mt-16 flex items-center justify-center gap-2 text-[13px] font-semibold text-[var(--cc-ink-soft)]"><ArrowDown className="w-4 h-4 text-[var(--cc-orange)]" strokeWidth={2} aria-hidden="true" />{c.loop}</p>
        </div>
        <p className="mt-6 text-center text-xs text-[var(--cc-ink-mute)]">{c.note}</p>
      </div>
    </section>
  );
}
