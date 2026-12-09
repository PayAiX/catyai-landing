// Formatare numerică (ro-RO) și containerul comun ale paginii Profit Intelligence.

const LEI = new Intl.NumberFormat('ro-RO', { maximumFractionDigits: 0 });
const LEI2 = new Intl.NumberFormat('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const DEC = new Intl.NumberFormat('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const lei = (n) => `${n < 0 ? '−' : ''}${LEI.format(Math.abs(n))} lei`;
export const lei2 = (n) => `${n < 0 ? '−' : ''}${LEI2.format(Math.abs(n))} lei`;
export const dec = (n) => DEC.format(n);

export const WRAP = 'mx-auto max-w-[1360px] px-5 md:px-8';
