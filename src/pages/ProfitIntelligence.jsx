import { ArrowRight, Mail } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import { CommercialCircuit, ProfitWaterfall, FaqList, DevTag } from './home-commerce/Diagrams';
import { Photo } from './home-commerce/ui';
import { AUDIT_URL } from '../data/links';

// Pagina /profit-intelligence — sursa: Downloads/CATYAI-PROFIT-INTELLIGENCE.md (08.12.2026).
// Dashboardul, licitarea pe profit și LTV apar ca funcționalități în dezvoltare, nu ca lansări confirmate.
// Nu se revendică marca POAS® și nu se garantează ROAS sau profit.

const TITLE = 'CatyAI Profit Intelligence | AI pentru profit în e-commerce';
const DESCRIPTION = 'Analizează profitul comenzilor, costurile produselor și performanța publicității cu CatyAI Commercial Intelligence OS.';

const CAPABILITIES = [
  ['Product Intelligence', 'Identifică produsele cu date economice, stoc și potențial comercial.'],
  ['Buyer Sniper', 'Analizează semnalele de intenție de cumpărare, fără a promite identificarea individuală a cumpărătorilor.'],
  ['COMPARE', 'Evaluează competitivitatea atunci când există date de piață comparabile.'],
  ['PROFIT', 'Calculează contribuția comenzilor pe baza costurilor disponibile.'],
  ['BASKET', 'Analizează oportunități de cross-sell și combinații de produse.'],
  ['Media Director', 'Recomandă alocarea bugetului pe baza dovezilor economice.'],
  ['GUARD', 'Aplică protecții și verificări înaintea acțiunilor autorizate.'],
  ['Organic Buyer Acquisition', 'Susține descoperirea organică a produselor și măsurarea rezultatelor.'],
];

const STEPS = [
  'Conectăm sursele comerciale disponibile: catalog, comenzi, costuri, publicitate și semnale de piață.',
  'Evaluăm calitatea datelor și contribuția economică a produselor și comenzilor.',
  'Identificăm oportunități comerciale și riscuri bugetare.',
  'Recomandăm acțiuni argumentate. Execuția automată depinde de integrare și autorizare.',
  'Măsurăm rezultatele și actualizăm deciziile pe baza dovezilor.',
];

const NEXT = [
  'Profit per comandă, produs și campanie, unde atribuirea permite.',
  'Segmentarea produselor în funcție de profitabilitate și calitatea datelor.',
  'Clienți noi versus existenți, pe baza istoricului disponibil.',
  'Lifetime Profit la 30, 60 și 90 de zile, fără confundarea estimărilor cu profitul realizat.',
  'Analiza profitului după comisioane și costuri variabile, inclusiv pentru marketplace-uri conectate.',
];

const FAQ = [
  { q: 'CatyAI garantează un anumit ROAS?', a: 'Nu. Rezultatele depind de cerere, prețuri, costuri, concurență și calitatea datelor.' },
  { q: 'Ce se întâmplă dacă nu am costurile tuturor produselor?', a: 'Costurile confirmate sunt diferențiate de cele declarate, estimate și necunoscute.' },
  { q: 'CatyAI modifică automat campaniile?', a: 'Numai în limitele integrărilor și autorizărilor disponibile. Recomandarea nu este echivalentă cu execuția.' },
  { q: 'Ce canale sunt disponibile?', a: 'Disponibilitatea se confirmă pentru fiecare comerciant și integrare. Nu se presupune conectarea tuturor platformelor.' },
];

export default function ProfitIntelligence() {
  return (
    <CommerceShell url="https://catyai.io/profit-intelligence" title={TITLE} description={DESCRIPTION}>
      {/* 01 Hero */}
      <section className="cc-hero-bg overflow-x-clip" aria-labelledby="pi-hero">
        <div className="cc-wrap grid lg:grid-cols-2 gap-14 items-center pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="cc-reveal">
            <p className="cc-kicker mb-6">CatyAI Commercial Intelligence OS</p>
            <h1 id="pi-hero" className="cc-h1 mb-6">Nu optimiza doar vânzările. Optimizează profitul.</h1>
            <p className="cc-lead mb-9 max-w-xl">CatyAI conectează datele produselor, comenzile, costurile și publicitatea pentru a transforma deciziile de marketing în decizii economice. Descoperă ce merită promovat, unde se consumă bugetul și ce oportunități pot contribui la creșterea profitabilă a magazinului tău.</p>
            <div className="flex flex-wrap gap-3">
              <a href={AUDIT_URL} className="cc-btn cc-btn-primary">Solicită o analiză comercială <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
              <a href="#de-la-date-la-decizie" className="cc-btn cc-btn-ghost">Descoperă cum funcționează</a>
            </div>
          </div>
          <div className="cc-reveal relative">
            <div className="absolute -inset-5 rounded-[36px] bg-[var(--cc-cream)] rotate-2" aria-hidden="true" />
            <Photo name="profit-birou" priority alt="Antreprenor care verifică facturi și costuri cu un calculator" sizes="(min-width: 1024px) 560px, 100vw" className="relative w-full aspect-square object-cover rounded-[28px] shadow-[0_40px_80px_-50px_rgba(11,35,66,0.6)]" />
          </div>
        </div>
      </section>

      {/* 02 ROAS nu este profit */}
      <section className="cc-section cc-cream" aria-labelledby="pi-roas">
        <div className="cc-wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">ROAS nu este profit</p>
            <h2 id="pi-roas" className="cc-h2 mb-5">Poți avea un ROAS ridicat și totuși să pierzi bani.</h2>
            <p className="cc-lead mb-4">Costul produselor, transportul, reducerile, comisioanele și retururile schimbă rezultatul fiecărei comenzi.</p>
            <p className="cc-lead mb-4">CatyAI urmărește contribuția economică, nu doar valoarea conversiilor. Acolo unde costurile sunt incomplete, datele sunt marcate ca estimate sau necunoscute, nu prezentate ca profit verificat.</p>
            <p className="text-sm text-[var(--cc-ink-mute)]">În practică, atribuirea și costurile trebuie validate pe același grup de comenzi.</p>
          </div>
          <ProfitWaterfall />
        </div>
      </section>

      {/* 03 Capabilități */}
      <section className="cc-section" aria-labelledby="pi-cap">
        <div className="cc-wrap">
          <div className="cc-reveal max-w-3xl mb-12">
            <p className="cc-kicker mb-4">Inteligență comercială, nu doar administrare de reclame</p>
            <h2 id="pi-cap" className="cc-h2">Ce analizează CatyAI pentru tine.</h2>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map(([name, line]) => (
              <li key={name} className="cc-reveal cc-card cc-card-lift p-6">
                <p className="cc-display font-extrabold text-lg mb-2">{name}</p>
                <p className="text-[15px] text-[var(--cc-ink-soft)] leading-relaxed">{line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 De la date la decizie */}
      <section id="de-la-date-la-decizie" className="cc-section cc-cream" aria-labelledby="pi-steps">
        <div className="cc-wrap grid lg:grid-cols-2 gap-14 items-center">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">De la date la decizie</p>
            <h2 id="pi-steps" className="cc-h2 mb-8">Cinci pași, de la sursă la rezultat.</h2>
            <ol className="space-y-5">
              {STEPS.map((s, i) => (
                <li key={s} className="grid grid-cols-[40px_1fr] gap-3 items-baseline">
                  <span className="cc-display text-2xl font-extrabold text-[var(--cc-orange)]">{i + 1}</span>
                  <p className="text-[var(--cc-ink-soft)] leading-relaxed">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <CommercialCircuit steps={['Surse comerciale', 'Calitatea datelor', 'Oportunități și riscuri', 'Recomandare', 'Măsurare']} />
        </div>
      </section>

      {/* 05 Următoarea etapă */}
      <section className="cc-section" aria-labelledby="pi-next">
        <div className="cc-wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-12">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">Profit Intelligence: următoarea etapă</p>
            <h2 id="pi-next" className="cc-h2 mb-5">Optimizare pe profit, nu doar pe venit.</h2>
            <p className="mb-4"><DevTag>În dezvoltare și validare</DevTag></p>
            <p className="cc-lead">Transmiterea separată a valorii economice a comenzilor către Google Ads, prin integrarea compatibilă, pentru a susține optimizarea pe profit. Conversiile de venit rămân distincte. Schimbarea obiectivelor de licitare necesită validare și aprobare.</p>
          </div>
          <ul className="cc-reveal cc-card divide-y divide-[var(--cc-line)]">
            {NEXT.map((n) => <li key={n} className="p-5 text-[var(--cc-ink-soft)] leading-relaxed flex gap-3"><span className="text-[var(--cc-orange)] font-bold" aria-hidden="true">→</span>{n}</li>)}
          </ul>
        </div>
      </section>

      {/* 06 Admin Command Center */}
      <section className="cc-section cc-cream" aria-labelledby="pi-command">
        <div className="cc-wrap grid lg:grid-cols-2 gap-14 items-center">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">Admin Command Center</p>
            <h2 id="pi-command" className="cc-h2 mb-5">Profitul, comenzile și deciziile AI, într-un singur loc.</h2>
            <p className="mb-4"><DevTag /></p>
            <p className="cc-lead mb-4">Un centru de comandă dedicat comercianților și echipei CatyAI: Live P&amp;L, Live Orders, Campaign Intelligence, Product Intelligence, Buyer Intelligence, Attribution Center, Decision Center, Approval Center și Executive Overview.</p>
            <p className="text-sm text-[var(--cc-ink-mute)]">Fiecare indicator este proiectat să afișeze sursa, perioada, ultima actualizare și nivelul de încredere. Profitul net rămâne necunoscut dacă lipsesc costurile fixe. Canalele neconectate sunt afișate explicit ca atare. Imaginea este ilustrativă.</p>
          </div>
          <Photo name="command-center" alt="Specialistă care își notează pașii de lucru, lângă fereastră" sizes="(min-width: 1024px) 560px, 100vw" className="cc-reveal w-full aspect-[4/3] object-cover rounded-[28px] shadow-[0_30px_60px_-45px_rgba(11,35,66,0.55)]" />
        </div>
      </section>

      {/* 07–08 Pentru cine + CTA */}
      <section className="cc-section" aria-labelledby="pi-cta">
        <div className="cc-wrap grid lg:grid-cols-2 gap-12 items-end">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">Pentru cine este CatyAI</p>
            <p className="cc-lead">Pentru magazine online și echipe e-commerce care vor să înțeleagă ce rămâne după costuri, să prioritizeze produsele potrivite și să investească bugetele pe baza datelor comerciale, nu doar a clickurilor.</p>
          </div>
          <div className="cc-reveal cc-card p-8 md:p-10 bg-[var(--cc-cream)]">
            <h2 id="pi-cta" className="cc-h2 mb-4">Află ce produce profit în magazinul tău.</h2>
            <p className="cc-lead mb-7">Începe cu o analiză a datelor comerciale și a campaniilor existente. Identificăm împreună oportunitățile și datele care lipsesc pentru o decizie economică solidă.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href={AUDIT_URL} className="cc-btn cc-btn-primary">Solicită o analiză comercială <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
              <a href="mailto:contact@catyai.io" className="inline-flex items-center gap-2 font-semibold"><Mail className="w-4 h-4" aria-hidden="true" />contact@catyai.io</a>
            </div>
          </div>
        </div>
      </section>

      {/* 09 FAQ */}
      <section className="cc-section cc-cream" aria-labelledby="pi-faq">
        <div className="cc-wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div className="cc-reveal"><p className="cc-kicker mb-4">Întrebări frecvente</p><h2 id="pi-faq" className="cc-h2">Despre profit, costuri și campanii.</h2></div>
          <FaqList items={FAQ} />
        </div>
      </section>
    </CommerceShell>
  );
}
