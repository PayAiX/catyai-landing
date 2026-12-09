import { useState } from 'react';
import { Check, MoveHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { SAMPLES, LOOKUP_DATE } from './data';
import { WRAP } from '../profit-intel/format';
import { useLocale } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: { feed: 'Feedul comerciantului', category: 'Categorie', attrs: 'Caracteristici', stock: 'În stoc', missing: ' lipsește', after: 'După', range: 'Compară fișa din feed cu fișa publicată', onlyAfter: 'Doar fișa publicată', onlyBefore: 'Doar fișa din feed', both: 'Ambele fișe', kicker: 'Diferența comercială', h2: 'Același produs. Altă șansă de a fi cumpărat.', pick: 'Alege produsul', note: (d) => `Pe ecranele mari, trage cursorul. „Înainte” = titlul exact din feedul comerciantului. „După” = fișa publică din CatyAI Shop, consultată la ${d}. Nicio caracteristică adăugată din afara informațiilor despre produs.` },
  en: { feed: "Merchant's feed", category: 'Category', attrs: 'Attributes', stock: 'In stock', missing: ' missing', after: 'After', range: 'Compare the feed listing with the published listing', onlyAfter: 'Published listing only', onlyBefore: 'Feed listing only', both: 'Both listings', kicker: 'The commercial difference', h2: 'Same product. A better chance of being bought.', pick: 'Choose a product', note: (d) => `On larger screens, drag the slider. “Before” = the exact title from the merchant's feed (quoted in Romanian). “After” = the public listing in CatyAI Shop, checked on ${d}. No attribute added beyond the product information.` },
};

// Înainte / după: același produs, două fișe. Cursorul (input range, accesibil din tastatură)
// extinde o fișă peste cealaltă. Arată rezultatul, nu procesul.

// Conținutul fiecărei stări stă în jumătatea ei (înainte = stânga, după = dreapta), ca la poziția
// implicită (50%) ambele fișe să fie complet lizibile; cursorul extinde una peste cealaltă.

function BeforeBody({ s, p, c }) {
  return (
    <div className="p-7 lg:p-10 flex flex-col">
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5B6779]">{c.feed}</p>
      <div className="mt-5 grid place-items-center rounded-2xl bg-[#E9ECF1] p-5"><img src={p.img} srcSet={p.srcSet} sizes="240px" alt="" width="640" height="640" loading="lazy" className="w-[55%] max-w-[200px] aspect-square object-contain mix-blend-multiply grayscale opacity-60" /></div>
      <p className="mt-5 font-mono text-[15px] lg:text-[16px] leading-snug text-[#4E5A6D] break-words">{s.record.feedTitle}</p>
      <p className="mt-4 text-[14.5px] text-[#5B6779]">{c.category}: {s.record.category[0]} · {c.attrs}: —</p>
      <p className="mt-4 text-[14.5px] leading-relaxed text-[#4E5A6D]">{s.beforeNote}</p>
    </div>
  );
}

function AfterBody({ s, p, c }) {
  const r = s.record;
  return (
    <div className="p-7 lg:p-10 flex flex-col">
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#C2410C]">{r.category.join(' › ')}</p>
      <div className="mt-5 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-5 items-center">
        <span className="grid place-items-center rounded-2xl bg-[radial-gradient(circle_at_50%_45%,#FFFFFF_0%,#F1F4F8_80%)] p-3 ring-1 ring-[#EEF1F5]"><img src={p.img} srcSet={p.srcSet} sizes="200px" alt={`${r.brand} ${r.model}`} width="640" height="640" loading="lazy" className="w-full aspect-square object-contain mix-blend-multiply" /></span>
        <div className="min-w-0">
          <p className="cc-display text-[24px] lg:text-[30px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">{r.brand} {r.model}</p>
          <p className="mt-2 text-[22px] font-extrabold tabular-nums text-[#0B1930]">{r.price}</p>
          <p className="text-[13.5px] font-semibold text-[#047857]">{c.stock} · {r.merchant}</p>
        </div>
      </div>
      <ul className="mt-5 flex flex-wrap gap-1.5">{r.features.map((f) => <li key={f} className="rounded-full bg-[#F1F5F9] px-3 py-1.5 text-[13.5px] font-semibold text-[#0B1930]">{f}</li>)}</ul>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
        {r.quality.map(([k, ok]) => (
          <li key={k} className={`flex items-center gap-1 ${ok ? 'text-[#4E5A6D]' : 'font-bold text-[#B45309]'}`}>
            {ok ? <Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" /> : <X className="w-3.5 h-3.5" aria-hidden="true" />}{k}{!ok && c.missing}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Desktop: cele două fișe suprapuse, fiecare în jumătatea ei, cu cursor de comparație.
function Slider({ s, p, c }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative hidden md:grid rounded-[28px] overflow-hidden ring-1 ring-[#E2E8F0] shadow-[0_50px_100px_-60px_rgba(11,25,48,0.55)] select-none">
      <div className="[grid-area:1/1] grid grid-cols-2 bg-[#F1F3F6]"><BeforeBody s={s} p={p} c={c} /><div /></div>
      <div className="[grid-area:1/1] grid grid-cols-2 bg-white" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}><div /><AfterBody s={s} p={p} c={c} /></div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FF7900]" style={{ left: `${pos}%` }} aria-hidden="true">
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-[#FF7900] text-[#0B1930] shadow-lg"><MoveHorizontal className="w-5 h-5" /></span>
      </div>
      <span className="pointer-events-none absolute right-5 top-5 rounded-full bg-[#0B1930] px-3 py-1 text-[12px] font-bold text-white" aria-hidden="true">{c.after}</span>
      <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label={c.range} aria-valuetext={pos <= 5 ? c.onlyAfter : pos >= 95 ? c.onlyBefore : c.both}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" />
    </div>
  );
}

// Mobil: fișele una sub alta, fără cursor (comparația rămâne lizibilă pe ecran îngust).
function Stacked({ s, p, c }) {
  return (
    <div className="md:hidden space-y-3">
      <div className="rounded-[22px] bg-[#F1F3F6] ring-1 ring-[#E2E8F0] overflow-hidden"><BeforeBody s={s} p={p} c={c} /></div>
      <div className="rounded-[22px] bg-white ring-2 ring-[#0B1930] overflow-hidden"><AfterBody s={s} p={p} c={c} /></div>
    </div>
  );
}

export default function BeforeAfter() {
  const locale = useLocale();
  const c = COPY[locale];
  const samples = SAMPLES[locale];
  const [sampleId, setSampleId] = useState(samples[0].id);
  const s = samples.find((x) => x.id === sampleId);
  const p = PRODUCTS[s.image];
  return (
    <section id="inainte-dupa" aria-labelledby="cat-ba" className="bg-[#F5F7FA] py-16 md:py-24 scroll-mt-20">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-5 lg:gap-16 items-end">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">{c.kicker}</p>
            <h2 id="cat-ba" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.06] text-[#0B1930]">{tightEnd(c.h2)}</h2>
          </div>
          <div role="group" aria-label={c.pick} className="flex flex-wrap gap-2 lg:justify-end">
            {samples.map((x) => (
              <button key={x.id} type="button" aria-pressed={sampleId === x.id} onClick={() => setSampleId(x.id)}
                className={`rounded-full px-4 py-2.5 text-[14.5px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930] ${sampleId === x.id ? 'bg-[#0B1930] text-white' : 'bg-white text-[#475569] ring-1 ring-[#E2E8F0] hover:text-[#0B1930]'}`}>{x.label}</button>
            ))}
          </div>
        </div>

        <figure className="mt-8 md:mt-10">
          <Slider key={sampleId} s={s} p={p} c={c} />
          <Stacked s={s} p={p} c={c} />
          <figcaption className="mt-3 text-[13px] text-[#4E5A6D]">{c.note(LOOKUP_DATE)}</figcaption>
        </figure>

        <ol className="mt-10 grid md:grid-cols-3 gap-x-10 gap-y-6 border-t border-[#E2E8F0] pt-8">
          {s.gains.map((g, i) => (
            <li key={g} className="flex gap-4"><span className="cc-display text-[26px] font-extrabold text-[#C2410C] tabular-nums leading-none">0{i + 1}</span><span className="text-[16.5px] font-semibold leading-snug text-[#0B1930]">{g}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
