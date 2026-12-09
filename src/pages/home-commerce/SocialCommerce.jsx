import { Activity, Layers, Send, Wand2 } from 'lucide-react';
import { FacebookAd, InstagramPost, TikTokVideo } from './SocialMockups';
import { useT } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// „Social Commerce Intelligence” (mandat SOCIAL COMMERCE PREMIUM REDESIGN, 9.12.2026). Secțiune dedicată, scoasă din
// bento-ul „CatyAI Commerce Ecosystem”. Logo-urile platformelor = fișiere locale în culorile oficiale (BRAND-ASSETS.md).
// Disponibilitate: Facebook și Instagram prin PeakScale, partener contractual, inclus în serviciu (owner, 9.12.2026); TikTok în dezvoltare; fără integrare nativă
// Meta Ads / TikTok Ads în CatyAI. Capabilitățile sunt descrise, nu declarate operaționale (validare KIMI în curs).

const B = '/images/brands/advertising';

const PLATFORMS = [
  { id: 'facebook', name: 'Facebook', logo: `${B}/facebook.svg`, w: 40, h: 40, Mock: FacebookAd },
  { id: 'instagram', name: 'Instagram', logo: `${B}/instagram.svg`, w: 40, h: 40, Mock: InstagramPost },
  { id: 'tiktok', name: 'TikTok', logo: `${B}/tiktok.svg`, w: 1000, h: 291, wordmark: true, dev: true, Mock: TikTokVideo },
];

const CAPABILITIES = [
  { icon: Layers, name: 'Catalog Intelligence' },
  { icon: Wand2, name: 'Creative Intelligence' },
  { icon: Send, name: 'Channel Distribution' },
  { icon: Activity, name: 'Performance Intelligence' },
];

const COPY = {
  ro: {
    formats: { facebook: 'Reclamă în feed', instagram: 'Postare sponsorizată', tiktok: 'Descoperire verticală' },
    lines: ['Structurarea și verificarea datelor produselor.', 'Pregătirea conținutului comercial adaptat canalelor, în limita funcțiilor disponibile.', 'Distribuție prin integrările disponibile.', 'Măsurarea rezultatelor acolo unde datele sunt disponibile.'],
    dev: 'În dezvoltare',
    title: 'Din catalogul tău, direct în experiența de cumpărare.',
    lead: 'CatyAI pregătește datele comerciale ale produselor pentru distribuție și promovare pe platformele sociale, pornind de la un catalog unificat și verificat.',
    note: 'Facebook și Instagram: campanii livrate prin PeakScale, partener contractual al CatyAI, ca parte a serviciului. TikTok: în dezvoltare. CatyAI nu are integrare nativă Meta Ads sau TikTok Ads. Interfețele sunt reconstituiri, nu capturi; produsele și prețurile sunt din catalogul GoTrendy.ro (8.12.2026). Mărcile aparțin proprietarilor lor.',
  },
  en: {
    formats: { facebook: 'In-feed ad', instagram: 'Sponsored post', tiktok: 'Vertical discovery' },
    lines: ['Structuring and verifying product data.', 'Preparing commercial content tailored to each channel, within the features available.', 'Distribution through the available integrations.', 'Measuring results wherever the data is available.'],
    dev: 'In development',
    title: 'From your catalog, straight into the shopping experience.',
    lead: 'CatyAI prepares your products’ commercial data for distribution and promotion on social platforms, starting from a single, verified catalog.',
    note: 'Facebook and Instagram: campaigns delivered through PeakScale, a contractual partner of CatyAI, as part of the service. TikTok: in development. CatyAI has no native Meta Ads or TikTok Ads integration. The interfaces are reconstructions, not screenshots; products and prices come from the GoTrendy.ro catalog (8.12.2026). Trademarks belong to their respective owners.',
  },
};

function PlatformLabel({ p }) {
  const c = useT(COPY);
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5">
        <img src={p.logo} width={p.w} height={p.h} alt={p.wordmark ? p.name : ''} loading="lazy" className={p.wordmark ? 'h-6 w-auto' : 'h-6 w-6'} />
        {!p.wordmark && <span className="text-[15px] font-bold text-[#0B1930]">{p.name}</span>}
      </span>
      <span className="flex items-center gap-2 text-[12.5px] text-white/60 whitespace-nowrap">
        {p.dev && <span className="rounded-full bg-[#FF7900]/15 px-2.5 py-1 font-bold text-[#FF9A3D] ring-1 ring-[#FF7900]/40">{c.dev}</span>}
        {!p.dev && c.formats[p.id]}
      </span>
    </div>
  );
}

export default function SocialCommerce() {
  const c = useT(COPY);
  return (
    <section id="social-commerce" aria-labelledby="social-title" className="bg-white py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-16 items-end mb-10">
          <div>
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-4">Social Commerce Intelligence</p>
            <h2 id="social-title" className="cc-display text-[34px] md:text-[46px] font-extrabold tracking-tight leading-[1.06] text-[#0B1930]">{tightEnd(c.title)}</h2>
          </div>
          <p className="text-[17px] leading-relaxed text-[#475569]">{c.lead}</p>
        </div>

        <div className="rounded-[28px] bg-[#0B1930] px-5 py-8 md:px-10 md:py-12">
          <ul className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.82fr)] gap-10 md:gap-8 xl:gap-10 items-start">
            {PLATFORMS.map((p) => {
              const Mock = p.Mock;
              return (
                <li key={p.id} className={`mx-auto w-full ${p.id === 'tiktok' ? 'max-w-[300px] md:col-span-2 xl:col-span-1' : 'max-w-[400px]'}`}>
                  <PlatformLabel p={p} />
                  <Mock />
                </li>
              );
            })}
          </ul>
        </div>

        <ul className="mt-10 grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-[#E2E8F0] ring-1 ring-[#E2E8F0]">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <li key={cap.name} className="bg-white p-6">
                <Icon className="w-6 h-6 text-[#FF7900]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-4 text-[17px] font-extrabold tracking-tight text-[#0B1930]">{cap.name}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569]">{c.lines[i]}</p>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-[13px] leading-relaxed text-[#4E5A6D]">{c.note}</p>
      </div>
    </section>
  );
}
