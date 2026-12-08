import { ClipboardList, ListOrdered, Wrench, Radio, BarChart3, Check } from 'lucide-react';
import { STEPS } from './content';
import { Photo, IconTile } from './ui';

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
