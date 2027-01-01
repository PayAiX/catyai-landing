// „Ecosistemul tehnologic CatyAI” — datele secțiunii (mandat OFFICIAL BRAND ASSETS, 9.12.2026).
// Fișierele sunt în public/images/brands/<categorie>/; sursa și drepturile fiecăruia: BRAND-ASSETS.md.
// `size` = înălțimea de afișare, pentru fișierele oficiale cu margini interne mari.
// `logo: null` = nu avem încă fișierul oficial; se afișează numele, fără logo improvizat.
//
// Grupul „Tehnologii AI utilizate” a fost scos la cererea ownerului (9.12.2026).
// Statut (corecție legal & trust, 9.12.2026): Anthropic și OpenAI apăreau ca tehnologii utilizate.
// Confirmare owner (1.01.2027): Google (CSS), Anthropic și OpenAI sunt parteneri; apar așa în HERO_STRIP.partners. Google CSS Partner apare ca text, fără insignă neautorizată. Google Partner NU apare (neconfirmat). Pe prima pagină, eMAG = la cerere.
// Confirmare owner (1.01.2027): Shopify, WooCommerce, Meta, ChatGPT Ads și TikTok Ads sunt integrate; apar în „Sisteme integrate”
// (ci-os/channels.js le arată încă „Planificat”).
// Gemini, SmartBill, FGO, AWS și Cloudflare au fișiere în bibliotecă, dar nu sunt afișate: Gemini nu apare
// în rutarea LLM a platformei, iar SmartBill/FGO nu sunt integrări confirmate în cod.

const B = '/images/brands';

// Secțiunea „Tehnologie proprie. Ecosistem global.” (mandat corectiv 9.12.2026): trei grupuri.
// `h` = înălțimea de afișare în px (proporțiile se păstrează); `label` = numele scris lângă simbol,
// doar pentru mărcile al căror logo oficial e simbolul (ChatGPT). `logo: null` = lipsește fișierul oficial.
export const ECOSYSTEM = [
  {
    id: 'certified',
    title: 'Program Google',
    note: 'Distribuție în Google Shopping prin programul Comparison Shopping Service',
    items: [
      { name: 'Google CSS Partner', logo: null, status: 'Certificare Google' },
    ],
  },
  {
    id: 'used',
    title: 'Platforme și tehnologii utilizate',
    note: 'Integrări operaționale, eMAG la cerere și modele AI folosite de platformă',
    items: [
      { name: 'Google Shopping', logo: `${B}/advertising/google-shopping.svg`, w: 225, h: 37, hPx: 26 },
      { name: 'Google Ads', logo: `${B}/advertising/google-ads.svg`, w: 251, h: 313, hPx: 34, label: 'Google Ads' },
      { name: 'Google Merchant Center', logo: null },
      { name: 'GoMag', logo: `${B}/commerce/gomag.svg`, w: 101, h: 34, hPx: 34 },
      { name: 'eMAG', logo: `${B}/marketplace/emag.svg`, w: 500, h: 133, hPx: 28 },
      { name: 'Trendyol', logo: `${B}/marketplace/trendyol.svg`, w: 111, h: 45, hPx: 32 },
      { name: 'OpenAI', logo: `${B}/ai/openai.svg`, w: 1212, h: 542, hPx: 46 },
      { name: 'ChatGPT', logo: `${B}/ai/openai-blossom.svg`, w: 716, h: 716, hPx: 40, label: 'ChatGPT' },
      { name: 'Anthropic', logo: `${B}/ai/anthropic.svg`, w: 1024, h: 115, hPx: 16 },
      { name: 'Claude', logo: `${B}/ai/claude.svg`, w: 690, h: 148, hPx: 24 },
    ],
  },
  {
    id: 'integrated',
    title: 'Sisteme integrate',
    note: 'Magazine online și canale de publicitate conectate la platformă',
    items: [
      { name: 'Shopify', logo: `${B}/commerce/shopify.svg`, w: 500, h: 143, hPx: 30, status: 'Integrat' },
      { name: 'WooCommerce', logo: `${B}/commerce/woocommerce.svg`, w: 95, h: 26, hPx: 26, status: 'Integrat' },
      { name: 'Meta', logo: `${B}/advertising/meta.svg`, w: 948, h: 191, hPx: 24, status: 'Integrat' },
      { name: 'ChatGPT Ads', logo: `${B}/ai/openai-blossom.svg`, w: 716, h: 716, hPx: 38, label: 'ChatGPT Ads', status: 'Integrat' },
      { name: 'TikTok Ads', logo: `${B}/advertising/tiktok.svg`, w: 1000, h: 291, hPx: 26, status: 'Integrat' },
    ],
  },
];

// Banda de credibilitate de sub vitrina din hero (PREMIUM HERO RECONSTRUCTION, 9.12.2026).
// A = statut confirmat de owner (aceeași bază ca ECOSYSTEM.certified); fără insigne oficiale recreate:
// insignele Google / Anthropic / OpenAI se pun doar din fișierele oficiale, cu drept de utilizare.
// Google Partner (Google Ads) NU apare până la confirmarea ownerului.
// B = platforme și tehnologii folosite efectiv (fără statut de partener).
export const HERO_STRIP = {
  partners: {
    title: 'Partenerii noștri: Google, Anthropic și OpenAI',
    items: [
      { name: 'Google CSS Partner', badge: 'Partener Google CSS', logo: null, text: 'Suntem partener Google CSS: produsele clienților ajung în Google Shopping prin programul Comparison Shopping Service.' },
      { name: 'Anthropic', badge: 'Partener Anthropic', logo: `${B}/ai/anthropic.svg`, w: 1024, h: 115, size: 'h-[18px]', text: 'Suntem partener Anthropic: modelele Claude susțin analizele și asistenții comerciali ai platformei.' },
      { name: 'OpenAI', badge: 'Partener OpenAI', logo: `${B}/ai/openai.svg`, w: 1212, h: 542, size: 'h-14', text: 'Suntem partener OpenAI: modelele OpenAI sunt folosite în platforma CatyAI.' },
    ],
  },
  platforms: {
    title: 'Platforme și tehnologii utilizate',
    items: [
      { name: 'Google Shopping', logo: `${B}/advertising/google-shopping.svg`, w: 225, h: 37, size: 'h-[22px]' },
      { name: 'Google Ads', logo: `${B}/advertising/google-ads.svg`, w: 251, h: 313, size: 'h-7', label: 'Google Ads' },
      { name: 'Merchant Center', logo: null },
      { name: 'eMAG', logo: `${B}/marketplace/emag.svg`, w: 500, h: 133, size: 'h-6' },
      { name: 'Trendyol', logo: `${B}/marketplace/trendyol.svg`, w: 111, h: 45, size: 'h-7' },
      { name: 'GoMag', logo: `${B}/commerce/gomag.svg`, w: 101, h: 34, size: 'h-8' },
      { name: 'ChatGPT', logo: `${B}/ai/openai-blossom.svg`, w: 716, h: 716, size: 'h-8', label: 'ChatGPT' },
      { name: 'Claude', logo: `${B}/ai/claude.svg`, w: 690, h: 148, size: 'h-[18px]' },
    ],
  },
};

// ── English (i18n, 9.12.2026): doar textele; logo-urile, dimensiunile și statutul rămân aceleași. ──
// `status` rămâne cheia în română (culoarea punctului); eticheta afișată e `statusLabel`.
const GROUP_EN = {
  certified: { title: 'Google program', note: 'Distribution in Google Shopping through the Comparison Shopping Service program' },
  used: { title: 'Platforms and technologies used', note: 'Operational integrations, eMAG on request and AI models used by the platform' },
  integrated: { title: 'Integrated systems', note: 'Online stores and advertising channels connected to the platform' },
};
const STATUS_EN = { 'Certificare Google': 'Google certification', Integrat: 'Integrated', Partener: 'Partner' };
const SCOPE_EN = {
  Meta: 'Facebook and Instagram, on request',
  'ChatGPT Ads': 'Campaign reporting, on request',
};

export const ECOSYSTEM_EN = ECOSYSTEM.map((g) => ({
  ...g,
  ...GROUP_EN[g.id],
  items: g.items.map((item) => ({
    ...item,
    ...(item.status ? { statusLabel: STATUS_EN[item.status] ?? item.status } : {}),
    ...(SCOPE_EN[item.name] ? { scope: SCOPE_EN[item.name] } : {}),
  })),
}));

const STRIP_TEXT_EN = {
  'Google CSS Partner': { badge: 'Google CSS Partner', text: 'We are a Google CSS Partner: our clients’ products reach Google Shopping through the Comparison Shopping Service program.' },
  Anthropic: { badge: 'Anthropic partner', text: 'We are an Anthropic partner: Claude models power the platform’s analyses and commercial assistants.' },
  OpenAI: { badge: 'OpenAI partner', text: 'We are an OpenAI partner: OpenAI models are used in the CatyAI platform.' },
};

export const HERO_STRIP_EN = {
  partners: {
    title: 'Our partners: Google, Anthropic and OpenAI',
    items: HERO_STRIP.partners.items.map((item) => ({ ...item, ...STRIP_TEXT_EN[item.name] })),
  },
  platforms: { ...HERO_STRIP.platforms, title: 'Platforms and technologies used' },
};
