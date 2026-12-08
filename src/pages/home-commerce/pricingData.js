// Grila oficială din 14.10.2026, NESCHIMBATĂ (prețuri fără TVA). Sursa: PricingV2.jsx și content.js (PRICING).
// Planurile diferă DOAR prin: mărimea catalogului, setup, abonament și produsele noi incluse pe lună.
// Restul ofertei (inclus, opționale, comision, condiții) e identic pentru toate planurile.

export const GRID_DATE = '14.10.2026';

export const PLANS = [
  { name: 'Entry', size: 'Până la 1.000 de produse', cap: 1000, setup: '1.100 €', monthly: '550 €', included: '30' },
  { name: 'Starter', size: '1.000 – 2.000 de produse', cap: 2000, setup: '1.600 €', monthly: '750 €', included: '60' },
  { name: 'Growth', size: '2.000 – 10.000 de produse', cap: 10000, setup: '3.200 €', monthly: '1.200 €', included: '150' },
  { name: 'Pro', size: '10.000 – 50.000 de produse', cap: 50000, setup: '6.500 €', monthly: '2.200 €', included: '300' },
];

export const ENTERPRISE = { name: 'Enterprise', size: 'Peste 50.000 de produse', setup: 'Ofertă personalizată', monthly: 'Personalizat', included: 'Personalizat' };

export const ALWAYS = ['Audit și corectarea catalogului', 'Feed zilnic pentru Google Shopping', 'Feed pentru asistenții AI', 'Raport lunar explicat'];

export const OPTIONS = [
  { brand: 'eMAG', name: 'Integrare eMAG', price: '250 €', unit: '/ lună', setup: null },
  { brand: 'Trendyol', name: 'Integrare Trendyol', price: '250 €', unit: '/ lună', setup: '300 € setup' },
  { brand: 'SmartBill · FGO', name: 'Facturare automată', price: '150 €', unit: '/ lună', setup: '300 € setup' },
  { brand: 'Catalog', name: 'Produse peste cota inclusă', price: '5 €', unit: '/ produs', setup: '8 € / produs cu variante' },
];

export const CONDITIONS = [
  { key: 'commission', title: 'Comision 5%', text: '5% din vânzările aduse de canalele administrate de noi. Pentru eMAG și site-ul propriu intră doar creșterea peste media ultimelor 3 luni. Anulările și retururile nu se comisionează.' },
  { key: 'setup', title: 'Setup o singură dată', text: 'Între 1.100 € și 6.500 €, după plan. Se plătește la semnarea contractului.' },
  { key: 'ads', title: 'Bugetul de reclame', text: 'Îl plătești separat, direct către platforme. Nu trece prin CatyAI.' },
  { key: 'vat', title: 'TVA', text: 'Toate prețurile de pe această pagină sunt fără TVA.' },
  { key: 'term', title: 'Durata contractului', text: '6 luni, cu reînnoire automată și preaviz de 30 de zile. Fără perioadă de probă; analiza catalogului este gratuită.' },
];
