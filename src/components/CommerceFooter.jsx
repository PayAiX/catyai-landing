import { ArrowUpRight, ArrowRight, Mail, Globe } from 'lucide-react';
import { AUDIT_URL } from '../data/links';
import '../pages/home-commerce/commerce.css';

// Footer unic catyai.io (cerut de owner 9.12.2026, folosit pe toate paginile prin FooterV9).
// Footer CatyAI Commerce — aceeași structură ca FooterV9 de pe catyai.io (bloc de deschidere,
// 4 coloane + brand, wordmark supradimensionat, rând legal), în pe fundal crem, cu accente bleumarin + portocaliu.
// Fără formular de newsletter fals și fără „All systems operational” / cifre live neverificate.

const COLUMNS = [
  {
    title: 'Servicii',
    links: [
      ['Catalog Core', '/#servicii'],
      ['Google Shopping CSS', '/#servicii'],
      ['Marketplace-uri', '/#servicii'],
      ['GEO Gateway', '/#servicii'],
      ['Commerce Intelligence', '/#servicii'],
    ],
  },
  {
    title: 'Platformă',
    links: [
      ['Commercial Intelligence OS', '/commercial-intelligence-os'],
      ['Profit Intelligence', '/profit-intelligence'],
      ['Catalog Intelligence', '/catalog-intelligence'],
      ['Traffic Intelligence', '/traffic-intelligence'],
      ['CatyAI Shop · Agentic Marketplace', 'https://shop.catyai.io/'],
      ['Audit automat gratuit', AUDIT_URL],
    ],
  },
  {
    title: 'Companie',
    links: [
      ['Cum funcționează', '/#cum-lucram'],
      ['Rezultate', '/#dovezi'],
      ['Prețuri', '/pricing'],
      ['Despre noi', '/about'],
      ['Contact', 'mailto:contact@catyai.io'],
    ],
  },
  {
    title: 'Resurse',
    links: [
      ['Blog', '/blog'],
      ['Documentație', 'https://docs.catyai.io'],
      ['Analiza catalogului', AUDIT_URL],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['Confidențialitate', '/privacy'],
      ['Termeni', '/terms'],
      ['GDPR', '/gdpr'],
    ],
  },
];

const SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/payai-x',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'Medium',
    href: 'https://medium.com/@adrianvitan',
    path: 'M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z',
  },
];

const isExternal = (href) => href.startsWith('http');

// Învelit în .cc: variabilele de culoare și tipografia footerului sunt definite pe .cc,
// astfel încât footerul arată identic și pe paginile care nu folosesc CommerceShell.

export default function CommerceFooter() {
  return (
    <div className="cc">
    <footer className="cc-footer" aria-labelledby="cc-footer-title">
      {/* Bloc de deschidere: mesaj + pas următor */}
      <div className="cc-wrap py-16 grid md:grid-cols-2 gap-10 border-b cc-footer-sep">
        <div>
          <p className="cc-footer-kicker mb-4">Intelligence. Growth. Profit.</p>
          <h2 id="cc-footer-title" className="cc-display text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-3">
            Transformă datele comerciale<br />în decizii mai bune.
          </h2>
          <p className="text-[var(--cc-footer-ink)] max-w-md">
            Începe cu o analiză a catalogului: ce date lipsesc, ce produse merită corectate și unde se pierde vizibilitate.
          </p>
        </div>
        <div className="flex flex-col justify-center gap-3 md:items-end">
          <a href={AUDIT_URL} className="cc-btn cc-btn-primary">
            Solicită analiza catalogului <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" />
          </a>
          <a href="mailto:contact@catyai.io" className="cc-footer-link text-sm">
            <Mail className="w-4 h-4" aria-hidden="true" /> contact@catyai.io
          </a>
        </div>
      </div>

      {/* Coloane */}
      <div className="cc-wrap py-16 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.6fr_repeat(5,1fr)] gap-10">
        <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
          <img src="/brand/catyai-logo-v3.png" alt="CatyAI — Commercial Intelligence OS" width="896" height="200" loading="lazy" className="h-12 w-auto mb-5" />
          <p className="text-sm leading-relaxed text-[var(--cc-footer-ink)] max-w-xs mb-6">
            Serviciu administrat de catalog și distribuție pentru magazine online cu sute sau mii de produse.
          </p>
          <div className="flex items-center gap-3">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} className="cc-footer-social" aria-label={s.label} target="_blank" rel="noopener noreferrer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d={s.path} /></svg>
              </a>
            ))}
            <a href="mailto:contact@catyai.io" className="cc-footer-social" aria-label="E-mail">
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} >
            <h3 className="cc-footer-col-title">{col.title}</h3>
            <ul className="space-y-3 text-sm">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="cc-footer-link" {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {label} <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Wordmark supradimensionat, ca pe footer-ul actual */}
      <div className="overflow-hidden -mb-4 select-none pointer-events-none" aria-hidden="true">
        <div className="cc-footer-wordmark">Caty<span>AI</span></div>
      </div>

      {/* Rând legal */}
      <div className="border-t cc-footer-sep bg-[var(--cc-footer-bg-2)]">
        <div className="cc-wrap py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-[var(--cc-footer-mute)]">
          <span>© {new Date().getFullYear()} PayAi-X S.R.L. · CatyAI Commerce · contact@catyai.io</span>
          <span className="flex items-center gap-1.5"><Globe className="w-3 h-3" aria-hidden="true" /> România · RO</span>
        </div>
      </div>
    </footer>
    </div>
  );
}
