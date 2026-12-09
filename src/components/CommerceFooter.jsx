import { ArrowUpRight, Mail, Globe } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { AUDIT_URL } from '../data/links';
import { localeFromPath, localizePath } from '../i18n';
import '../pages/home-commerce/commerce.css';

// Footer unic catyai.io (cerut de owner 9.12.2026, folosit pe toate paginile prin FooterV9).
// Footer Deep Navy #071222 (corecție senior 9.12.2026): coloane + brand și rând legal. Fără bloc CTA
// (fiecare pagină își are CTA-ul final) și fără wordmark supradimensionat.
// Fără formular de newsletter fals și fără „All systems operational” / cifre live neverificate.

const COLUMNS = {
  ro: [
    { title: 'Servicii', links: [['Catalog Core', '/#servicii'], ['Google Shopping CSS', '/#servicii'], ['Marketplace-uri', '/#servicii'], ['GEO Gateway', '/#servicii'], ['Commerce Intelligence', '/#servicii']] },
    { title: 'Platformă', links: [['Commercial Intelligence OS', '/commercial-intelligence-os'], ['Profit Intelligence', '/profit-intelligence'], ['Catalog Intelligence', '/catalog-intelligence'], ['Traffic Intelligence', '/traffic-intelligence'], ['CatyAI Shop · Agentic Marketplace', 'https://shop.catyai.io/'], ['Audit automat gratuit', AUDIT_URL]] },
    { title: 'Companie', links: [['Cum funcționează', '/#cum-lucram'], ['Rezultate', '/#dovezi'], ['Prețuri', '/pricing'], ['Despre noi', '/about'], ['Contact', 'mailto:contact@catyai.io']] },
    { title: 'Resurse', links: [['Blog', '/blog'], ['Documentație', 'https://docs.catyai.io']] },
    { title: 'Legal', links: [['Confidențialitate', '/privacy'], ['Termeni', '/terms'], ['GDPR', '/gdpr']] },
  ],
  en: [
    { title: 'Services', links: [['Catalog Core', '/#servicii'], ['Google Shopping CSS', '/#servicii'], ['Marketplaces', '/#servicii'], ['GEO Gateway', '/#servicii'], ['Commerce Intelligence', '/#servicii']] },
    { title: 'Platform', links: [['Commercial Intelligence OS', '/commercial-intelligence-os'], ['Profit Intelligence', '/profit-intelligence'], ['Catalog Intelligence', '/catalog-intelligence'], ['Traffic Intelligence', '/traffic-intelligence'], ['CatyAI Shop · Agentic Marketplace', 'https://shop.catyai.io/'], ['Free automated audit', AUDIT_URL]] },
    { title: 'Company', links: [['How it works', '/#cum-lucram'], ['Results', '/#dovezi'], ['Pricing', '/pricing'], ['About us', '/about'], ['Contact', 'mailto:contact@catyai.io']] },
    { title: 'Resources', links: [['Blog', '/blog'], ['Documentation', 'https://docs.catyai.io']] },
    { title: 'Legal', links: [['Privacy', '/privacy'], ['Terms', '/terms'], ['GDPR', '/gdpr']] },
  ],
};

const TEXT = {
  ro: { footer: 'Subsol CatyAI', about: 'Serviciu administrat de catalog și distribuție pentru magazine online cu sute sau mii de produse.', email: 'E-mail', country: 'România · RO' },
  en: { footer: 'CatyAI footer', about: 'A managed catalog and distribution service for online stores with hundreds or thousands of products.', email: 'Email', country: 'Romania' },
};

const SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/payai-x',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@CatyAI-c5n',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
];

const isExternal = (href) => href.startsWith('http');

// Învelit în .cc: variabilele de culoare și tipografia footerului sunt definite pe .cc,
// astfel încât footerul arată identic și pe paginile care nu folosesc CommerceShell.

export default function CommerceFooter() {
  const locale = localeFromPath(useLocation().pathname);
  const t = TEXT[locale];
  return (
    <div className="cc">
    <footer className="cc-footer" aria-label={t.footer}>
      {/* Coloane */}
      <div className="cc-wrap py-14 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.6fr_repeat(5,1fr)] gap-10">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <img src="/brand/catyai-logo-on-navy.png" alt="CatyAI — Commercial Intelligence OS" width="896" height="200" loading="lazy" className="h-11 w-auto mb-5" />
          <p className="text-sm leading-relaxed text-[var(--cc-footer-ink)] max-w-xs mb-6">
            {t.about}
          </p>
          <div className="flex items-center gap-3">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} className="cc-footer-social" aria-label={s.label} target="_blank" rel="noopener noreferrer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d={s.path} /></svg>
              </a>
            ))}
            <a href="mailto:contact@catyai.io" className="cc-footer-social" aria-label={t.email}>
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        {COLUMNS[locale].map((col) => (
          <nav key={col.title} aria-label={col.title} >
            <h3 className="cc-footer-col-title">{col.title}</h3>
            <ul className="space-y-3 text-sm">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <a href={localizePath(href, locale)} className="cc-footer-link" {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {label}{isExternal(href) && <ArrowUpRight className="w-3 h-3" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Rând legal */}
      <div className="border-t cc-footer-sep bg-[var(--cc-footer-bg-2)]">
        <div className="cc-wrap py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-[var(--cc-footer-mute)]">
          <span>© {import.meta.env.VITE_BUILD_YEAR} PayAi-X S.R.L. · CatyAI Commerce · contact@catyai.io</span>
          <span className="flex items-center gap-1.5"><Globe className="w-3 h-3" aria-hidden="true" /> {t.country}</span>
        </div>
      </div>
    </footer>
    </div>
  );
}
