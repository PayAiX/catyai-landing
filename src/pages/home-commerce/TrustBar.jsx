import { BadgeCheck, Cpu } from 'lucide-react';
import { HERO_STRIP, HERO_STRIP_EN } from './brandEcosystem';
import { useT } from '../../i18n';

const COPY = {
  ro: { strip: HERO_STRIP, note: 'Mărcile și logo-urile aparțin proprietarilor lor. Tehnologiile și platformele menționate sunt utilizate de CatyAI; utilizarea lor nu implică un parteneriat oficial.' },
  en: { strip: HERO_STRIP_EN, note: 'Trademarks and logos belong to their respective owners. The technologies and platforms listed are used by CatyAI; their use does not imply an official partnership.' },
};

// Trust Bar imediat după HERO (mandat SIGNATURE HERO REDESIGN, 9.12.2026), pe alb.
// 01 = parteneriate și certificări (carduri, logo oficial, descriere); 02 = platforme utilizate (bandă).
// Logo-urile sunt fișierele din public/images/brands, fără insigne recreate.

function Logo({ item }) {
  if (!item.logo) return <span className="text-[16px] font-extrabold tracking-tight text-[#0B1930] whitespace-nowrap">{item.name}</span>;
  return (
    <span className="inline-flex items-center gap-2">
      <img src={item.logo} width={item.w} height={item.h} alt={item.label ? '' : item.name} loading="lazy" className={`${item.size} w-auto object-contain`} />
      {item.label && <span className="text-[16px] font-bold tracking-tight text-[#0B1930] whitespace-nowrap">{item.label}</span>}
    </span>
  );
}

function Index({ n }) {
  return <span className="font-mono text-[12px] font-bold text-[#C2410C]">{n}</span>;
}

export default function TrustBar() {
  const c = useT(COPY);
  const { partners, platforms } = c.strip;
  return (
    <section aria-labelledby="trust-partners" className="bg-white py-16 md:py-20 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Index n="01" />
          <h2 id="trust-partners" className="text-[20px] md:text-[24px] font-extrabold tracking-tight text-[#0B1930]">{partners.title}</h2>
        </div>
        <ul className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {partners.items.map((item) => (
            <li key={item.name} className="flex flex-col rounded-2xl ring-1 ring-[#E2E8F0] bg-white p-6 transition-colors hover:ring-[#0B1930]/30">
              <span className="self-start inline-flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#475569]">
                {item.certified ? <BadgeCheck className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" /> : <Cpu className="w-3.5 h-3.5 text-[#4E5A6D]" aria-hidden="true" />}{item.badge}
              </span>
              <span className="mt-5 grid place-items-center h-[92px] rounded-xl bg-[#F5F7FA] px-6"><Logo item={item} /></span>
              <p className="mt-5 text-[15px] leading-relaxed text-[#475569]">{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12 border-t border-[#E2E8F0] pt-8">
          <h2 id="trust-platforms" className="shrink-0 flex items-baseline gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-[#4E5A6D]"><Index n="02" />{platforms.title}</h2>
          <ul aria-labelledby="trust-platforms" className="flex flex-wrap items-center gap-x-9 gap-y-5">
            {platforms.items.map((item) => <li key={item.name} className="flex items-center"><Logo item={item} /></li>)}
          </ul>
        </div>
        <p className="mt-6 text-[12px] text-[#5B6779]">{c.note}</p>
      </div>
    </section>
  );
}
