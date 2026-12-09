import { Check, X, AlertTriangle, ScanLine, ShieldCheck, Crosshair, Coins, Sparkles } from 'lucide-react';
import { useT } from '../../i18n';

// Interfețele celor cinci etape ale procesului, în HTML/SVG. Produsele sunt fotografii originale din catalogul
// GoTrendy.ro (partener); valorile din interfețe sunt demonstrative, iar Command Center e marcat ca concept.

const IMG = (n) => `/brand/img/cases/gt-${n}.webp`;

// Textele interfețelor pe limbă (i18n, 9.12.2026); valorile demonstrative rămân aceleași.
const COPY = {
  ro: {
    audit: {
      title: 'Analiza catalogului', scan: 'Scanare feed', head: ['Produs', 'GTIN', 'Atr.', 'Atribute', 'Cat.', 'Categorie'],
      rows: [['Furla Preziosa 100 ml', 'Descriere scurtă'], ['Ruj CTZN Code Red', 'GTIN: cifră de control greșită'], ['Maserati Traguardo 45 mm', 'Lipsesc material și diametru'], ['Ajmal Gold III 100 ml', 'Categorie Google nesetată']],
    },
    matrix: {
      title: 'Matrice de oportunități', labels: ['Promovează', 'Testează', 'Corectează întâi', 'Oprește din Ads'],
      quadrants: ['Nișă profitabilă', 'Prioritate maximă', 'Consumă buget', 'Cerere, marjă mică'],
      demand: 'Cerere →', contribution: 'Contribuție →', axes: ['Cerere', 'Competitivitate', 'Profitabilitate', 'Stoc'],
    },
    transform: {
      before: 'Înainte', after: 'După', illustrative: 'Ilustrativ', validated: 'Validat', noImage: 'fără imagine', raw: 'parfum ajmal 100ml',
      issues: ['GTIN lipsă', 'Fără atribute', 'Descriere de un rând'],
      alt: 'Apă de parfum Ajmal Gold III Collection, 100 ml, fotografie originală din catalogul GoTrendy.ro',
      name: 'Apă de Parfum Ajmal Gold III Collection, 100 ml, Floral Lemnos', gtin: 'GTIN validat · GS1',
      attrs: [['Concentrație', 'Eau de Parfum'], ['Volum', '100 ml'], ['Familie olfactivă', 'Floral lemnos'], ['Categorie Google', 'Parfumuri']],
    },
    distribution: {
      channels: [['Google Shopping', 'Aprobat în Merchant Center'], ['Trendyol', 'Sincronizat cu GoMag'], ['eMAG', 'Opțiune la cerere'], ['Asistenți AI', 'Feed în pregătire']],
      alt: 'Apă de parfum Furla Preziosa, fotografie originală din catalogul GoTrendy.ro', one: 'o singură fișă, toate canalele',
    },
    command: {
      title: 'Panoul de control', tag: 'Concept · în dezvoltare', kpis: ['Venituri', 'Contribuție', 'Decizii'],
      decisions: [['Cerere în creștere pentru parfumuri florale', 'Promovează'], ['Contribuție negativă după reclame la un ceas', 'Revizuiește'], ['Modificare de preț peste limita aprobată: blocată', 'Aprobare']],
      note: 'Valori demonstrative. Rapoartele lunare și etichetele de produs funcționează azi; interfața unificată e în dezvoltare.',
    },
  },
  en: {
    audit: {
      title: 'Catalog analysis', scan: 'Feed scan', head: ['Product', 'GTIN', 'Attr.', 'Attributes', 'Cat.', 'Category'],
      rows: [['Furla Preziosa 100 ml', 'Short description'], ['CTZN Code Red lipstick', 'GTIN: wrong check digit'], ['Maserati Traguardo 45 mm', 'Material and diameter missing'], ['Ajmal Gold III 100 ml', 'Google category not set']],
    },
    matrix: {
      title: 'Opportunity matrix', labels: ['Promote', 'Test', 'Fix first', 'Pause in Ads'],
      quadrants: ['Profitable niche', 'Top priority', 'Budget drain', 'Demand, low margin'],
      demand: 'Demand →', contribution: 'Contribution →', axes: ['Demand', 'Competitiveness', 'Profitability', 'Stock'],
    },
    transform: {
      before: 'Before', after: 'After', illustrative: 'Illustrative', validated: 'Validated', noImage: 'no image', raw: 'ajmal perfume 100ml',
      issues: ['GTIN missing', 'No attributes', 'One-line description'],
      alt: 'Ajmal Gold III Collection eau de parfum, 100 ml, original photo from the GoTrendy.ro catalog',
      name: 'Ajmal Gold III Collection Eau de Parfum, 100 ml, Woody Floral', gtin: 'GTIN validated · GS1',
      attrs: [['Concentration', 'Eau de Parfum'], ['Volume', '100 ml'], ['Fragrance family', 'Woody floral'], ['Google category', 'Fragrances']],
    },
    distribution: {
      channels: [['Google Shopping', 'Approved in Merchant Center'], ['Trendyol', 'Synced with GoMag'], ['eMAG', 'Option on request'], ['AI assistants', 'Feed in preparation']],
      alt: 'Furla Preziosa eau de parfum, original photo from the GoTrendy.ro catalog', one: 'one record, every channel',
    },
    command: {
      title: 'Control panel', tag: 'Concept · in development', kpis: ['Revenue', 'Contribution', 'Decisions'],
      decisions: [['Growing demand for floral fragrances', 'Promote'], ['Negative contribution after ads on a watch', 'Review'], ['Price change above the approved limit: blocked', 'Approval']],
      note: 'Demo values. Monthly reports and product labels work today; the unified interface is in development.',
    },
  },
};

export function Frame({ title, tag, children, dark = false }) {
  return (
    <div className={`rounded-[20px] overflow-hidden border ${dark ? 'bg-[var(--cc-navy)] border-white/10 text-white' : 'bg-white border-[var(--cc-line)]'} shadow-[0_40px_80px_-50px_rgba(11,35,66,0.55)]`}>
      <div className={`flex items-center gap-2 px-4 py-2.5 border-b ${dark ? 'border-white/10 bg-white/[0.04]' : 'border-[var(--cc-line)] bg-[#f8f5f0]'}`}>
        <span className="flex gap-1" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={`w-2 h-2 rounded-full ${dark ? 'bg-white/20' : 'bg-[#e2d8ca]'}`} />)}</span>
        <span className={`ml-2 text-[11.5px] font-semibold ${dark ? 'text-white/70' : 'text-[var(--cc-ink-soft)]'}`}>{title}</span>
        {tag && <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] ${dark ? 'bg-white/10 text-white/70' : 'bg-[var(--cc-cream)] text-[var(--cc-ink-mute)]'}`}>{tag}</span>}
      </div>
      <div className="p-4 md:p-5">{children}</div>
    </div>
  );
}

function Status({ s }) {
  if (s === 'ok') return <span className="inline-grid place-items-center w-5 h-5 rounded-full bg-[var(--cc-ok-soft)]"><Check className="w-3 h-3 text-[var(--cc-ok)]" strokeWidth={2.5} /></span>;
  if (s === 'warn') return <span className="inline-grid place-items-center w-5 h-5 rounded-full bg-[var(--cc-plan-soft)]"><AlertTriangle className="w-3 h-3 text-[var(--cc-plan)]" strokeWidth={2.25} /></span>;
  return <span className="inline-grid place-items-center w-5 h-5 rounded-full bg-[#fde4d8]"><X className="w-3 h-3 text-[#b4441a]" strokeWidth={2.5} /></span>;
}

/* 1. Audit: tabel de analiză cu atributele fiecărui produs. */
const AUDIT_ROWS = [
  ['furla', 'ok', 'warn', 'ok'],
  ['ruj', 'bad', 'ok', 'ok'],
  ['ceas', 'ok', 'bad', 'warn'],
  ['ajmal', 'ok', 'ok', 'bad'],
];

export function AuditVisual() {
  const t = useT(COPY).audit;
  const rows = AUDIT_ROWS.map(([img, g, a, c], i) => [img, t.rows[i][0], g, a, c, t.rows[i][1]]);
  return (
    <Frame title={t.title} tag="Demo">
      <div className="flex items-center gap-3 mb-4">
        <span className="grid place-items-center w-9 h-9 rounded-xl bg-[var(--cc-navy)] text-white" aria-hidden="true"><ScanLine className="w-4 h-4" strokeWidth={1.75} /></span>
        <div className="flex-1">
          <div className="flex justify-between text-[11.5px] font-semibold mb-1"><span>{t.scan}</span><span className="tabular-nums">100%</span></div>
          <div className="h-1.5 rounded-full bg-[var(--cc-cream-2)] overflow-hidden"><div className="cc-bar h-full w-full rounded-full bg-[var(--cc-navy)]" /></div>
        </div>
      </div>
      <table className="w-full table-fixed text-[11.5px]">
        <thead><tr className="text-left text-[10px] uppercase tracking-[0.08em] text-[var(--cc-ink-mute)]"><th className="pb-2 font-bold">{t.head[0]}</th><th className="pb-2 font-bold text-center w-10 sm:w-16">{t.head[1]}</th><th className="pb-2 font-bold text-center w-10 sm:w-16"><span className="sm:hidden">{t.head[2]}</span><span className="hidden sm:inline">{t.head[3]}</span></th><th className="pb-2 font-bold text-center w-10 sm:w-16"><span className="sm:hidden">{t.head[4]}</span><span className="hidden sm:inline">{t.head[5]}</span></th></tr></thead>
        <tbody>
          {rows.map(([img, name, g, a, c, issue]) => (
            <tr key={name} className="border-t border-[var(--cc-line)]">
              <td className="py-2 pr-2">
                <div className="flex items-center gap-2.5">
                  <img src={IMG(img)} alt="" width="600" height="600" loading="lazy" className="w-9 h-9 rounded-lg object-contain bg-white border border-[var(--cc-line)]" />
                  <div className="min-w-0"><p className="font-semibold truncate">{name}</p><p className="text-[10.5px] text-[#b4441a] truncate">{issue}</p></div>
                </div>
              </td>
              <td className="text-center"><Status s={g} /></td><td className="text-center"><Status s={a} /></td><td className="text-center"><Status s={c} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

/* 2. Matrice de oportunități: cerere × contribuție, cu produsele plasate pe cadrane. */
const MATRIX_DOTS = [
  { img: 'furla', x: 78, y: 22 },
  { img: 'ceas', x: 30, y: 28 },
  { img: 'ruj', x: 70, y: 70 },
  { img: 'ajmal', x: 22, y: 76 },
];

export function MatrixVisual() {
  const t = useT(COPY).matrix;
  const dots = MATRIX_DOTS.map((d, i) => ({ ...d, label: t.labels[i] }));
  return (
    <Frame title={t.title} tag="Demo">
      <div className="relative aspect-[5/4] rounded-xl bg-[#fbf9f5] border border-[var(--cc-line)] overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2" aria-hidden="true">
          <div className="border-r border-b border-dashed border-[var(--cc-line)] p-2 text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--cc-ink-mute)]">{t.quadrants[0]}</div>
          <div className="border-b border-dashed border-[var(--cc-line)] p-2 text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--cc-ok)] text-right bg-[var(--cc-ok-soft)]/40">{t.quadrants[1]}</div>
          <div className="border-r border-dashed border-[var(--cc-line)] p-2 text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.08em] text-[#b4441a] self-end">{t.quadrants[2]}</div>
          <div className="p-2 text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--cc-plan)] text-right self-end">{t.quadrants[3]}</div>
        </div>
        {dots.map((d) => (
          <div key={d.img} className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${d.x}%`, top: `${d.y}%` }}>
            <img src={IMG(d.img)} alt="" width="600" height="600" loading="lazy" className="w-11 h-11 rounded-full object-contain bg-white ring-2 ring-white shadow-[0_8px_20px_-8px_rgba(11,35,66,0.6)]" />
            <span className="mt-1 rounded-full bg-[var(--cc-navy)] px-2 py-0.5 text-[9.5px] font-bold text-white whitespace-nowrap">{d.label}</span>
          </div>
        ))}
        <span className="absolute left-1/2 bottom-1 -translate-x-1/2 text-[10px] font-semibold text-[var(--cc-ink-mute)]">{t.demand}</span>
        <span className="absolute left-1 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[10px] font-semibold text-[var(--cc-ink-mute)]">{t.contribution}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[10.5px]">
        {t.axes.map((k) => <span key={k} className="rounded-lg bg-[var(--cc-cream)] py-1.5 font-semibold text-[var(--cc-ink-soft)]">{k}</span>)}
      </div>
    </Frame>
  );
}

/* 3. Transformarea unei fișe: același produs real, înainte și după. */
export function TransformVisual() {
  const t = useT(COPY).transform;
  const attrs = t.attrs;
  return (
    <div className="grid sm:grid-cols-[0.8fr_1.2fr] gap-3 items-stretch">
      <Frame title={t.before} tag={t.illustrative}>
        <div className="aspect-[3/1] sm:aspect-square rounded-xl bg-[#f1ede7] grid place-items-center text-[11px] font-semibold text-[var(--cc-ink-mute)]">{t.noImage}</div>
        <p className="mt-3 text-[13px] font-semibold">{t.raw}</p>
        <ul className="mt-2 space-y-1.5 text-[11.5px]">
          <li className="flex items-center gap-2"><Status s="bad" />{t.issues[0]}</li>
          <li className="flex items-center gap-2"><Status s="bad" />{t.issues[1]}</li>
          <li className="flex items-center gap-2"><Status s="warn" />{t.issues[2]}</li>
        </ul>
      </Frame>
      <Frame title={t.after} tag={t.validated}>
        <div className="flex gap-3">
          <img src={IMG('ajmal')} alt={t.alt} width="600" height="600" loading="lazy" className="w-24 h-24 rounded-xl object-contain bg-white border border-[var(--cc-line)] shrink-0" />
          <div className="min-w-0">
            <p className="text-[13.5px] font-bold leading-snug">{t.name}</p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-[var(--cc-ok-soft)] px-2 py-0.5 text-[10.5px] font-bold text-[var(--cc-ok)]"><ShieldCheck className="w-3 h-3" strokeWidth={2} aria-hidden="true" />{t.gtin}</p>
          </div>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-2">
          {attrs.map(([k, v]) => <div key={k} className="rounded-lg bg-[var(--cc-cream)] px-2.5 py-1.5"><dt className="text-[10px] text-[var(--cc-ink-mute)]">{k}</dt><dd className="text-[12px] font-semibold">{v}</dd></div>)}
        </dl>
      </Frame>
    </div>
  );
}

/* 4. Distribuție: produsul central legat de canale; starea e marcată onest. */
const DISTRIBUTION = [
  { tone: 'ok', pos: 'left-0 top-0' },
  { tone: 'ok', pos: 'right-0 top-0' },
  { tone: 'plan', pos: 'left-0 bottom-0' },
  { tone: 'plan', pos: 'right-0 bottom-0' },
];

export function DistributionVisual() {
  const t = useT(COPY).distribution;
  const channels = DISTRIBUTION.map((c, i) => ({ ...c, name: t.channels[i][0], state: t.channels[i][1] }));
  const chip = { ok: 'bg-[var(--cc-ok-soft)] text-[var(--cc-ok)]', plan: 'bg-[var(--cc-plan-soft)] text-[var(--cc-plan)]' };
  return (
    <div className="relative h-[420px] rounded-[20px] bg-[#fbf9f5] border border-[var(--cc-line)] p-4 overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[[24, 14], [76, 14], [24, 86], [76, 86]].map(([x, y]) => (
          <line key={`${x}-${y}`} x1="50" y1="50" x2={x} y2={y} stroke="#f26a0f" strokeWidth="0.5" strokeDasharray="1.6 1.4" className="cc-flow-line" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {channels.map((c) => (
        <div key={c.name} className={`absolute ${c.pos} m-3 w-[38%] max-w-[170px] rounded-xl bg-white border border-[var(--cc-line)] p-3 shadow-[0_14px_30px_-22px_rgba(11,35,66,0.6)]`}>
          <p className="text-[12.5px] font-extrabold">{c.name}</p>
          <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${chip[c.tone]}`}>{c.state}</span>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[124px] rounded-2xl bg-white border-2 border-[var(--cc-navy)] p-2.5 shadow-[0_24px_50px_-26px_rgba(11,35,66,0.8)]">
        <img src={IMG('furla')} alt={t.alt} width="600" height="600" loading="lazy" className="w-full aspect-square rounded-lg object-contain bg-white" />
        <p className="mt-1.5 text-[11px] font-bold leading-tight">Furla Preziosa, 100 ml</p>
        <p className="text-[10px] text-[var(--cc-ink-mute)]">{t.one}</p>
      </div>
    </div>
  );
}

/* 5. Optimizare continuă: panoul de control, concept. */
const COMMAND = [
  { engine: 'Buyer Intelligence', icon: Crosshair },
  { engine: 'Profit Intelligence', icon: Coins },
  { engine: 'GUARD', icon: ShieldCheck },
];

export function CommandVisual() {
  const t = useT(COPY).command;
  const decisions = COMMAND.map((d, i) => ({ ...d, text: t.decisions[i][0], action: t.decisions[i][1] }));
  return (
    <Frame title={t.title} tag={t.tag} dark>
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {[[t.kpis[0], '↑ 12%'], [t.kpis[1], '↑ 4%'], [t.kpis[2], '3']].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5"><p className="text-[10px] text-white/55">{k}</p><p className="cc-display text-[17px] font-extrabold">{v}</p></div>
        ))}
      </div>
      <svg viewBox="0 0 300 70" className="w-full h-16 mb-3" aria-hidden="true">
        <defs><linearGradient id="cc-cmd-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f26a0f" stopOpacity="0.35" /><stop offset="1" stopColor="#f26a0f" stopOpacity="0" /></linearGradient></defs>
        <path d="M0,55 L30,50 L60,52 L90,40 L120,43 L150,32 L180,35 L210,25 L240,27 L270,16 L300,12 L300,70 L0,70 Z" fill="url(#cc-cmd-g)" />
        <polyline points="0,55 30,50 60,52 90,40 120,43 150,32 180,35 210,25 240,27 270,16 300,12" fill="none" stroke="#f26a0f" strokeWidth="2.5" />
        <polyline points="0,62 30,60 60,61 90,56 120,58 150,52 180,55 210,49 240,51 270,46 300,44" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" />
      </svg>
      <ul className="space-y-2">
        {decisions.map((d) => (
          <li key={d.engine} className="flex items-center gap-2.5 rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2">
            <d.icon className="w-4 h-4 text-[var(--cc-orange)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <div className="min-w-0 flex-1"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-white/50">{d.engine}</p><p className="text-[11.5px] truncate">{d.text}</p></div>
            <span className="rounded-full bg-[var(--cc-orange)] px-2 py-0.5 text-[10px] font-bold text-[var(--cc-navy)] whitespace-nowrap">{d.action}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-1.5 text-[10.5px] text-white/50"><Sparkles className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />{t.note}</p>
    </Frame>
  );
}
