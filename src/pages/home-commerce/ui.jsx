import { CHANNELS } from './demo';
import { useT } from '../../i18n';

const DEMO_LABEL = { ro: 'Exemplu demonstrativ', en: 'Demo example' };

// Primitive vizuale comune: fotografii responsive (WebP + srcset), plăcuțe de iconițe,
// etichete „Exemplu demonstrativ” / „Concept” și marcajul canalelor externe.

const PHOTO_SIZES = '(min-width: 1024px) 50vw, 100vw';

/* Fotografie WebP cu două lățimi (640/1024) și dimensiuni explicite contra layout shift. */
export function Photo({ name, alt, priority = false, className = '', sizes = PHOTO_SIZES, width = 1024, height = 1024 }) {
  return (
    <img
      src={`/brand/img/${name}-1024.webp`}
      srcSet={`/brand/img/${name}-640.webp 640w, /brand/img/${name}-1024.webp 1024w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  );
}

/* Iconiță Lucide într-o plăcuță; un singur sistem: stroke 1.75, 20px, aceleași culori. */
export function IconTile({ icon, tone = 'navy', size = 'md' }) {
  const Icon = icon;
  const tones = {
    navy: 'bg-[var(--cc-navy)] text-white',
    orange: 'bg-[var(--cc-orange-soft)] text-[#a3471a]',
    cream: 'bg-[var(--cc-cream)] text-[var(--cc-navy)]',
    ok: 'bg-[var(--cc-ok-soft)] text-[var(--cc-ok)]',
  };
  const box = size === 'sm' ? 'w-9 h-9 rounded-xl' : 'w-11 h-11 rounded-2xl';
  return (
    <span className={`inline-grid place-items-center shrink-0 ${box} ${tones[tone]}`} aria-hidden="true">
      <Icon className={size === 'sm' ? 'w-[18px] h-[18px]' : 'w-5 h-5'} strokeWidth={1.75} />
    </span>
  );
}

export function DemoBadge({ children }) {
  const label = useT(DEMO_LABEL);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--cc-ink-mute)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--cc-ink-mute)]">
      {children ?? label}
    </span>
  );
}

export function ChannelMark({ id, className = '' }) {
  const ch = CHANNELS[id];
  return <span className={`inline-flex items-center font-bold text-[13px] tracking-tight ${className}`}>{ch?.name ?? id}</span>;
}
