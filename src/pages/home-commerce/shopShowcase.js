// Instantaneu din catalogul real CatyAI Shop, preluat la 8.12.2026 din căutarea publică
// GET https://api.catyai.io/geo/v2/lookup (aceeași sursă ca shop.catyai.io). Prețurile și stocul
// sunt cele de la data preluării; fiecare produs trimite la pagina lui reală din shop.
// `title` = denumirea exactă din feedul magazinului (afișată la comparație).

export const SNAPSHOT_DATE = '8.12.2026';

const RAW_PRODUCTS = {
  lancome: { brand: "Lancôme", name: "La Vie Est Belle, apă de parfum 100 ml", category: "Parfumuri", title: "Lancôme La vie est belle Eau de Parfum reincarcabil pentru femei 100 ml", price: "465,00 lei", merchant: "notino.ro", inStock: true, url: "https://shop.catyai.io/aff/6a71545f77ae4e3a18574693", sourceImg: "https://cdn.notinoimg.com/export_mergado/lancome/3605533286555_01-o__24.jpg" },
  hermes: { brand: "Hermès", name: "Jour d'Hermès, apă de parfum 85 ml", category: "Parfumuri", title: "HERMÈS Jour d'Hermès Eau de Parfum reincarcabil pentru femei 85 ml", price: "655,00 lei", merchant: "notino.ro", inStock: true, url: "https://shop.catyai.io/aff/6a71545c77ae4e3a18574500", sourceImg: "https://cdn.notinoimg.com/export_mergado/hermes/3346132301149_01__22.jpg" },
  ferragamo: { brand: "Salvatore Ferragamo", name: "Signorina Eleganza, apă de parfum 100 ml", category: "Parfumuri", title: "Salvatore Ferragamo – Signorina Eleganza Eau De Parfum 100ml", price: "300,46 lei", merchant: "qudo.ro", inStock: true, url: "https://shop.catyai.io/aff/6a7d51d44b9344687e34ef7c", sourceImg: "https://qudo.ro/wp-content/uploads/2026/05/signorina-eleganza-eau-de-parfum-100-ml-26432660da54fceae8e60ce75f2fde63.jpg" },
  geanta: { brand: "Geantă crossbody", name: "Piele naturală, maro, 20 × 17 × 9 cm", category: "Genți și accesorii", title: "Geanta crossbody dama  din piele naturala maro - dimensiuni 20x17x9cm - curea detasabila max 125cm", price: "580,79 lei", merchant: "fashiondays.ro", inStock: true, url: "https://shop.catyai.io/aff/6a9a31184b9344d9e0544bd7", sourceImg: "https://fdcdn.akamaized.net/m/780x1132/products/105622/105621971/images/res_eb0980b586c98261b76d3ed027ccc5dc.jpg?s=pQ5ZEUqQXH7Z", fit: "cover" },
  tissot: { brand: "Tissot", name: "T086.407.11.051.00, automatic", category: "Ceasuri", title: "Ceas Tissot T086.407.11.051.00, Automatic", price: "1.799,00 lei", merchant: "bsgmag.ro", inStock: true, url: "https://shop.catyai.io/aff/6a83e6da4b934409da2475ac", sourceImg: "https://c.cdnmp.net/584882451/p/l/6/ceas-tissot-t086-407-11-051-00-automatic~989836.jpg" },
  sonyozone: { brand: "Sony", name: "WH-1000XM5, argintiu", category: "Electronice", title: "Căști wireless Sony - WH-1000XM5, Hard Case, ANC, argintiu", price: "1.099,99 lei", merchant: "ozone.ro", inStock: true, url: "https://shop.catyai.io/aff/6a94077a4b93441fd0795342", sourceImg: "https://www.ozone.ro/media/catalog/product/b/e/bezzhichni_slushalki_s_mikrofon_sony_wh_1000xm5_anc_srebristi_1756824082_0.jpg" },
  sonyitg: { brand: "Sony", name: "WH-1000XM5S", category: "Electronice", title: "Casti Audio Wireless WH1000XM5S.CE7 / 1000X5S Noise Cancelling Bluetooth Argintiu", price: "1.175,99 lei", merchant: "itgalaxy.ro", inStock: true, url: "https://shop.catyai.io/aff/6a904b844b934418003a7d30", sourceImg: "https://cdni.itgalaxy.ro/images/products/img_202409171009/748535/full/casti-audio-wireless-sony-wh1000xm5s-ce7-1000x5s-noise-cancelling-bluetooth-argintiu-1802753.jpeg" },
  sonyevo: { brand: "Sony", name: "WH-1000XM5S, argintiu", category: "Electronice", title: "Casti Over the Ear Sony WH-1000XM5S, Wireless, Bluetooth, Noise cancelling, Autonomie baterie 30 ore, Microfon, Argintiu", price: "1.229,99 lei", merchant: "evomag.ro", inStock: true, url: "https://shop.catyai.io/aff/6a5557bf066033f414287ffa", sourceImg: "https://static2.evomag.ro/img?extend=white&file=products%2F3942%2F3942063%2F628e31ac02256.jpg&type=auto&width=500&sign=hGkXnoyO2YNk_xBU16OLL9On8mKuVPULYPobxTstCK8" },
  roborock: { brand: "Roborock", name: "QR 598, aspirator robot cu stație", category: "Smart Home", title: "Aspirator QR 598, vacuum robot black, with multifunctional docking station", price: "1.918,99 lei", merchant: "itgalaxy.ro", inStock: true, url: "https://shop.catyai.io/aff/6a904a8f4b93446e82361d94", sourceImg: "https://cdni.itgalaxy.ro/images/products/img_202508120817/873791/full/roborock-qr-598-vacuum-robot-black-with-multifunctional-docking-station-2096411.jpeg" },
  hue: { brand: "Philips Hue", name: "Bec inteligent 7 W, E27, G93", category: "Smart Home", title: "Bec inteligent Philips - Hue, 7W, E27, G93, cu variator de intensitate", price: "233,75 lei", merchant: "ozone.ro", inStock: true, url: "https://shop.catyai.io/aff/6a94077e4b9344e33d2903d3", sourceImg: "https://cdn.ozone.ro/media/catalog/product/s/m/smart_krushka_philips_hue_7w_e27_g93_dimmer_1660569700_0.jpg" },
  lampa: { brand: "Opviq", name: "Veioză, textil bej-auriu, cadru metalic", category: "Casă", title: "Veioza, Opviq, material textil, bej auriu, 22x37 cm, cadru metalic", price: "99,00 lei", merchant: "infinity.ro", inStock: true, url: "https://shop.catyai.io/aff/6a7d4aa94b9344d5a574d96d", sourceImg: "https://infinityro.vteximg.com.br/arquivos/ids/269190058/image-29e15b2fb9a849cd8a7e8a8f75df6942.jpg", fit: "cover" },
  logivibe: { brand: "Logitech", name: "Zone Vibe 100, Bluetooth", category: "Electronice", title: "Casca Office/Call Center Logitech Zone Vibe 100, Microfon, Bluetooth 5.2, Noise-canceling (Alb)", price: "490,99 lei", merchant: "evomag.ro", inStock: true, url: "https://shop.catyai.io/aff/6a555747066033d87840f573", sourceImg: "https://static2.evomag.ro/img?extend=white&file=products%2F4019%2F4019897%2Fcasca-officecall-center-logit-633d8b3a13770.jpg&type=auto&width=500&sign=ceS8eu3Pv0obDuXjNpNp2Osq-x2vld0DcIv8qfJuyIM" },
  logizone2: { brand: "Logitech", name: "Zone Wireless 2 ES", category: "Electronice", title: "Casti Call Center Logitech Zone Wireless 2 ES Business Teams Version, Bluetooth/USB-C, Receiver, Autonomie 20 de ore, Hybrid ANC, Microfon cu anulare zgomot (Alb)", price: "711,99 lei", merchant: "evomag.ro", inStock: true, url: "https://shop.catyai.io/aff/6a55579b066033f414287b83", sourceImg: "https://static2.evomag.ro/img?extend=white&file=products%2F4300%2F4300076%2Flogitech-zone-wireless-2-es-bu-6a1fd2f3253ad.jpg&type=auto&width=500&sign=01x38SZfb53LikRJquawa2qRoSarZnn4wpys4yNPi-A" },
  gerda: { brand: "Anna Fellini", name: "Gerda, geantă din piele naturală, bej", category: "Genți", title: "Geanta dama piele -  Gerda - bej - 26x12x20 cm", price: "493,00 lei", merchant: "fashiondays.ro", inStock: true, url: "https://shop.catyai.io/aff/6a9a312c4b9344d9dd0807b0", sourceImg: "https://fdcdn.akamaized.net/m/780x1132/products/50784/50783595/images/res_cfe7d1f16a140dbf1101df1c0c7cf5f2.jpg?s=yGWqrPszjkyB" },
  dell: { brand: "Dell", name: "Pro WL5024, ANC, wireless", category: "Electronice", title: "Casti Stereo DELL Pro WL5024, Microfon, ANC, Wireless (Negru)", price: "1.199,99 lei", merchant: "evomag.ro", inStock: true, url: "https://shop.catyai.io/aff/6a55575d066033e4606d66e1", sourceImg: "https://static2.evomag.ro/img?extend=white&file=products%2F4164%2F4164733%2Foverlay_763ffeb61664c5683e163540be5d153a.jpeg&type=auto&width=500&sign=kE1qJ0t4LEmxIDQFeJy_-ga-TapVYnfjUcZLFNsae_A" },
};

// Versiunea în engleză a textelor de afișare (i18n, 9.12.2026). `title` (titlul exact din feedul
// comerciantului), prețul și magazinul rămân neschimbate: sunt date reale, nu text de interfață.
const EN = {
  lancome: { brand: 'Lancôme', name: 'La Vie Est Belle, eau de parfum 100 ml', category: 'Fragrances' },
  hermes: { brand: 'Hermès', name: "Jour d'Hermès, eau de parfum 85 ml", category: 'Fragrances' },
  ferragamo: { brand: 'Salvatore Ferragamo', name: 'Signorina Eleganza, eau de parfum 100 ml', category: 'Fragrances' },
  geanta: { brand: 'Crossbody bag', name: 'Genuine leather, brown, 20 × 17 × 9 cm', category: 'Bags & accessories' },
  tissot: { brand: 'Tissot', name: 'T086.407.11.051.00, automatic', category: 'Watches' },
  sonyozone: { brand: 'Sony', name: 'WH-1000XM5, silver', category: 'Electronics' },
  sonyitg: { brand: 'Sony', name: 'WH-1000XM5S', category: 'Electronics' },
  sonyevo: { brand: 'Sony', name: 'WH-1000XM5S, silver', category: 'Electronics' },
  roborock: { brand: 'Roborock', name: 'QR 598, robot vacuum with dock', category: 'Smart Home' },
  hue: { brand: 'Philips Hue', name: 'Smart bulb 7 W, E27, G93', category: 'Smart Home' },
  lampa: { brand: 'Opviq', name: 'Table lamp, beige-gold fabric, metal frame', category: 'Home' },
  logivibe: { brand: 'Logitech', name: 'Zone Vibe 100, Bluetooth', category: 'Electronics' },
  logizone2: { brand: 'Logitech', name: 'Zone Wireless 2 ES', category: 'Electronics' },
  gerda: { brand: 'Anna Fellini', name: 'Gerda, genuine leather bag, beige', category: 'Bags' },
  dell: { brand: 'Dell', name: 'Pro WL5024, ANC, wireless', category: 'Electronics' },
};

// Produsul cu textele de afișare în limba cerută (ro = neschimbat).
export const localProduct = (p, locale) => (locale === 'en' && EN[p.id] ? { ...p, ...EN[p.id], price: enMoney(p.price) } : p);

// Imaginile sunt găzduite pe catyai.io (public/images/shop, WebP 320/640 px), convertite din
// imaginea din feedul comerciantului fără modificări de conținut; `sourceImg` păstrează URL-ul sursă.
// Drepturile: imagini din feedurile de afiliere ale comercianților — termenii rețelelor de confirmat.
import { enMoney } from '../../i18n';

export const PRODUCTS = Object.fromEntries(Object.entries(RAW_PRODUCTS).map(([id, p]) => [id, {
  ...p,
  id,
  img: `/images/shop/${id}-640.webp`,
  srcSet: `/images/shop/${id}-320.webp 320w, /images/shop/${id}-640.webp 640w`,
}]));

// Vitrina din browser: câte un produs pe categorie cerută (parfumuri, genți, ceasuri, electronice, smart home, casă).
export const GRID = ['lancome', 'geanta', 'tissot', 'sonyevo', 'roborock', 'hue', 'lampa', 'ferragamo'];

// Același model (cod Sony WH-1000XM5S, argintiu) la trei magazine, toate în stoc. GTIN-ul lipsește
// din feed la 2 din 3 oferte, deci potrivirea e pe model și culoare; afișăm titlul exact al fiecăruia.
export const COMPARISON = { label: 'Sony WH-1000XM5, argintiu', offers: ['sonyozone', 'sonyitg', 'sonyevo'], image: 'sonyevo' };

// Rezultatele reale (primele 3) pentru interogarea de mai jos, cu max_price=1200.
export const CONVERSATION = {
  query: 'Căști wireless cu anulare a zgomotului, pentru birou, sub 1.200 lei',
  results: ['logivibe', 'logizone2', 'dell'],
};
