import { Check, ShieldCheck, ArrowUpRight, ArrowDownRight, Minus, RefreshCw, Sparkles, Globe } from 'lucide-react';
import { DEMO_PRODUCT as P } from './demo';

// Miniaturile celor 7 componente: bucăți de interfață cu date demonstrative,
// construite în HTML/CSS ca să arate rezultatul concret, nu o listă de cuvinte.

function Panel({ title, meta, children }) {
  return (
    <div className="rounded-xl border border-[var(--cc-line)] bg-white shadow-[0_14px_30px_-26px_rgba(11,35,66,0.7)] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--cc-line)] bg-[var(--cc-cream)]/60">
        <p className="text-[11px] font-bold text-[var(--cc-navy)]">{title}</p>
        {meta && <p className="text-[10px] text-[var(--cc-ink-mute)]">{meta}</p>}
      </div>
      <div className="p-3.5">{children}</div>
    </div>
  );
}

const CHIP = {
  ok: 'bg-[var(--cc-ok-soft)] text-[var(--cc-ok)]',
  plan: 'bg-[var(--cc-plan-soft)] text-[var(--cc-plan)]',
  bad: 'bg-[#fde4d8] text-[#a3341a]',
};
function Chip({ tone, children }) {
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${CHIP[tone]}`}>{children}</span>;
}

/* Catalog Core — fișa produsului cu scor de completitudine. */
function CatalogVisual() {
  const fields = [['Titlu', 'ok', 'complet'], ['Cod de bare', 'ok', 'validat'], ['Categorie', 'ok', 'mapată'], ['Descriere', 'plan', 'de completat']];
  const pct = 86;
  return (
    <Panel title="Fișă produs" meta="SKU AL-AD-100">
      <div className="flex gap-3">
        <img src={P.photoSmall} alt="" width="300" height="300" loading="lazy" className="w-14 h-14 rounded-lg object-cover bg-[var(--cc-cream)] shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold leading-snug truncate">{P.title}</p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="h-1.5 flex-1 rounded-full bg-[var(--cc-cream-2)] overflow-hidden"><span className="block h-full rounded-full bg-[var(--cc-ok)]" style={{ width: `${pct}%` }} /></span>
            <span className="text-[11px] font-extrabold">{pct}%</span>
          </div>
        </div>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
        {fields.map(([k, tone, v]) => (
          <li key={k} className="flex items-center justify-between text-[11px]"><span className="text-[var(--cc-ink-soft)]">{k}</span><Chip tone={tone}>{v}</Chip></li>
        ))}
      </ul>
    </Panel>
  );
}

/* Site și SEO — previzualizarea fișei într-un rezultat de căutare (generic). */
function SeoVisual() {
  return (
    <Panel title="Previzualizare în căutare" meta="mobil">
      <p className="flex items-center gap-1.5 text-[10.5px] text-[var(--cc-ink-mute)]"><Globe className="w-3 h-3" strokeWidth={1.75} />{P.merchant} › parfumuri › ambre-doux</p>
      <p className="mt-1 text-[13px] font-semibold text-[#1f3fae] leading-snug">{P.brand} {P.model} EDP 100 ml — note de ambră și vanilie</p>
      <p className="mt-1 text-[11px] text-[var(--cc-ink-soft)] leading-snug">Parfum unisex de seară, concentrație Eau de Parfum. Livrare în 24h, retur 30 de zile.</p>
      <div className="mt-2.5 flex flex-wrap gap-1.5"><Chip tone="ok">Date structurate</Chip><Chip tone="ok">Meta completă</Chip><Chip tone="ok">LCP 1,9 s</Chip></div>
    </Panel>
  );
}

/* Google Shopping CSS — starea produselor în Merchant Center. */
function ShoppingVisual() {
  const rows = [['Aprobate', 1184, 'bg-[var(--cc-ok)]'], ['În verificare', 156, 'bg-[#d9a21b]'], ['Respinse', 62, 'bg-[#c2410c]']];
  const total = rows.reduce((s, r) => s + r[1], 0);
  return (
    <Panel title="Stare produse" meta="azi, 06:00">
      <div className="flex h-2 rounded-full overflow-hidden mb-3">{rows.map(([k, v, c]) => <span key={k} className={c} style={{ width: `${(v / total) * 100}%` }} />)}</div>
      <ul className="space-y-1.5">
        {rows.map(([k, v, c]) => (
          <li key={k} className="flex items-center gap-2 text-[11.5px]"><span className={`w-2 h-2 rounded-full ${c}`} /><span className="flex-1 text-[var(--cc-ink-soft)]">{k}</span><span className="font-extrabold tabular-nums">{v.toLocaleString('ro-RO')}</span></li>
        ))}
      </ul>
    </Panel>
  );
}

/* Marketplace — preț și stoc, magazin vs. marketplace. */
function MarketplaceVisual() {
  const rows = [['Preț', '249 lei', '249 lei'], ['Stoc', '3 buc.', '3 buc.'], ['Livrare', '24h', '24h']];
  return (
    <Panel title="Sincronizare canale" meta={<span className="inline-flex items-center gap-1"><RefreshCw className="w-3 h-3" strokeWidth={1.75} />acum 4 min</span>}>
      <table className="w-full text-[11.5px]">
        <thead><tr className="text-[10px] text-[var(--cc-ink-mute)] text-left"><th className="font-semibold pb-1" /><th className="font-semibold pb-1">Magazin</th><th className="font-semibold pb-1">Marketplace</th><th /></tr></thead>
        <tbody>
          {rows.map(([k, a, b]) => (
            <tr key={k} className="border-t border-[var(--cc-line)]"><td className="py-1.5 text-[var(--cc-ink-soft)]">{k}</td><td className="py-1.5 font-semibold">{a}</td><td className="py-1.5 font-semibold">{b}</td><td className="py-1.5 text-right"><Check className="w-3.5 h-3.5 inline text-[var(--cc-ok)]" strokeWidth={2.25} /></td></tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

/* GEO Gateway — asistentul citează produsul cu date complete. */
function GeoVisual() {
  return (
    <Panel title="Răspuns asistent AI" meta="exemplu">
      <p className="ml-auto w-fit max-w-[90%] rounded-xl rounded-br-sm bg-[var(--cc-navy)] px-2.5 py-1.5 text-[11px] text-white">Parfum de seară cu ambră, sub 300 lei?</p>
      <div className="mt-2 rounded-xl rounded-bl-sm bg-[var(--cc-cream)] p-2.5">
        <p className="flex items-center gap-1 text-[11px] font-semibold"><Sparkles className="w-3 h-3 text-[var(--cc-orange)]" strokeWidth={1.75} />{P.brand} {P.model}</p>
        <p className="text-[10.5px] text-[var(--cc-ink-soft)]">EDP 100 ml · ambră, vanilie · 249 lei · în stoc</p>
      </div>
    </Panel>
  );
}

/* Trust Gateway — răspuns verificat și semnat. */
function TrustVisual() {
  return (
    <Panel title="Verificare înainte de răspuns" meta="semnat">
      <ul className="space-y-1.5 text-[11.5px]">
        {[['Preț', '249 lei · confirmat'], ['Stoc', '3 buc. · confirmat'], ['Sursă', 'feedul magazinului']].map(([k, v]) => (
          <li key={k} className="flex items-center justify-between"><span className="text-[var(--cc-ink-soft)]">{k}</span><span className="font-semibold">{v}</span></li>
        ))}
      </ul>
      <p className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-[var(--cc-ok-soft)] px-2.5 py-1.5 text-[11px] font-bold text-[var(--cc-ok)]"><ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />Răspuns verificat acum 2 min</p>
    </Panel>
  );
}

function TrendIcon({ icon, className }) {
  const Icon = icon;
  return <Icon className={className} strokeWidth={2} />;
}

/* Commerce Intelligence — ce să promovezi întâi. */
function IntelligenceVisual() {
  const rows = [['Pantofi sport albi, 39', 'Promovează', 'ok', ArrowUpRight], ['Lumânare parfumată 180 g', 'Sezon', 'plan', Minus], ['Căști wireless X2', 'Oprește din Ads', 'bad', ArrowDownRight]];
  return (
    <Panel title="Prioritate săptămâna aceasta" meta="top 3">
      <ol className="space-y-1.5">
        {rows.map(([name, label, tone, icon], i) => (
          <li key={name} className="flex items-center gap-2 text-[11.5px]">
            <span className="w-4 text-[10px] font-bold text-[var(--cc-ink-mute)]">{i + 1}</span>
            <span className="flex-1 font-semibold truncate">{name}</span>
            <TrendIcon icon={icon} className={`w-3.5 h-3.5 ${tone === 'ok' ? 'text-[var(--cc-ok)]' : tone === 'bad' ? 'text-[#a3341a]' : 'text-[var(--cc-plan)]'}`} strokeWidth={2} />
            <Chip tone={tone}>{label}</Chip>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

/* Social — același catalog în Meta și TikTok; miniaturi din categorii diferite. */
const SOCIAL_THUMBS = ['pantof', 'rucsac', 'casti', 'lumanare'].map((n) => `/brand/img/mix-${n}.webp`);
function SocialVisual() {
  const rows = [['Facebook și Instagram', 'Prin partener', 'ok'], ['TikTok', 'În pregătire', 'plan']];
  return (
    <Panel title="Catalog pentru social" meta="aceleași produse">
      <div className="flex gap-2 mb-3">
        {SOCIAL_THUMBS.map((src) => <img key={src} src={src} alt="" width="160" height="160" loading="lazy" className="w-12 h-12 rounded-lg object-cover bg-[#f3f1ed]" />)}
        <span className="w-12 h-12 rounded-lg bg-[var(--cc-cream)] grid place-items-center text-[11px] font-bold text-[var(--cc-ink-mute)]">+1.399</span>
      </div>
      <ul className="space-y-1.5">
        {rows.map(([k, label, tone]) => <li key={k} className="flex items-center justify-between text-[11.5px]"><span className="font-semibold">{k}</span><Chip tone={tone}>{label}</Chip></li>)}
      </ul>
    </Panel>
  );
}

const SERVICE_VISUALS = {
  'catalog-core': CatalogVisual,
  'site-seo': SeoVisual,
  'google-shopping': ShoppingVisual,
  marketplace: MarketplaceVisual,
  'geo-gateway': GeoVisual,
  'trust-gateway': TrustVisual,
  'commerce-intelligence': IntelligenceVisual,
  social: SocialVisual,
};

export function ServiceVisual({ id }) {
  const Visual = SERVICE_VISUALS[id];
  return Visual ? <Visual /> : null;
}
