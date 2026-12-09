// Catalog Intelligence — conținutul paginii, în română (bază) și engleză.
// Regula P0: rezultate, nu mecanisme. Pagina arată CE câștigă comerciantul, nu CUM e procesat catalogul.
// Înainte / după: titlul „înainte” e titlul exact din feedul comerciantului (nu se traduce: e o citare);
// fișa „după” e fișa publică din CatyAI Shop. Varianta EN traduce aceleași caracteristici, fără adăugiri.

import { PRODUCT_RECORD, FASHION_RECORD, LOOKUP_DATE } from '../ci-os/commercialData';
import { enMoney } from '../../i18n';

export { LOOKUP_DATE };

const QUALITY_EN = { Brand: 'Brand', Categorie: 'Category', Preț: 'Price', Disponibilitate: 'Availability', Imagine: 'Image', Descriere: 'Description', 'GTIN / cod de bare': 'GTIN / barcode' };

const EN_RECORDS = {
  gerda: {
    category: ['Bags'],
    price: enMoney(FASHION_RECORD.price),
    features: ['Genuine leather', 'Colour: beige', 'Shoulder style', 'Elegant style', 'Zip closure', '26 × 12 × 20 cm'],
  },
  tissot: {
    category: ['Watches', 'Wristwatches', 'Automatic watches'],
    price: enMoney(PRODUCT_RECORD.price),
    features: ['Automatic movement', 'Stainless steel case', 'Sapphire crystal', 'Accuracy of about +4 seconds per day'],
    intents: ["I'm looking for a reliable automatic watch", "I'm looking for an elegant gift"],
  },
};

const enRecord = (id, r) => ({ ...r, ...EN_RECORDS[id], quality: r.quality.map(([k, ok]) => [QUALITY_EN[k] ?? k, ok]) });

export const SAMPLES = {
  ro: [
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
  ],
  en: [
    {
      id: 'gerda',
      label: 'Anna Fellini Gerda',
      image: FASHION_RECORD.image,
      record: enRecord('gerda', FASHION_RECORD),
      beforeNote: 'Size and colour are mixed into the title. The attributes do not exist as separate data.',
      gains: ['The title says what the product is and who makes it', 'Material, colour and closure become search criteria', 'The missing barcode is flagged, not hidden'],
    },
    {
      id: 'tissot',
      label: 'Tissot automatic',
      image: PRODUCT_RECORD.image,
      record: enRecord('tissot', PRODUCT_RECORD),
      beforeNote: 'The model code sits in the title. The attributes live only in the free text of the page.',
      gains: ['Brand and model, separate and clear', 'Movement, case and crystal become search criteria', 'It answers real buyer questions'],
    },
  ],
};

// Fișa Gerda pentru hero și distribuție, în limba paginii.
export const HERO_RECORD = { ro: FASHION_RECORD, en: enRecord('gerda', FASHION_RECORD) };

export const OUTCOMES = {
  ro: [
    ['Înțeles', 'Marcă, model, categorie și caracteristici pe care cumpărătorii și asistenții AI le citesc fără să ghicească.'],
    ['Descoperit', 'Apare la căutările care descriu produsul, nu doar la cele care repetă titlul din feed.'],
    ['Coerent', 'Aceleași date în magazin și în canalele conectate: Google Shopping, marketplace-uri, asistenți AI.'],
    ['Gata de cumpărare', 'Preț, stoc și imagini corecte. Ce lipsește e semnalat.'],
  ],
  en: [
    ['Understood', 'Brand, model, category and attributes that buyers and AI assistants can read without guessing.'],
    ['Discovered', 'It shows up for searches that describe the product, not only for those repeating the feed title.'],
    ['Consistent', 'The same data in your store and in the connected channels: Google Shopping, marketplaces, AI assistants.'],
    ['Ready to buy', 'Correct price, stock and images. Whatever is missing is flagged.'],
  ],
};

export const FAQ = {
  ro: [
    { q: 'Trebuie să schimb platforma magazinului?', a: 'Nu. Lucrăm cu catalogul pe care îl ai deja. Disponibilitatea fiecărei integrări se confirmă pentru magazinul tău.' },
    { q: 'Modificați datele din magazinul meu?', a: 'Nu fără acordul tău. Primești propunerile pentru fișele de produs și decizi ce se aplică.' },
    { q: 'Inventați caracteristici care lipsesc?', a: 'Nu. Folosim doar informațiile existente despre produs. Ce lipsește apare ca lipsă, ca să poți completa.' },
    { q: 'În cât timp se vede diferența?', a: 'Depinde de dimensiunea catalogului și de canalele pe care vinzi. Primești o analiză inițială a catalogului înainte de orice angajament.' },
    { q: 'Garantați creșterea vânzărilor?', a: 'Nu. Un catalog mai bun crește șansele ca produsele să fie găsite și înțelese; vânzările depind și de preț, stoc, cerere și concurență.' },
  ],
  en: [
    { q: 'Do I need to change my store platform?', a: 'No. We work with the catalog you already have. The availability of each integration is confirmed for your store.' },
    { q: 'Do you change the data in my store?', a: 'Not without your consent. You receive the proposed product listings and decide what gets applied.' },
    { q: 'Do you invent missing attributes?', a: 'No. We only use the existing information about the product. Anything missing is shown as missing, so you can complete it.' },
    { q: 'How soon will I see a difference?', a: 'It depends on the size of your catalog and the channels you sell on. You receive an initial catalog analysis before any commitment.' },
    { q: 'Do you guarantee higher sales?', a: 'No. A better catalog increases the chances that products are found and understood; sales also depend on price, stock, demand and competition.' },
  ],
};
