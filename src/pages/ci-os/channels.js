import { ShoppingCart, Store, MessageSquareText } from 'lucide-react';

// Canalele CatyAI, pe categorii, cu statutul real (sursa unică pentru CI OS și prima pagină).
// Statut confirmat de owner (9.12.2026). Meta = aplicația Meta CatyAI (pagini, Messenger, Instagram DM);
// ChatGPT Ads = raportare (citire). TikTok Ads = planificat.

export const STATUS = {
  active: { label: 'Integrare activă', dot: 'bg-[#10B981]', text: 'text-[#047857]' },
  partial: { label: 'Integrare parțială', dot: 'bg-[#F59E0B]', text: 'text-[#B45309]' },
  planned: { label: 'Planificat', dot: 'bg-[#CBD5E1] ring-1 ring-[#94A3B8]', text: 'text-[#64748B]' },
};

export const GROUPS = [
  {
    title: 'Publicitate și distribuție',
    items: [
      { name: 'Google Ads', mark: 'googleads', status: 'active' },
      { name: 'Google Merchant Center', mark: 'google', status: 'active' },
      { name: 'Google Shopping CSS', mark: 'google', status: 'active' },
      { name: 'Meta: Facebook și Instagram', mark: 'meta', status: 'active' },
      { name: 'ChatGPT Ads: raportare', icon: MessageSquareText, status: 'active' },
    ],
  },
  {
    title: 'Platforme eCommerce',
    items: [
      { name: 'GoMag', icon: ShoppingCart, status: 'active' },
      { name: 'Shopify', mark: 'shopify', status: 'active' },
      { name: 'WooCommerce', mark: 'woocommerce', status: 'active' },
    ],
  },
  {
    title: 'Marketplace Intelligence',
    items: [
      { name: 'eMAG', icon: Store, status: 'active' },
      { name: 'Trendyol', icon: Store, status: 'active' },
    ],
  },
  {
    title: 'Direcții de extindere',
    planned: true,
    items: [
      { name: 'TikTok Ads', mark: 'tiktok', status: 'planned' },
    ],
  },
];

// ── English (i18n, 9.12.2026): aceleași canale și statusuri, etichetele în engleză ──
const STATUS_LABEL_EN = { active: 'Active integration', partial: 'Partial integration', planned: 'Planned' };
export const STATUS_EN = Object.fromEntries(Object.entries(STATUS).map(([k, s]) => [k, { ...s, label: STATUS_LABEL_EN[k] }]));

const GROUP_TITLE_EN = ['Advertising and distribution', 'eCommerce platforms', 'Marketplace Intelligence', 'Expansion roadmap'];
const ITEM_NAME_EN = { 'Meta: Facebook și Instagram': 'Meta: Facebook and Instagram', 'ChatGPT Ads: raportare': 'ChatGPT Ads: reporting' };
export const GROUPS_EN = GROUPS.map((g, i) => ({
  ...g,
  title: GROUP_TITLE_EN[i],
  items: g.items.map((item) => ({ ...item, name: ITEM_NAME_EN[item.name] ?? item.name })),
}));
