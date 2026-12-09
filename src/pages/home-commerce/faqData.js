import { FAQ, FAQ_EN } from './content';

// Întrebări frecvente pe categorii. Răspunsurile aprobate (content.js → FAQ) sunt preluate identic, după
// întrebare. Răspunsurile marcate `fresh: true` urmează direcția editorială a ownerului (8.12.2026) și
// trebuie verificate față de contracte și oferta aprobată înainte de publicare.
// Integrare directă în producție: GoMag (verificat cu CTO 9.12.2026); Shopify/WooCommerce = prin feed.

const approved = (q, list = FAQ) => {
  const f = list.find((x) => x.q === q);
  if (!f) throw new Error(`[faqData] întrebare aprobată lipsă: ${q}`);
  return f;
};

export const FAQ_GROUPS = [
  {
    id: 'tehnologie',
    title: 'Tehnologie și integrare',
    items: [
      approved('Trebuie să schimb platforma?'),
      { q: 'Cu ce platforme funcționează CatyAI?', a: 'CatyAI folosește integrări comerciale, API-uri și feeduri de produse. Avem integrare directă pentru GoMag; pentru celelalte platforme, inclusiv Shopify și WooCommerce, lucrăm prin feedul de produse. Compatibilitatea fiecărui magazin se verifică în analiza inițială.', fresh: true },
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

// English (i18n, 9.12.2026): aceleași grupe și aceleași id-uri (ancorele #faq-<id> rămân identice).
const approvedEn = (q) => approved(q, FAQ_EN);

export const FAQ_GROUPS_EN = [
  {
    id: 'tehnologie',
    title: 'Technology and integration',
    items: [
      approvedEn('Do I have to change platforms?'),
      { q: 'Which platforms does CatyAI work with?', a: 'CatyAI uses commerce integrations, APIs and product feeds. We have a direct integration for GoMag; for other platforms, including Shopify and WooCommerce, we work through your product feed. Compatibility is checked for every store during the initial analysis.', fresh: true },
    ],
  },
  {
    id: 'agentii',
    title: 'How we differ from traditional agencies',
    items: [
      { q: 'How is CatyAI different from a marketing agency?', a: 'A traditional agency mainly manages campaigns and marketing activity. CatyAI connects your catalog, data quality, demand, advertising, orders and profitability in its own commercial intelligence infrastructure.', fresh: true },
      { q: 'Is it just another dashboard I have to manage?', a: 'CatyAI is designed to reduce repetitive commercial work through automation and centralised information. The level of automation depends on the integrations and services contracted.', fresh: true },
    ],
  },
  {
    id: 'date',
    title: 'Data control',
    items: [approvedEn('Who controls the published data?')],
  },
  {
    id: 'publicitate',
    title: 'Advertising and profitability',
    items: [
      { q: 'Who pays the advertising budget?', a: 'The advertising budget is separate from the CatyAI subscription and is paid by the merchant, under the approved commercial terms.', fresh: true },
      { q: 'Do you guarantee higher sales?', a: 'We do not guarantee numerical results or sales volumes. CatyAI’s goal is to identify commercial opportunities, optimise investment and reduce unprofitable decisions.', fresh: true },
    ],
  },
  {
    id: 'costuri',
    title: 'Costs and commissions',
    items: [
      approvedEn('How is the commission calculated?'),
      { q: 'What are the total costs?', a: 'Costs are presented transparently and include the initial implementation, the subscription, the applicable commission and any optional services contracted. Advertising budgets and VAT are handled as set out in the commercial offer. Full details are on the [pricing page](/en/pricing).', fresh: true },
    ],
  },
  {
    id: 'contract',
    title: 'Contract and onboarding',
    items: [
      approvedEn('How long is the contract?'),
      approvedEn('Is there a trial period?'),
      { q: 'How do we get started?', a: 'With an analysis of your catalog, commercial infrastructure, data quality and existing channels. Based on that analysis, we define the right setup for your business.', fresh: true },
    ],
  },
  {
    id: 'geo',
    title: 'GEO and agentic commerce',
    items: [
      approvedEn('What can GEO Gateway do, and what can’t it do?'),
      { q: 'What does AI-assisted commerce mean?', a: 'AI-assisted commerce uses artificial intelligence to discover products, analyse offers, understand buyer intent and support commercial decisions. We do not promise guaranteed inclusion in AI platforms’ recommendations.', fresh: true },
    ],
  },
];

// Grupele pe limbă, pentru componente: `useT(FAQ_GROUPS_BY_LOCALE)`.
export const FAQ_GROUPS_BY_LOCALE = { ro: FAQ_GROUPS, en: FAQ_GROUPS_EN };
