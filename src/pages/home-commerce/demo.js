// Date demonstrative comune: canalele externe (doar nume, fără logo) și produsul fictiv din carduri.

// Canale externe: deocamdată numele în text, fără logo. Logo-urile oficiale se pun aici
// doar după descărcarea din kiturile oficiale de brand (aprobare pe fiecare fișier).
export const CHANNELS = {
  google: { name: 'Google Shopping' },
  emag: { name: 'eMAG' },
  trendyol: { name: 'Trendyol' },
  chatgpt: { name: 'ChatGPT' },
  merchant: { name: 'Merchant Center' },
};

// Produsul demonstrativ folosit în toate cardurile (aceeași fotografie, marcă și model).
export const DEMO_PRODUCT = {
  brand: 'Atelier Lumen',
  model: 'Ambre Doux',
  title: 'Atelier Lumen Ambre Doux, Eau de Parfum, 100 ml',
  photo: '/brand/img/produs-demo-600.webp',
  photoSmall: '/brand/img/produs-demo-300.webp',
  gallery: ['/brand/img/produs-demo-300.webp', '/brand/img/produs-demo-2-300.webp', '/brand/img/produs-demo-3-300.webp'],
  merchant: 'magazinul-tau.ro',
  sitePrice: '249,00 lei',
};

// English (i18n, 9.12.2026): același produs fictiv; doar magazinul fictiv și moneda afișată diferă.
export const DEMO_PRODUCT_EN = { ...DEMO_PRODUCT, merchant: 'your-store.com', sitePrice: '249,00 RON' };
