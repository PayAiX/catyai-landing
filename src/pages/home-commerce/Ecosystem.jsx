import { Layers, FileSearch, ShoppingBag, Store, Bot, ShieldCheck, Lightbulb, Megaphone } from 'lucide-react';
import { SERVICES, SOCIAL } from './content';
import {
  CatalogVisual, TrustVisual, IntelligenceVisual, ShoppingVisual, MarketplaceVisual, GeoVisual, SeoVisual, SocialVisual,
} from './EcosystemVisuals';

// „CatyAI Commerce Ecosystem”: bento asimetric pe grilă de 12 coloane, fundal Light Surface (#F5F7FA).
// Fiecare componentă are vizualul ei; textul „Disponibil acum / Urmează” vine din content.js (SERVICES, SOCIAL).

const BY_ID = Object.fromEntries([...SERVICES, SOCIAL].map((s) => [s.id, s]));

const TILES = [
  { id: 'catalog-core', icon: Layers, title: 'Catalog Core', span: 'lg:col-span-8', Visual: CatalogVisual },
  { id: 'trust-gateway', icon: ShieldCheck, title: 'Trust Gateway', span: 'lg:col-span-4', Visual: TrustVisual },
  { id: 'commerce-intelligence', icon: Lightbulb, title: 'Commerce Intelligence', span: 'lg:col-span-12', Visual: IntelligenceVisual, wide: true },
  { id: 'google-shopping', icon: ShoppingBag, title: 'Google Shopping CSS & Google Ads', span: 'lg:col-span-7', Visual: ShoppingVisual },
  { id: 'geo-gateway', icon: Bot, title: 'GEO Gateway', span: 'lg:col-span-5', Visual: GeoVisual },
  { id: 'marketplace', icon: Store, title: 'Marketplace Intelligence', span: 'lg:col-span-5', Visual: MarketplaceVisual },
  { id: 'site-seo', icon: FileSearch, title: 'Site & SEO', span: 'lg:col-span-7', Visual: SeoVisual },
  { id: 'social', icon: Megaphone, title: 'Social Commerce', span: 'lg:col-span-12', Visual: SocialVisual, wide: true },
];

function Availability({ s, narrow }) {
  return (
    <dl className={`mt-5 pt-4 border-t border-[#E2E8F0] grid ${narrow ? '' : 'sm:grid-cols-2'} gap-x-6 gap-y-2 text-[14px]`}>
      <div className="flex gap-2"><dt className="shrink-0 font-semibold text-[#157347]">Disponibil:</dt><dd className="text-[#64748B]">{s.now}</dd></div>
      {s.next && <div className="flex gap-2"><dt className="shrink-0 font-semibold text-[#B45309]">Urmează:</dt><dd className="text-[#64748B]">{s.next}</dd></div>}
    </dl>
  );
}

function Tile({ tile }) {
  const s = BY_ID[tile.id];
  const { icon: Icon, Visual } = tile;
  return (
    <article id={tile.id} className={`cc-reveal scroll-mt-28 ${tile.span} rounded-[28px] bg-white border border-[#E2E8F0] p-6 md:p-8 flex flex-col`}>
      <header className={`${tile.wide ? 'lg:flex lg:items-end lg:justify-between lg:gap-10' : ''} mb-6`}>
        <div className="max-w-xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#0B1930] text-white" aria-hidden="true"><Icon className="w-5 h-5" strokeWidth={1.75} /></span>
            <h3 className="cc-display text-[24px] md:text-[28px] font-extrabold tracking-tight leading-tight !text-[#0B1930]">{tile.title}</h3>
          </div>
          <p className="text-[16px] md:text-[17px] leading-relaxed text-[#475569]">{s.line}</p>
        </div>
      </header>
      <div className="flex-1">
        <Visual />
      </div>
      <Availability s={s} narrow={/col-span-[45]$/.test(tile.span)} />
    </article>
  );
}

export function Services() {
  return (
    <section id="servicii" className="py-24 md:py-32 bg-[#F5F7FA]" aria-labelledby="cc-ecosystem">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="cc-reveal max-w-4xl mb-14">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">CatyAI Commerce Ecosystem</p>
          <h2 id="cc-ecosystem" className="cc-display text-[40px] md:text-[56px] lg:text-[64px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930] mb-6">Întregul ecosistem comercial. O singură inteligență.</h2>
          <p className="text-[18px] md:text-[20px] leading-relaxed text-[#475569] max-w-3xl">De la catalogul de produse la achiziția cumpărătorilor și analiza profitului, CatyAI conectează operațiunile comerciale într-un singur ecosistem inteligent.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {TILES.map((t) => <Tile key={t.id} tile={t} />)}
        </div>
        <p className="mt-8 text-[13px] text-[#64748B]">Produsele sunt fotografii originale din catalogul GoTrendy.ro (partener); prețurile, stocul și codurile GTIN sunt din feedul public la 8.12.2026. Interfețele sunt concepte construite pe site, nu capturi din producție; valorile marcate sunt demonstrative. Numele platformelor sunt folosite doar ca referință.</p>
      </div>
    </section>
  );
}
