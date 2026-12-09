import { useLocation } from 'react-router-dom';
import ROUTE_PATHS from '../data/routePaths.json';

const PAGES = new Set(ROUTE_PATHS);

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

// Forma canonică a URL-urilor: slash final (S3 servește directorul /ruta/ cu 200 direct;
// /ruta primește 302). '/pricing' → '/pricing/'; '/' rămâne '/'.
export const withSlash = (path = '/') => (path === '' || path.endsWith('/') ? path || '/' : `${path}/`);
const withoutSlash = (path = '/') => (path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path);

// Adaugă slash final unui URL absolut catyai.io (păstrează #fragment și ?query).
export function canonicalUrl(url) {
  if (typeof url !== 'string' || !url.startsWith(SITE)) return url;
  const m = url.slice(SITE.length).match(/^([^?#]*)(.*)$/);
  return `${SITE}${withSlash(m[1] || '/')}${m[2]}`;
}

// '/en/pricing/' → '/pricing'; '/en/' → '/' (cheie internă, fără slash final)
export const stripLocale = (pathname = '/') => {
  const p = withoutSlash(pathname);
  return localeFromPath(p) === 'en' ? p.slice(3) || '/' : p;
};

// Traduce un href intern în limba cerută, doar pentru paginile care au versiune EN.
// Linkurile interne către paginile prerandate primesc slash final, în ambele limbi.
export function localizePath(href, locale) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  const hashAt = href.indexOf('#');
  const path = withoutSlash(hashAt === -1 ? href : href.slice(0, hashAt) || '/');
  const hash = hashAt === -1 ? '' : href.slice(hashAt);
  if (!PAGES.has(path)) return href;
  if (locale !== 'en' || !EN_PAGES.includes(path)) return `${withSlash(path)}${hash}`;
  return `${path === '/' ? '/en/' : `/en${path}/`}${hash}`;
}

// URL-urile absolute ale aceleiași pagini în ambele limbi (pentru canonical și hreflang).
export function pageUrls(pathname) {
  const base = stripLocale(pathname);
  return { ro: `${SITE}${withSlash(base)}`, en: `${SITE}${base === '/' ? '/en/' : `/en${base}/`}` };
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
