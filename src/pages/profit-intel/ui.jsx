import { FlaskConical } from 'lucide-react';
import { useT } from '../../i18n';

// Primitivele vizuale ale paginii Profit Intelligence.

const COPY = {
  ro: { demo: 'Date demonstrative', unknown: 'Necunoscut' },
  en: { demo: 'Demo data', unknown: 'Unknown' },
};


export function Kicker({ children, dark = false }) {
  return <p className={`text-[13px] font-bold tracking-[0.18em] uppercase mb-4 ${dark ? 'text-[#FF7900]' : 'text-[#C2410C]'}`}>{children}</p>;
}

export function WindowBar({ title, children }) {
  return (
    <div className="flex items-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
      <span className="flex gap-1.5" aria-hidden="true"><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /><span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" /></span>
      <span className="min-w-0 truncate text-[12.5px] font-semibold text-[#4E5A6D]">{title}</span>
      {children && <span className="ml-auto shrink-0">{children}</span>}
    </div>
  );
}

export function DemoBadge({ children }) {
  const c = useT(COPY);
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FFF4EA] px-2.5 py-1 text-[11.5px] font-bold text-[#9A3412] ring-1 ring-[#FED7AA]">
      <FlaskConical className="w-3 h-3" aria-hidden="true" />{children ?? c.demo}
    </span>
  );
}

export function Unknown() {
  const c = useT(COPY);
  return <span className="inline-flex rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11.5px] font-bold tracking-wide uppercase text-[#4E5A6D]">{c.unknown}</span>;
}

const TONES = {
  good: 'bg-[#ECFDF5] text-[#047857] ring-[#A7F3D0]',
  info: 'bg-[#EFF6FF] text-[#1D4ED8] ring-[#BFDBFE]',
  warn: 'bg-[#FFFBEB] text-[#B45309] ring-[#FDE68A]',
  bad: 'bg-[#FEF2F2] text-[#B91C1C] ring-[#FECACA]',
};

export function VerdictPill({ label, tone }) {
  return (
    <span className={`inline-flex flex-col rounded-lg px-2.5 py-1 ring-1 ${TONES[tone]}`}>
      <span className="text-[13px] font-bold leading-tight">{label}</span>
    </span>
  );
}
