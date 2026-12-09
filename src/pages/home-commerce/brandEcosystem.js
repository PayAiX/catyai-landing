// „Ecosistemul tehnologic CatyAI” — datele secțiunii (mandat OFFICIAL BRAND ASSETS, 9.12.2026).
// Fișierele sunt în public/images/brands/<categorie>/; sursa și drepturile fiecăruia: BRAND-ASSETS.md.
// `size` = înălțimea de afișare, pentru fișierele oficiale cu margini interne mari.
// `logo: null` = nu avem încă fișierul oficial; se afișează numele, fără logo improvizat.
//
// Statut: parteneriatele Anthropic și OpenAI și certificarea Google CSS Partner sunt confirmate de owner
// (9.12.2026). Google Partner NU apare (neconfirmat). Integrările urmează statutul din ci-os/channels.js.
// Gemini, SmartBill, FGO, AWS și Cloudflare au fișiere în bibliotecă, dar nu sunt afișate: Gemini nu apare
// în rutarea LLM a platformei, iar SmartBill/FGO nu sunt integrări confirmate în cod.

const B = '/images/brands';

export const ECOSYSTEM = [
  {
    id: 'certified',
    title: 'Certificări și parteneriate confirmate',
    items: [
      { name: 'Google CSS Partner', logo: null, note: 'Certificare Google' },
      { name: 'Anthropic', logo: `${B}/ai/anthropic.svg`, w: 1024, h: 115, note: 'Partener' },
      { name: 'OpenAI', logo: `${B}/ai/openai.svg`, w: 1212, h: 542, size: 'h-16', note: 'Partener' },
    ],
  },
  {
    id: 'live',
    title: 'Integrări comerciale operaționale',
    items: [
      { name: 'Google Ads', logo: `${B}/advertising/google-ads.svg`, w: 251, h: 313, size: 'h-14', note: 'Integrare activă' },
      { name: 'Google Merchant Center', logo: null, note: 'Integrare activă' },
      { name: 'Google Shopping CSS', logo: null, note: 'Integrare activă' },
      { name: 'GoMag', logo: null, note: 'Integrare activă' },
      { name: 'eMAG', logo: `${B}/marketplace/emag.svg`, w: 500, h: 133, note: 'Integrare activă' },
      { name: 'Trendyol', logo: `${B}/marketplace/trendyol.svg`, w: 111, h: 45, size: 'h-9', note: 'Integrare activă' },
    ],
  },
  {
    id: 'ai',
    title: 'Tehnologii AI utilizate',
    items: [
      { name: 'Claude', logo: `${B}/ai/claude.svg`, w: 690, h: 148, note: 'Modele Anthropic' },
      { name: 'GPT', logo: `${B}/ai/openai-blossom.svg`, w: 716, h: 716, label: 'GPT', note: 'Modele OpenAI' },
    ],
  },
  {
    id: 'next',
    title: 'Integrări în dezvoltare',
    items: [
      { name: 'Shopify', logo: `${B}/commerce/shopify.svg`, w: 500, h: 143, note: 'Integrare parțială' },
      { name: 'WooCommerce', logo: `${B}/commerce/woocommerce.svg`, w: 95, h: 26, note: 'Integrare parțială' },
      { name: 'Meta Ads', logo: `${B}/advertising/meta.svg`, w: 948, h: 191, note: 'Planificat' },
      { name: 'TikTok Ads', logo: `${B}/advertising/tiktok.svg`, w: 1000, h: 291, note: 'Planificat' },
      { name: 'ChatGPT Ads', logo: `${B}/ai/openai-blossom.svg`, w: 716, h: 716, label: 'ChatGPT Ads', note: 'Planificat' },
    ],
  },
];
