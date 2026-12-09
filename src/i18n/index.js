import { useLocation } from 'react-router-dom';

// i18n pentru site-ul CatyAI Commercial Intelligence OS (decizia ownerului, 9.12.2026):
// româna = limba de bază, pe URL-urile existente; engleza = secundară, sub prefixul /en.
// Limba se deduce din URL (nicio stare globală, nicio dependență nouă), deci e corectă și la prerandare.
//
// Folosire într-o componentă:
//   const COPY = { ro: { title: '…' }, en: { title: '…' } };
//   const c = useT(COPY);            // obiectul limbii curente (fallback: ro)
//   const href = useLocalize()('/pricing');   // '/pricing' sau '/en/pricing'

export const LOCALES = ['ro', 'en'];
export const DEFAULT_LOCALE = 'ro';
export const SITE = 'https://catyai.io';

// Paginile care au versiune în engleză. Linkurile spre alte pagini rămân neschimbate.
export const EN_PAGES = ['/', '/commercial-intelligence-os', '/profit-intelligence', '/catalog-intelligence', '/traffic-intelligence', '/pricing'];

export const localeFromPath = (pathname = '/') => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ro');

// '/en/pricing' → '/pricing'; '/en' → '/'
export const stripLocale = (pathname = '/') => (localeFromPath(pathname) === 'en' ? pathname.slice(3) || '/' : pathname);

// Traduce un href intern în limba cerută, doar pentru paginile care au versiune EN.
export function localizePath(href, locale) {
  if (locale !== 'en' || typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  const hashAt = href.indexOf('#');
  const path = hashAt === -1 ? href : href.slice(0, hashAt) || '/';
  const hash = hashAt === -1 ? '' : href.slice(hashAt);
  if (!EN_PAGES.includes(path)) return href;
  return `${path === '/' ? '/en' : `/en${path}`}${hash}`;
}

// URL-urile absolute ale aceleiași pagini în ambele limbi (pentru canonical și hreflang).
export function pageUrls(pathname) {
  const base = stripLocale(pathname);
  return { ro: `${SITE}${base}`, en: `${SITE}${base === '/' ? '/en' : `/en${base}`}` };
}

export function useLocale() {
  return localeFromPath(useLocation().pathname);
}

export function useT(copy) {
  const locale = useLocale();
  return copy[locale] ?? copy[DEFAULT_LOCALE];
}

export function useLocalize() {
  const locale = useLocale();
  return (href) => localizePath(href, locale);
}

// „1.799,00 lei” → „1,799.00 RON” pentru textele de preț afișate în engleză.
export const enMoney = (text) =>
  text.replace(/(\d{1,3}(?:\.\d{3})*)(?:,(\d{1,2}))?\s*lei\b/g, (_, int, dec) => `${int.replace(/\./g, ',')}${dec ? `.${dec}` : ''} RON`);
