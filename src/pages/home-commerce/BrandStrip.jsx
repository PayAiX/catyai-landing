import { HERO_STRIP } from './brandEcosystem';

// Banda de credibilitate de sub vitrina din hero: A. parteneriate și certificări, B. platforme utilizate.
// Logo-uri locale, culori originale, proporții păstrate; numele fără fișier oficial apar ca text.

function Mark({ item }) {
  if (!item.logo) return <span className="text-[16px] font-extrabold tracking-tight text-[#0B1930] whitespace-nowrap">{item.name}</span>;
  return (
    <span className="inline-flex items-center gap-2">
      <img src={item.logo} width={item.w} height={item.h} alt={item.label ? '' : item.name} loading="lazy" className={`${item.size} w-auto object-contain`} />
      {item.label && <span className="text-[16px] font-bold tracking-tight text-[#0B1930] whitespace-nowrap">{item.label}</span>}
    </span>
  );
}

function Row({ group, id }) {
  return (
    <div className="min-w-0">
      <h2 id={id} className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#64748B] mb-4">{group.title}</h2>
      <ul aria-labelledby={id} className="flex flex-wrap items-center gap-x-8 gap-y-5">
        {group.items.map((item) => <li key={item.name} className="flex items-center"><Mark item={item} /></li>)}
      </ul>
    </div>
  );
}

export default function BrandStrip() {
  return (
    <div className="mt-12 md:mt-14 grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-14 border-t border-[#E2E8F0] pt-10">
      <Row group={HERO_STRIP.partners} id="strip-partners" />
      <div className="lg:border-l lg:border-[#E2E8F0] lg:pl-14">
        <Row group={HERO_STRIP.platforms} id="strip-platforms" />
      </div>
    </div>
  );
}
