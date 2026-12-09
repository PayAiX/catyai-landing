// Primitivele vizuale ale Command Center (fundal Navy, text alb, accente semantice).
import { TONE } from './ccTone';


export function Pill({ tone, children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12.5px] font-semibold ${TONE[tone].pill}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${TONE[tone].dot}`} aria-hidden="true" />{children}
    </span>
  );
}

export function Metric({ label, value, tone, sub }) {
  return (
    <div className="min-w-0">
      <p className="text-[12.5px] font-medium text-white/55">{label}</p>
      <p className={`mt-1 cc-display text-[26px] md:text-[30px] font-extrabold tracking-tight leading-none tabular-nums ${tone ? TONE[tone].text : 'text-white'}`}>{value}</p>
      {sub && <p className="mt-1.5 text-[12.5px] text-white/50">{sub}</p>}
    </div>
  );
}

export function Panel({ title, children, className = '' }) {
  return (
    <div className={`rounded-2xl bg-white/[0.04] ring-1 ring-white/10 p-5 ${className}`}>
      {title && <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/60 mb-4">{title}</p>}
      {children}
    </div>
  );
}

export function ProductPhoto({ p, className = 'w-14 h-14', sizes = '96px' }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-xl bg-white ${className}`}>
      <img src={p.img} srcSet={p.srcSet} sizes={sizes} alt="" width="640" height="640" loading="lazy" className="w-[86%] h-[86%] object-contain" />
    </span>
  );
}
