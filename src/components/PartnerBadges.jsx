import { partnerBadges } from './partnerBadgeLabels'

export default function PartnerBadges({ locale = 'en', className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Programs and technologies">
      {partnerBadges(locale).map((b) => (
        <li
          key={b}
          className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400"
        >
          {b}
        </li>
      ))}
    </ul>
  )
}
