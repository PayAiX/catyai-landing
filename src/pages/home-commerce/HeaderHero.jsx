import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X, Check, RefreshCw, Search } from 'lucide-react';
import { NAV, HERO } from './content';
import { Photo } from './ui';
import { DEMO_PRODUCT as P } from './demo';
import { AUDIT_URL } from '../../data/links';

export function CommerceHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`cc-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="cc-wrap flex items-center justify-between h-[76px]">
        <a href="/" aria-label="CatyAI Commerce — acasă" className="flex items-center">
          <img src="/brand/catyai-logo-v3.png" alt="CatyAI — Commercial Intelligence OS" width="896" height="200" className="h-[46px] w-auto" />
        </a>
        <nav aria-label="Navigare principală" className="cc-nav hidden xl:flex items-center gap-5 whitespace-nowrap text-[14.5px]">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="cc-nav-link">{item.label}</a>
          ))}
          <a href={AUDIT_URL} className="cc-btn cc-btn-primary !py-2.5 !px-5 text-sm">Solicită analiza</a>
        </nav>
        <button
          type="button"
          className="xl:hidden p-2 rounded-lg text-[var(--cc-navy)]"
          aria-expanded={isOpen}
          aria-controls="cc-mobile-nav"
          aria-label={isOpen ? 'Închide meniul' : 'Deschide meniul'}
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {isOpen && (
        <nav id="cc-mobile-nav" aria-label="Navigare mobilă" className="xl:hidden border-t border-[var(--cc-line)] bg-white">
          <div className="cc-wrap py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="py-3 font-semibold">{item.label}</a>
            ))}
            <a href={AUDIT_URL} onClick={() => setIsOpen(false)} className="cc-btn cc-btn-primary justify-center mt-2">Solicită analiza catalogului</a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Hero() {
  return (
    <section className="cc-hero-bg overflow-hidden" aria-labelledby="cc-hero-title">
      <div className="cc-wrap grid lg:grid-cols-[1fr_1fr] gap-14 items-center pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="cc-reveal">
          <p className="cc-kicker mb-6">{HERO.kicker}</p>
          <h1 id="cc-hero-title" className="cc-h1 mb-6">{HERO.title}</h1>
          <p className="cc-lead max-w-xl mb-9">{HERO.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <a href={AUDIT_URL} className="cc-btn cc-btn-primary">
              {HERO.ctaPrimary} <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" />
            </a>
            <a href="/#cum-lucram" className="cc-btn cc-btn-ghost">{HERO.ctaSecondary}</a>
          </div>
          <p className="mt-6 text-sm font-semibold text-[var(--cc-ink-soft)]">{HERO.note}</p>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

/* Imaginea principală (fotografie generată, fără text) + două interfețe HTML suprapuse:
   starea feedului (laptop) și un rezultat de căutare (telefon). Valori demonstrative. */
function HeroVisual() {
  const feed = [
    ['Google Shopping', 'GTIN valid · preț sincron'],
    ['eMAG · Trendyol', 'stoc actualizat'],
    ['Asistenți AI', 'feed citibil integral'],
  ];
  return (
    <div className="cc-reveal relative">
      <div className="absolute -inset-5 rounded-[36px] bg-[var(--cc-cream)] rotate-2" aria-hidden="true" />
      <Photo
        name="hero"
        priority
        alt="Proprietara unui magazin online verifică produse din categorii diferite — încălțăminte, accesorii, electronice, casă — înainte de fotografiere"
        sizes="(min-width: 1024px) 560px, 100vw"
        className="relative w-full aspect-square object-cover rounded-[28px] shadow-[0_40px_80px_-50px_rgba(11,35,66,0.6)]"
      />
      <div className="absolute top-[6%] -left-3 md:-left-10 w-[232px] cc-card p-4 shadow-[0_24px_50px_-28px_rgba(11,35,66,0.6)] hidden sm:block" aria-hidden="true">
        <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--cc-ink-mute)] mb-2.5"><RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} />Stare feed · demo</p>
        <ul className="space-y-2">
          {feed.map(([n, d]) => (
            <li key={n} className="flex items-start gap-2">
              <Check className="w-4 h-4 mt-0.5 text-[var(--cc-ok)] shrink-0" strokeWidth={2} />
              <span><span className="block text-[13px] font-bold leading-tight">{n}</span><span className="block text-[11.5px] text-[var(--cc-ink-mute)]">{d}</span></span>
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute bottom-[5%] -right-2 md:-right-8 w-[210px] rounded-[22px] border-[5px] border-[var(--cc-navy)] bg-white p-3 shadow-[0_30px_60px_-30px_rgba(11,35,66,0.7)] hidden sm:block" aria-hidden="true">
        <p className="flex items-center gap-1.5 rounded-full bg-[var(--cc-cream)] px-2.5 py-1.5 text-[11px] text-[var(--cc-ink-soft)] mb-2.5"><Search className="w-3 h-3" strokeWidth={1.75} />parfum ambră 100 ml</p>
        <div className="flex gap-2.5">
          <img src={P.photoSmall} alt="" width="300" height="300" loading="lazy" className="w-14 h-14 rounded-lg object-cover" />
          <div className="min-w-0">
            <p className="text-[11.5px] font-semibold leading-snug line-clamp-2">{P.brand} {P.model}, 100 ml</p>
            <p className="text-[13px] font-extrabold">{P.sitePrice}</p>
            <p className="text-[10.5px] text-[var(--cc-ok)] font-semibold">În stoc · preț verificat</p>
          </div>
        </div>
      </div>
    </div>
  );
}
