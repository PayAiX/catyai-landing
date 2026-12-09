// Datele de identificare ale operatorului, din registrul public ANAF (verificate la 8.12.2026, CUI 48134813).
// Adresele de email sunt cele folosite deja în documentele legale anterioare.

export const COMPANY = {
  name: 'PAYAI-X S.R.L.',
  cui: '48134813',
  regCom: 'J2023008653407',
  address: 'Str. Trapezului nr. 2, bl. M6, sc. C, et. 6, ap. 113, Sector 3, București, România',
  privacyEmail: 'privacy@payai-x.com',
  dpoEmail: 'dpo@payai-x.com',
  legalEmail: 'legal@payai-x.com',
  contactEmail: 'contact@payai-x.com',
};

// Afișează banda „în curs de revizuire juridică” până când un jurist validează textele în română.
export const LEGAL_REVIEW_PENDING = true;

export const LEGAL_PAGES = [
  { href: '/privacy/', label: 'Politica de confidențialitate' },
  { href: '/terms/', label: 'Termeni și condiții' },
  { href: '/gdpr/', label: 'Politica GDPR' },
];
