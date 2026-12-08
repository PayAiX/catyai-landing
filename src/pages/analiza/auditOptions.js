// Valorile de calificare pentru formularul de analiză a catalogului.
// TREBUIE să rămână identice cu QUALIFICATION_OPTIONS din backend
// (Caty.AI src/api/leads/catalog-audit.js): orice altă valoare e respinsă cu 400.

export const PLATFORMS = ['GoMag', 'Shopify', 'WooCommerce', 'MerchantPro', 'Altă platformă'];

export const CHANNELS = [
  { v: 'site', l: 'Site-ul propriu' },
  { v: 'emag', l: 'eMAG' },
  { v: 'trendyol', l: 'Trendyol' },
  { v: 'altele', l: 'Alte canale' },
];

export const CATALOG_SIZES = [
  { v: 'sub-500', l: 'Sub 500 de produse' },
  { v: '500-2000', l: '500 – 2.000 de produse' },
  { v: 'peste-2000', l: 'Peste 2.000 de produse' },
];

export const MONTHLY_SALES = [
  { v: 'sub-50k', l: 'Sub 50.000 lei / lună' },
  { v: '50k-200k', l: '50.000 – 200.000 lei / lună' },
  { v: 'peste-200k', l: 'Peste 200.000 lei / lună' },
];

export const PAIN_POINTS = [
  { v: 'timp-produse', l: 'Nu am timp să urc și să întrețin produsele' },
  { v: 'reclame-fara-rezultat', l: 'Reclamele nu aduc vânzări pe cât costă' },
  { v: 'invizibil-ai-google', l: 'Nu apar în ChatGPT sau în Google Shopping' },
  { v: 'stoc-facturi-canale', l: 'Stocul și facturile pe mai multe canale îmi iau prea mult timp' },
];
