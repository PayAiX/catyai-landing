import { ECOSYSTEM, ECOSYSTEM_EN } from './brandEcosystem';
import { useT } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// „Tehnologie proprie. Ecosistem global.” (mandat corectiv 9.12.2026). Compoziție centrată, fără carduri:
// tehnologia proprie sus, apoi trei benzi separate prin linii fine: parteneriate, platforme utilizate,
// integrări în dezvoltare. Logo-uri locale, culori originale, înălțime fixă pe logo (proporții păstrate).

const COPY = {
  ro: {
    ecosystem: ECOSYSTEM,
    ownTech: [
      { name: 'Commercial Intelligence OS', line: 'Platforma proprie care leagă catalogul, cumpărătorii, canalele și economia comenzilor.' },
      { name: 'Fișe de produs semnate digital', line: 'Fiecare fișă publicată poartă o semnătură EdDSA verificabilă public.' },
      { name: 'GEO Gateway', line: 'Catalogul, pregătit pentru căutarea din asistenții AI.' },
    ],
    title: 'Tehnologie proprie. Ecosistem global.',
    lead: 'Tehnologia CatyAI, conectată la platformele pe care se vinde și la modelele AI pe care le folosește.',
    note: 'Mărcile și logo-urile aparțin proprietarilor lor. Utilizarea unei platforme sau a unui model AI nu înseamnă parteneriat oficial.',
  },
  en: {
    ecosystem: ECOSYSTEM_EN,
    ownTech: [
      { name: 'Commercial Intelligence OS', line: 'Our own platform, connecting your catalog, buyers, channels and order economics.' },
      { name: 'Digitally signed product records', line: 'Every published product record carries a publicly verifiable EdDSA signature.' },
      { name: 'GEO Gateway', line: 'Your catalog, ready for search inside AI assistants.' },
    ],
    title: 'Proprietary technology. A global ecosystem.',
    lead: 'CatyAI technology, connected to the platforms where products are sold and to the AI models it uses.',
    note: 'Trademarks and logos belong to their respective owners. Using a platform or an AI model does not imply an official partnership.',
  },
};

const STATUS_DOT = { Planificat: 'bg-[#CBD5E1]', Partener: 'bg-[#10B981]', 'Certificare Google': 'bg-[#10B981]' };

function Logo({ item }) {
  if (!item.logo) return <span className="text-[19px] font-extrabold tracking-tight text-[#0B1930] whitespace-nowrap">{item.name}</span>;
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src={item.logo} width={item.w} height={item.h} alt={item.label ? '' : item.name} loading="lazy" style={{ height: item.hPx }} className="w-auto object-contain" />
      {item.label && <span className="text-[19px] font-bold tracking-tight text-[#0B1930] whitespace-nowrap">{item.label}</span>}
    </span>
  );
}

function Band({ group, index }) {
  const withStatus = group.id !== 'used';
  return (
    <div className="grid lg:grid-cols-[280px_minmax(0,1fr)] gap-6 lg:gap-12 border-t border-[#E2E8F0] py-10 md:py-12">
      <div>
        <h3 className="flex items-baseline gap-3 text-[18px] font-bold !text-[#0B1930]"><span className="font-mono text-[12px] text-[#C2410C]">0{index + 1}</span>{group.title}</h3>
        <p className="mt-2 pl-[30px] text-[14px] text-[#4E5A6D]">{group.note}</p>
      </div>
      <ul className={`flex flex-wrap items-center gap-x-12 gap-y-8 ${group.id === 'next' ? '[&_img]:opacity-80' : ''}`}>
        {group.items.map((item) => (
          <li key={`${group.id}-${item.name}`} className="flex flex-col items-start gap-2.5">
            <span className="flex h-[56px] items-center"><Logo item={item} /></span>
            {!withStatus && item.scope && <span className="text-[13px] font-medium text-[#475569]">{item.scope}</span>}
            {withStatus && item.status && (
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569]">
                <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[item.status]}`} aria-hidden="true" />
                {item.logo && !item.label && <span className="sr-only">{item.name}: </span>}{item.statusLabel ?? item.status}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechEcosystem() {
  const c = useT(COPY);
  return (
    <section aria-labelledby="tech-eco" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="mx-auto max-w-[860px] text-center">
          <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-5">Technology Ecosystem</p>
          <h2 id="tech-eco" className="cc-display text-[36px] md:text-[52px] font-extrabold tracking-[-0.025em] leading-[1.05] !text-[#0B1930]">{tightEnd(c.title)}</h2>
          <p className="mt-5 text-[17px] md:text-[19px] leading-relaxed text-[#475569]">{c.lead}</p>
        </div>

        <ul className="mt-14 grid md:grid-cols-3 gap-px overflow-hidden rounded-[24px] bg-[#E2E8F0] ring-1 ring-[#E2E8F0]">
          {c.ownTech.map((t) => (
            <li key={t.name} className="bg-[#0B1930] p-7 md:p-8">
              <p className="text-[18px] font-bold text-white">{t.name}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{t.line}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14">
          {c.ecosystem.map((g, i) => <Band key={g.id} group={g} index={i} />)}
        </div>
        <p className="border-t border-[#E2E8F0] pt-6 text-[13px] text-[#4E5A6D]">{c.note}</p>
      </div>
    </section>
  );
}
