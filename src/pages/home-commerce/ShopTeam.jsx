import { ExternalLink } from 'lucide-react';
import { useT } from '../../i18n';
import { tightEnd } from '../intel-shared/tightEnd';

// „Cine livrează serviciul” (echipa). Secțiunea CatyAI Shop e în MarketplaceShowcase.jsx.

// Portretele au fost furnizate de owner (9.12.2026); monograma rămâne rezervă pentru `photo: null`.
const TEAM = [
  {
    name: 'Adrian Vitan',
    initials: 'AV',
    id: 'av',
    linkedin: 'https://www.linkedin.com/in/adrian-vitan-lopes-35525a13',
    photo: '/images/team/adrian-vitan-lopes',
  },
  {
    name: 'Andrei Nelepcu',
    initials: 'AN',
    id: 'an',
    linkedin: 'https://www.linkedin.com/in/andrei-nelepcu-40622924a/',
    photo: '/images/team/andrei-nelepcu',
  },
  {
    name: 'Bogdan Manea',
    initials: 'BM',
    id: 'ms',
    linkedin: 'https://www.linkedin.com/in/bogdan-manea-75b8889/',
    photo: '/images/team/bogdan-manea',
  },
];

// Rolurile și biografiile pe limbă (i18n, 9.12.2026); numele rămân neschimbate.
const COPY = {
  ro: {
    bios: {
      av: { role: 'Fondator PayAi-X · arhitectul platformei CatyAI', text: 'Construiește tehnologia din spatele serviciului: preluarea catalogului, feedurile pentru Google și asistenții AI, integrările cu eMAG și Trendyol și sistemul de decizie comercială.' },
      an: { role: 'PeakScale · strategie comercială și reclame Meta', text: 'Conduce strategia comercială și poziționarea CatyAI Commerce. Prin PeakScale, partener contractual al CatyAI, coordonează campaniile Meta (Facebook și Instagram), parte integrantă a serviciului administrat.' },
      ms: { role: 'Marketing & Sales Advisor', text: 'Consiliere strategică în marketing, vânzări și dezvoltare comercială. Contribuie la poziționarea CatyAI pe piață, dezvoltarea relațiilor comerciale și identificarea oportunităților de creștere.' },
    },
    portrait: 'Portret profesional:', backdrop: 'pe fundal bleumarin cu accent luminos portocaliu', title: 'Leadership uman. Inteligență comercială artificială.',
    lead: 'Oameni cu nume și responsabilități clare, susținuți de tehnologia CatyAI.', linkedin: 'Profil LinkedIn',
  },
  en: {
    bios: {
      av: { role: 'Founder of PayAi-X · architect of the CatyAI platform', text: 'Builds the technology behind the service: catalog ingestion, feeds for Google and AI assistants, the eMAG and Trendyol integrations, and the commercial decision system.' },
      an: { role: 'PeakScale · commercial strategy and Meta advertising', text: 'Leads commercial strategy and the positioning of CatyAI Commerce. Through PeakScale, a contractual partner of CatyAI, he coordinates Meta campaigns (Facebook and Instagram), an integral part of the managed service.' },
      ms: { role: 'Marketing & Sales Advisor', text: 'Strategic advice on marketing, sales and commercial development. Contributes to CatyAI’s market positioning, to building commercial relationships and to identifying growth opportunities.' },
    },
    portrait: 'Professional portrait:', backdrop: 'on a deep navy background with an orange light accent', title: 'Human leadership. Artificial commercial intelligence.',
    lead: 'People with names and clear responsibilities, backed by CatyAI technology.', linkedin: 'LinkedIn profile',
  },
};

// Fotografiile: doar portrete reale, furnizate sau aprobate de fiecare persoană. Până atunci, `photo` e null
// și profilul afișează monograma (fără fețe generate cu AI și fără fotografii stoc).
function Portrait({ m }) {
  const c = useT(COPY);
  if (m.photo) {
    return (
      <img src={`${m.photo}-800.webp`} srcSet={`${m.photo}-400.webp 400w, ${m.photo}-800.webp 800w`} sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
        alt={`${c.portrait} ${m.name}, ${m.role}, ${c.backdrop}`} width="800" height="800" loading="lazy" className="w-full h-full object-cover" />
    );
  }
  return (
    <div className="relative w-full h-full bg-[#0B1930] overflow-hidden" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><path d="M10 0V125M30 0V125M50 0V125M70 0V125M90 0V125" stroke="#fff" strokeOpacity="0.05" strokeWidth="0.4" /></svg>
      <span className="absolute left-7 bottom-5 cc-display text-[88px] xl:text-[104px] font-extrabold leading-none tracking-tight text-white/90">{m.initials}</span>
    </div>
  );
}

export function Team() {
  const c = useT(COPY);
  const members = TEAM.filter((member) => member.name).map((member) => ({ ...member, ...c.bios[member.id] }));
  return (
    <section id="echipa" className="py-24 md:py-32 bg-[#F5F7FA]" aria-labelledby="cc-team">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="cc-reveal grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#C2410C] mb-5">Leadership</p>
            <h2 id="cc-team" className="cc-display text-[40px] md:text-[56px] font-extrabold tracking-tight leading-[1.04] !text-[#0B1930]">{tightEnd(c.title)}</h2>
          </div>
          <p className="lg:col-span-5 text-[17px] md:text-[18px] leading-relaxed text-[#475569]">{c.lead}</p>
        </div>
        <ul className={`grid sm:grid-cols-2 ${members.length > 2 ? 'lg:grid-cols-3' : ''} gap-6`}>
          {members.map((m) => (
            <li key={m.id} className="cc-reveal flex flex-col rounded-[32px] bg-white overflow-hidden border border-[#E2E8F0]">
              <div className="aspect-square"><Portrait m={m} /></div>
              <div className="p-8 md:p-9 flex flex-col flex-1">
                <h3 className="cc-display text-[26px] md:text-[28px] font-extrabold tracking-tight leading-tight !text-[#0B1930]">{tightEnd(m.name)}</h3>
                <p className="mt-2 text-[16px] font-bold text-[#B45309]">{m.role}</p>
                <p className="mt-5 text-[16px] leading-relaxed text-[#475569]">{m.text}</p>
                {m.linkedin && <a href={m.linkedin} target="_blank" rel="noopener" className="mt-auto pt-8 inline-flex items-center gap-2 text-[15.5px] font-bold text-[#0B1930] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7900] rounded">{c.linkedin} <ExternalLink className="w-4 h-4" aria-hidden="true" /></a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
