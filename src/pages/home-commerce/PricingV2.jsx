import { ArrowRight, Check, Store, ShoppingBag, Receipt, PackagePlus, Percent, CalendarClock, Wallet, Ban } from 'lucide-react';
import { IconTile } from './ui';

// Prețurile — grila oficială din 14.10.2026, NESCHIMBATĂ (fără TVA). Doar prezentarea e nouă.

const PACKAGES = [
  { name: 'Entry', size: 'până la 1.000 de produse', setup: '1.100 €', monthly: '550 €', included: '30 de produse noi / lună', featured: true },
  { name: 'Starter', size: '1.000 – 2.000 de produse', setup: '1.600 €', monthly: '750 €', included: '60 de produse noi / lună' },
  { name: 'Growth', size: '2.000 – 10.000 de produse', setup: '3.200 €', monthly: '1.200 €', included: '150 de produse noi / lună' },
  { name: 'Pro', size: '10.000 – 50.000 de produse', setup: '6.500 €', monthly: '2.200 €', included: '300 de produse noi / lună' },
];

const ALWAYS = ['Audit și corectarea catalogului', 'Feed zilnic pentru Google Shopping', 'Feed pentru asistenții AI', 'Raport lunar explicat'];

const OPTIONS = [
  { icon: Store, name: 'eMAG', price: '250 € / lună' },
  { icon: ShoppingBag, name: 'Trendyol', price: '300 € setup + 250 € / lună' },
  { icon: Receipt, name: 'Facturare automată (SmartBill / FGO)', price: '300 € setup + 150 € / lună' },
  { icon: PackagePlus, name: 'Produse peste cota inclusă', price: '5 € / bucată, 8 € cu variante' },
];

const TERMS = [
  { icon: Percent, text: '5% din vânzările aduse de canalele administrate de noi; pentru eMAG și site doar creșterea peste media ultimelor 3 luni.' },
  { icon: Ban, text: 'Anulările și retururile nu se comisionează.' },
  { icon: Wallet, text: 'Bugetul de reclame îl plătești separat, direct către platforme.' },
  { icon: CalendarClock, text: 'Contract 6 luni, reînnoire automată, preaviz 30 de zile. Setup la semnare. Fără perioadă de probă.' },
];

export function Pricing() {
  return (
    <section id="preturi" className="cc-section" aria-labelledby="cc-pricing">
      <div className="cc-wrap">
        <div className="cc-reveal grid lg:grid-cols-[1fr_auto] gap-6 items-end mb-12">
          <div className="max-w-3xl">
            <p className="cc-kicker mb-4">Prețuri</p>
            <h2 id="cc-pricing" className="cc-h2 mb-4">Costurile se văd înainte de formular.</h2>
            <p className="cc-lead">Setup o singură dată, abonament lunar după mărimea catalogului și 5% din vânzările aduse de noi. Prețuri fără TVA.</p>
          </div>
          <a href="/pricing" className="font-bold text-sm inline-flex items-center gap-1.5 hover:underline underline-offset-4">Grila completă <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" /></a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PACKAGES.map((p) => (
            <article key={p.name} className={`cc-reveal relative rounded-[22px] p-6 flex flex-col ${p.featured ? 'bg-[var(--cc-navy)] text-white shadow-[0_40px_70px_-50px_rgba(11,35,66,0.9)]' : 'cc-card'}`}>
              {p.featured && <span className="absolute -top-3 left-6 rounded-full bg-[var(--cc-orange)] px-3 py-1 text-[11px] font-bold text-[var(--cc-navy)]">Punct de pornire</span>}
              <h3 className={`text-xl font-extrabold ${p.featured ? '!text-white' : ''}`}>{p.name}</h3>
              <p className={`text-[13px] mb-5 ${p.featured ? 'text-white/70' : 'text-[var(--cc-ink-soft)]'}`}>{p.size}</p>
              <p className="cc-display text-4xl font-extrabold tracking-tight">{p.monthly}<span className={`text-base font-semibold ${p.featured ? 'text-white/70' : 'text-[var(--cc-ink-mute)]'}`}> / lună</span></p>
              <p className={`text-[13px] mt-1 mb-5 ${p.featured ? 'text-white/70' : 'text-[var(--cc-ink-soft)]'}`}>Setup {p.setup}, o singură dată</p>
              <ul className={`space-y-2 text-[13.5px] pt-5 border-t ${p.featured ? 'border-white/15' : 'border-[var(--cc-line)]'}`}>
                <li className="flex gap-2 font-semibold"><Check className={`w-4 h-4 mt-0.5 shrink-0 ${p.featured ? 'text-[var(--cc-orange)]' : 'text-[var(--cc-ok)]'}`} strokeWidth={2} aria-hidden="true" />{p.included}</li>
                {ALWAYS.map((a) => <li key={a} className="flex gap-2"><Check className={`w-4 h-4 mt-0.5 shrink-0 ${p.featured ? 'text-[var(--cc-orange)]' : 'text-[var(--cc-ok)]'}`} strokeWidth={2} aria-hidden="true" />{a}</li>)}
              </ul>
              <a href="/#analiza" className={`mt-6 cc-btn justify-center ${p.featured ? 'cc-btn-primary' : 'cc-btn-ghost'}`}>Solicită analiza</a>
            </article>
          ))}
        </div>
        <p className="cc-reveal mt-5 rounded-2xl bg-[var(--cc-cream)] px-5 py-4 text-[14px]"><span className="font-extrabold">Enterprise</span> · peste 50.000 de produse · ofertă personalizată pentru setup, abonament și produse incluse.</p>

        <div className="grid lg:grid-cols-2 gap-6 mt-10">
          <div className="cc-reveal cc-card p-6">
            <h3 className="text-lg font-extrabold mb-4">Opționale</h3>
            <ul className="divide-y divide-[var(--cc-line)]">
              {OPTIONS.map((o) => (
                <li key={o.name} className="flex items-center gap-3 py-3">
                  <IconTile icon={o.icon} tone="cream" size="sm" />
                  <span className="flex-1 text-[14px] font-semibold">{o.name}</span>
                  <span className="text-[13.5px] text-[var(--cc-ink-soft)] text-right">{o.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="cc-reveal cc-card p-6">
            <h3 className="text-lg font-extrabold mb-4">Comision și condiții</h3>
            <ul className="space-y-3.5">
              {TERMS.map((t) => (
                <li key={t.text} className="flex gap-3 text-[14px] text-[var(--cc-ink-soft)] leading-relaxed"><IconTile icon={t.icon} tone="cream" size="sm" />{t.text}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-xs text-[var(--cc-ink-mute)] mt-5">Grila oficială din 14.10.2026. Prețuri fără TVA.</p>
      </div>
    </section>
  );
}
