import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import SEO from '../../components/SEO';
import { CommerceHeader } from './HeaderHero';
import FooterV9 from '../../components/FooterV9';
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

export default function CommerceShell({ url, title, description, seo = {}, footerCta = true, children }) {
  useReveal();
  useWhiteBody();
  return (
    <>
      <SEO url={url} title={title} description={description} image="https://catyai.io/og-image.png" lang="ro" {...seo} />
      <Helmet>
        <html lang="ro" />
        <title>{title}</title>
        <link rel="canonical" href={url} />
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/brand/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/brand/apple-touch-icon.png" />
        <link rel="preload" as="image" href="/brand/catyai-logo-v3.png" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
      </Helmet>
      <div className="cc min-h-screen">
        <a href="#continut" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-white px-4 py-2 rounded-lg font-semibold">Sari la conținut</a>
        <CommerceHeader />
        <main id="continut">{children}</main>
      </div>
      <FooterV9 lang="ro" theme="commerce" showPreFooter={footerCta} />
    </>
  );
}
