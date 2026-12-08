import { PLANS, OPTIONS, COMMISSION, CONTRACT, GRID_DATE } from '../../data/commercialOffer';

// Secțiunea de prețuri a paginii /campanii, construită din sursa canonică (grila oficială 14.10.2026),
// ca /campanii, homepage și /pricing să arate aceleași prețuri. Doar textele sunt traduse aici.

const fmt = (n, lang) => new Intl.NumberFormat(lang === 'en' ? 'en-GB' : `${lang}-${lang.toUpperCase()}`).format(n);
const eur = (n, lang) => (lang === 'en' ? `€${fmt(n, lang)}` : `${fmt(n, 'ro')}€`);

const L = {
  en: {
    sub: 'One-time setup + monthly subscription + commission on the sales brought by the channels we manage. Prices depend only on catalog size.',
    adBudget: ' of sales brought',
    upTo: (n) => `up to ${n} products`, range: (a, b) => `${a}–${b} products`, over: (n) => `over ${n} products`,
    included: (n) => `${n} new products included / month`, base: 'Catalog audit, daily Google Shopping feed, AI feed, monthly report',
    custom: 'custom', entFeatures: ['Custom setup, subscription and quota', 'After the catalog analysis'],
    addons: [
      { h: 'Marketplaces and invoicing', p: (o) => `eMAG ${o.emag}/month · Trendyol ${o.trendyol}/month + ${o.trendyolSetup} setup · SmartBill/FGO invoicing ${o.inv}/month + ${o.invSetup} setup.` },
      { h: 'Products above the included quota', p: (o) => `${o.extra} per product (${o.extraVar} per product with variants).` },
    ],
    note: (m, d) => `Official grid of ${GRID_DATE}. Setup paid at signing; ${m}-month contract with automatic renewal and ${d}-day notice. The ad budget is paid separately, directly to the platforms. Prices exclude VAT.`,
  },
  ro: {
    sub: 'Setup unic + abonament lunar + comision din vânzările aduse de canalele administrate de noi. Prețul depinde doar de mărimea catalogului.',
    adBudget: ' din vânzările aduse',
    upTo: (n) => `până la ${n} de produse`, range: (a, b) => `${a}–${b} de produse`, over: (n) => `peste ${n} de produse`,
    included: (n) => `${n} produse noi incluse / lună`, base: 'Audit catalog, feed zilnic Google Shopping, feed pentru asistenții AI, raport lunar',
    custom: 'personalizat', entFeatures: ['Setup, abonament și cotă personalizate', 'După analiza catalogului'],
    addons: [
      { h: 'Marketplace-uri și facturare', p: (o) => `eMAG ${o.emag}/lună · Trendyol ${o.trendyol}/lună + ${o.trendyolSetup} setup · facturare SmartBill/FGO ${o.inv}/lună + ${o.invSetup} setup.` },
      { h: 'Produse peste cota inclusă', p: (o) => `${o.extra} / produs (${o.extraVar} / produs cu variante).` },
    ],
    note: (m, d) => `Grila oficială din ${GRID_DATE}. Setup plătit la semnare; contract de ${m} luni, cu reînnoire automată și preaviz de ${d} de zile. Bugetul de reclame se plătește separat, direct platformelor. Prețurile nu includ TVA.`,
  },
  es: {
    sub: 'Setup único + suscripción mensual + comisión sobre las ventas generadas por los canales que gestionamos. El precio depende solo del tamaño del catálogo.',
    adBudget: ' de las ventas generadas',
    upTo: (n) => `hasta ${n} productos`, range: (a, b) => `${a}–${b} productos`, over: (n) => `más de ${n} productos`,
    included: (n) => `${n} productos nuevos incluidos / mes`, base: 'Auditoría del catálogo, feed diario de Google Shopping, feed para IA, informe mensual',
    custom: 'personalizado', entFeatures: ['Setup, suscripción y cuota personalizados', 'Tras el análisis del catálogo'],
    addons: [
      { h: 'Marketplaces y facturación', p: (o) => `eMAG ${o.emag}/mes · Trendyol ${o.trendyol}/mes + ${o.trendyolSetup} setup · facturación SmartBill/FGO ${o.inv}/mes + ${o.invSetup} setup.` },
      { h: 'Productos por encima de la cuota', p: (o) => `${o.extra} por producto (${o.extraVar} por producto con variantes).` },
    ],
    note: (m, d) => `Tarifa oficial del ${GRID_DATE}. Setup pagado a la firma; contrato de ${m} meses con renovación automática y preaviso de ${d} días. El presupuesto publicitario se paga aparte, directamente a las plataformas. Precios sin IVA.`,
  },
  pt: {
    sub: 'Setup único + subscrição mensal + comissão sobre as vendas geradas pelos canais que gerimos. O preço depende apenas do tamanho do catálogo.',
    adBudget: ' das vendas geradas',
    upTo: (n) => `até ${n} produtos`, range: (a, b) => `${a}–${b} produtos`, over: (n) => `mais de ${n} produtos`,
    included: (n) => `${n} produtos novos incluídos / mês`, base: 'Auditoria do catálogo, feed diário Google Shopping, feed para IA, relatório mensal',
    custom: 'personalizado', entFeatures: ['Setup, subscrição e quota personalizados', 'Após a análise do catálogo'],
    addons: [
      { h: 'Marketplaces e faturação', p: (o) => `eMAG ${o.emag}/mês · Trendyol ${o.trendyol}/mês + ${o.trendyolSetup} setup · faturação SmartBill/FGO ${o.inv}/mês + ${o.invSetup} setup.` },
      { h: 'Produtos acima da quota incluída', p: (o) => `${o.extra} por produto (${o.extraVar} por produto com variantes).` },
    ],
    note: (m, d) => `Tabela oficial de ${GRID_DATE}. Setup pago na assinatura; contrato de ${m} meses com renovação automática e pré-aviso de ${d} dias. O orçamento publicitário é pago à parte, diretamente às plataformas. Preços sem IVA.`,
  },
  fr: {
    sub: 'Setup unique + abonnement mensuel + commission sur les ventes générées par les canaux que nous gérons. Le prix dépend uniquement de la taille du catalogue.',
    adBudget: ' des ventes générées',
    upTo: (n) => `jusqu'à ${n} produits`, range: (a, b) => `${a}–${b} produits`, over: (n) => `plus de ${n} produits`,
    included: (n) => `${n} nouveaux produits inclus / mois`, base: 'Audit du catalogue, flux Google Shopping quotidien, flux pour l\'IA, rapport mensuel',
    custom: 'sur mesure', entFeatures: ['Setup, abonnement et quota sur mesure', 'Après l\'analyse du catalogue'],
    addons: [
      { h: 'Marketplaces et facturation', p: (o) => `eMAG ${o.emag}/mois · Trendyol ${o.trendyol}/mois + ${o.trendyolSetup} setup · facturation SmartBill/FGO ${o.inv}/mois + ${o.invSetup} setup.` },
      { h: 'Produits au-delà du quota inclus', p: (o) => `${o.extra} par produit (${o.extraVar} par produit avec variantes).` },
    ],
    note: (m, d) => `Grille officielle du ${GRID_DATE}. Setup payé à la signature ; contrat de ${m} mois, renouvellement automatique, préavis de ${d} jours. Le budget publicitaire est payé à part, directement aux plateformes. Prix hors TVA.`,
  },
};

const EXTRA_VARIANT_PRICE = 8;

export function officialPricing(lang, base) {
  const l = L[lang] || L.en;
  const n = (x) => fmt(x, lang);
  const opt = Object.fromEntries(OPTIONS.map((o) => [o.id, o]));
  const o = {
    emag: eur(opt.emag.price, lang), trendyol: eur(opt.trendyol.price, lang), trendyolSetup: eur(opt.trendyol.setup, lang),
    inv: eur(opt.invoicing.price, lang), invSetup: eur(opt.invoicing.setup, lang),
    extra: eur(opt['extra-products'].price, lang), extraVar: eur(EXTRA_VARIANT_PRICE, lang),
  };
  const plans = PLANS.map((p) => ({
    name: p.name,
    sku: p.catalogMin === 0 ? l.upTo(n(p.catalogMax)) : l.range(n(p.catalogMin), n(p.catalogMax)),
    setup: eur(p.setup, lang),
    monthly: eur(p.monthly, lang),
    commission: COMMISSION.label,
    features: [l.included(p.includedNew), l.base],
  }));
  plans.push({ name: 'Enterprise', sku: l.over(n(50000)), setup: l.custom, monthly: '', commission: l.custom, features: l.entFeatures });
  return {
    ...base,
    sub: l.sub,
    badge: '',
    adBudget: l.adBudget,
    plans,
    addons: l.addons.map((a) => ({ h: a.h, p: a.p(o) })),
    note: l.note(CONTRACT.months, CONTRACT.noticeDays),
  };
}
