import { Truck, PackageCheck, AlertTriangle, Sparkles, Search, ExternalLink, Store, MessageSquareText } from 'lucide-react';
import { PROBLEM } from './content';
import { DemoBadge, ChannelMark, IconTile } from './ui';
import { DEMO_PRODUCT as P } from './demo';

// Secțiunea „Același produs, trei versiuni diferite”: trei carduri comerciale construite în HTML/CSS,
// cu același produs demonstrativ. Diferențele față de site sunt marcate sub fiecare card.

function Issue({ children }) {
  return (
    <p className="mt-4 flex items-start gap-2 rounded-xl bg-[var(--cc-orange-soft)] px-3 py-2.5 text-[13px] font-semibold text-[#8a3b12]">
      <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />{children}
    </p>
  );
}

function CardShell({ icon, channel, label, children, issue }) {
  return (
    <article className="cc-reveal flex flex-col">
      <div className="flex items-center gap-3 mb-3">
        <IconTile icon={icon} tone="cream" size="sm" />
        <div>
          <ChannelMark id={channel} className="text-[var(--cc-navy)]" />
          <p className="text-[12px] text-[var(--cc-ink-mute)]">{label}</p>
        </div>
      </div>
      <div className="cc-card flex-1 overflow-hidden shadow-[0_24px_50px_-40px_rgba(11,35,66,0.55)]">{children}</div>
      <Issue>{issue}</Issue>
    </article>
  );
}

function ShoppingCard() {
  return (
    <CardShell icon={Search} channel="google" label="Rezultat de cumpărături" issue="Preț diferit față de site (269 vs 249 lei); cod GTIN lipsă.">
      <div className="px-4 pt-3 pb-2 border-b border-[var(--cc-line)] flex items-center gap-2 text-[13px] text-[var(--cc-ink-soft)]">
        <Search className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" /> parfum ambră 100 ml
      </div>
      <div className="p-4">
        <img src={P.photo} alt={`${P.title}, fotografie de produs`} width="600" height="600" loading="lazy" className="w-full aspect-square object-cover rounded-xl bg-[var(--cc-cream)]" />
        <p className="mt-3 text-[15px] leading-snug text-[#1a0dab] font-medium">{P.title}</p>
        <p className="mt-1 text-lg font-extrabold">269,00 lei</p>
        <p className="text-[13px] text-[var(--cc-ink-soft)]">{P.merchant}</p>
        <p className="mt-1 text-[13px] text-[var(--cc-ok)] font-semibold">În stoc</p>
      </div>
    </CardShell>
  );
}

function MarketplaceCard() {
  const attrs = [['Volum', '100 ml'], ['Concentrație', 'Eau de Parfum'], ['Gen', 'Unisex']];
  return (
    <CardShell icon={Store} channel="emag" label="Pagină de produs pe marketplace" issue="Stocul afișat e cel de ieri: 12 bucăți, în magazin mai sunt 3.">
      <div className="p-4">
        <div className="flex gap-4">
          <img src={P.photoSmall} alt="" width="300" height="300" loading="lazy" className="w-28 h-28 object-cover rounded-xl bg-[var(--cc-cream)] shrink-0" />
          <div>
            <p className="text-[12px] font-bold text-[var(--cc-ink-mute)] uppercase tracking-wide">{P.brand}</p>
            <p className="text-[15px] font-semibold leading-snug">{P.title}</p>
            <p className="mt-2 text-xl font-extrabold">249<sup className="text-xs">00</sup> lei</p>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2">
          {attrs.map(([k, v]) => (
            <div key={k} className="rounded-lg bg-[var(--cc-cream)] px-2.5 py-2">
              <dt className="text-[11px] text-[var(--cc-ink-mute)]">{k}</dt>
              <dd className="text-[13px] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-4 space-y-2 text-[13px]">
          <li className="flex items-center gap-2"><PackageCheck className="w-4 h-4 text-[var(--cc-ok)]" strokeWidth={1.75} aria-hidden="true" />În stoc: 12 bucăți</li>
          <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-[var(--cc-navy-2)]" strokeWidth={1.75} aria-hidden="true" />Livrare estimată: mâine</li>
          <li className="flex items-center gap-2 text-[var(--cc-ink-soft)]"><Store className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />Vândut de {P.merchant}</li>
        </ul>
      </div>
    </CardShell>
  );
}

function AiCard() {
  return (
    <CardShell icon={MessageSquareText} channel="chatgpt" label="Recomandare într-o conversație" issue="Descrierea nu spune concentrația și notele; asistentul nu le poate confirma.">
      <div className="p-4 space-y-3">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[var(--cc-navy)] px-3.5 py-2.5 text-[14px] text-white">Caut un parfum cald, de seară, sub 300 de lei.</p>
        <div className="max-w-[95%] rounded-2xl rounded-bl-md bg-[var(--cc-cream)] px-3.5 py-3 text-[14px] leading-relaxed">
          <p className="flex items-center gap-1.5 font-semibold mb-1"><Sparkles className="w-4 h-4 text-[var(--cc-orange)]" strokeWidth={1.75} aria-hidden="true" />O variantă potrivită:</p>
          <p className="text-[var(--cc-ink-soft)]">Note de ambră, potrivit pentru seară. Prețul găsit: 249 lei.</p>
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-white p-2.5 border border-[var(--cc-line)]">
            <img src={P.photoSmall} alt="" width="300" height="300" loading="lazy" className="w-14 h-14 rounded-lg object-cover" />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">{P.brand} {P.model}, 100 ml</p>
              <p className="text-[13px] font-extrabold">249 lei</p>
              <p className="text-[12px] text-[var(--cc-navy-2)] inline-flex items-center gap-1">{P.merchant} <ExternalLink className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" /></p>
            </div>
          </div>
        </div>
      </div>
    </CardShell>
  );
}

export function Problem() {
  return (
    <section className="cc-section cc-cream" aria-labelledby="cc-problem">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-12">
          <p className="cc-kicker mb-4">{PROBLEM.kicker}</p>
          <h2 id="cc-problem" className="cc-h2 mb-5">{PROBLEM.title}</h2>
          <p className="cc-lead">{PROBLEM.body}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <ShoppingCard />
          <MarketplaceCard />
          <AiCard />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <DemoBadge />
          <p className="text-xs text-[var(--cc-ink-mute)]">Produs, magazin și prețuri fictive. Cardurile reproduc tipul de afișare din fiecare canal, nu capturi reale; numele platformelor sunt folosite doar ca referință.</p>
        </div>
      </div>
    </section>
  );
}
