// Firul de navigare al paginilor platformei (vizibil + BreadcrumbList JSON-LD), în limba paginii.
import { SITE, localizePath } from '../../i18n';

const LABELS = { ro: { home: 'CatyAI', platform: 'Platformă' }, en: { home: 'CatyAI', platform: 'Platform' } };

export const crumbs = (name, path, locale = 'ro') => {
  const l = LABELS[locale] ?? LABELS.ro;
  const item = (label, p) => { const href = localizePath(p, locale); return { name: label, path: href, url: `${SITE}${href === '/' ? '/' : href}` }; };
  return [item(l.home, '/'), item(l.platform, '/commercial-intelligence-os'), item(name, path)];
};
