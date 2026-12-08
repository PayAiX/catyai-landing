import { ScanSearch, Barcode, Tags, Store, Bot, Gauge, ArrowDown, Mail, MessagesSquare, ListChecks } from 'lucide-react';
import CommerceShell from './home-commerce/CommerceShell';
import { AuditForm } from './home-commerce/FaqFormFooter';

// Pagina dedicată „Analiza catalogului”: ce analizăm, cum decurge, ce primești și formularul
// existent (același endpoint de lead-uri ca pe homepage). Fără termene sau rezultate promise.

const CHECKS = [
  { icon: ScanSearch, title: 'Fișele de produs', text: 'Titluri, descrieri, imagini și categorii: ce lipsește și ce împiedică produsul să fie găsit.' },
  { icon: Barcode, title: 'Coduri și identificatori', text: 'Coduri de bare (GTIN), branduri și coduri de producător, verificate produs cu produs.' },
  { icon: Tags, title: 'Prețuri și disponibilitate', text: 'Dacă prețul și stocul din feed se potrivesc cu cele de pe site.' },
  { icon: Store, title: 'Canalele de vânzare', text: 'Cum arată catalogul pentru Google Shopping și pentru marketplace-uri precum eMAG și Trendyol.' },
  { icon: Bot, title: 'Asistenții AI', text: 'Dacă produsele pot fi citite corect de asistenții AI care recomandă produse.' },
  { icon: Gauge, title: 'Prioritățile', text: 'Ce corectăm mai întâi: produsele care pot aduce cele mai multe vânzări după corectare.' },
];

const STEPS = [
  { icon: ListChecks, title: 'Completezi formularul', text: 'Adresa magazinului, platforma și numărul aproximativ de produse.' },
  { icon: ScanSearch, title: 'Citim catalogul', text: 'Analizăm paginile publice și feedurile de produse. Nu avem nevoie de parole sau acces la cont.' },
  { icon: Mail, title: 'Primești analiza pe e-mail', text: 'Cu problemele găsite și ordinea în care le-am corecta.' },
  { icon: MessagesSquare, title: 'O discutăm, dacă vrei', text: '30 de minute cu echipa CatyAI, fără obligații.' },
];

export default function AnalizaCatalogului() {
  return (
    <CommerceShell url="https://catyai.io/analiza-catalogului" title="Analiza catalogului · gratuită · CatyAI" description="Trimite adresa magazinului și primești pe e-mail o analiză a catalogului: fișe de produs, coduri, prețuri, canale de vânzare și asistenți AI, cu ordinea în care le-am corecta.">
      <header className="bg-[#071222] text-white">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 pt-32 pb-20 md:pt-40 md:pb-24 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#FF7900] mb-5">Analiza catalogului · gratuită</p>
            <h1 className="cc-display text-[40px] md:text-[60px] font-extrabold tracking-tight leading-[1.04] !text-white">Află ce împiedică produsele tale să vândă mai mult.</h1>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-white/70">Trimite-ne adresa magazinului. Îți arătăm ce am corecta mai întâi în catalog, pentru Google Shopping, marketplace-uri și asistenții AI.</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a href="#analiza" className="inline-flex items-center gap-2 rounded-full bg-[#FF7900] px-7 py-4 text-[16px] font-bold text-[#071222] hover:bg-[#ff8d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Solicită analiza <ArrowDown className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
      </header>

      <section className="py-20 md:py-28 bg-white" aria-labelledby="cc-checks">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <h2 id="cc-checks" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-tight !text-[#0B1930] max-w-3xl mb-12">Ce analizăm</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CHECKS.map((c) => (
              <li key={c.title} className="rounded-[24px] bg-[#F5F7FA] p-7">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-[#0B1930] text-white"><c.icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /></span>
                <h3 className="mt-5 text-[19px] font-bold !text-[#0B1930]">{c.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#475569]">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-20 md:pb-28 bg-white" aria-labelledby="cc-steps-a">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <h2 id="cc-steps-a" className="cc-display text-[32px] md:text-[44px] font-extrabold tracking-tight leading-tight !text-[#0B1930] mb-12">Cum decurge</h2>
          <ol className="grid md:grid-cols-4 gap-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-[24px] border border-[#E2E8F0] p-7">
                <span className="text-[13px] font-bold text-[#FF7900]">Pasul {i + 1}</span>
                <s.icon className="mt-4 w-6 h-6 text-[#0B1930]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-4 text-[18px] font-bold !text-[#0B1930]">{s.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-[#475569]">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[14px] text-[#64748B]">Vrei un rezultat imediat, automat? Încearcă și <a href="https://shop.catyai.io/audit/" target="_blank" rel="noopener" className="font-semibold text-[#0B1930] underline underline-offset-4">auditul automat al magazinului</a>, în aproximativ un minut.</p>
        </div>
      </section>

      <div className="bg-[#F5F7FA]"><AuditForm /></div>
    </CommerceShell>
  );
}
