// Conținutul paginii /commercial-intelligence-os.
// Regula P0 (protecția proprietății intelectuale): pagina descrie rezultatele, nu mecanismele.
// Fără nume de componente interne, fără ordinea lor, fără praguri sau reguli de decizie.

// Bucla comercială, din perspectiva comerciantului: ce obține la fiecare etapă.
export const LOOP = [
  { id: 'signals', name: 'Date', ro: 'Produse, comenzi, cerere', out: 'O imagine completă a catalogului și a vânzărilor, cu sursa fiecărei cifre.' },
  { id: 'intel', name: 'Context', ro: 'Produs și piață', out: 'Știi ce produse au cerere și unde ești competitiv.' },
  { id: 'econ', name: 'Economie', ro: 'Profit real', out: 'Vezi ce rămâne după cost, livrare, retururi și publicitate.' },
  { id: 'decision', name: 'Recomandare', ro: 'Ce faci mai departe', out: 'O recomandare explicată: unde investești și ce oprești.' },
  { id: 'guard', name: 'GUARD', ro: 'Protecție', out: 'Nicio schimbare de buget fără aprobarea ta.' },
  { id: 'exec', name: 'Execuție', ro: 'Aplicare aprobată', out: 'Doar acțiunile aprobate ajung în canale, cu istoric complet.' },
  { id: 'measure', name: 'Măsurare', ro: 'Rezultat verificat', out: 'Rezultatul real devine punctul de plecare al următoarei decizii.' },
];

// Modulele panoului de control, cu numele publice.
export const PANEL_MODULES = ['Rezumat', 'Profit și pierdere', 'Comenzi', 'Advertising Intelligence', 'Product Intelligence', 'Buyer Intelligence', 'Marketplace Intelligence', 'GEO', 'Recomandări și aprobări', 'Protecția bugetului'];

// Exemplu ilustrativ de contribuție economică pentru o comandă (cifre demonstrative, NU rezultate reale).
// Fiecare rând are proveniența datei: VERIFIED (document/sistem), DECLARED (furnizat de comerciant),
// ESTIMATED (calculat cu ipoteze explicite), UNKNOWN (lipsă — semnalat, nu inventat).
export const WATERFALL = [
  { label: 'Venit net (fără TVA)', value: 1000, kind: 'total', prov: 'VERIFIED', note: 'factură emisă' },
  { label: 'Cost marfă', value: -540, prov: 'DECLARED', note: 'cost de achiziție din ERP' },
  { label: 'Costuri operaționale atribuibile', value: -95, prov: 'ESTIMATED', note: 'transport, ambalare, comision plată' },
  { label: 'Cost publicitar', value: -180, prov: 'VERIFIED', note: 'cheltuială din contul de reclame' },
  { label: 'Retururi', value: -45, prov: 'ESTIMATED', note: 'rată istorică pe categorie' },
  { label: 'Contribuție economică', value: 140, kind: 'result', prov: 'ESTIMATED', note: 'rezultă din rândurile de mai sus' },
];

export const PROVENANCE = {
  VERIFIED: { label: 'Verified', ro: 'confirmat din documente', color: '#22C55E' },
  DECLARED: { label: 'Declared', ro: 'declarat de comerciant', color: '#3B82F6' },
  ESTIMATED: { label: 'Estimated', ro: 'estimat, cu ipoteze explicite', color: '#F59E0B' },
  UNKNOWN: { label: 'Unknown', ro: 'lipsă — semnalat, nu inventat', color: '#94A3B8' },
};
