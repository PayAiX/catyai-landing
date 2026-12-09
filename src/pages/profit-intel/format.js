// Formatare numerică (ro-RO) și containerul comun ale paginii Profit Intelligence.

const LEI = new Intl.NumberFormat('ro-RO', { maximumFractionDigits: 0 });
const LEI2 = new Intl.NumberFormat('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const DEC = new Intl.NumberFormat('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const lei = (n) => `${n < 0 ? '−' : ''}${LEI.format(Math.abs(n))} lei`;
export const lei2 = (n) => `${n < 0 ? '−' : ''}${LEI2.format(Math.abs(n))} lei`;
export const dec = (n) => DEC.format(n);

export const WRAP = 'mx-auto max-w-[1360px] px-5 md:px-8';

// Varianta pe limbă (i18n, 9.12.2026): aceleași valori; în engleză formatul numeric e en-GB
// (1,799.00) și moneda „RON”. Româna rămâne exact funcțiile de mai sus.
const EN0 = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });
const EN2 = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ron = (n) => `${n < 0 ? '−' : ''}${EN0.format(Math.abs(n))} RON`;
const ron2 = (n) => `${n < 0 ? '−' : ''}${EN2.format(Math.abs(n))} RON`;
const decEn = (n) => EN2.format(n);

export const moneyFor = (locale) => (locale === 'en' ? { lei: ron, lei2: ron2, dec: decEn } : { lei, lei2, dec });
