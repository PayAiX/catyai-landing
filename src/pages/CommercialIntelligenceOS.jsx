import { ArrowRight } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import { CommercialCircuit, ProfitWaterfall, DevTag } from './home-commerce/Diagrams';
import { Photo } from './home-commerce/ui';
import { AUDIT_URL } from '../data/links';

// Pagina /commercial-intelligence-os — sursa: Downloads/CATYAI-COMMERCIAL-INTELLIGENCE-OS.md (08.12.2026).
// Regulă din document: fără cifre demonstrative ca rezultate reale, fără garanții de ROAS/profit;
// ce e în dezvoltare se marchează; disponibilitatea fiecărei funcții se confirmă cu KIMI înainte de publicare.

const TITLE = 'CatyAI Commercial Intelligence OS | Inteligență comercială AI';
const DESCRIPTION = 'Conectează produsele, intenția de cumpărare, publicitatea și profitul într-un sistem de inteligență comercială CatyAI.';

const GROUPS = [
  {
    name: 'Cerere și cumpărători',
    items: [
      ['BUYER SNIPER · Search Intent', 'Identifică intenția comercială din semnale reale de căutare.'],
      ['DEMAND · TrendMill', 'Analizează cererea, tendințele și oportunitățile.'],
      ['ORGANIC Buyer Acquisition · GEO', 'Susține descoperirea organică a produselor și măsurarea rezultatelor.'],
    ],
  },
  {
    name: 'Produs și competitivitate',
    items: [
      ['CORE', 'Centralizează verdictul comercial al ofertelor.'],
      ['Product Intelligence', 'Corelează identitatea produsului, disponibilitatea și datele comerciale.'],
      ['COMPARE', 'Evaluează competitivitatea atunci când există date comparabile.'],
    ],
  },
  {
    name: 'Economie și profit',
    items: [
      ['Cost Truth · Auto-COGS', 'Urmărește costurile și proveniența lor.'],
      ['PROFIT Intelligence', 'Calculează contribuția economică a comenzilor și produselor.'],
      ['BASKET Intelligence', 'Evaluează oportunități de cross-sell, upsell și profit pe coș.'],
      ['Conversion Truth · Attribution Recovery', 'Corelează comenzile reale și sursele de achiziție disponibile.'],
    ],
  },
  {
    name: 'Decizie și protecție',
    items: [
      ['MEDIA DIRECTOR', 'Recomandă alocarea bugetelor în funcție de economie și risc.'],
      ['SNIPER · Anti-Bluff', 'Identifică oferte și cheltuieli care necesită intervenție.'],
      ['GUARD', 'Protejează integritatea deciziilor și limitele autorizate.'],
      ['Registry · Dispatcher · FLUX', 'Circuit de autorizare, execuție, jurnalizare și verificare.'],
    ],
  },
  {
    name: 'Infrastructură',
    items: [
      ['Traffic Engine', 'Monitorizare tehnică autorizată a disponibilității și experienței magazinului, separată de traficul cumpărătorilor.'],
      ['GOLDENMILL · ENRICHPRESS · FEEDPRINT · TRENDMILL', 'Procesează, îmbogățește și distribuie datele comerciale prin fabricile existente.'],
    ],
  },
];

const COMMAND_MODULES = ['Executive Overview', 'Live P&L', 'Live Orders', 'Campaign Intelligence', 'Product Intelligence', 'Buyer Intelligence', 'Attribution Center', 'Engine Control', 'Traffic Control', 'GUARD Center', 'Decision Center', 'Approval Center', 'Client Management'];

export default function CommercialIntelligenceOS() {
  return (
    <CommerceShell url="https://catyai.io/commercial-intelligence-os" title={TITLE} description={DESCRIPTION}>
      {/* 1. Hero */}
      <section className="cc-hero-bg overflow-x-clip" aria-labelledby="os-hero">
        <div className="cc-wrap grid lg:grid-cols-2 gap-14 items-center pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="cc-reveal">
            <p className="cc-kicker mb-6">CatyAI Commercial Intelligence OS</p>
            <h1 id="os-hero" className="cc-h1 mb-6">Inteligența comercială care conectează produsele, cumpărătorii și profitul.</h1>
            <p className="cc-lead mb-9 max-w-xl">
              CatyAI Commercial Intelligence OS reunește datele comerciale, inteligența produselor, intenția de cumpărare, economia comenzilor și optimizarea publicității într-un singur sistem de decizie. Obiectivul: creștere comercială sustenabilă, nu trafic sau vânzări cu orice preț.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={AUDIT_URL} className="cc-btn cc-btn-primary">Solicită o demonstrație <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
              <a href="#ecosistem" className="cc-btn cc-btn-ghost">Descoperă platforma</a>
            </div>
            <p className="mt-6 text-sm font-semibold text-[var(--cc-ink-soft)]">Intelligence. Growth. Profit.</p>
          </div>
          <div className="cc-reveal relative">
            <div className="absolute -inset-5 rounded-[36px] bg-[var(--cc-cream)] -rotate-2" aria-hidden="true" />
            <Photo name="os-echipa" priority alt="Echipă de e-commerce care analizează la masă fotografii de produs și grafice" sizes="(min-width: 1024px) 560px, 100vw" className="relative w-full aspect-square object-cover rounded-[28px] shadow-[0_40px_80px_-50px_rgba(11,35,66,0.6)]" />
          </div>
        </div>
      </section>

      {/* 2. De ce CatyAI */}
      <section className="cc-section cc-cream" aria-labelledby="os-why">
        <div className="cc-wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div className="cc-reveal"><p className="cc-kicker mb-4">De ce CatyAI</p><h2 id="os-why" className="cc-h2">Nu mai multe clickuri. Decizii mai bune.</h2></div>
          <div className="cc-reveal space-y-5 cc-lead">
            <p>Un magazin online nu are nevoie doar de mai multe clickuri. Are nevoie să știe ce produse merită promovate, unde există cerere, cât poate investi și ce contribuție economică rămâne după vânzare.</p>
            <p>CatyAI conectează aceste întrebări într-un circuit comercial comun. Datele incomplete sunt semnalate, nu transformate în certitudini. Deciziile comerciale sunt proiectate să fie explicabile, autorizate și verificabile.</p>
          </div>
        </div>
      </section>

      {/* 3. Ecosistemul */}
      <section id="ecosistem" className="cc-section" aria-labelledby="os-eco">
        <div className="cc-wrap">
          <div className="cc-reveal max-w-3xl mb-12">
            <p className="cc-kicker mb-4">Ecosistemul de inteligență comercială</p>
            <h2 id="os-eco" className="cc-h2 mb-5">Componente care lucrează împreună, nu unelte separate.</h2>
            <p className="cc-lead">Disponibilitatea funcțiilor diferă în funcție de comerciant și integrare.</p>
          </div>
          <div className="space-y-10">
            {GROUPS.map((g) => (
              <div key={g.name} className="cc-reveal grid lg:grid-cols-[220px_1fr] gap-6 border-t border-[var(--cc-line)] pt-8">
                <h3 className="text-lg font-extrabold">{g.name}</h3>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {g.items.map(([name, line]) => (
                    <li key={name} className="cc-card cc-card-lift p-5">
                      <p className="cc-display font-extrabold mb-1">{name}</p>
                      <p className="text-[15px] text-[var(--cc-ink-soft)] leading-relaxed">{line}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Circuitul */}
      <section className="cc-section cc-cream" aria-labelledby="os-circuit">
        <div className="cc-wrap grid lg:grid-cols-2 gap-14 items-center">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">De la produs la cumpărător, de la comandă la profit</p>
            <h2 id="os-circuit" className="cc-h2 mb-5">Un circuit care învață din rezultatele măsurate.</h2>
            <p className="cc-lead mb-4">Sistemul pornește de la datele produselor și comenzilor, verifică economia și semnalele de cerere, formulează decizii și le trece prin mecanismele de protecție și autorizare. Rezultatele măsurate alimentează următoarea evaluare.</p>
            <p className="text-sm text-[var(--cc-ink-mute)]">Nu promitem identificarea individuală a persoanelor care vor cumpăra și nici controlul licitațiilor platformelor publicitare.</p>
          </div>
          <CommercialCircuit />
        </div>
      </section>

      {/* 5. Profit Intelligence */}
      <section className="cc-section" aria-labelledby="os-profit">
        <div className="cc-wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">Profit Intelligence — o componentă a OS</p>
            <h2 id="os-profit" className="cc-h2 mb-5">Nu optimiza doar veniturile.</h2>
            <p className="cc-lead mb-4">Înțelege ce rămâne după costul produselor, TVA, reduceri, transport, comisioane, retururi și publicitate. Indicatorii economici disting costurile confirmate, declarate, estimate și necunoscute.</p>
            <p className="text-[15px] text-[var(--cc-ink-soft)] mb-8"><DevTag /> <span className="ml-1">Conversia de profit separată de conversia de venit, segmentarea economică, clienți noi versus existenți și Lifetime Profit la 30/60/90 de zile. Optimizarea publicitară pe profit depinde de validarea datelor și de autorizarea comerciantului.</span></p>
            <a href="/profit-intelligence" className="cc-btn cc-btn-ghost">Vezi Profit Intelligence <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
          </div>
          <ProfitWaterfall />
        </div>
      </section>

      {/* 6. Publicitate și canale */}
      <section className="cc-section cc-cream" aria-labelledby="os-channels">
        <div className="cc-wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div className="cc-reveal"><p className="cc-kicker mb-4">Publicitate și canale comerciale</p><h2 id="os-channels" className="cc-h2">Canalele pe care lucrăm azi.</h2></div>
          <div className="cc-reveal">
            <ul className="flex flex-wrap gap-2 mb-6">
              {['Google Ads', 'Merchant Center', 'GoMag', 'eMAG', 'Trendyol'].map((c) => <li key={c} className="cc-card px-4 py-2 font-semibold text-sm">{c}</li>)}
            </ul>
            <p className="cc-lead">Disponibilitatea funcțiilor diferă în funcție de comerciant și integrare. Meta, TikTok și ChatGPT Ads sunt direcții de extindere, nu integrări publicitare active.</p>
          </div>
        </div>
      </section>

      {/* 7. Admin Command Center */}
      <section className="cc-section" aria-labelledby="os-command">
        <div className="cc-wrap grid lg:grid-cols-2 gap-14 items-center">
          <Photo name="command-center" alt="Specialistă care își notează pașii de lucru, lângă fereastră" sizes="(min-width: 1024px) 560px, 100vw" className="cc-reveal w-full aspect-[4/3] object-cover rounded-[28px] shadow-[0_30px_60px_-45px_rgba(11,35,66,0.55)]" />
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">Admin Command Center</p>
            <h2 id="os-command" className="cc-h2 mb-5">Un singur centru de comandă.</h2>
            <p className="mb-4"><DevTag /></p>
            <p className="cc-lead mb-6">Imaginea comercială și operațională a magazinelor, într-un singur loc. Interfața independentă este în dezvoltare și va reutiliza motoarele și infrastructura existente.</p>
            <ul className="flex flex-wrap gap-2 mb-6">
              {COMMAND_MODULES.map((m) => <li key={m} className="rounded-full bg-[var(--cc-cream)] px-3 py-1.5 text-[13px] font-semibold">{m}</li>)}
            </ul>
            <p className="text-sm text-[var(--cc-ink-mute)]">Fiecare indicator va avea perioadă, proveniență, ultima actualizare și nivel de încredere. Acțiunile comerciale trec prin mecanismele existente de autorizare. Imaginea este ilustrativă.</p>
          </div>
        </div>
      </section>

      {/* 8–9. Pentru cine + CTA final */}
      <section className="cc-section cc-cream" aria-labelledby="os-cta">
        <div className="cc-wrap grid lg:grid-cols-2 gap-12 items-end">
          <div className="cc-reveal">
            <p className="cc-kicker mb-4">Pentru cine este CatyAI</p>
            <p className="cc-lead">Magazine online, comercianți multicanal și echipe care vor să conecteze marketingul cu economia reală a afacerii. CatyAI este tehnologie de inteligență comercială, nu doar un serviciu de administrare a reclamelor.</p>
          </div>
          <div className="cc-reveal cc-card p-8 md:p-10">
            <h2 id="os-cta" className="cc-h2 mb-4">Transformă datele comerciale în decizii mai bune.</h2>
            <p className="cc-lead mb-7">Descoperă ce oportunități există în catalogul tău, ce date lipsesc și cum poate fi evaluată profitabilitatea investițiilor comerciale.</p>
            <a href={AUDIT_URL} className="cc-btn cc-btn-primary">Solicită o demonstrație CatyAI <ArrowRight className="cc-arrow w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </CommerceShell>
  );
}
