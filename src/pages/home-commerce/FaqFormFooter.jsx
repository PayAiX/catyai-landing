import { useState } from 'react';
import { ArrowRight, Plus, CheckCircle2, Repeat, UserCheck, Bot, Percent, FileSignature, SearchCheck, Gift, MailCheck, ShieldCheck } from 'lucide-react';
import { IconTile } from './ui';

const FAQ_ICONS = [Repeat, UserCheck, Bot, Percent, FileSignature, SearchCheck];
const FORM_PROMISES = [
  { icon: Gift, text: 'Analiza e gratuită' },
  { icon: ShieldCheck, text: 'Fără obligații' },
  { icon: MailCheck, text: 'Rezultatul vine pe e-mail' },
];
import { FAQ, FINAL_CTA, PLATFORMS, CATALOG_SIZES } from './content';

const LEADS_API = 'https://api.catyai.io/api/leads/catalog-audit';
const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

/* 8a. Întrebări frecvente — <details> nativ: tastatură și cititoare de ecran fără JS. */
export function Faq() {
  return (
    <section className="cc-section cc-cream" aria-labelledby="cc-faq">
      <div className="cc-wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
        <div className="cc-reveal">
          <p className="cc-kicker mb-4">Întrebări frecvente</p>
          <h2 id="cc-faq" className="cc-h2">Ce ne întreabă magazinele înainte de contract.</h2>
        </div>
        <div className="cc-reveal cc-faq">
          {FAQ.map((f, i) => (
            <details key={f.q}>
              <summary><span className="flex items-center gap-3"><IconTile icon={FAQ_ICONS[i] ?? Plus} tone="cream" size="sm" />{f.q}</span><Plus className="cc-plus w-5 h-5" aria-hidden="true" /></summary>
              <p className="pb-6 -mt-1 pl-12 text-[var(--cc-ink-soft)] leading-relaxed max-w-2xl">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function readUtm() {
  if (typeof window === 'undefined') return {};
  const q = new URLSearchParams(window.location.search);
  return Object.fromEntries(UTM_KEYS.filter((k) => q.get(k)).map((k) => [k, q.get(k)]));
}

function storeNameFrom(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}

/* 8b. Apel final + formularul „Solicită analiza catalogului”. */
export function AuditForm() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [utm] = useState(readUtm);

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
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
        body: JSON.stringify({ ...data, ...utm, store: storeNameFrom(data.site_url), caty_source: 'homepage-commerce', lang: 'ro' }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success) {
        setStatus('done');
        if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { event_label: 'homepage-commerce' });
        return;
      }
      console.error('[AuditForm] lead respins', { status: res.status, error: body.error });
      setStatus('error');
      setError(body.error === 'rate_limited' ? 'Prea multe trimiteri. Revino peste câteva minute.' : (body.error || 'Nu am putut trimite. Scrie-ne la sales@catyai.io.'));
    } catch (err) {
      console.error('[AuditForm] eroare de rețea', { message: err?.message });
      setStatus('error');
      setError('Problemă de conexiune. Verifică internetul și încearcă din nou.');
    }
  }

  return (
    <section id="analiza" className="cc-section" aria-labelledby="cc-final">
      <div className="cc-wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
        <div className="cc-reveal lg:sticky lg:top-28">
          <p className="cc-kicker mb-4">Analiza catalogului · gratuită</p>
          <h2 id="cc-final" className="cc-h2 mb-5">{FINAL_CTA.title}</h2>
          <p className="cc-lead mb-8">{FINAL_CTA.next}</p>
          <ul className="space-y-3">
            {FORM_PROMISES.map((p) => <li key={p.text} className="flex items-center gap-3 font-semibold"><IconTile icon={p.icon} tone="cream" size="sm" />{p.text}</li>)}
          </ul>
        </div>
        {status === 'done' ? (
          <div className="cc-card p-10 text-center">
            <CheckCircle2 className="w-10 h-10 mx-auto mb-4 text-[var(--cc-ok)]" aria-hidden="true" />
            <h3 className="text-xl font-extrabold mb-2">Cererea a ajuns la noi</h3>
            <p className="text-[var(--cc-ink-soft)]">Îți trimitem analiza pe e-mail.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="cc-reveal cc-card p-7 md:p-9 grid sm:grid-cols-2 gap-5 shadow-[0_30px_60px_-45px_rgba(11,35,66,0.5)]">
            <Field id="f-site" label="Adresa magazinului" className="sm:col-span-2"><input id="f-site" name="site_url" type="url" required placeholder="https://" autoComplete="url" className="cc-input" /></Field>
            <Field id="f-platform" label="Platforma"><Select id="f-platform" name="platform" options={PLATFORMS} /></Field>
            <Field id="f-size" label="Număr aproximativ de produse"><Select id="f-size" name="catalog_size" options={CATALOG_SIZES} /></Field>
            <Field id="f-name" label="Numele tău"><input id="f-name" name="name" required autoComplete="name" className="cc-input" /></Field>
            <Field id="f-email" label="E-mail"><input id="f-email" name="email" type="email" required autoComplete="email" className="cc-input" /></Field>
            <Field id="f-phone" label="Telefon" className="sm:col-span-2"><input id="f-phone" name="phone" type="tel" autoComplete="tel" className="cc-input" /></Field>
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <label className="sm:col-span-2 flex items-start gap-3 text-sm text-[var(--cc-ink-soft)]">
              <input type="checkbox" name="gdpr_consent" required className="mt-1 accent-[var(--cc-navy)]" />
              Sunt de acord să fiu contactat în legătură cu analiza catalogului. Datele nu se transmit terților.
            </label>
            {status === 'error' && <p role="alert" className="sm:col-span-2 text-sm font-semibold text-[#a3241a]">{error}</p>}
            <button type="submit" disabled={status === 'sending'} className="sm:col-span-2 cc-btn cc-btn-primary justify-center disabled:opacity-60">
              {status === 'sending' ? 'Se trimite…' : 'Solicită analiza catalogului'} <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({ id, label, className = '', children }) {
  return <div className={className}><label htmlFor={id} className="cc-label">{label}</label>{children}</div>;
}

function Select({ id, name, options }) {
  return (
    <select id={id} name={name} required defaultValue="" className="cc-input">
      <option value="" disabled>Alege</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

