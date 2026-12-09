// Catalog Intelligence — conținutul paginii.
// Regula P0: rezultate, nu mecanisme. Pagina arată CE câștigă comerciantul, nu CUM e procesat catalogul.
// Înainte / după: titlul „înainte” e titlul exact din feedul comerciantului; fișa „după” e fișa publică
// din CatyAI Shop (aceleași surse ca pagina CI OS). Nicio caracteristică inventată.

import { PRODUCT_RECORD, FASHION_RECORD, LOOKUP_DATE } from '../ci-os/commercialData';

export { LOOKUP_DATE };

export const SAMPLES = [
  {
    id: 'gerda',
    label: 'Anna Fellini Gerda',
    image: FASHION_RECORD.image,
    record: FASHION_RECORD,
    beforeNote: 'Dimensiunile și culoarea sunt amestecate în titlu. Caracteristicile nu există ca date separate.',
    gains: ['Titlul spune ce este produsul și cine îl face', 'Material, culoare și închidere devin criterii de căutare', 'Codul de bare lipsă e semnalat, nu ascuns'],
  },
  {
    id: 'tissot',
    label: 'Tissot automatic',
    image: PRODUCT_RECORD.image,
    record: PRODUCT_RECORD,
    beforeNote: 'Codul de model în titlu. Caracteristicile stau doar în textul liber al paginii.',
    gains: ['Marca și modelul, separate și clare', 'Mecanism, carcasă și geam devin criterii de căutare', 'Răspunde la întrebări reale ale cumpărătorilor'],
  },
];

export const OUTCOMES = [
  ['Înțeles', 'Marcă, model, categorie și caracteristici pe care cumpărătorii și asistenții AI le citesc fără să ghicească.'],
  ['Descoperit', 'Apare la căutările care descriu produsul, nu doar la cele care repetă titlul din feed.'],
  ['Coerent', 'Aceleași date în magazin, în Google Shopping, pe marketplace-uri și în asistenții AI.'],
  ['Gata de cumpărare', 'Preț, stoc și imagini corecte. Ce lipsește e semnalat.'],
];

export const FAQ = [
  { q: 'Trebuie să schimb platforma magazinului?', a: 'Nu. Lucrăm cu catalogul pe care îl ai deja. Disponibilitatea fiecărei integrări se confirmă pentru magazinul tău.' },
  { q: 'Modificați datele din magazinul meu?', a: 'Nu fără acordul tău. Primești propunerile pentru fișele de produs și decizi ce se aplică.' },
  { q: 'Inventați caracteristici care lipsesc?', a: 'Nu. Folosim doar informațiile existente despre produs. Ce lipsește apare ca lipsă, ca să poți completa.' },
  { q: 'În cât timp se vede diferența?', a: 'Depinde de dimensiunea catalogului și de canalele pe care vinzi. Primești o analiză inițială a catalogului înainte de orice angajament.' },
  { q: 'Garantați creșterea vânzărilor?', a: 'Nu. Un catalog mai bun crește șansele ca produsele să fie găsite și înțelese; vânzările depind și de preț, stoc, cerere și concurență.' },
];
