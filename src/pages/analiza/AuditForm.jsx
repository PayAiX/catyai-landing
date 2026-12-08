import { useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, Gift, Mail, MailCheck, ShieldCheck } from 'lucide-react';
import { CHANNELS, CATALOG_SIZES, MONTHLY_SALES, PAIN_POINTS, PLATFORMS } from './auditOptions';

// Formularul de analiză a catalogului (fostul /audit-gratuit, pe designul nou).
// Pasul 1 cere doar site + e-mail + acord; pasul 2 (calificare) e opțional.
// Serverul (api/leads/catalog-audit) acceptă payload minimal DOAR pentru caty_source
// 'audit-gratuit' și validează calificarea pe valori fixe (vezi auditOptions.js).
// La succes: GA4 generate_lead + conversia Google Ads „Cerere audit gratuit" (obiectivul PMax).

const LEADS_API = 'https://api.catyai.io/api/leads/catalog-audit';
const CATY_SOURCE = 'audit-gratuit';
const ADS_AUDIT_CONVERSION = 'AW-18223286697/DT4iCI3vsKIdEKmTxfFD';
const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

const PROMISES = [
  { icon: Gift, text: 'Analiza e gratuită' },
  { icon: ShieldCheck, text: 'Fără obligații' },
  { icon: MailCheck, text: 'Rezultatul vine pe e-mail' },
];

const INPUT = 'w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-[16px] text-[#0B1930] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B1930] focus-visible:ring-2 focus-visible:ring-[#FF7900]/40';
const LABEL = 'block text-[14px] font-semibold text-[#0B1930] mb-2';
const CHOICE = 'flex items-start gap-3 rounded-xl border border-[#E2E8F0] px-3.5 py-3 text-[15px] text-[#334155] cursor-pointer hover:border-[#0B1930]/40 has-[:checked]:border-[#0B1930] has-[:checked]:bg-[#F5F7FA]';

function readUtm() {
  if (typeof window === 'undefined') return {};
  const q = new URLSearchParams(window.location.search);
  return Object.fromEntries(UTM_KEYS.filter((k) => q.get(k)).map((k) => [k, q.get(k)]));
}

function track(...args) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag(...args);
}

function buildPayload(form, utm) {
  return {
    name: form.get('name') || '',
    email: form.get('email'),
    phone: form.get('phone') || '',
    site_url: form.get('site_url'),
    platform: form.get('platform') || '',
    channels: form.getAll('channels'),
    catalog_size: form.get('catalog_size') || '',
    monthly_sales: form.get('monthly_sales') || '',
    pain_points: form.getAll('pain_points'),
    gdpr_consent: form.get('gdpr_consent') === 'on',
    company_website: form.get('company_website') || '',
    ...utm,
    caty_source: CATY_SOURCE,
  };
}

function errorMessage(body) {
  if (body.error === 'rate_limited') return 'Prea multe trimiteri de pe această adresă. Încearcă din nou peste o oră.';
  return body.error || 'Nu am putut trimite formularul. Scrie-ne la contact@catyai.io.';
}

function Choices({ legend, name, type, options }) {
  return (
    <fieldset>
      <legend className={LABEL}>{legend}</legend>
      <div className="grid sm:grid-cols-2 gap-2.5">
        {options.map((o) => (
          <label key={o.v} className={CHOICE}>
            <input type={type} name={name} value={o.v} className="mt-1 accent-[#0B1930]" />{o.l}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function StepOne({ onMore, showMore }) {
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="af-site" className={LABEL}>Adresa magazinului</label>
        <input id="af-site" name="site_url" type="url" required placeholder="https://magazinul-tau.ro" autoComplete="url" className={INPUT} />
      </div>
      <div>
        <label htmlFor="af-email" className={LABEL}>E-mail</label>
        <input id="af-email" name="email" type="email" required placeholder="nume@magazinul-tau.ro" autoComplete="email" className={INPUT} />
      </div>
      {showMore && <button type="button" onClick={onMore} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0B1930] underline decoration-[#FF7900] underline-offset-4">
        Adaugă detalii despre magazin (opțional) <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>}
    </div>
  );
}

function StepTwo({ onBack }) {
  return (
    <div className="space-y-6 border-t border-[#E2E8F0] pt-6">
      <p className="text-[15px] leading-relaxed text-[#475569]">Ne ajută să pregătim analiza mai bine. Toate câmpurile sunt opționale.</p>
      <div className="grid sm:grid-cols-2 gap-5">
        <div><label htmlFor="af-name" className={LABEL}>Numele tău</label><input id="af-name" name="name" autoComplete="name" className={INPUT} /></div>
        <div><label htmlFor="af-phone" className={LABEL}>Telefon</label><input id="af-phone" name="phone" type="tel" autoComplete="tel" className={INPUT} /></div>
      </div>
      <div>
        <label htmlFor="af-platform" className={LABEL}>Platforma magazinului</label>
        <select id="af-platform" name="platform" defaultValue="" className={INPUT}>
          <option value="">Alege platforma</option>
          {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <Choices legend="Unde vinzi acum?" name="channels" type="checkbox" options={CHANNELS} />
      <Choices legend="Câte produse ai?" name="catalog_size" type="radio" options={CATALOG_SIZES} />
      <Choices legend="Cât vinzi pe lună, aproximativ?" name="monthly_sales" type="radio" options={MONTHLY_SALES} />
      <Choices legend="Ce te încurcă cel mai mult?" name="pain_points" type="checkbox" options={PAIN_POINTS} />
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#475569] hover:text-[#0B1930]">
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Ascunde detaliile
      </button>
    </div>
  );
}

function Done() {
  return (
    <div role="status" className="rounded-[28px] bg-white border border-[#E2E8F0] p-10 text-center">
      <CheckCircle2 className="w-11 h-11 mx-auto mb-4 text-[#157347]" strokeWidth={1.75} aria-hidden="true" />
      <h3 className="text-[22px] font-extrabold !text-[#0B1930] mb-2">Am primit cererea</h3>
      <p className="text-[16px] text-[#475569]">Analizăm catalogul și îți trimitem rezultatul pe e-mail.</p>
    </div>
  );
}

function useAuditSubmit() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [utm] = useState(readUtm);

  async function submit(formEl) {
    if (typeof window !== 'undefined' && LOCAL_HOSTS.includes(window.location.hostname)) {
      setStatus('error');
      setError('Server local: trimiterea e dezactivată, ca să nu creăm lead-uri de test în producție.');
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const res = await fetch(LEADS_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(buildPayload(new FormData(formEl), utm)),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success) {
        setStatus('done');
        track('event', 'generate_lead', { event_category: 'lead', event_label: CATY_SOURCE });
        track('event', 'conversion', { send_to: ADS_AUDIT_CONVERSION, value: 1, currency: 'RON' });
        return;
      }
      console.error('[AuditForm] lead respins', { status: res.status, error: body.error });
      setStatus('error');
      setError(errorMessage(body));
    } catch (err) {
      console.error('[AuditForm] eroare de rețea', { message: err?.message });
      setStatus('error');
      setError('Problemă de conexiune. Verifică internetul și încearcă din nou.');
    }
  }
  return { status, error, submit };
}

export default function AuditForm() {
  const [step, setStep] = useState(1);
  const started = useRef(false);
  const { status, error, submit } = useAuditSubmit();

  function onFirstInteraction() {
    if (started.current) return;
    started.current = true;
    track('event', 'form_start', { event_category: 'lead', event_label: CATY_SOURCE });
  }

  function onSubmit(e) {
    e.preventDefault();
    submit(e.currentTarget);
  }

  return (
    <section id="analiza" aria-labelledby="af-title" className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
      <div className="lg:sticky lg:top-28">
        <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-4">Analiza catalogului · gratuită</p>
        <h2 id="af-title" className="cc-display text-[34px] md:text-[44px] font-extrabold tracking-tight leading-[1.08] !text-[#0B1930] mb-5">Trimite-ne adresa magazinului. Îți arătăm ce am corecta mai întâi.</h2>
        <p className="text-[17px] leading-relaxed text-[#475569] mb-8">Durează 20 de secunde: adresa magazinului și e-mailul. Detaliile despre magazin sunt opționale.</p>
        <ul className="space-y-3">
          {PROMISES.map((p) => (
            <li key={p.text} className="flex items-center gap-3 text-[16px] font-semibold text-[#0B1930]">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-white border border-[#E2E8F0]"><p.icon className="w-4 h-4 text-[#FF7900]" strokeWidth={2} aria-hidden="true" /></span>{p.text}
            </li>
          ))}
        </ul>
      </div>
      {status === 'done' ? <Done /> : (
        <form onSubmit={onSubmit} onFocus={onFirstInteraction} className="rounded-[28px] bg-white border border-[#E2E8F0] p-7 md:p-9 space-y-6 shadow-[0_40px_80px_-55px_rgba(11,25,48,0.55)]">
          <p className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.12em]">
            <span className={step === 1 ? 'text-[#FF7900]' : 'text-[#94A3B8]'}>Pasul 1 · magazinul</span>
            <span className="h-px flex-1 bg-[#E2E8F0]" aria-hidden="true" />
            <span className={step === 2 ? 'text-[#FF7900]' : 'text-[#94A3B8]'}>Pasul 2 · opțional</span>
          </p>
          <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
            <input name="company_website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {/* Pasul 1 rămâne mereu vizibil (câmpurile lui sunt obligatorii); pasul 2 se deschide sub el. */}
          <StepOne onMore={() => setStep(2)} showMore={step === 1} />
          {step === 2 && <StepTwo onBack={() => setStep(1)} />}
          <label className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#475569] cursor-pointer">
            <input type="checkbox" name="gdpr_consent" required className="mt-1 accent-[#0B1930]" />
            <span>Sunt de acord să fiu contactat în legătură cu analiza catalogului, conform <a href="/privacy" className="font-semibold text-[#0B1930] underline decoration-[#FF7900] underline-offset-4">politicii de confidențialitate</a>.</span>
          </label>
          {status === 'error' && <p role="alert" className="text-[15px] font-semibold text-[#A3241A]">{error}</p>}
          <button type="submit" disabled={status === 'sending'} className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7900] px-8 py-4 text-[17px] font-bold text-[#071222] hover:bg-[#FF8D26] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1930] transition-colors">
            {status === 'sending' ? 'Se trimite…' : <>Solicită analiza catalogului <ArrowRight className="w-5 h-5" aria-hidden="true" /></>}
          </button>
          <p className="flex items-center justify-center gap-2 text-[14px] text-[#64748B]">
            <Mail className="w-4 h-4" aria-hidden="true" />Preferi e-mailul? <a href="mailto:contact@catyai.io?subject=Analiza%20catalogului" className="font-semibold text-[#0B1930] underline underline-offset-4">contact@catyai.io</a>
          </p>
        </form>
      )}
    </section>
  );
}
