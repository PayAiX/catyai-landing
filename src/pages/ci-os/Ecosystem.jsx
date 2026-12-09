import { STATUS, GROUPS, STATUS_EN, GROUPS_EN } from './channels';
import Mark from './ChannelMark';
import { useT } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

const COPY = {
  ro: {
    status: STATUS,
    groups: GROUPS,
    title: 'Un ecosistem comercial conectat.',
    lead: 'Conectăm magazinul, catalogul, publicitatea și marketplace-urile pentru a susține decizii comerciale mai bine informate.',
    note: 'Mărcile aparțin titularilor lor; afișarea nu indică un parteneriat oficial. Distribuția catalogului către asistenții AI este un serviciu separat și nu reprezintă o integrare cu ChatGPT Ads.',
  },
  en: {
    status: STATUS_EN,
    groups: GROUPS_EN,
    title: 'A connected commercial ecosystem.',
    lead: 'We connect your store, catalog, advertising and marketplaces to support better-informed commercial decisions.',
    note: 'Trademarks belong to their respective owners; their display does not imply an official partnership. Catalog distribution to AI assistants is a separate service and is not a ChatGPT Ads integration.',
  },
};

// Channel Intelligence (P0, 9.12.2026): ecosistemul conectat, pe categorii comerciale, cu statutul real.
// Mărcile oficiale vin din Simple Icons (CC0) și sunt afișate monocrom; pentru GoMag, eMAG, Trendyol și
// ChatGPT nu există un SVG cu licență liberă — se folosește o iconiță neutră de categorie până la
// obținerea logo-urilor din kiturile oficiale de brand.
// Statut: vezi channels.js (verificat cu CTO 9.12.2026; eMAG = la cerere; Shopify, WooCommerce, Meta,
// ChatGPT Ads, TikTok = planificat). Feedul pentru asistenții AI NU este integrarea ChatGPT Ads.

function Integration({ item, muted }) {
  const s = useT(COPY).status[item.status];
  return (
    <li className="flex items-center gap-4 py-3">
      <span className={`grid place-items-center w-14 h-14 shrink-0 rounded-2xl ${muted ? 'bg-[#F8FAFC] ring-1 ring-dashed ring-[#E2E8F0]' : 'bg-[#F5F7FA]'}`}><Mark item={item} muted={muted} /></span>
      <span className="min-w-0">
        <span className={`block text-[17px] font-bold tracking-tight ${muted ? 'text-[#4E5A6D]' : 'text-[#0B1930]'}`}>{item.name}</span>
        <span className={`mt-1 inline-flex items-center gap-2 text-[14px] font-medium ${s.text}`}><span className={`w-2 h-2 rounded-full ${s.dot}`} aria-hidden="true" />{s.label}</span>
      </span>
    </li>
  );
}

export default function Ecosystem() {
  const c = useT(COPY);
  return (
    <section aria-labelledby="ci-channels" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-12 md:mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#C2410C] mb-5">Channel Intelligence</p>
            <h2 id="ci-channels" className="cc-display text-[34px] md:text-[48px] font-extrabold tracking-tight leading-[1.06] !text-[#0B1930]">{tightEnd(c.title)}</h2>
          </div>
          <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#475569]">{c.lead}</p>
        </div>
        <div className="cc-reveal rounded-[28px] ring-1 ring-[#E2E8F0] divide-y divide-[#E2E8F0] overflow-hidden">
          {c.groups.map((g) => (
            <div key={g.title} className={`grid lg:grid-cols-[280px_minmax(0,1fr)] gap-x-10 gap-y-2 px-6 md:px-10 py-7 ${g.planned ? 'bg-[#FAFBFC]' : 'bg-white'}`}>
              <h3 className={`text-[13px] font-bold uppercase tracking-[0.16em] lg:pt-[22px] ${g.planned ? '!text-[#5B6779]' : '!text-[#4E5A6D]'}`}>{g.title}</h3>
              <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-8">
                {g.items.map((item) => <Integration key={item.name} item={item} muted={g.planned} />)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-[14px] leading-relaxed text-[#4E5A6D]">{c.note}</p>
      </div>
    </section>
  );
}
