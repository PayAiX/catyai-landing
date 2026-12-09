import { useState } from 'react';
import { Check, Minus, ShieldCheck, X } from 'lucide-react';
import { PRODUCTS } from '../home-commerce/shopShowcase';
import { SAMPLES, LOOKUP_DATE } from './data';
import { Kicker, WindowBar } from '../profit-intel/ui';
import { WRAP } from '../profit-intel/format';

// Înainte / după pe un produs real: comutator de produs + comutator de stare.
// Arată rezultatul (fișa), niciodată pașii prin care se ajunge la ea.

const MODES = [['before', 'Înainte'], ['after', 'După']];

function Field({ label, children }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[150px_minmax(0,1fr)] gap-1 sm:gap-4 py-3">
      <dt className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#94A3B8]">{label}</dt>
      <dd className="text-[15px] text-[#0B1930] min-w-0">{children}</dd>
    </div>
  );
}

function Empty({ children = 'Lipsește' }) {
  return <span className="inline-flex items-center gap-1.5 text-[14px] text-[#B45309]"><Minus className="w-4 h-4" aria-hidden="true" />{children}</span>;
}

function BeforeCard({ s }) {
  return (
    <dl className="divide-y divide-[#F1F5F9]">
      <Field label="Titlu"><span className="font-mono text-[13.5px] text-[#475569] break-words">{s.before.title}</span></Field>
      <Field label="Categorie">{s.before.category}</Field>
      <Field label="Caracteristici"><Empty>Nestructurate</Empty><p className="mt-1 text-[13.5px] text-[#64748B]">{s.before.description}</p></Field>
      <Field label="Răspunde la">{s.before.answers.length ? null : <Empty>Nicio întrebare a cumpărătorului</Empty>}</Field>
    </dl>
  );
}

function AfterCard({ s }) {
  const a = s.after;
  return (
    <dl className="divide-y divide-[#F1F5F9]">
      <Field label="Titlu"><span className="font-bold">{a.title}</span></Field>
      <Field label="Categorie">{a.category}</Field>
      <Field label="Caracteristici">
        <ul className="flex flex-wrap gap-1.5">{a.attributes.map((t) => <li key={t} className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[13px] font-semibold text-[#0B1930]">{t}</li>)}</ul>
      </Field>
      {a.answers.length > 0 && (
        <Field label="Răspunde la">
          <ul className="space-y-1">{a.answers.map((t) => <li key={t} className="text-[14px] text-[#475569]">„{t}”</li>)}</ul>
        </Field>
      )}
      <Field label="Ofertă">{a.price} · {a.merchant} · în stoc</Field>
      <Field label="Completitudine">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
          {a.quality.map(([k, ok]) => (
            <li key={k} className={`flex items-center gap-1.5 text-[13px] ${ok ? 'text-[#334155]' : 'font-semibold text-[#B45309]'}`}>
              {ok ? <Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" /> : <X className="w-3.5 h-3.5" aria-hidden="true" />}{k}{!ok && <span className="sr-only"> (lipsă)</span>}
            </li>
          ))}
        </ul>
      </Field>
    </dl>
  );
}

function Toggle({ value, onChange, options, label }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full bg-[#F1F5F9] p-1">
      {options.map(([k, text]) => (
        <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)}
          className={`rounded-full px-4 py-2 text-[14px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930] ${value === k ? 'bg-[#0B1930] text-white' : 'text-[#475569] hover:text-[#0B1930]'}`}>
          {text}
        </button>
      ))}
    </div>
  );
}

export default function BeforeAfter() {
  const [sampleId, setSampleId] = useState(SAMPLES[0].id);
  const [mode, setMode] = useState('after');
  const s = SAMPLES.find((x) => x.id === sampleId);
  const p = PRODUCTS[s.image];
  const isAfter = mode === 'after';
  return (
    <section id="inainte-dupa" aria-labelledby="cat-ba" className="bg-[#F5F7FA] py-20 md:py-28 scroll-mt-20">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-16 items-end mb-10">
          <div>
            <Kicker>Înainte și după</Kicker>
            <h2 id="cat-ba" className="cc-display text-[32px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0B1930]">Același produs. O fișă pe care cumpărătorul o înțelege.</h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[#475569]">Comută între fișa din feedul comerciantului și fișa publicată în CatyAI Shop. Produsele sunt reale.</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <Toggle label="Alege produsul" value={sampleId} onChange={setSampleId} options={SAMPLES.map((x) => [x.id, x.label])} />
          <Toggle label="Starea fișei" value={mode} onChange={setMode} options={MODES} />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-5">
          <figure className="relative rounded-[22px] bg-white ring-1 ring-[#E2E8F0] p-8 grid place-items-center">
            <img src={p.img} srcSet={p.srcSet} sizes="(min-width: 1024px) 420px, 90vw" alt={s.label} width="640" height="640" loading="lazy"
              className={`w-full max-w-[360px] aspect-square object-contain mix-blend-multiply transition-[filter,opacity] duration-500 ${isAfter ? '' : 'grayscale opacity-60'}`} />
            <figcaption className={`absolute left-5 top-5 rounded-full px-3 py-1 text-[12px] font-bold ${isAfter ? 'bg-[#ECFDF5] text-[#047857]' : 'bg-[#F1F5F9] text-[#64748B]'}`}>{isAfter ? 'Fișă publicată' : 'Feedul comerciantului'}</figcaption>
          </figure>
          <div className="rounded-[22px] bg-white ring-1 ring-[#E2E8F0] overflow-hidden">
            <WindowBar title={isAfter ? 'Fișa de produs · după' : 'Fișa de produs · înainte'}>
              {isAfter && <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#047857]"><ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />Verificată {s.after.verifiedAt}</span>}
            </WindowBar>
            <div key={`${sampleId}-${mode}`} className="cc-swap px-5 sm:px-6 py-2" aria-live="polite">
              {isAfter ? <AfterCard s={s} /> : <BeforeCard s={s} />}
            </div>
          </div>
        </div>
        <p className="mt-4 text-[13px] text-[#64748B]">„Înainte” = titlul exact din feedul comerciantului. „După” = fișa publică din CatyAI Shop, consultată la {LOOKUP_DATE}. Nicio caracteristică nu este adăugată din afara informațiilor despre produs.</p>
      </div>
    </section>
  );
}
