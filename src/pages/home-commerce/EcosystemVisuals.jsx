import {
  Check, X, Search, ShieldCheck, Fingerprint, MapPin, PackageX, Sparkles, Globe, ArrowUpRight, ArrowDownRight, RefreshCw,
} from 'lucide-react';
import { useT } from '../../i18n';

// Vizualurile componentelor din „CatyAI Commerce Ecosystem”. Produsele sunt fotografii originale din catalogul
// GoTrendy.ro (partener); prețurile, stocul și codurile GTIN sunt cele din feedul public al magazinului la 8.12.2026.
// Scorurile, comisioanele și graficele sunt demonstrative și marcate ca atare.

const IMG = (n) => `/brand/img/cases/gt-${n}.webp`;

// Textele de interfață pe limbă (i18n, 9.12.2026). Numele produselor GoTrendy sunt traduse doar ca text de
// afișare; prețurile, GTIN-urile și magazinele rămân aceleași (lei → RON în engleză).
const COPY = {
  ro: {
    cur: 'lei', amount: '3.108,68', demo: 'Date demonstrative', inStock: 'În stoc', quality: 'Calitatea datelor',
    catalog: {
      names: ['Furla Preziosa EDP 100 ml', 'Maserati Traguardo 45 mm', 'Ruj CTZN Code Red Kirmizi', 'Colier Emma & Chloé Havana'],
      alt: 'Apă de parfum Furla Preziosa, fotografie originală GoTrendy.ro',
      note: 'Preț, stoc și GTIN din feedul GoTrendy.ro (8.12.2026); scorul de calitate e demonstrativ.',
    },
    trust: {
      checks: [['Identitate produs', 'GTIN lipsă în feed'], ['Proveniență', 'gotrendy.ro · feed GoMag'], ['Disponibilitate', 'Stoc epuizat · confirmat'], ['Semnătură Ed25519', 'Răspuns semnat']],
      alt: 'Ceas damă Eterna KonTiki Lady, fotografie originală GoTrendy.ro',
      blocked: 'Nu se recomandă: indisponibil',
      note: 'Stoc și GTIN reale din feed (8.12.2026); exemplu de verificare.',
    },
    intel: {
      decisions: [
        { name: 'Ajmal Gold III, 100 ml', action: 'Promovează', why: 'Cerere în creștere, preț sub media pieței, contribuție pozitivă după reclame.' },
        { name: 'Colier Havana, aventurin', action: 'Testează', why: 'Cerere mică dar constantă; marjă bună. Buget limitat, 14 zile.' },
        { name: 'Viita HRV Classic 40 mm', action: 'Revizuiește prețul', why: 'Preț peste ofertele similare; clicuri fără comenzi.' },
      ],
      chart: 'Cerere, venit și contribuție · 12 săptămâni', legend: ['Cerere', 'Venit', 'Contribuție'],
      kpis: ['Cumpărători noi', 'Cost reclame / venit', 'Produse cu cost cunoscut'],
      note: 'Grafic și indicatori demonstrativi.', why: 'De ce: ',
    },
    shop: {
      names: ['Ajmal Evoke Her EDP 75 ml', 'Ajmal Evoke for Him EDP 90 ml', 'Cercei Emma & Chloé Helga', 'JETTE Dream EDP 30 ml'],
      query: 'parfum oriental floral femei', tab: 'Cumpărături', sponsored: 'Sponsorizat', labels: 'Etichete de campanie:',
      pills: ['bestseller', 'sezon: sărbători', 'reducere activă', 'fără vânzări 30 zile'],
    },
    market: {
      rows: [['Site gotrendy.ro', '—', 'Referință'], ['Trendyol', 'comision categorie', 'Cel mai bun preț'], ['eMAG', 'comision categorie', '+7% față de ofertă']],
      alt: 'Lumânare parfumată Scullys White Coconut & Musk Roses, fotografie originală GoTrendy.ro',
      name: 'Lumânare parfumată Scullys White Coconut & Musk Roses, 150 g', sync: 'Sincronizare preț și stoc la 15 minute',
      head: ['Canal', 'Preț', 'Stoc', 'Cost canal', 'Competitivitate'],
      note: 'Prețul de pe site e real (feed, 8.12.2026); valorile pe canale sunt demonstrative.',
    },
    geo: {
      question: 'Caut un cadou relaxant, sub 150 de lei.',
      answer: 'Un set cu lavandă e o alegere sigură: spray de cameră, săpun și cremă, într-o cutie cadou.',
      alt: 'Set cadou Scullys Trio Lavandă, fotografie originală GoTrendy.ro', name: 'Set cadou Scullys Trio Lavandă', source: 'Sursă',
      note: 'Exemplu de conversație. Pregătirea catalogului nu garantează o recomandare.',
    },
    seo: {
      alt: 'Parfum JETTE Dream, fotografie originală GoTrendy.ro', name: 'Parfum Damă JETTE Dream, Eau de Parfum, 30 ml',
      pills: ['Date structurate valide', 'Indexat'], query: 'cercei argint onix', crumb: 'gotrendy.ro › bijuterii › cercei',
      result: 'Cercei Emma&Chloé Lyra, Argintiu, Onix Negru', delivery: 'Livrare în 24 h',
      note: 'Pagini reale GoTrendy.ro; indicatorii tehnici sunt demonstrativi.',
    },
  },
  en: {
    cur: 'RON', amount: '3,108.68', demo: 'Demo data', inStock: 'In stock', quality: 'Data quality',
    catalog: {
      names: ['Furla Preziosa EDP 100 ml', 'Maserati Traguardo 45 mm', 'CTZN Code Red Kirmizi lipstick', 'Emma & Chloé Havana necklace'],
      alt: 'Furla Preziosa eau de parfum, original GoTrendy.ro photo',
      note: 'Price, stock and GTIN from the GoTrendy.ro feed (8.12.2026); the quality score is demo data.',
    },
    trust: {
      checks: [['Product identity', 'GTIN missing from feed'], ['Provenance', 'gotrendy.ro · GoMag feed'], ['Availability', 'Out of stock · confirmed'], ['Ed25519 signature', 'Signed response']],
      alt: 'Eterna KonTiki Lady women’s watch, original GoTrendy.ro photo',
      blocked: 'Not recommended: unavailable',
      note: 'Real stock and GTIN from the feed (8.12.2026); an example check.',
    },
    intel: {
      decisions: [
        { name: 'Ajmal Gold III, 100 ml', action: 'Promote', why: 'Growing demand, price below the market average, positive contribution after ads.' },
        { name: 'Havana necklace, aventurine', action: 'Test', why: 'Low but steady demand; good margin. Limited budget, 14 days.' },
        { name: 'Viita HRV Classic 40 mm', action: 'Review price', why: 'Priced above similar offers; clicks without orders.' },
      ],
      chart: 'Demand, revenue and contribution · 12 weeks', legend: ['Demand', 'Revenue', 'Contribution'],
      kpis: ['New buyers', 'Ad cost / revenue', 'Products with known cost'],
      note: 'Demo chart and indicators.', why: 'Why: ',
    },
    shop: {
      names: ['Ajmal Evoke Her EDP 75 ml', 'Ajmal Evoke for Him EDP 90 ml', 'Emma & Chloé Helga earrings', 'JETTE Dream EDP 30 ml'],
      query: 'oriental floral perfume for women', tab: 'Shopping', sponsored: 'Sponsored', labels: 'Campaign labels:',
      pills: ['bestseller', 'season: holidays', 'active discount', 'no sales in 30 days'],
    },
    market: {
      rows: [['gotrendy.ro site', '—', 'Reference'], ['Trendyol', 'category commission', 'Best price'], ['eMAG', 'category commission', '+7% vs. offer']],
      alt: 'Scullys White Coconut & Musk Roses scented candle, original GoTrendy.ro photo',
      name: 'Scullys White Coconut & Musk Roses scented candle, 150 g', sync: 'Price and stock sync every 15 minutes',
      head: ['Channel', 'Price', 'Stock', 'Channel cost', 'Competitiveness'],
      note: 'The site price is real (feed, 8.12.2026); channel values are demo data.',
    },
    geo: {
      question: 'I’m looking for a relaxing gift under 150 RON.',
      answer: 'A lavender set is a safe choice: room spray, soap and cream, in a gift box.',
      alt: 'Scullys Lavender Trio gift set, original GoTrendy.ro photo', name: 'Scullys Lavender Trio gift set', source: 'Source',
      note: 'Example conversation. Preparing the catalog does not guarantee a recommendation.',
    },
    seo: {
      alt: 'JETTE Dream perfume, original GoTrendy.ro photo', name: 'JETTE Dream Women’s Perfume, Eau de Parfum, 30 ml',
      pills: ['Valid structured data', 'Indexed'], query: 'silver onyx earrings', crumb: 'gotrendy.ro › jewellery › earrings',
      result: 'Emma&Chloé Lyra Earrings, Silver, Black Onyx', delivery: 'Delivery in 24 h',
      note: 'Real GoTrendy.ro pages; technical indicators are demo data.',
    },
  },
};

const money = (v, cur) => v.replace(' lei', ` ${cur}`);
const INK = '#0B1930';

function Shot({ name, alt = '', className = '' }) {
  return <img src={IMG(name)} alt={alt} width="600" height="600" loading="lazy" className={`object-contain bg-white ${className}`} />;
}

function Pill({ tone = 'ok', children }) {
  const t = {
    ok: 'bg-[#E7F6EE] text-[#157347]',
    warn: 'bg-[#FFF3E0] text-[#B45309]',
    bad: 'bg-[#FDECEC] text-[#B42318]',
    navy: 'bg-[#0B1930] text-white',
    mute: 'bg-[#EEF2F6] text-[#475569]',
  }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${t}`}>{children}</span>;
}

export function DemoNote({ children, dark = false }) {
  const { demo } = useT(COPY);
  return <span className={`text-[11px] font-medium ${dark ? 'text-white/50' : 'text-[#64748B]'}`}>{children ?? demo}</span>;
}

/* ── Catalog Core: produsul domină; sub el, datele care îl fac vandabil. ── */
const CATALOG = [
  { img: 'furla', name: 'Furla Preziosa EDP 100 ml', gtin: '679602300315', price: '244,00 lei', old: '350,90 lei', q: 98 },
  { img: 'ceas', name: 'Maserati Traguardo 45 mm', gtin: '8033288828112', price: '943,99 lei', q: 96 },
  { img: 'ruj', name: 'Ruj CTZN Code Red Kirmizi', gtin: '5060633880412', price: '60,48 lei', q: 94 },
  { img: 'colier', name: 'Colier Emma & Chloé Havana', gtin: '3701013147160', price: '67,70 lei', q: 92 },
];

export function CatalogVisual() {
  const c = useT(COPY);
  const t = c.catalog;
  const [hero, ...rest] = CATALOG.map((p, i) => ({ ...p, name: t.names[i], price: money(p.price, c.cur), old: p.old && money(p.old, c.cur) }));
  return (
    <div className="grid sm:grid-cols-[1.15fr_1fr] gap-4">
      <article className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
        <Shot name={hero.img} alt={t.alt} className="w-full aspect-square p-6" />
        <div className="p-4 border-t border-[#E2E8F0]">
          <p className="text-[15px] font-bold" style={{ color: INK }}>{hero.name}</p>
          <div className="mt-1 flex items-baseline gap-2"><span className="text-[18px] font-extrabold" style={{ color: INK }}>{hero.price}</span><span className="text-[12px] text-[#94A3B8] line-through">{hero.old}</span></div>
          <div className="mt-3 flex flex-wrap gap-1.5"><Pill><Check className="w-3 h-3" strokeWidth={2.5} />{c.inStock}</Pill><Pill tone="mute">GTIN {hero.gtin}</Pill></div>
          <div className="mt-3"><div className="flex justify-between text-[11.5px] text-[#64748B] mb-1"><span>{c.quality}</span><span className="font-bold text-[#157347]">{hero.q}%</span></div><div className="h-1.5 rounded-full bg-[#EEF2F6]"><div className="cc-bar h-full rounded-full bg-[#157347]" style={{ width: `${hero.q}%` }} /></div></div>
        </div>
      </article>
      <ul className="grid gap-3">
        {rest.map((p) => (
          <li key={p.img} className="flex gap-3 rounded-2xl bg-white border border-[#E2E8F0] p-3">
            <Shot name={p.img} className="w-20 h-20 rounded-xl border border-[#EEF2F6] p-1.5 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-bold truncate" style={{ color: INK }}>{p.name}</p>
              <p className="text-[14px] font-extrabold" style={{ color: INK }}>{p.price}</p>
              <p className="text-[11px] text-[#64748B] truncate">GTIN {p.gtin}</p>
              <div className="mt-1.5 h-1 rounded-full bg-[#EEF2F6]"><div className="cc-bar h-full rounded-full bg-[#157347]" style={{ width: `${p.q}%` }} /></div>
            </div>
          </li>
        ))}
        <li className="px-1"><DemoNote>{t.note}</DemoNote></li>
      </ul>
    </div>
  );
}

/* ── Trust Gateway: verificarea înainte ca datele să plece spre un asistent AI. ── */
const TRUST_CHECKS = [
  { icon: Fingerprint, tone: 'warn' },
  { icon: MapPin, tone: 'ok' },
  { icon: PackageX, tone: 'bad' },
  { icon: ShieldCheck, tone: 'ok' },
];

export function TrustVisual() {
  const c = useT(COPY);
  const t = c.trust;
  const checks = TRUST_CHECKS.map((x, i) => ({ ...x, k: t.checks[i][0], v: t.checks[i][1] }));
  return (
    <div className="rounded-2xl bg-[#0B1930] text-white p-5">
      <div className="flex gap-4 items-center">
        <Shot name="eterna" alt={t.alt} className="w-24 h-24 rounded-2xl p-2 shrink-0" />
        <div className="min-w-0">
          <p className="text-[14px] font-bold leading-snug">Eterna KonTiki Lady Automatic</p>
          <p className="text-[13px] text-white/60">{c.amount} {c.cur} · gotrendy.ro</p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#FF7900]/15 px-2.5 py-1 text-[11px] font-bold text-[#FF9A3D]"><X className="w-3 h-3" strokeWidth={2.5} />{t.blocked}</span>
        </div>
      </div>
      <ul className="mt-5 space-y-2">
        {checks.map((c) => (
          <li key={c.k} className="flex items-center gap-3 rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2.5">
            <c.icon className="w-4 h-4 text-white/60 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="text-[12.5px] text-white/70 w-32 shrink-0">{c.k}</span>
            <span className={`text-[12.5px] font-semibold ${c.tone === 'ok' ? 'text-[#5FD39A]' : c.tone === 'warn' ? 'text-[#FFB55C]' : 'text-[#FF8A80]'}`}>{c.v}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3"><DemoNote dark>{t.note}</DemoNote></p>
    </div>
  );
}

/* ── Commerce Intelligence: cerere, preț, contribuție → decizie explicată. ── */
const DECISIONS = [
  { img: 'ajmal', tone: 'ok', Icon: ArrowUpRight },
  { img: 'aventurin', tone: 'warn', Icon: RefreshCw },
  { img: 'viita', tone: 'bad', Icon: ArrowDownRight },
];

export function IntelligenceVisual() {
  const t = useT(COPY).intel;
  const decisions = DECISIONS.map((d, i) => ({ ...d, ...t.decisions[i] }));
  return (
    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5">
      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-[14px] font-bold" style={{ color: INK }}>{t.chart}</p>
          <div className="flex gap-3 text-[11.5px] text-[#64748B]">
            <span className="flex items-center gap-1.5"><i className="w-3 h-1 rounded bg-[#0B1930]" />{t.legend[0]}</span>
            <span className="flex items-center gap-1.5"><i className="w-3 h-1 rounded bg-[#94A3B8]" />{t.legend[1]}</span>
            <span className="flex items-center gap-1.5"><i className="w-3 h-1 rounded bg-[#FF7900]" />{t.legend[2]}</span>
          </div>
        </div>
        <svg viewBox="0 0 520 220" className="w-full h-auto" aria-hidden="true">
          {[40, 90, 140, 190].map((y) => <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="#EEF2F6" strokeWidth="1" />)}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <rect key={i} x={i * 43 + 8} y={190 - (40 + i * 9 + (i % 3) * 6)} width="26" height={40 + i * 9 + (i % 3) * 6} rx="4" fill="#E2E8F0" />
          ))}
          <polyline points="21,150 64,146 107,138 150,140 193,124 236,118 279,110 322,96 365,92 408,80 451,70 494,58" fill="none" stroke="#0B1930" strokeWidth="3" strokeLinejoin="round" />
          <defs><linearGradient id="cc-ci-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FF7900" stopOpacity="0.25" /><stop offset="1" stopColor="#FF7900" stopOpacity="0" /></linearGradient></defs>
          <path d="M21,182 L64,180 L107,178 L150,176 L193,170 L236,166 L279,160 L322,150 L365,148 L408,138 L451,130 L494,120 L494,190 L21,190 Z" fill="url(#cc-ci-g)" />
          <polyline points="21,182 64,180 107,178 150,176 193,170 236,166 279,160 322,150 365,148 408,138 451,130 494,120" fill="none" stroke="#FF7900" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="494" cy="120" r="5" fill="#FF7900" /><circle cx="494" cy="58" r="5" fill="#0B1930" />
        </svg>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {[[t.kpis[0], '62%'], [t.kpis[1], '18%'], [t.kpis[2], '84%']].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-[#F5F7FA] px-3 py-2"><p className="text-[11px] text-[#64748B]">{k}</p><p className="text-[18px] font-extrabold" style={{ color: INK }}>{v}</p></div>
          ))}
        </div>
        <p className="mt-2"><DemoNote>{t.note}</DemoNote></p>
      </div>
      <ul className="space-y-3">
        {decisions.map((d) => (
          <li key={d.name} className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
            <div className="flex items-center gap-3">
              <Shot name={d.img} className="w-14 h-14 rounded-xl border border-[#EEF2F6] p-1 shrink-0" />
              <div className="min-w-0 flex-1"><p className="text-[14px] font-bold truncate" style={{ color: INK }}>{d.name}</p><Pill tone={d.tone}><d.Icon className="w-3 h-3" strokeWidth={2.5} />{d.action}</Pill></div>
            </div>
            <p className="mt-2.5 text-[13px] text-[#64748B] leading-snug"><span className="font-semibold text-[#0B1930]">{t.why}</span>{d.why}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Google Shopping: rezultate de cumpărături cu produse reale. ── */
const SHOP = [
  { img: 'evokeher', name: 'Ajmal Evoke Her EDP 75 ml', price: '119,90 lei', old: '216,59 lei', ad: true },
  { img: 'evokehim', name: 'Ajmal Evoke for Him EDP 90 ml', price: '135,00 lei', old: '252,89 lei' },
  { img: 'helga', name: 'Cercei Emma & Chloé Helga', price: '74,59 lei' },
  { img: 'jette', name: 'JETTE Dream EDP 30 ml', price: '151,03 lei' },
];

export function ShoppingVisual() {
  const c = useT(COPY);
  const t = c.shop;
  const items = SHOP.map((p, i) => ({ ...p, name: t.names[i], price: money(p.price, c.cur), old: p.old && money(p.old, c.cur) }));
  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E2E8F0]">
        <span className="flex-1 flex items-center gap-2 rounded-full bg-[#F5F7FA] px-4 py-2 text-[13px] text-[#475569]"><Search className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />{t.query}</span>
        <span className="hidden sm:inline text-[12px] font-semibold text-[#64748B]">{t.tab}</span>
      </div>
      <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map((p) => (
          <div key={p.img} className="rounded-xl border border-[#EEF2F6] p-2.5">
            <Shot name={p.img} className="w-full aspect-square rounded-lg p-1" />
            {p.ad && <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-[#64748B]">{t.sponsored}</p>}
            <p className={`${p.ad ? '' : 'mt-2'} text-[12.5px] font-semibold leading-snug line-clamp-2`} style={{ color: INK }}>{p.name}</p>
            <p className="mt-1 text-[14px] font-extrabold" style={{ color: INK }}>{p.price}{p.old && <span className="ml-1.5 text-[11px] font-medium text-[#94A3B8] line-through">{p.old}</span>}</p>
            <p className="text-[11.5px] text-[#64748B]">gotrendy.ro</p>
          </div>
        ))}
      </div>
      <div className="px-4 pb-4 flex flex-wrap items-center gap-2">
        <span className="text-[12px] font-semibold text-[#64748B] mr-1">{t.labels}</span>
        <Pill tone="navy">{t.pills[0]}</Pill><Pill tone="mute">{t.pills[1]}</Pill><Pill tone="mute">{t.pills[2]}</Pill><Pill tone="warn">{t.pills[3]}</Pill>
      </div>
    </div>
  );
}

/* ── Marketplace Intelligence: același produs pe mai multe canale. ── */
const MARKET_ROWS = [
  { price: '42,76 lei', stock: '12', tone: 'mute' },
  { price: '42,76 lei', stock: '12', tone: 'ok' },
  { price: '45,90 lei', stock: '12', tone: 'warn' },
];

export function MarketplaceVisual() {
  const c = useT(COPY);
  const t = c.market;
  const rows = MARKET_ROWS.map((r, i) => ({ ...r, price: money(r.price, c.cur), ch: t.rows[i][0], fee: t.rows[i][1], pos: t.rows[i][2] }));
  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
      <div className="flex items-center gap-4 mb-4">
        <Shot name="lumanare" alt={t.alt} className="w-24 h-24 rounded-2xl border border-[#EEF2F6] p-1.5 shrink-0" />
        <div className="min-w-0">
          <p className="text-[15px] font-bold leading-snug" style={{ color: INK }}>{t.name}</p>
          <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#64748B]"><RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />{t.sync}</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[12.5px] sm:min-w-[420px]">
          <thead><tr className="text-left text-[11px] uppercase tracking-[0.06em] text-[#64748B]"><th className="pb-2 font-semibold">{t.head[0]}</th><th className="pb-2 font-semibold">{t.head[1]}</th><th className="hidden sm:table-cell pb-2 font-semibold">{t.head[2]}</th><th className="hidden sm:table-cell pb-2 font-semibold">{t.head[3]}</th><th className="pb-2 font-semibold text-right">{t.head[4]}</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.ch} className="border-t border-[#EEF2F6]">
                <td className="py-2.5 pr-3 font-bold" style={{ color: INK }}>{r.ch}</td><td className="py-2.5 font-semibold">{r.price}</td><td className="hidden sm:table-cell py-2.5">{r.stock}</td><td className="hidden sm:table-cell py-2.5 text-[#64748B]">{r.fee}</td>
                <td className="py-2.5 text-right"><Pill tone={r.tone}>{r.pos}</Pill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2"><DemoNote>{t.note}</DemoNote></p>
    </div>
  );
}

/* ── GEO Gateway: cumpărătorul întreabă un asistent AI. ── */
export function GeoVisual() {
  const c = useT(COPY);
  const t = c.geo;
  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-col gap-3">
      <p className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#F5F7FA] px-4 py-2.5 text-[14px]" style={{ color: INK }}>{t.question}</p>
      <div className="flex gap-2.5">
        <span className="grid place-items-center w-8 h-8 shrink-0 rounded-full bg-[#0B1930]" aria-hidden="true"><Sparkles className="w-4 h-4 text-white" strokeWidth={1.75} /></span>
        <div className="min-w-0 flex-1 text-[14px] leading-relaxed" style={{ color: INK }}>
          <p>{t.answer}</p>
          <div className="mt-3 rounded-2xl border border-[#E2E8F0] overflow-hidden">
            <div className="flex gap-3 p-3">
              <Shot name="trio" alt={t.alt} className="w-20 h-20 rounded-xl border border-[#EEF2F6] p-1 shrink-0" />
              <div className="min-w-0"><p className="text-[13.5px] font-bold leading-snug">{t.name}</p><p className="text-[15px] font-extrabold">120,00 {c.cur}</p><p className="text-[12px] text-[#157347] font-semibold">{c.inStock}</p></div>
            </div>
            <p className="flex items-center gap-1.5 border-t border-[#EEF2F6] px-3 py-2 text-[12px] text-[#64748B]"><Globe className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />{t.source}: gotrendy.ro<ArrowUpRight className="w-3.5 h-3.5 ml-auto" strokeWidth={1.75} aria-hidden="true" /></p>
          </div>
        </div>
      </div>
      <DemoNote>{t.note}</DemoNote>
    </div>
  );
}

/* ── Site & SEO: pagina de produs pe desktop + rezultatul organic pe telefon. ── */
export function SeoVisual() {
  const c = useT(COPY);
  const t = c.seo;
  return (
    <div className="relative sm:pr-28">
      <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <span className="flex gap-1" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className="w-2 h-2 rounded-full bg-[#CBD5E1]" />)}</span>
          <span className="ml-2 flex-1 rounded-md bg-white border border-[#E2E8F0] px-3 py-1 text-[11.5px] text-[#64748B] truncate">gotrendy.ro/parfumuri/jette-dream-eau-de-parfum-30-ml</span>
        </div>
        <div className="grid grid-cols-[0.9fr_1.1fr] gap-4 p-4">
          <Shot name="jette" alt={t.alt} className="w-full aspect-square rounded-xl border border-[#EEF2F6] p-3" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#64748B]">Jette Joop</p>
            <p className="text-[15px] font-bold leading-snug" style={{ color: INK }}>{t.name}</p>
            <p className="mt-1 text-[17px] font-extrabold" style={{ color: INK }}>151,03 {c.cur}</p>
            <div className="mt-3 flex flex-wrap gap-1.5"><Pill>{t.pills[0]}</Pill><Pill>{t.pills[1]}</Pill><Pill tone="mute">LCP 1,9 s</Pill></div>
            <div className="mt-3 space-y-1.5">{[90, 75, 82].map((w, i) => <div key={i} className="h-1.5 rounded-full bg-[#EEF2F6]" style={{ width: `${w}%` }} />)}</div>
          </div>
        </div>
      </div>
      <div className="relative mx-auto mt-5 sm:mt-0 sm:absolute sm:right-0 sm:-bottom-4 w-[168px] rounded-[26px] border-[6px] border-[#0B1930] bg-white p-3 shadow-[0_30px_60px_-30px_rgba(11,25,48,0.8)]" aria-hidden="true">
        <p className="flex items-center gap-1 rounded-full bg-[#F5F7FA] px-2 py-1 text-[10px] text-[#64748B]"><Search className="w-3 h-3" strokeWidth={1.75} />{t.query}</p>
        <p className="mt-2 text-[9.5px] text-[#64748B] truncate">{t.crumb}</p>
        <p className="text-[11.5px] font-semibold text-[#1d4ed8] leading-snug">{t.result}</p>
        <div className="mt-1.5 flex gap-2">
          <Shot name="lyra" className="w-12 h-12 rounded-lg border border-[#EEF2F6] p-1" />
          <div><p className="text-[11px] font-bold" style={{ color: INK }}>56,23 {c.cur}</p><p className="text-[10px] text-[#157347] font-semibold">{c.inStock}</p><p className="text-[9.5px] text-[#64748B]">{t.delivery}</p></div>
        </div>
      </div>
      <p className="mt-3 sm:mt-6"><DemoNote>{t.note}</DemoNote></p>
    </div>
  );
}
