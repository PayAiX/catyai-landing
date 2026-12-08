import { ArrowUpRight, Scale, Bot, Store, ScanSearch, ExternalLink } from 'lucide-react';
import { IconTile } from './ui';

// „CatyAI Shop” (Agentic Marketplace, shop.catyai.io) și „Cine livrează serviciul” (echipa, fără fotografii).
// Cifrele marketplace-ului sunt cele afișate public pe shop.catyai.io la data din notă.

const SHOP_STATS = [
  { value: '3.835.599', label: 'produse comparate' },
  { value: '181', label: 'magazine' },
];

const SHOP_POINTS = [
  { icon: Scale, title: 'Comparație de preț', text: 'Același produs, la magazinele care îl vând, cu prețul și stocul din feed.' },
  { icon: Bot, title: 'Citibil de asistenții AI', text: 'Pagini de produs cu date structurate, ușor de citit pentru ChatGPT, Claude sau Perplexity.' },
  { icon: Store, title: 'Cumpărarea rămâne la magazin', text: 'Butonul duce direct pe site-ul comerciantului; noi nu intermediem plata.' },
];

export function Shop() {
  return (
    <section id="shop" className="cc-section" aria-labelledby="cc-shop">
      <div className="cc-wrap">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">CatyAI Shop · Agentic Marketplace</p>
            <h2 id="cc-shop" className="cc-h2 mb-5">Marketplace-ul nostru, construit pentru căutările făcute de AI.</h2>
            <p className="cc-lead mb-8">shop.catyai.io compară prețuri la milioane de produse și le prezintă într-o formă pe care asistenții AI o pot citi corect. Produsele clienților noștri pot apărea și aici, pe lângă Google Shopping și marketplace-uri.</p>
            <ul className="space-y-4 mb-8">
              {SHOP_POINTS.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <IconTile icon={p.icon} tone="cream" size="sm" />
                  <div><p className="font-bold text-[15px]">{p.title}</p><p className="text-[14px] text-[var(--cc-ink-soft)] leading-relaxed">{p.text}</p></div>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href="https://shop.catyai.io/" className="cc-btn cc-btn-primary" target="_blank" rel="noopener">Vezi CatyAI Shop <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
              <a href="https://shop.catyai.io/audit/" className="cc-btn cc-btn-ghost" target="_blank" rel="noopener">Audit automat gratuit</a>
            </div>
          </div>

          <div className="cc-reveal rounded-[24px] bg-[var(--cc-navy)] text-white p-7 md:p-9 shadow-[0_50px_90px_-60px_rgba(11,35,66,0.9)]">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-white/60 mb-6">shop.catyai.io, în cifre</p>
            <dl className="grid sm:grid-cols-[1.5fr_1fr] gap-6 mb-8">
              {SHOP_STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd><span className="cc-display block text-4xl font-extrabold tracking-tight text-[var(--cc-orange)]">{s.value}</span><span className="text-white/75 text-[14px]">{s.label}</span></dd>
                </div>
              ))}
            </dl>
            <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-5">
              <p className="flex items-center gap-2 font-bold mb-1.5"><ScanSearch className="w-4 h-4 text-[var(--cc-orange)]" strokeWidth={1.75} aria-hidden="true" />Auditul automat al magazinului</p>
              <p className="text-[14px] text-white/75 leading-relaxed">Introduci adresa magazinului și vezi cum arată produsele pentru Google Shopping și pentru asistenții AI, înainte de orice discuție.</p>
              <a href="https://shop.catyai.io/audit/" target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-bold text-white hover:underline underline-offset-4">Pornește auditul <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" /></a>
            </div>
            <p className="mt-5 text-xs text-white/50">Sursa: cifrele afișate pe shop.catyai.io la 8 decembrie 2026.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Fără fotografii, la cererea ownerului; inițiale în loc de portret.
const TEAM = [
  {
    name: 'Adrian Vitan Lopes',
    initials: 'AV',
    role: 'Fondator PayAi-X · arhitectul platformei CatyAI',
    text: 'Construiește tehnologia din spatele serviciului: preluarea catalogului, feedurile pentru Google și asistenții AI, integrările cu eMAG și Trendyol și sistemul de decizie comercială.',
    linkedin: 'https://www.linkedin.com/in/adrian-vitan-lopes-35525a13',
  },
  {
    name: 'Andrei Nelepcu',
    initials: 'AN',
    role: 'PeakScale · strategie comercială și reclame Meta',
    text: 'Coordonează poziționarea și prezentarea serviciului CatyAI Commerce și livrează, prin PeakScale, campaniile Meta (Facebook și Instagram), contractate separat.',
    linkedin: 'https://www.linkedin.com/in/andrei-nelepcu-40622924a/',
  },
];

export function Team() {
  return (
    <section id="echipa" className="cc-section cc-cream" aria-labelledby="cc-team">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-10">
          <p className="cc-kicker mb-4">Echipa</p>
          <h2 id="cc-team" className="cc-h2 mb-5">Cine livrează serviciul.</h2>
          <p className="cc-lead">Oameni cu nume și responsabilități clare, susținuți de tehnologia CatyAI.</p>
        </div>
        <ul className="grid md:grid-cols-2 gap-5">
          {TEAM.map((m) => (
            <li key={m.name} className="cc-reveal cc-card p-7 flex gap-5">
              <span className="w-16 h-16 shrink-0 rounded-2xl bg-[var(--cc-navy)] text-white grid place-items-center cc-display text-xl font-extrabold" aria-hidden="true">{m.initials}</span>
              <div>
                <h3 className="text-xl font-extrabold">{m.name}</h3>
                <p className="text-[13px] font-bold text-[#a3471a] mt-0.5 mb-3">{m.role}</p>
                <p className="text-[14.5px] text-[var(--cc-ink-soft)] leading-relaxed">{m.text}</p>
                <a href={m.linkedin} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold hover:underline underline-offset-4">Profil LinkedIn <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" /></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
