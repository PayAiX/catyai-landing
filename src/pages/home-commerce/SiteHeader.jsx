import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { AUDIT_URL } from '../../data/links';
import { localeFromPath, localizePath, stripLocale, EN_PAGES } from '../../i18n';

// Navigația principală catyai.io (P0, 9.12.2026): logo oficial fără efecte, 76 px, container 1360 px
// (aliniat cu secțiunile), dropdown-uri pentru Platformă și Soluții, CTA portocaliu fără glow,
// fundal constant la scroll (apare doar linia de separare), meniu mobil complet.

const MENU_COPY = {
  ro: [
    {
      id: 'platforma',
      label: 'Platformă',
      items: [
        { label: 'Commercial Intelligence OS', text: 'Sistemul care leagă produsele, cumpărătorii, concurența și profitul.', href: '/commercial-intelligence-os/' },
        { label: 'Profit Intelligence', text: 'Contribuția economică a fiecărei comenzi, cu proveniența datelor.', href: '/profit-intelligence/' },
        { label: 'Catalog Intelligence', text: 'Produse înțelese, descoperite și cumpărate, pe toate canalele.', href: '/catalog-intelligence/' },
        { label: 'Traffic Intelligence', text: 'Mai puțin trafic inutil, mai multe oportunități comerciale.', href: '/traffic-intelligence/' },
        { label: 'CatyAI Shop', text: 'Marketplace cu căutare în limbaj natural și comparație de oferte.', href: 'https://shop.catyai.io/', external: true },
      ],
    },
    {
      id: 'solutii',
      label: 'Soluții',
      items: [
        { label: 'Catalog Core', text: 'Date de produs complete și corecte, pe toate canalele.', href: '/#servicii' },
        { label: 'Google Shopping CSS', text: 'Distribuție în Google Shopping prin programul CSS.', href: '/#servicii' },
        { label: 'Marketplace-uri', text: 'Produse pregătite pentru eMAG și Trendyol.', href: '/#servicii' },
        { label: 'GEO Gateway', text: 'Catalog citibil de asistenții AI.', href: '/#servicii' },
      ],
    },
    { label: 'Cum funcționează', href: '/#cum-lucram' },
    { label: 'Rezultate', href: '/#dovezi' },
    { label: 'Prețuri', href: '/pricing/' },
    { label: 'Despre noi', href: '/#echipa' },
  ],
  en: [
    {
      id: 'platforma',
      label: 'Platform',
      items: [
        { label: 'Commercial Intelligence OS', text: 'The system that connects products, buyers, competition and profit.', href: '/commercial-intelligence-os/' },
        { label: 'Profit Intelligence', text: 'The economic contribution of every order, with data provenance.', href: '/profit-intelligence/' },
        { label: 'Catalog Intelligence', text: 'Products that are understood, discovered and bought, on every channel.', href: '/catalog-intelligence/' },
        { label: 'Traffic Intelligence', text: 'Less wasted traffic, more relevant commercial opportunities.', href: '/traffic-intelligence/' },
        { label: 'CatyAI Shop', text: 'A marketplace with natural-language search and offer comparison.', href: 'https://shop.catyai.io/', external: true },
      ],
    },
    {
      id: 'solutii',
      label: 'Solutions',
      items: [
        { label: 'Catalog Core', text: 'Complete, accurate product data on every channel.', href: '/#servicii' },
        { label: 'Google Shopping CSS', text: 'Distribution in Google Shopping through the CSS programme.', href: '/#servicii' },
        { label: 'Marketplaces', text: 'Products ready for eMAG and Trendyol.', href: '/#servicii' },
        { label: 'GEO Gateway', text: 'A catalog AI assistants can read.', href: '/#servicii' },
      ],
    },
    { label: 'How it works', href: '/#cum-lucram' },
    { label: 'Results', href: '/#dovezi' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'About us', href: '/#echipa' },
  ],
};

const UI = {
  ro: { home: 'CatyAI — pagina principală', nav: 'Navigare principală', mobileNav: 'Navigare mobilă', cta: 'Solicită o analiză', ctaLong: 'Solicită o analiză comercială', open: 'Deschide meniul', close: 'Închide meniul', lang: 'Limba' },
  en: { home: 'CatyAI — home page', nav: 'Main navigation', mobileNav: 'Mobile navigation', cta: 'Request an analysis', ctaLong: 'Request a commercial analysis', open: 'Open menu', close: 'Close menu', lang: 'Language' },
};

// Meniul în limba curentă, cu linkurile interne traduse (/en/... unde există pagina în engleză).
function menuFor(locale) {
  const loc = (item) => (item.external ? item : { ...item, href: localizePath(item.href, locale) });
  return MENU_COPY[locale].map((m) => (m.items ? { ...m, items: m.items.map(loc) } : loc(m)));
}

// Comutatorul RO / EN: duce la aceeași pagină în cealaltă limbă (sau la prima pagină, dacă nu există).
function LangSwitch({ pathname, locale, label }) {
  const base = stripLocale(pathname);
  const targets = { ro: localizePath(base, 'ro'), en: EN_PAGES.includes(base) ? localizePath(base, 'en') : '/en/' };
  return (
    <ul aria-label={label} className="flex items-center rounded-full bg-[#F1F5F9] p-0.5 text-[12.5px] font-bold">
      {['ro', 'en'].map((l) => (
        <li key={l}>
          <a href={targets[l]} hrefLang={l} lang={l} aria-current={locale === l ? 'true' : undefined}
            className={`block rounded-full px-2.5 py-1 uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930] ${locale === l ? 'bg-[#0B1930] text-white' : 'text-[#475569] hover:text-[#0B1930]'}`}>
            {l}
          </a>
        </li>
      ))}
    </ul>
  );
}

const linkProps = (item) => (item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {});

function Dropdown({ group, isOpen, onToggle, onClose }) {
  const id = `nav-${group.id}`;
  return (
    <li className="relative" onMouseEnter={() => onToggle(true)} onMouseLeave={() => onToggle(false)}>
      <button type="button" className="site-nav-link inline-flex items-center gap-1" aria-expanded={isOpen} aria-controls={id} onClick={() => onToggle(!isOpen)}>
        {group.label}
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div id={id} className={`site-dropdown ${isOpen ? 'is-open' : ''}`}>
        <ul className="w-[380px] rounded-2xl bg-white p-2 ring-1 ring-[#E2E8F0] shadow-[0_24px_48px_-24px_rgba(11,25,48,0.28)]">
          {group.items.map((item) => (
            <li key={item.label}>
              <a href={item.href} {...linkProps(item)} onClick={onClose} className="group/item block rounded-xl px-4 py-3 hover:bg-[#F5F7FA] focus-visible:bg-[#F5F7FA] focus-visible:outline-none">
                <span className="flex items-center gap-1.5 text-[15px] font-semibold text-[#0B1930]">
                  {item.label}
                  {item.external && <ArrowUpRight className="w-3.5 h-3.5 text-[#5B6779]" aria-hidden="true" />}
                </span>
                <span className="mt-0.5 block text-[14px] leading-snug text-[#4E5A6D]">{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileMenu({ onClose, menu, ui }) {
  return (
    <nav id="site-mobile-nav" aria-label={ui.mobileNav} className="xl:hidden border-t border-[#E2E8F0] bg-white max-h-[calc(100dvh-76px)] overflow-y-auto">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 py-6">
        {menu.filter((m) => m.items).map((group) => (
          <div key={group.label} className="mb-6">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#5B6779] mb-2">{group.label}</p>
            <ul>
              {group.items.map((item) => (
                <li key={item.label}>
                  <a href={item.href} {...linkProps(item)} onClick={onClose} className="flex items-center justify-between py-3 text-[17px] font-semibold text-[#0B1930] border-b border-[#F1F5F9]">
                    {item.label}
                    {item.external && <ArrowUpRight className="w-4 h-4 text-[#5B6779]" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <ul className="mb-6">
          {menu.filter((m) => !m.items).map((item) => (
            <li key={item.label}><a href={item.href} onClick={onClose} className="block py-3 text-[17px] font-semibold text-[#0B1930] border-b border-[#F1F5F9]">{item.label}</a></li>
          ))}
        </ul>
        <a href={AUDIT_URL} onClick={onClose} className="site-cta flex w-full justify-center !py-4 !text-[16px]">{ui.ctaLong} <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
      </div>
    </nav>
  );
}

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const navRef = useRef(null);
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const menu = menuFor(locale);
  const ui = UI[locale];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Închide dropdown-ul la Escape și la click în afara navigației.
  useEffect(() => {
    if (!openMenu) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpenMenu(null); };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, [openMenu]);

  const closeAll = () => { setOpenMenu(null); setIsMobileOpen(false); };

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 h-[76px] flex items-center justify-between gap-8">
        <a href={locale === 'en' ? '/en/' : '/'} aria-label={ui.home} className="flex items-center gap-4 shrink-0">
          <picture>
            <source srcSet="/brand/catyai-wordmark.webp" type="image/webp" />
            <img src="/brand/catyai-wordmark.png" alt="CatyAI" width="400" height="80" className="h-[34px] w-auto" />
          </picture>
          <span className="hidden 2xl:block h-7 w-px bg-[#E2E8F0]" aria-hidden="true" />
          <span className="hidden 2xl:block text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#4E5A6D] leading-tight">Commercial<br />Intelligence OS</span>
        </a>
        <nav ref={navRef} aria-label={ui.nav} className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {menu.map((item) => (item.items ? (
              <Dropdown key={item.label} group={item} isOpen={openMenu === item.label} onToggle={(v) => setOpenMenu(v ? item.label : null)} onClose={closeAll} />
            ) : (
              <li key={item.label}><a href={item.href} className="site-nav-link">{item.label}</a></li>
            )))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitch pathname={pathname} locale={locale} label={ui.lang} />
          <a href={AUDIT_URL} className="site-cta hidden sm:inline-flex">{ui.cta}</a>
          <button
            type="button"
            className="xl:hidden grid place-items-center w-11 h-11 rounded-xl text-[#0B1930] hover:bg-[#F5F7FA]"
            aria-expanded={isMobileOpen}
            aria-controls="site-mobile-nav"
            aria-label={isMobileOpen ? ui.close : ui.open}
            onClick={() => setIsMobileOpen((v) => !v)}
          >
            {isMobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {isMobileOpen && <MobileMenu onClose={closeAll} menu={menu} ui={ui} />}
    </header>
  );
}
