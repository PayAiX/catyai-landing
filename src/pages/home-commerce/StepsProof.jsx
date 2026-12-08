import { ClipboardList, ListOrdered, Wrench, Radio, BarChart3, Check, X, ArrowRight } from 'lucide-react';
import { STEPS, PROOF } from './content';
import { Photo, IconTile } from './ui';
import { DEMO_PRODUCT as P } from './demo';

// „Cinci pași” — fiecare etapă cu o fotografie diferită + o micro-interfață HTML;
// „Dovezi” — carduri KPI cu sursă, indicatori de progres și un exemplu înainte/după (demonstrativ).

const STEP_VISUAL = [
  { icon: ClipboardList, photo: 'profit-birou', alt: 'Antreprenor care verifică documente și costuri la birou', ui: ['Feed citit: 1.402 produse', '214 probleme găsite', 'Raport de audit trimis'] },
  { icon: ListOrdered, photo: 'os-echipa', overlayTop: true, alt: 'Echipă care analizează la masă fotografii de produs și grafice', ui: ['1. Coduri de bare lipsă', '2. Prețuri nesincronizate', '3. Descrieri incomplete'] },
  { icon: Wrench, photo: 'problema', alt: 'Cutie de produs cu etichetă goală, ținută în mână într-un depozit', ui: ['Titluri rescrise', 'GTIN validate', 'Atribute completate'] },
  { icon: Radio, photo: 'command-center', alt: 'Specialistă care își notează pașii de lucru, lângă fereastră', ui: ['Google Shopping: activ', 'eMAG: activ', 'Asistenți AI: feed publicat'] },
  { icon: BarChart3, photo: 'proces', alt: 'Doi specialiști analizează împreună fișe de produs tipărite', ui: ['Raport lunar', 'Ce s-a corectat', 'Ce urmează'] },
];

export function Steps() {
  return (
    <section id="cum-lucram" className="cc-section" aria-labelledby="cc-steps">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-12">
          <p className="cc-kicker mb-4">Cum lucrăm</p>
          <h2 id="cc-steps" className="cc-h2 mb-4">Cinci pași. La fiecare știi ce aprobi.</h2>
          <p className="cc-lead">Noi facem munca; tu aprobi fiecare trecere la pasul următor.</p>
        </div>
        <ol className="space-y-6">
          {STEPS.map((s, i) => {
            const v = STEP_VISUAL[i];
            return (
              <li key={s.name} className={`cc-reveal grid lg:grid-cols-[0.9fr_1.1fr] gap-6 items-stretch rounded-[24px] border border-[var(--cc-line)] bg-white p-4 md:p-5 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div className="relative overflow-hidden rounded-[18px] min-h-[220px]">
                  <Photo name={v.photo} alt={v.alt} sizes="(min-width: 1024px) 45vw, 100vw" className="absolute inset-0 w-full h-full object-cover object-[50%_28%]" />
                  <ul className={`absolute left-4 ${v.overlayTop ? 'top-4' : 'bottom-4'} right-4 sm:right-auto rounded-xl bg-white/95 backdrop-blur p-3 space-y-1 shadow-[0_18px_40px_-24px_rgba(11,35,66,0.6)]`} aria-hidden="true">
                    {v.ui.map((t) => <li key={t} className="flex items-center gap-2 text-[12px] font-semibold"><Check className="w-3.5 h-3.5 text-[var(--cc-ok)]" strokeWidth={2} />{t}</li>)}
                  </ul>
                </div>
                <div className="flex flex-col justify-center p-2 md:p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <IconTile icon={v.icon} tone={i === 2 ? 'orange' : 'navy'} />
                    <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ink-mute)]">Pasul {i + 1} din 5</span>
                  </div>
                  <h3 className="text-2xl font-extrabold mb-4">{s.name}</h3>
                  <dl className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[var(--cc-cream)] p-4"><dt className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-ink-mute)] mb-1">Noi facem</dt><dd className="text-[15px] text-[var(--cc-ink-soft)]">{s.us}</dd></div>
                    <div className="rounded-xl border-2 border-[var(--cc-orange-soft)] p-4"><dt className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#a3471a] mb-1">Tu aprobi</dt><dd className="text-[15px] text-[var(--cc-ink-soft)]">{s.you}</dd></div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="text-xs text-[var(--cc-ink-mute)] mt-6">Fotografiile sunt generate și ilustrative; cifrele din micro-interfețe sunt exemple.</p>
      </div>
    </section>
  );
}

function CaseList({ title, items, tone }) {
  const Icon = tone === 'after' ? Check : tone === 'before' ? X : ArrowRight;
  const color = tone === 'after' ? 'text-[#5fd39a]' : tone === 'before' ? 'text-[#ff9a5c]' : 'text-white/60';
  return (
    <div>
      <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-white/55 mb-2">{title}</p>
      <ul className="space-y-1.5">
        {items.map((t) => <li key={t} className="flex gap-2 text-[13.5px] text-white/85 leading-snug"><Icon className={`w-4 h-4 mt-0.5 shrink-0 ${color}`} strokeWidth={2} aria-hidden="true" />{t}</li>)}
      </ul>
    </div>
  );
}

function CaseCard({ c, index }) {
  return (
    <article className="cc-reveal rounded-[24px] border border-white/15 bg-white/[0.04] overflow-hidden grid lg:grid-cols-[320px_1fr]">
      <div className="p-7 bg-white/[0.05] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cc-orange)] mb-2">Caz {index + 1}{c.store && <span className="text-white/80"> · {c.store}</span>}</p>
        <h3 className="text-xl font-extrabold !text-white leading-snug">{c.sector}</h3>
        <p className="text-[13px] text-white/60 mt-1">{c.meta}</p>
        <div className="mt-6 flex items-end gap-3">
          <span className="cc-display text-3xl font-extrabold text-white/40 line-through decoration-2">{c.headline.before}</span>
          <ArrowRight className="w-6 h-6 mb-1.5 text-[var(--cc-orange)]" strokeWidth={2} aria-hidden="true" />
          <span className="cc-display text-5xl font-extrabold text-[var(--cc-orange)] tracking-tight">{c.headline.after}</span>
        </div>
        <p className="mt-2 text-[14px] text-white/80">{c.headline.unit}</p>
        <p className="mt-auto pt-6 text-[12px] text-white/55">{c.period}</p>
      </div>
      <div className="p-7 grid md:grid-cols-3 gap-6">
        <CaseList title="Înainte" items={c.before} tone="before" />
        <CaseList title="Ce am făcut" items={c.work} tone="work" />
        <CaseList title="După" items={c.after} tone="after" />
        <p className="md:col-span-3 text-[12px] text-white/50 border-t border-white/10 pt-4">Sursa: {c.source}.{c.store ? '' : ' Numele magazinului e omis.'}</p>
      </div>
    </article>
  );
}

export function Proof() {
  return (
    <section id="dovezi" className="cc-section bg-[var(--cc-navy)] text-white" aria-labelledby="cc-proof">
      <div className="cc-wrap">
        <div className="cc-reveal max-w-3xl mb-12">
          <p className="cc-kicker mb-4 !text-white/80">{PROOF.kicker}</p>
          <h2 id="cc-proof" className="cc-h2 !text-white mb-5">{PROOF.title}</h2>
          <p className="text-lg leading-relaxed text-white/75">{PROOF.body}</p>
        </div>
        <div className="space-y-5 mb-12">
          {PROOF.cases.map((c, i) => <CaseCard key={c.id} c={c} index={i} />)}
        </div>
        <BeforeAfter />
      </div>
    </section>
  );
}

/* Înainte / după pe aceeași fișă — exemplu demonstrativ, nu un produs al unui client. */
const BEFORE = [['Titlu', 'Parfum ambra 100', false], ['Cod de bare', 'lipsă', false], ['Categorie Google', 'nesetată', false], ['Descriere', '1 rând, fără note', false]];
const AFTER = [['Titlu', P.title, true], ['Cod de bare', 'GTIN validat', true], ['Categorie Google', 'Sănătate și frumusețe › Parfumuri', true], ['Descriere', 'Note, concentrație, ocazie', true]];

function BeforeAfterCol({ title, rows, tone }) {
  return (
    <div className={`rounded-2xl p-5 ${tone === 'after' ? 'bg-white text-[var(--cc-navy)]' : 'bg-white/[0.06] border border-white/15'}`}>
      <p className={`text-[11px] font-bold tracking-[0.14em] uppercase mb-3 ${tone === 'after' ? 'text-[var(--cc-ok)]' : 'text-white/60'}`}>{title}</p>
      <ul className="space-y-2.5">
        {rows.map(([k, v, ok]) => (
          <li key={k} className="grid grid-cols-[18px_110px_1fr] gap-2 text-[13px] items-start">
            {ok ? <Check className="w-4 h-4 text-[var(--cc-ok)] mt-0.5" strokeWidth={2} aria-hidden="true" /> : <X className="w-4 h-4 text-[#ff9a5c] mt-0.5" strokeWidth={2} aria-hidden="true" />}
            <span className={tone === 'after' ? 'text-[var(--cc-ink-mute)]' : 'text-white/55'}>{k}</span>
            <span className="font-semibold">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BeforeAfter() {
  return (
    <div className="cc-reveal rounded-[24px] border border-white/15 p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-4">
          <img src={P.photoSmall} alt={`${P.title}, fotografie de produs`} width="300" height="300" loading="lazy" className="w-16 h-16 rounded-xl object-cover" />
          <div><p className="font-extrabold text-lg">Aceeași fișă, înainte și după corectare</p><p className="text-sm text-white/65">Ce schimbă munca pe catalog, câmp cu câmp.</p></div>
        </div>
        <span className="rounded-full border border-dashed border-white/40 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white/70">Exemplu demonstrativ</span>
      </div>
      <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
        <BeforeAfterCol title="Înainte" rows={BEFORE} tone="before" />
        <ArrowRight className="hidden md:block w-6 h-6 text-[var(--cc-orange)]" strokeWidth={2} aria-hidden="true" />
        <BeforeAfterCol title="După" rows={AFTER} tone="after" />
      </div>
    </div>
  );
}

