import { ShoppingCart, Store, MessageSquareText } from 'lucide-react';

// Canalele CatyAI, pe categorii, cu statutul real (sursa unică pentru CI OS și prima pagină).
// Shopify (aplicație CatyAI, src/api/shopify-app) și WooCommerce (conector comenzi + write-back) = active,
// confirmat de owner 9.12.2026 și verificat în codul Caty.AI.
// Meta = aplicația Meta din app.catyai.io (Facebook Login: pagini, Messenger, Instagram DM; src/api/admin/meta-connect.js),
// fără gestionare de campanii Meta Ads. ChatGPT Ads = adaptor OpenAI Advertiser API, doar citire
// (src/services/ads/openai-ads-adapter.js). TikTok Ads = planificat (în cod există doar tendințe TikTok).
// Feedul pentru asistenții AI NU este integrarea ChatGPT Ads.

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
