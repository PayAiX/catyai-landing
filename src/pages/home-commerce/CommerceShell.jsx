import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import SEO from '../../components/SEO';
import { CommerceHeader } from './HeaderHero';
import FooterV9 from '../../components/FooterV9';
import { localeFromPath, pageUrls } from '../../i18n';
import './commerce.css';

// Cadrul comun al paginilor CatyAI Commerce: SEO, fonturi, iconițe noi, header, footer,
// apariția la scroll. Fiecare pagină își dă doar conținutul.

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.cc-reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        observer.unobserve(e.target);
      }),
      { threshold: 0.12 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// Site-ul vechi pune fundal bleumarin pe <body>; paginile noi sunt pe alb (inclusiv la încărcare și overscroll).
function useWhiteBody() {
  useEffect(() => {
    const previous = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#ffffff';
    return () => { document.body.style.backgroundColor = previous; };
  }, []);
}

// `url` rămâne pentru compatibilitate; canonical și hreflang se calculează din URL-ul curent:
// fiecare limbă e canonică pentru ea însăși, iar x-default = româna (limba de bază).
export default function CommerceShell({ title, description, seo = {}, children }) {
  useReveal();
  useWhiteBody();
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const urls = pageUrls(pathname);
  const canonical = urls[locale];
  // seo.graph / seo.about pot fi funcții de contextul paginii (URL canonic, limbă, meta).
  const ctx = { url: canonical, locale, title, description };
  const entities = {
    graph: typeof seo.graph === 'function' ? seo.graph(ctx) : (seo.graph ?? []),
    about: typeof seo.about === 'function' ? seo.about(ctx) : (seo.about ?? null),
  };
  const skip = locale === 'en' ? 'Skip to content' : 'Sari la conținut';
  return (
    <>
      <SEO url={canonical} title={title} description={description} image="https://catyai.io/og-image.png" lang={locale} {...seo} {...entities} />
      <Helmet>
        <html lang={locale} />
        <title>{title}</title>
        <link rel="alternate" hrefLang="ro" href={urls.ro} />
        <link rel="alternate" hrefLang="en" href={urls.en} />
        <link rel="alternate" hrefLang="x-default" href={urls.ro} />
        <meta property="og:locale" content={locale === 'en' ? 'en_GB' : 'ro_RO'} />
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/brand/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/brand/apple-touch-icon.png" />
        <link rel="preload" as="image" href="/brand/catyai-logo-v3.png" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
      </Helmet>
      <div className="cc min-h-screen">
        <a href="#continut" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-white px-4 py-2 rounded-lg font-semibold">{skip}</a>
        <CommerceHeader />
        <main id="continut">{children}</main>
      </div>
      <FooterV9 />
    </>
  );
}
