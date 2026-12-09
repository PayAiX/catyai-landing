import { ArrowRight } from 'lucide-react';
import { WRAP } from '../profit-intel/format';
import { useLocation } from 'react-router-dom';
import { useT, useLocalize, stripLocale } from '../../i18n';

// Legături contextuale între paginile platformei.

// Fiecare pagină a platformei trimite spre celelalte (pagina curentă se omite) și spre hub.
const COPY = {
  ro: {
    title: 'Explorează platforma',
    pages: [
      ['Commercial Intelligence OS', 'Platforma care leagă catalogul, cererea, publicitatea, distribuția și profitul.', '/commercial-intelligence-os'],
      ['Profit Intelligence', 'Publicitatea măsurată prin profit: ce rămâne după cost, livrare, retururi și reclame, când costurile sunt confirmate.', '/profit-intelligence'],
      ['Catalog Intelligence', 'Produse înțelese și ușor de descoperit în magazin, Google Shopping, marketplace-uri și asistenți AI.', '/catalog-intelligence'],
      ['Traffic Intelligence', 'Trafic citit prin intenția de cumpărare: mai puțin trafic inutil, mai multe oportunități comerciale.', '/traffic-intelligence'],
    ],
  },
  en: {
    title: 'Explore the platform',
    pages: [
      ['Commercial Intelligence OS', 'The platform that connects catalog, demand, advertising, distribution and profit.', '/commercial-intelligence-os'],
      ['Profit Intelligence', 'Advertising measured by profit: what is left after cost, delivery, returns and ads, once costs are confirmed.', '/profit-intelligence'],
      ['Catalog Intelligence', 'Products that are understood and easy to discover in your store, Google Shopping, marketplaces and AI assistants.', '/catalog-intelligence'],
      ['Traffic Intelligence', 'Traffic read through purchase intent: less wasted traffic, more commercial opportunities.', '/traffic-intelligence'],
    ],
  },
};

export default function RelatedPages() {
  const c = useT(COPY);
  const loc = useLocalize();
  const current = stripLocale(useLocation().pathname);
  const pages = c.pages.filter(([, , href]) => href !== current).slice(0, 3);
  return (
    <section aria-labelledby="related-pages" className="bg-white py-16 md:py-20">
      <div className={WRAP}>
        <h2 id="related-pages" className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-6">{c.title}</h2>
        <ul className="grid md:grid-cols-3 gap-4">
          {pages.map(([name, text, href]) => (
            <li key={href}>
              <a href={loc(href)} className="group flex h-full flex-col rounded-[18px] bg-[#F5F7FA] ring-1 ring-[#E2E8F0] p-6 hover:ring-[#0B1930]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1930] transition">
                <span className="flex items-center justify-between gap-3 text-[19px] font-extrabold tracking-tight text-[#0B1930]">{name}<ArrowRight className="w-4 h-4 text-[#FF7900] transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                <span className="mt-2 text-[15px] leading-relaxed text-[#475569]">{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
