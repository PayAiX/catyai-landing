// Conținutul paginii /pricing (mandat ENTERPRISE PRICING EXPERIENCE, 9.12.2026).
// Prețurile, limitele, setup-ul, comisionul și condițiile NU sunt aici: vin doar din src/data/commercialOffer.js.
// Aici e doar textul de prezentare. Regula: capabilitățile platformei sunt separate de ce e inclus contractual.
import { ALWAYS, OPTIONS } from '../../data/commercialOffer';

export const HERO = {
  kicker: 'Prețuri',
  title: 'Inteligență comercială la dimensiunea afacerii tale.',
  text: 'O infrastructură comercială administrată, adaptată catalogului, canalelor de distribuție și obiectivelor magazinului tău.',
};

// Statutul contractual al fiecărei componente:
//   included = în fiecare plan (ALWAYS / cota de produse noi) · optional = tarif separat (OPTIONS)
//   platform = capabilitate a platformei, NU inclusă automat în abonament (se discută separat)
export const STATUS = {
  included: { label: 'Inclus în fiecare plan', dot: 'bg-[#10B981]' },
  optional: { label: 'Opțional, tarif separat', dot: 'bg-[#FF7900]' },
  platform: { label: 'Capabilitate a platformei', dot: 'bg-[#94A3B8]' },
};

const opt = (id) => OPTIONS.find((o) => o.id === id);

export const COMPONENTS = [
  {
    id: 'catalog', name: 'Product & Catalog Intelligence',
    line: 'Catalog complet, corect și consecvent pe toate canalele.',
    contract: [{ text: ALWAYS[0], status: 'included' }, { text: 'Produse noi incluse lunar, după plan', status: 'included' }, { text: `${opt('extra-products').name}: ${opt('extra-products').priceLabel} ${opt('extra-products').unit}`, status: 'optional' }],
  },
  {
    id: 'buyer', name: 'Buyer & Demand Intelligence',
    line: 'Semnalele de intenție de cumpărare și cererea, citite pe produs.',
    contract: [{ text: 'Analiza cererii pe categorii și produse', status: 'platform' }],
  },
  {
    id: 'distribution', name: 'Commercial Distribution',
    line: 'Produsele, pregătite pentru Google Shopping, asistenții AI și marketplace-uri.',
    contract: [{ text: ALWAYS[1], status: 'included' }, { text: ALWAYS[2], status: 'included' }, { text: 'Integrare eMAG și Trendyol', status: 'optional' }],
  },
  {
    id: 'ads', name: 'Advertising Intelligence',
    line: 'Cheltuiala publicitară raportată la pragul de rentabilitate al fiecărui produs.',
    contract: [{ text: 'Analiza campaniilor față de contribuția produselor', status: 'platform' }],
  },
  {
    id: 'profit', name: 'Profit Intelligence',
    line: 'Contribuția fiecărei comenzi, cu proveniența costurilor.',
    contract: [{ text: 'Contul de profit pe comandă și pe produs', status: 'platform' }],
  },
  {
    id: 'decision', name: 'Decision & Capital Protection',
    line: 'Recomandări cu dovezi, limite de buget și aprobare înainte de execuție.',
    contract: [{ text: ALWAYS[3], status: 'included' }, { text: 'Registrul deciziilor și limitele de buget', status: 'platform' }],
  },
];

// Ce acoperă setup-ul: textul oficial („Acoperă auditul, corectarea catalogului și conectarea canalelor”),
// detaliat pe pași. Pasul 05 leagă setup-ul de raportul lunar inclus (de confirmat de owner).
export const IMPLEMENTATION = [
  { n: '01', title: 'Analiza inițială a catalogului', text: 'Auditul fiecărui produs: atribute lipsă, coduri GTIN, prețuri, stoc, imagini și categorii.' },
  { n: '02', title: 'Configurarea integrărilor', text: 'Conectarea magazinului și a canalelor din plan. eMAG, Trendyol și facturarea au setup propriu, doar dacă le alegi.' },
  { n: '03', title: 'Corectarea și standardizarea datelor', text: 'Titluri, descrieri, atribute și categorii aduse la cerințele fiecărui canal.' },
  { n: '04', title: 'Pregătirea canalelor comerciale', text: 'Feedul zilnic pentru Google Shopping și feedul citibil de asistenții AI, validate înainte de publicare.' },
  { n: '05', title: 'Configurarea monitorizării', text: 'Indicatorii urmăriți lunar și structura raportului lunar explicat.' },
];
