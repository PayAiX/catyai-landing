import { ExternalLink } from 'lucide-react';

// „Cine livrează serviciul” (echipa, fără fotografii). Secțiunea CatyAI Shop e în MarketplaceShowcase.jsx.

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
