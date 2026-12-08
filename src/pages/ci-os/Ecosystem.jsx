import { ShoppingCart, Store, MessageSquareText } from 'lucide-react';
import { BRAND_MARKS } from './brandMarks';

// Channel Intelligence (P0, 9.12.2026): ecosistemul conectat, pe categorii comerciale, cu statutul real.
// Mărcile oficiale vin din Simple Icons (CC0) și sunt afișate monocrom; pentru GoMag, eMAG, Trendyol și
// ChatGPT nu există un SVG cu licență liberă — se folosește o iconiță neutră de categorie până la
// obținerea logo-urilor din kiturile oficiale de brand.
// Statut: Shopify și WooCommerce = parțial (până la confirmarea tehnică KIMI CTO); Meta, TikTok,
// ChatGPT Ads = planificat. Feedul pentru asistenții AI NU este integrarea ChatGPT Ads.

const STATUS = {
  active: { label: 'Integrare activă', dot: 'bg-[#10B981]', text: 'text-[#047857]' },
  partial: { label: 'Integrare parțială', dot: 'bg-[#F59E0B]', text: 'text-[#B45309]' },
  planned: { label: 'Planificat', dot: 'bg-[#CBD5E1] ring-1 ring-[#94A3B8]', text: 'text-[#64748B]' },
};

const GROUPS = [
  {
    title: 'Publicitate și distribuție',
    items: [
      { name: 'Google Ads', mark: 'googleads', status: 'active' },
      { name: 'Google Merchant Center', mark: 'google', status: 'active' },
      { name: 'Google Shopping CSS', mark: 'google', status: 'active' },
    ],
  },
  {
    title: 'Platforme eCommerce',
    items: [
      { name: 'GoMag', icon: ShoppingCart, status: 'active' },
      { name: 'Shopify', mark: 'shopify', status: 'partial' },
      { name: 'WooCommerce', mark: 'woocommerce', status: 'partial' },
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
      { name: 'Meta Ads', mark: 'meta', status: 'planned' },
      { name: 'TikTok Ads', mark: 'tiktok', status: 'planned' },
      { name: 'ChatGPT Ads', icon: MessageSquareText, status: 'planned' },
    ],
  },
];

function Mark({ item, muted }) {
  const color = muted ? '#94A3B8' : '#0B1930';
  if (item.mark) {
    return <svg viewBox="0 0 24 24" className={item.mark === 'woocommerce' ? 'w-11 h-11' : 'w-7 h-7'} fill={color} role="img" aria-label={`Logo ${item.name}`}><path d={BRAND_MARKS[item.mark]} /></svg>;
  }
  const Icon = item.icon;
  return <Icon className="w-7 h-7" style={{ color }} strokeWidth={1.75} aria-hidden="true" />;
}

function Integration({ item, muted }) {
  const s = STATUS[item.status];
  return (
    <li className="flex items-center gap-4 py-3">
      <span className={`grid place-items-center w-14 h-14 shrink-0 rounded-2xl ${muted ? 'bg-[#F8FAFC] ring-1 ring-dashed ring-[#E2E8F0]' : 'bg-[#F5F7FA]'}`}><Mark item={item} muted={muted} /></span>
      <span className="min-w-0">
        <span className={`block text-[17px] font-bold tracking-tight ${muted ? 'text-[#64748B]' : 'text-[#0B1930]'}`}>{item.name}</span>
        <span className={`mt-1 inline-flex items-center gap-2 text-[14px] font-medium ${s.text}`}><span className={`w-2 h-2 rounded-full ${s.dot}`} aria-hidden="true" />{s.label}</span>
      </span>
    </li>
  );
}

export default function Ecosystem() {
  return (
    <section aria-labelledby="ci-channels" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-12 md:mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#FF7900] mb-5">Channel Intelligence</p>
            <h2 id="ci-channels" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-[#0B1930]">Un ecosistem comercial conectat.</h2>
          </div>
          <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#475569]">Conectăm magazinul, catalogul, publicitatea și marketplace-urile pentru a susține decizii comerciale mai bine informate.</p>
        </div>
        <div className="cc-reveal rounded-[28px] ring-1 ring-[#E2E8F0] divide-y divide-[#E2E8F0] overflow-hidden">
          {GROUPS.map((g) => (
            <div key={g.title} className={`grid lg:grid-cols-[280px_minmax(0,1fr)] gap-x-10 gap-y-2 px-6 md:px-10 py-7 ${g.planned ? 'bg-[#FAFBFC]' : 'bg-white'}`}>
              <h3 className={`text-[13px] font-bold uppercase tracking-[0.16em] lg:pt-[22px] ${g.planned ? '!text-[#94A3B8]' : '!text-[#64748B]'}`}>{g.title}</h3>
              <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-8">
                {g.items.map((item) => <Integration key={item.name} item={item} muted={g.planned} />)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-[14px] leading-relaxed text-[#64748B]">Mărcile aparțin titularilor lor; afișarea nu indică un parteneriat oficial. Integrările parțiale se confirmă în analiza inițială. Distribuția catalogului către asistenții AI este un serviciu separat și nu reprezintă o integrare cu ChatGPT Ads.</p>
      </div>
    </section>
  );
}
