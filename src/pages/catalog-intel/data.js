// Catalog Intelligence — conținutul paginii.
// Regula P0: rezultate, nu mecanisme. Pagina arată CE câștigă comerciantul, nu CUM e procesat catalogul.
// Înainte / după: titlul „înainte” e titlul exact din feedul comerciantului; fișa „după” e fișa publică
// din CatyAI Shop (aceleași surse ca pagina CI OS, ci-os/commercialData.js). Nicio specificație inventată.

import { PRODUCT_RECORD, FASHION_RECORD, LOOKUP_DATE } from '../ci-os/commercialData';

export { LOOKUP_DATE };

const before = (r, extra) => ({
  title: r.feedTitle,
  category: extra.category,
  attributes: [],
  description: extra.description,
  answers: [],
});

const after = (r) => ({
  title: `${r.brand} ${r.model}`,
  category: r.category.join(' › '),
  attributes: r.features,
  answers: r.intents || [],
  price: r.price,
  merchant: r.merchant,
  verifiedAt: r.verifiedAt,
  quality: r.quality,
});

export const SAMPLES = [
  {
    id: 'gerda',
    label: 'Geantă Anna Fellini Gerda',
    image: FASHION_RECORD.image,
    before: before(FASHION_RECORD, { category: 'Genți', description: 'Titlu cu dimensiuni și culoare amestecate, fără atribute separate.' }),
    after: after(FASHION_RECORD),
  },
  {
    id: 'tissot',
    label: 'Ceas Tissot automatic',
    image: PRODUCT_RECORD.image,
    before: before(PRODUCT_RECORD, { category: 'Ceasuri', description: 'Cod de model în titlu, caracteristicile doar în textul liber al paginii.' }),
    after: after(PRODUCT_RECORD),
  },
];

export const OUTCOMES = [
  { id: 'understood', title: 'Înțeles', text: 'Fiecare produs are o identitate clară: marcă, model, categorie și caracteristici pe care un cumpărător sau un asistent AI le poate citi fără să ghicească.' },
  { id: 'found', title: 'Descoperit', text: 'Produsele apar la căutările care le descriu, nu doar la cele care repetă titlul exact din feed.' },
  { id: 'consistent', title: 'Coerent', text: 'Același produs are aceleași date în magazin, în Google Shopping, pe marketplace-uri și în asistenții AI.' },
  { id: 'bought', title: 'Gata de cumpărare', text: 'Preț, stoc și imagini corecte la momentul afișării. Ce lipsește e semnalat, nu ascuns.' },
];

export const CHANNELS = [
  ['Magazinul tău', 'Fișe de produs complete, pe care clientul le înțelege din prima.'],
  ['Google Shopping', 'Produse acceptate și afișate cu datele corecte.'],
  ['Marketplace-uri', 'Fișe pregătite pentru cerințele fiecărui marketplace.'],
  ['Asistenți AI', 'Catalog pe care asistenții AI îl pot cita corect.'],
];

export const FAQ = [
  { q: 'Trebuie să schimb platforma magazinului?', a: 'Nu. Lucrăm cu catalogul pe care îl ai deja. Disponibilitatea fiecărei integrări se confirmă pentru magazinul tău.' },
  { q: 'Modificați datele din magazinul meu?', a: 'Nu fără acordul tău. Primești propunerile pentru fișele de produs și decizi ce se aplică.' },
  { q: 'Inventați caracteristici care lipsesc?', a: 'Nu. Folosim doar informațiile existente despre produs. Ce lipsește apare ca lipsă, ca să poți completa.' },
  { q: 'În cât timp se vede diferența?', a: 'Depinde de dimensiunea catalogului și de canalele pe care vinzi. Primești o analiză inițială a catalogului înainte de orice angajament.' },
  { q: 'Garantați creșterea vânzărilor?', a: 'Nu. Un catalog mai bun crește șansele ca produsele să fie găsite și înțelese; vânzările depind și de preț, stoc, cerere și concurență.' },
];
