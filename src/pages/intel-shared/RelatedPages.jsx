import { ArrowRight } from 'lucide-react';
import { WRAP } from '../profit-intel/format';

// Legături contextuale între paginile platformei.

const PAGES = [
  ['Profit Intelligence', 'Ce rămâne după cost, livrare, retururi și publicitate.', '/profit-intelligence'],
  ['Catalog Intelligence', 'Produse înțelese, descoperite și cumpărate, pe toate canalele.', '/catalog-intelligence'],
  ['Traffic Intelligence', 'Mai puțin trafic inutil, mai multe oportunități comerciale.', '/traffic-intelligence'],
];

export default function RelatedPages({ title = 'Explorează platforma' }) {
  return (
    <section aria-labelledby="related-pages" className="bg-white py-16 md:py-20">
      <div className={WRAP}>
        <h2 id="related-pages" className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-6">{title}</h2>
        <ul className="grid md:grid-cols-3 gap-4">
          {PAGES.map(([name, text, href]) => (
            <li key={href}>
              <a href={href} className="group flex h-full flex-col rounded-[18px] bg-[#F5F7FA] ring-1 ring-[#E2E8F0] p-6 hover:ring-[#0B1930]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1930] transition">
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
