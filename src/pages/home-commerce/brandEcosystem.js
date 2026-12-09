// „Ecosistemul tehnologic CatyAI” — datele secțiunii (mandat OFFICIAL BRAND ASSETS, 9.12.2026).
// Fișierele sunt în public/images/brands/<categorie>/; sursa și drepturile fiecăruia: BRAND-ASSETS.md.
// `size` = înălțimea de afișare, pentru fișierele oficiale cu margini interne mari.
// `logo: null` = nu avem încă fișierul oficial; se afișează numele, fără logo improvizat.
//
// Grupul „Tehnologii AI utilizate” a fost scos la cererea ownerului (9.12.2026).
// Statut: parteneriatele Anthropic și OpenAI și certificarea Google CSS Partner sunt confirmate de owner
// (9.12.2026). Google Partner NU apare (neconfirmat). Integrările urmează statutul din ci-os/channels.js (Shopify și WooCommerce active, owner 9.12.2026).
// Gemini, SmartBill, FGO, AWS și Cloudflare au fișiere în bibliotecă, dar nu sunt afișate: Gemini nu apare
// în rutarea LLM a platformei, iar SmartBill/FGO nu sunt integrări confirmate în cod.

const B = '/images/brands';

// Secțiunea „Tehnologie proprie. Ecosistem global.” (mandat corectiv 9.12.2026): trei grupuri.
// `h` = înălțimea de afișare în px (proporțiile se păstrează); `label` = numele scris lângă simbol,
// doar pentru mărcile al căror logo oficial e simbolul (ChatGPT). `logo: null` = lipsește fișierul oficial.
export const ECOSYSTEM = [
  {
    id: 'certified',
    title: 'Parteneriate și certificări oficiale',
    note: 'Statut confirmat de owner',
    items: [
      { name: 'Google CSS Partner', logo: null, status: 'Certificare Google' },
      { name: 'Anthropic', logo: `${B}/ai/anthropic.svg`, w: 1024, h: 115, hPx: 20, status: 'Partener' },
      { name: 'OpenAI', logo: `${B}/ai/openai.svg`, w: 1212, h: 542, hPx: 52, status: 'Partener' },
    ],
  },
  {
    id: 'used',
    title: 'Platforme și tehnologii utilizate',
    note: 'Integrări operaționale și modele AI folosite de platformă',
    items: [
      { name: 'Google Shopping', logo: `${B}/advertising/google-shopping.svg`, w: 225, h: 37, hPx: 26 },
      { name: 'Google Ads', logo: `${B}/advertising/google-ads.svg`, w: 251, h: 313, hPx: 34, label: 'Google Ads' },
      { name: 'Google Merchant Center', logo: null },
      { name: 'GoMag', logo: `${B}/commerce/gomag.svg`, w: 101, h: 34, hPx: 34 },
      { name: 'Shopify', logo: `${B}/commerce/shopify.svg`, w: 500, h: 143, hPx: 30 },
      { name: 'WooCommerce', logo: `${B}/commerce/woocommerce.svg`, w: 95, h: 26, hPx: 26 },
      { name: 'eMAG', logo: `${B}/marketplace/emag.svg`, w: 500, h: 133, hPx: 28 },
      { name: 'Trendyol', logo: `${B}/marketplace/trendyol.svg`, w: 111, h: 45, hPx: 32 },
      { name: 'OpenAI', logo: `${B}/ai/openai.svg`, w: 1212, h: 542, hPx: 46 },
      { name: 'ChatGPT', logo: `${B}/ai/openai-blossom.svg`, w: 716, h: 716, hPx: 40, label: 'ChatGPT' },
      { name: 'Anthropic', logo: `${B}/ai/anthropic.svg`, w: 1024, h: 115, hPx: 16 },
      { name: 'Claude', logo: `${B}/ai/claude.svg`, w: 690, h: 148, hPx: 24 },
      { name: 'Meta', logo: `${B}/advertising/meta.svg`, w: 948, h: 191, hPx: 24, scope: 'Facebook și Instagram, prin aplicația Meta CatyAI' },
      { name: 'ChatGPT Ads', logo: `${B}/ai/openai-blossom.svg`, w: 716, h: 716, hPx: 38, label: 'ChatGPT Ads', scope: 'Raportarea campaniilor (citire)' },
    ],
  },
  {
    id: 'next',
    title: 'Integrări în dezvoltare',
    note: 'Stadiul tehnic confirmat',
    items: [
      { name: 'TikTok Ads', logo: `${B}/advertising/tiktok.svg`, w: 1000, h: 291, hPx: 26, status: 'Planificat' },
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
    title: 'Parteneriate și certificări',
    items: [
      { name: 'Google CSS Partner', badge: 'Google CSS Partner', logo: `${B}/advertising/google-shopping.svg`, w: 225, h: 37, size: 'h-7', text: 'Partener Comparison Shopping Service: produsele clienților ajung în Google Shopping prin CatyAI.' },
      { name: 'Anthropic', badge: 'Anthropic · Partener', logo: `${B}/ai/anthropic.svg`, w: 1024, h: 115, size: 'h-[18px]', text: 'Modelele Claude susțin analizele și asistenții comerciali ai platformei.' },
      { name: 'OpenAI', badge: 'OpenAI · Partener', logo: `${B}/ai/openai.svg`, w: 1212, h: 542, size: 'h-14', text: 'Modelele OpenAI completează rutarea AI a platformei CatyAI.' },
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
