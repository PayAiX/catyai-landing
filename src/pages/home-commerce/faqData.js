import { FAQ } from './content';

// Întrebări frecvente pe categorii. Răspunsurile aprobate (content.js → FAQ) sunt preluate identic, după
// întrebare. Răspunsurile marcate `fresh: true` sunt NOI: compuse doar din afirmații deja publicate pe
// site (hero, soluție, prețuri, CatyAI Shop) și trebuie confirmate de owner înainte de publicare.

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
      { q: 'Cu ce platforme de magazin lucrați?', a: 'Cu magazine pe GoMag, Shopify, WooCommerce, MerchantPro, PrestaShop și alte platforme. Ce depinde de platformă îți spunem la analiza catalogului, înainte de contract.', fresh: true },
    ],
  },
  {
    id: 'agentii',
    title: 'Diferența față de agențiile tradiționale',
    items: [
      { q: 'Prin ce diferă CatyAI de o agenție de marketing?', a: 'Pornim de la catalog, nu de la reclame: punem ordine în informațiile despre produse, corectăm ce le limitează vizibilitatea și arătăm care produse merită promovate mai mult. Este un serviciu administrat: noi facem munca, tu aprobi ce se publică.', fresh: true },
      { q: 'Primesc încă un panou de administrat?', a: 'Nu. Tehnologia e în spate; primești un raport lunar explicat și aprobi modificările înainte de publicare.', fresh: true },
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
      { q: 'Cine plătește bugetul de reclame?', a: 'Tu, separat, direct către platforme. Bugetul nu trece prin CatyAI.', fresh: true },
      { q: 'Garantați o anumită creștere a vânzărilor?', a: 'Nu promitem cifre. Îți arătăm, la analiza catalogului, ce am corecta mai întâi și de ce; deciziile de promovare se iau pe datele magazinului și le aprobi tu.', fresh: true },
    ],
  },
  {
    id: 'costuri',
    title: 'Costuri și comisioane',
    items: [
      approved('Cum se calculează comisionul?'),
      { q: 'Ce costuri am în total?', a: 'Setup o singură dată (de la 1.100 €), abonament lunar după mărimea catalogului (de la 550 €/lună) și 5% din vânzările aduse de noi. Bugetul de reclame îl plătești separat, direct către platforme. Prețurile sunt fără TVA.', fresh: true },
    ],
  },
  {
    id: 'contract',
    title: 'Contract și onboarding',
    items: [
      approved('Pe ce perioadă e contractul?'),
      approved('Există perioadă de probă?'),
      { q: 'Cum începem?', a: 'Cu analiza catalogului: ne trimiți adresa magazinului, primești analiza pe e-mail și, dacă vrei, o discutăm 30 de minute. Abia apoi vorbim despre contract.', fresh: true },
    ],
  },
  {
    id: 'geo',
    title: 'GEO și Agentic Commerce',
    items: [
      approved('Ce poate și ce nu poate face GEO Gateway?'),
      { q: 'Ce înseamnă comerțul asistat de AI pentru magazinul meu?', a: 'Tot mai mulți cumpărători descriu ce caută unui asistent AI în loc să tasteze cuvinte cheie. Ca produsele tale să poată fi găsite și comparate acolo, informațiile despre ele trebuie să fie complete, corecte și ușor de citit. Asta pregătim; alegerea recomandărilor rămâne a fiecărei platforme.', fresh: true },
    ],
  },
];
