import { Plus } from 'lucide-react';

// Diagrame și blocuri comune pentru paginile Commercial Intelligence OS / Profit Intelligence.
// Diagramele sunt concepte ilustrative, nu capturi din producție.

const CIRCUIT_STEPS = [
  'Date de produs și comenzi',
  'Economie și semnale de cerere',
  'Decizie argumentată',
  'Protecție și autorizare',
  'Rezultat măsurat',
];

/* Circuitul comercial: cinci etape pe un cerc, rezultatul alimentează următoarea evaluare. */
export function CommercialCircuit({ steps = CIRCUIT_STEPS }) {
  const r = 150;
  const cx = 200;
  const cy = 190;
  const points = steps.map((_, i) => {
    const a = (-90 + (360 / steps.length) * i) * (Math.PI / 180);
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <figure className="cc-reveal">
      <svg viewBox="0 0 400 380" className="w-full max-w-[460px] mx-auto" role="img" aria-labelledby="cc-circuit-title">
        <title id="cc-circuit-title">Circuitul comercial CatyAI: {steps.join(', ')}, apoi din nou de la început.</title>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e6ded1" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={r} fill="none" className="cc-flow-line" />
        <circle cx={cx} cy={cy} r="58" fill="#0b2342" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif">CatyAI</text>
        <text x={cx} y={cy + 16} textAnchor="middle" fill="#f26a0f" fontSize="10" fontWeight="700" letterSpacing="1.5">OS</text>
        {points.map((p, i) => (
          <g key={steps[i]}>
            <circle cx={p.x} cy={p.y} r="20" fill="#fff" stroke="#f26a0f" strokeWidth="2.5" />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#0b2342" fontSize="14" fontWeight="800">{i + 1}</text>
          </g>
        ))}
      </svg>
      <ol className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-[15px] text-[var(--cc-ink-soft)]">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-3"><span className="font-extrabold text-[var(--cc-orange)]">{i + 1}</span>{s}</li>
        ))}
      </ol>
    </figure>
  );
}

// Exemplul ilustrativ din „CATYAI-PROFIT-INTELLIGENCE.md”, secțiunea 02 — nu sunt date de client.
const WATERFALL = [
  { label: 'Venituri', value: 100000, kind: 'total' },
  { label: 'Costul produselor și costuri variabile', value: -65000, kind: 'minus' },
  { label: 'Contribuție înainte de Ads', value: 35000, kind: 'subtotal' },
  { label: 'Publicitate', value: -15000, kind: 'minus' },
  { label: 'Contribuție după Ads', value: 20000, kind: 'subtotal' },
];

// Poziția fiecărei bare, calculată o singură dată (fără mutații în timpul randării).
const WATERFALL_BARS = WATERFALL.reduce((acc, b) => {
  const level = acc.length ? acc[acc.length - 1].level : 0;
  if (b.kind === 'minus') return [...acc, { ...b, from: level + b.value, to: level, level: level + b.value }];
  return [...acc, { ...b, from: 0, to: b.value, level: b.value }];
}, []);

const fmt = (n) => `${Math.abs(n).toLocaleString('ro-RO')} lei`;

/* Cascada de contribuție: de la venituri la ce rămâne după costuri variabile și publicitate. */
export function ProfitWaterfall() {
  const max = 100000;
  return (
    <figure className="cc-reveal cc-card p-6 md:p-8">
      <div className="space-y-4">
        {WATERFALL_BARS.map((b) => {
          const left = (b.from / max) * 100;
          const width = ((b.to - b.from) / max) * 100;
          const color = b.kind === 'minus' ? 'bg-[var(--cc-orange)]' : b.kind === 'total' ? 'bg-[var(--cc-navy)]' : 'bg-[var(--cc-navy-2)]';
          return (
            <div key={b.label} className="grid grid-cols-[1fr_auto] md:grid-cols-[200px_1fr_110px] gap-x-4 gap-y-1.5 items-center">
              <p className="text-sm font-semibold">{b.label}</p>
              <p className={`text-sm font-bold text-right md:order-3 ${b.kind === 'minus' ? 'text-[#a3471a]' : ''}`}>{b.kind === 'minus' ? '−' : ''}{fmt(b.value)}</p>
              <div className="col-span-2 md:col-span-1 md:order-2 relative h-8 rounded-lg bg-[var(--cc-cream)]">
                <div className={`absolute inset-y-0 rounded-lg ${color}`} style={{ left: `${left}%`, width: `${width}%` }} />
              </div>
            </div>
          );
        })}
      </div>
      <figcaption className="mt-6 text-xs text-[var(--cc-ink-mute)]">
        Exemplu ilustrativ, nu date ale unui client. Înainte de costuri fixe. ROAS 6,67× dacă toate comenzile sunt atribuite publicității; raportul contribuției înainte de Ads la costul Ads este 2,33×.
      </figcaption>
    </figure>
  );
}

/* Listă de întrebări frecvente cu <details> nativ. */
export function FaqList({ items }) {
  return (
    <div className="cc-reveal cc-faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}<Plus className="cc-plus w-5 h-5" aria-hidden="true" /></summary>
          <p className="pb-6 -mt-1 text-[var(--cc-ink-soft)] leading-relaxed max-w-2xl">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* Eticheta „În dezvoltare” folosită pe paginile platformei. */
export function DevTag({ children = 'În dezvoltare' }) {
  return <span className="cc-tag cc-tag-plan"><span className="cc-tag-dot" />{children}</span>;
}
