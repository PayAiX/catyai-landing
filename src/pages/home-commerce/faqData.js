import { FAQ } from './content';

// Întrebări frecvente pe categorii. Răspunsurile aprobate (content.js → FAQ) sunt preluate identic, după
// întrebare. Răspunsurile marcate `fresh: true` urmează direcția editorială a ownerului (8.12.2026) și
// trebuie verificate față de contracte și oferta aprobată înainte de publicare.
// Platformele numite = cele cu integrare în codul CatyAI (GoMag, Shopify, WooCommerce); de validat cu KIMI CTO.

const approved = (q) => {
  const f = FAQ.find((x) => x.q === q);
  if (!f) throw new Error(`[faqData] întrebare aprobată lipsă: ${q}`);
  return f;
};

export const FAQ_GROUPS = [
  {
    id: 'tehnologie',
    title: 'Tehnologie și integrare',
    items: [
      approved('Trebuie să schimb platforma?'),
      { q: 'Cu ce platforme funcționează CatyAI?', a: 'CatyAI folosește integrări comerciale, API-uri și feeduri de produse. Avem integrări directe pentru GoMag, Shopify și WooCommerce; pentru celelalte platforme lucrăm prin feedul de produse. Compatibilitatea fiecărui magazin se verifică în analiza inițială.', fresh: true },
    ],
  },
  {
    id: 'agentii',
    title: 'Diferența față de agențiile tradiționale',
    items: [
      { q: 'Prin ce diferă CatyAI de o agenție de marketing?', a: 'O agenție tradițională gestionează în principal campanii și activități de marketing. CatyAI conectează catalogul, calitatea datelor, cererea, publicitatea, comenzile și profitabilitatea într-o infrastructură proprie de inteligență comercială.', fresh: true },
      { q: 'Este încă un panou pe care trebuie să îl administrez?', a: 'CatyAI este conceput să reducă activitățile comerciale repetitive prin automatizare și centralizarea informațiilor. Nivelul de automatizare depinde de integrările și serviciile contractate.', fresh: true },
    ],
  },
  {
    id: 'date',
    title: 'Controlul datelor',
    items: [approved('Cine controlează datele publicate?')],
  },
  {
    id: 'publicitate',
    title: 'Publicitate și profitabilitate',
    items: [
      { q: 'Cine plătește bugetul de publicitate?', a: 'Bugetul publicitar este separat de abonamentul CatyAI și este suportat de comerciant, conform condițiilor comerciale aprobate.', fresh: true },
      { q: 'Garantați creșterea vânzărilor?', a: 'Nu garantăm rezultate numerice sau volume de vânzări. Obiectivul CatyAI este identificarea oportunităților comerciale, optimizarea investițiilor și reducerea deciziilor neprofitabile.', fresh: true },
    ],
  },
  {
    id: 'costuri',
    title: 'Costuri și comisioane',
    items: [
      approved('Cum se calculează comisionul?'),
      { q: 'Care sunt costurile totale?', a: 'Costurile sunt prezentate transparent și includ implementarea inițială, abonamentul, comisionul aplicabil și serviciile opționale contractate. Bugetele publicitare și TVA sunt tratate conform ofertei comerciale. Detaliile sunt pe [pagina de prețuri](/pricing).', fresh: true },
    ],
  },
  {
    id: 'contract',
    title: 'Contract și onboarding',
    items: [
      approved('Pe ce perioadă e contractul?'),
      approved('Există perioadă de probă?'),
      { q: 'Cum începem?', a: 'Prin analiza catalogului, a infrastructurii comerciale, a calității datelor și a canalelor existente. Pe baza analizei stabilim configurația potrivită pentru comerciant.', fresh: true },
    ],
  },
  {
    id: 'geo',
    title: 'GEO și Agentic Commerce',
    items: [
      approved('Ce poate și ce nu poate face GEO Gateway?'),
      { q: 'Ce înseamnă comerț asistat de AI?', a: 'Comerțul asistat de AI permite utilizarea inteligenței artificiale pentru descoperirea produselor, analiza ofertelor, înțelegerea intenției cumpărătorilor și susținerea deciziilor comerciale. Nu promitem includerea garantată în recomandările platformelor AI.', fresh: true },
    ],
  },
];
