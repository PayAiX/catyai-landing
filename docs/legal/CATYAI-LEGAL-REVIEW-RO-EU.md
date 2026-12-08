# CatyAI — document de lucru pentru revizuirea juridică a paginilor legale (RO / UE)

**Operator / furnizor:** PAYAI-X S.R.L. · CUI 48134813 · J2023008653407 · sediu: Str. Trapezului nr. 2, bl. M6, sc. C, et. 6, ap. 113, Sector 3, București · CAEN 6210 (date din registrul public ANAF, verificate la 8.12.2026)
**Documente analizate:** `src/pages/legal/privacy.content.js` (20 observații), `terms.content.js` (24 observații), `gdpr.content.js` (16 observații), `company.js`, `index.html` (doar citire)
**Data întocmirii:** 8 decembrie 2026

---

> **ATENȚIE — ACESTA NU ESTE UN AVIZ JURIDIC ȘI NICI O DECLARAȚIE DE CONFORMITATE.**
>
> Documentul este un material pregătitor pentru un avocat calificat în dreptul român și al UE. El inventariază problemele, indică textele de lege relevante (cu sursa oficială, acolo unde a putut fi verificată) și formulează întrebări și propuneri. Toate concluziile trebuie validate de avocat înainte de orice modificare publicată. Acolo unde o sursă nu a putut fi verificată pe un site oficial, textul spune explicit „de verificat de avocat” sau „neconfirmat”.

---

## 1. Scop și limite

1. **Scop.** Pregătirea revizuirii juridice a celor trei pagini legale ale catyai.io (Politica de confidențialitate, Termeni și condiții, Politica GDPR), care au fost traduse în română din versiunile în engleză scrise pentru „PayAi-X FZE” (Dubai) și adaptate la PAYAI-X S.R.L.
2. **Traducerea nu înseamnă conformitate.** Versiunile în română păstrează intenționat substanța surselor („substanța păstrată”). Ele moștenesc deci toate problemele de fond ale modelelor inițiale: lege aplicabilă străină, autoritate de supraveghere greșită, clauze de tip common law, descrierea unui produs (widget de chat) care nu mai este serviciul principal etc. Faptul că textul este acum în română și numește o societate românească **nu** îl face conform cu dreptul român sau al UE.
3. **Banda „în curs de revizuire juridică” rămâne.** `company.js` are `LEGAL_REVIEW_PENDING = true`. Banda trebuie să rămână afișată până la aprobarea scrisă a avocatului pentru fiecare document. Recomandare: comutarea pe `false` să fie făcută doar după un PR separat, cu referință la avizul avocatului.
4. **Ce nu acoperă documentul.** Nu analizează contractele individuale semnate cu clienții, DPA-urile existente, setările efective de infrastructură sau fluxurile reale de date. Inventarul tehnic (subprocesatori, locații, transferuri, cookie-uri, termene de ștergere implementate) trebuie furnizat de **KIMI CTO**; acest document nu inventează o listă.
5. **Factori de decizie folosiți în tabele:** **Owner** (Adrian / conducerea PAYAI-X S.R.L.), **Avocat**, **DPO** (sau persoana de contact pentru protecția datelor, dacă nu se desemnează DPO), **KIMI CTO** (inventar și confirmări tehnice). Unde apare „Contabil”, întrebarea privește și expertul contabil al societății.

---

## 2. Identitatea juridică și sediul — ce trebuie să apară pe site

### 2.1 Situația actuală

- `company.js` conține: denumire, CUI, Nr. Reg. Com., adresă, patru adrese de e-mail (`privacy@`, `dpo@`, `legal@`, `contact@payai-x.com`).
- Datele de identificare apar în secțiunea „Contact” din Politica de confidențialitate, în „Informații despre operator” din Politica GDPR și în „Date de contact” din Termeni.
- **Lipsesc:** un număr de telefon, capitalul social și forma juridică scrisă explicit în subsolul site-ului (forma juridică apare doar în denumirea „S.R.L.”). Adresa `enterprise@payai-x.com` apare în Termeni și în Politica GDPR, dar nu și în `company.js`.

### 2.2 Cerința legală și sursa

| Cerință | Sursă | Observație |
|---|---|---|
| Acces „facil, direct, permanent și gratuit” la: denumire, sediu, **numere de telefon**, fax, e-mail și orice alte date necesare unui contact direct și efectiv, nr. de înmatriculare, cod de înregistrare fiscală; tarifele cu precizarea includerii sau neincluderii TVA | Legea nr. 365/2002 privind comerțul electronic, republicată, **art. 5 alin. (1) lit. a)–e) și h)** — [legislatie.just.ro/Public/DetaliiDocument/37075](https://legislatie.just.ro/Public/DetaliiDocument/37075) (verificat 8.12.2026) | Se aplică indiferent dacă clienții sunt B2B sau B2C. Telefonul este cerut expres de lit. c). |
| Pe documentele folosite în comerț: denumire, formă juridică, sediu social, nr. registrul comerțului, cod unic de înregistrare; pentru SRL **și capitalul social**; dacă societatea are pagină de internet proprie, aceste informații se publică și pe site | Legea nr. 31/1990 privind societățile, republicată, **art. 74 alin. (1), (3) și (5)** — [legislatie.just.ro/Public/DetaliiDocument/798](https://legislatie.just.ro/Public/DetaliiDocument/798) (verificat 8.12.2026) | Capitalul social nu apare nicăieri pe site. |
| Informații precontractuale pentru consumatori (identitate, adresă, telefon, preț total cu taxe, drept de retragere etc.) | OUG nr. 34/2014 privind drepturile consumatorilor — [legislatie.just.ro/Public/DetaliiDocument/158913](https://legislatie.just.ro/Public/DetaliiDocument/158913) | **Doar dacă există clienți-consumatori.** Articolele exacte — de verificat de avocat. |
| Identitatea și datele de contact ale operatorului (și ale DPO, dacă există) | Regulamentul (UE) 2016/679 (GDPR), **art. 13 alin. (1) lit. a) și b)** — [eur-lex.europa.eu CELEX:32016R0679](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32016R0679) | |

### 2.3 Riscul

- Lipsa telefonului și a capitalului social: neconformitate formală cu art. 5 din Legea 365/2002 și art. 74 din Legea 31/1990 (regimul sancționator — de verificat de avocat).
- Coexistența mențiunilor despre „PayAi-X FZE” în materiale vechi (contracte, facturi, profiluri externe, `sameAs` din `index.html` către payai-x.com/founder) poate crea confuzie privind **partea contractantă**. Trebuie clarificat dacă clienții existenți au contracte cu FZE și dacă acestea trebuie transferate (cesiune de contract / contract nou).

### 2.4 Propunere

- Un bloc unic de identificare (subsol pe toate paginile + pagina „Contact”): `PAYAI-X S.R.L. · CUI 48134813 · J2023008653407 · capital social [X] lei · sediu … · tel. [X] · contact@payai-x.com`. Sursa unică: `company.js` (adăugare câmpuri `phone`, `shareCapital`, `enterpriseEmail`).
- Mențiunea „Prețurile sunt exprimate fără TVA” lângă orice preț afișat (art. 5 alin. (1) lit. h) din Legea 365/2002).

### 2.5 Decizia necesară

- **Owner:** numărul de telefon public, valoarea capitalului social, ce se întâmplă cu contractele încheiate de FZE.
- **Avocat:** confirmarea listei minime de mențiuni și a regimului contractelor vechi FZE.

---

## 3. Analiza pe teme

Fiecare temă are: situația actuală · cerința legală și sursa · riscul · propunerea · decizia necesară.

### 3.1 Legea aplicabilă

- **Situația actuală.** Termeni, secțiunea „Legea aplicabilă”: „guvernați de […] legile Emiratelor Arabe Unite”, cu o rezervă pentru consumatorii din UE (T-18).
- **Cerința legală și sursa.**
  - Alegerea legii în contractele cu element de extraneitate: Regulamentul (CE) nr. 593/2008 (Roma I), art. 3 (libertatea de alegere) și art. 6 (contracte cu consumatorii) — [eur-lex.europa.eu CELEX:32008R0593](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32008R0593).
  - Clauza privind legea aplicabilă inserată în condiții generale (clauze standard) „nu produce efecte decât dacă este acceptată, în mod expres, în scris” de cealaltă parte — Codul civil, **art. 1.203** — [legislatie.just.ro/Public/DetaliiDocument/109884](https://legislatie.just.ro/Public/DetaliiDocument/109884) (verificat 8.12.2026).
- **Riscul.** Furnizorul este acum o societate românească, iar clienții sunt în principal magazine online din România. Alegerea legii EAU nu are nicio legătură cu părțile, poate fi ineficace (art. 1.203 Cod civil, dacă nu a fost acceptată expres) și creează insecuritate juridică.
- **Propunere.** Legea română, cu formularea propusă de avocat. Pentru clienți din alte state membre, analizarea art. 6 Roma I doar dacă există consumatori.
- **Decizia necesară.** **Owner** (opțiune comercială) + **Avocat** (formulare și mecanism de acceptare expresă).

### 3.2 Jurisdicția competentă

- **Situația actuală.** Termenii nu conțin o clauză de alegere a instanței (T-19); conțin în schimb o convenție de arbitraj incompletă (T-16). Singurele elemente teritoriale erau legea EAU și adresa din Dubai.
- **Cerința legală și sursa.**
  - Competența în materie civilă și comercială în UE: Regulamentul (UE) nr. 1215/2012 (Bruxelles I bis), art. 25 (convenții atributive de competență) și art. 17–19 (consumatori) — [eur-lex.europa.eu CELEX:32012R1215](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32012R1215).
  - Clauzele standard „prin care se derogă de la normele privitoare la competența instanțelor judecătorești” și „clauzele compromisorii” cer acceptare expresă, în scris — Codul civil, art. 1.203.
  - Procedura cererilor cu valoare redusă: Codul de procedură civilă, art. 1.025 și urm. (citat în observația T-16; **de verificat de avocat**).
- **Riscul.** Eliminarea oricărei trimiteri la Dubai și înlocuirea ei cu „instanțele din București” **nu este o simplă corectură**: schimbă mecanismul de soluționare a litigiilor pentru clienții existenți și trebuie validată juridic (inclusiv în raport cu contractele încheiate anterior cu FZE).
- **Propunere.** Clauză atributivă de competență în favoarea instanțelor de la sediul PAYAI-X S.R.L. (București) **sau** arbitraj instituțional complet (instituție, sediu, regulament, limbă) — nu ambele în formă incompletă.
- **Decizia necesară.** **Owner** (instanță vs arbitraj) + **Avocat** (validare obligatorie).

### 3.3 Contractele B2B (regim B2B vs B2C)

- **Situația actuală.** Termenii amestecă un regim B2B (cont de firmă, 2.1 „autoritatea de a angaja entitatea”) cu rezerve pentru consumatori (13.2, 14) și cu elemente de produs self-service (perioadă de probă, plată cu cardul, anulare din dashboard). Modelul comercial actual (setup + abonament lunar + 5% comision pe vânzările aduse; contract de 6 luni, reînnoire automată, preaviz de 30 de zile; prețuri fără TVA) **nu apare** în Termeni (T-04, T-08).
- **Cerința legală și sursa.**
  - B2B: libertatea contractuală și forța obligatorie — Cod civil art. 1.270; clauzele standard neuzuale (limitarea răspunderii, denunțarea unilaterală, suspendarea executării, **reînnoirea tacită**, legea aplicabilă, clauza compromisorie, derogarea de la competență) produc efecte numai dacă sunt **acceptate expres, în scris** — Cod civil **art. 1.203**.
  - B2C (doar dacă există consumatori): Legea nr. 193/2000 privind clauzele abuzive, republicată, art. 4 — [legislatie.just.ro/Public/DetaliiDocument/140214](https://legislatie.just.ro/Public/DetaliiDocument/140214); OUG nr. 34/2014 (drept de retragere de 14 zile; articolele — de verificat de avocat).
- **Riscul.** Fără un mecanism de acceptare expresă (semnătură / bifă distinctă pentru clauzele de la art. 1.203), clauzele-cheie pentru afacere (reînnoire automată, limitarea răspunderii, lege, arbitraj) pot fi lipsite de efect. Dacă un client este persoană fizică neprofesionistă, se aplică regimul consumatorilor.
- **Propunere.**
  1. Declarație explicită: „Serviciile se adresează exclusiv profesioniștilor (persoane juridice și PFA/II), nu consumatorilor”, dacă Owner confirmă.
  2. Termenii generali pe site + **contract-cadru / comandă semnată** cu clauzele neuzuale enumerate și acceptate expres.
  3. Rescrierea secțiunilor 3.1–3.5 după modelul comercial real (setup, abonament, comision 5%: bază de calcul, atribuire, raportare, drept de verificare; durată 6 luni; reînnoire; preaviz; facturare fără TVA + TVA conform Codului fiscal).
- **Decizia necesară.** **Owner** (exclusiv B2B? model comercial final) + **Avocat** (structura contractuală).

### 3.4 GDPR și ANSPDCP (Legea nr. 190/2018)

- **Situația actuală.** Politica GDPR numește ca „autoritate de supraveghere principală” **Dubai World Trade Centre Authority** (G-05) — care nu este o autoritate de supraveghere în sensul GDPR. Politica de confidențialitate nu numește nicio autoritate (P-11). Nu există secțiune privind reprezentantul în UE (G-06).
- **Cerința legală și sursa.**
  - Dreptul de a depune plângere la o autoritate de supraveghere trebuie comunicat — GDPR art. 13 alin. (2) lit. d) și art. 77.
  - Autoritatea competentă în România: ANSPDCP — [dataprotection.ro](https://www.dataprotection.ro/) (verificat 8.12.2026).
  - Legea nr. 190/2018 privind măsuri de punere în aplicare a GDPR — [legislatie.just.ro/Public/DetaliiDocument/203151](https://legislatie.just.ro/Public/DetaliiDocument/203151) (verificat 8.12.2026). Art. 1 al legii arată că reglementează, în principal, punerea în aplicare a art. 6 alin. (2), 9 alin. (4), 37–39, 42, 43, 83 alin. (7), 85 și 87–89 GDPR.
  - Reprezentant în UE (art. 27 GDPR) — necesar doar pentru operatori **nestabiliți** în UE; PAYAI-X S.R.L. este stabilită în România.
- **Riscul.** Mențiunea DWTC este o informare greșită a persoanelor vizate privind un drept esențial (art. 77). Risc ridicat — trebuie corectată înaintea oricărei alte modificări.
- **Propunere.** Înlocuirea blocului cu ANSPDCP (denumire, adresă, site), păstrând trimiterea la dreptul de a depune plângere în statul membru de reședință / loc de muncă / loc al încălcării (art. 77 GDPR). Eliminarea oricărei mențiuni a DWTC.
- **Decizia necesară.** **Avocat** (validare text) — decizia de fond este evidentă; Owner doar aprobă.

### 3.5 Politica de cookies (Legea nr. 506/2004, art. 4 alin. (5); ghidurile EDPB)

- **Situația actuală în documente.** Politica de confidențialitate afirmă că bannerul de consimțământ este „afișat la prima vizită”; Politica GDPR afirmă că „niciun cookie neesențial nu este plasat înainte de obținerea consimțământului” și că preferințele se păstrează 12 luni.
- **Situația actuală pe site (`index.html`, citit 8.12.2026).**
  - La evenimentul `load` se încarcă **fără niciun consimțământ**: Google tag (`gtag.js`) cu **GA4 `G-D7TM554RRZ`**, **Google Ads `AW-8366622390`** și **`AW-17985598124`**, plus **Meta Pixel `25909673122033932`** (`fbq('init')` + `PageView`).
  - Există un `<noscript>` cu pixelul Meta (`facebook.com/tr?...ev=PageView`), care se încarcă și fără JavaScript — deci nu poate fi condiționat de un banner JS.
  - Formularele de lead trimit evenimentul `generate_lead` către `gtag`.
  - **Nu există banner / CMP de consimțământ** și nici apeluri `gtag('consent', …)` (Google Consent Mode). Căutare în `src/` și `index.html`: niciun mecanism de consimțământ pentru cookie-uri.
- **Cerința legală și sursa.**
  - Legea nr. 506/2004, **art. 4 alin. (5)**: stocarea de informații sau accesul la informația stocată în echipamentul terminal este permisă numai cu acordul utilizatorului, după informare clară și completă; excepții la **alin. (6)** (transmiterea comunicării; strict necesar pentru serviciul solicitat expres) — [legislatie.just.ro/Public/DetaliiDocument/56973](https://legislatie.just.ro/Public/DetaliiDocument/56973) (forma consolidată la 22.11.2026, verificată 8.12.2026).
  - **Modificare recentă — Legea nr. 219 din 19 noiembrie 2026** (M. Of. nr. 964 din 19.11.2026), care a completat art. 4 cu alin. **(5^2)–(5^6)** (în vigoare, conform portalului, de la 22.11.2026):
    - (5^2) dacă bannerul oferă „acceptă tot” la primul nivel, trebuie să ofere **la același nivel** și opțiunea de refuz, la fel de vizibilă și accesibilă;
    - (5^3) setările detaliate nu pot înlocui opțiunea de refuz de la primul nivel;
    - (5^4) interzise căsuțele prebifate, formulările înșelătoare și designul care face refuzul mai dificil;
    - (5^5) retragerea acordului oricând, cel puțin la fel de simplu ca acordarea;
    - (5^6) obligația de a putea **dovedi acordul și momentul exprimării** lui;
    - art. 13 alin. (1) lit. i) (contravenție) acoperă acum și alin. (5^2)–(5^6);
    - art. II din Legea 219/2026: termen de **120 de zile de la intrarea în vigoare** pentru conformare (calcul orientativ: aproximativ 22 martie 2027 — **de verificat de avocat**, inclusiv dacă termenul privește doar noile alineate; cerința de acord de la alin. (5) există din 2012).
  - Directiva 2002/58/CE, art. 5 alin. (3) — [eur-lex.europa.eu CELEX:32002L0058](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32002L0058).
  - EDPB, Ghidurile 05/2020 privind consimțământul — [edpb.europa.eu](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en); EDPB, Ghidurile 2/2023 privind domeniul tehnic al art. 5 alin. (3) din Directiva ePrivacy (pixeli, tracking) — [edpb.europa.eu](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en) (ambele verificate 8.12.2026).
- **Riscul.** **Ridicat.** (1) Plasarea de cookie-uri/pixeli de analiză și publicitate fără acord încalcă art. 4 alin. (5) din Legea 506/2004. (2) Politicile publicate descriu un banner care nu există — informare inexactă către persoanele vizate (GDPR art. 5 alin. (1) lit. a), art. 12–13). (3) Datele transmise către Meta/Google implică transferuri și eventual operatorat asociat (de analizat de avocat).
- **Propunere.**
  1. **Tehnic (KIMI CTO), înainte de publicarea politicilor finale:** CMP conform alin. (5^2)–(5^6): „Acceptă tot” / „Refuză tot” la același nivel, setări pe categorii, nimic prebifat, jurnal de dovadă a acordului, link permanent „Setări cookie-uri” în subsol; încărcarea GA4 / Google Ads / Meta **doar după acord**; eliminarea `<noscript>` Meta; Google Consent Mode, dacă se folosește, configurat cu valori implicite „denied”.
  2. **Juridic:** o **Politică de cookie-uri** separată, cu tabel generat din inventarul real (nume, furnizor, scop, durată, categorie), inclusiv pentru `shop.catyai.io` și instrumentul gratuit de audit.
  3. Până la implementarea CMP, textul „afișăm un banner…” trebuie scos sau reformulat — nu se poate publica o afirmație falsă.
- **Decizia necesară.** **Owner** (aprobarea implementării CMP și a eventualei suspendări a pixelilor până atunci) · **KIMI CTO** (inventar cookie-uri, implementare) · **Avocat** (text politică, interpretarea termenului din Legea 219/2026) · **DPO** (registrul consimțămintelor).

### 3.6 Temeiurile prelucrării (art. 6 GDPR)

- **Situația actuală.** Politica GDPR are o secțiune pe temeiuri (contract, consimțământ, interes legitim, obligație legală) și un tabel pe categorii. Politica de confidențialitate nu are temeiuri (P-12) și conține formula „Prin utilizarea serviciilor noastre, ești de acord cu practicile privind datele descrise” — consimțământ implicit, nevalabil.
- **Cerința legală și sursa.** GDPR art. 6 alin. (1); art. 13 alin. (1) lit. c) și d) (scop + temei; interesul legitim urmărit); art. 7 și art. 4 pct. 11 (consimțământ liber, specific, informat, univoc); EDPB Ghidurile 05/2020.
- **Riscul.** Temeiuri declarate generic, nelegate de activitățile reale (feeduri, CSS, marketplace-uri, facturare, site de comparare, instrument de audit, formular de lead). Formularul de lead de pe homepage impune o bifă „Sunt de acord să fiu contactat…” ca **obligatorie**: dacă temeiul real este art. 6 alin. (1) lit. b) (demersuri precontractuale la cererea persoanei), bifa de „consimțământ” obligatoriu este inadecvată; textul „Datele nu se transmit terților” trebuie corelat cu existența persoanelor împuternicite (găzduire, e-mail) și cu evenimentul `generate_lead` trimis către Google.
- **Propunere.** Tabel unic „Scop → categorii de date → temei → termen de păstrare → destinatari” pentru fiecare flux real (inventar KIMI). Eliminarea consimțământului implicit „prin utilizare”. Reformularea bifei din formular (informare, nu consimțământ, dacă temeiul este lit. b); bifă separată și opțională pentru marketing).
- **Decizia necesară.** **Avocat** + **DPO**; **KIMI CTO** pentru fluxuri.

### 3.7 Roluri: operator / persoană împuternicită (art. 4, 24, 28 GDPR; DPA)

- **Situația actuală.** Politica GDPR: CatyAI e operator pentru datele clienților business și persoană împuternicită pentru datele utilizatorilor finali ai **widgetului de chat**, pe baza unui DPA (G-01, G-04). Termenii 5.3: clientul este operator, CatyAI împuternicit (T-11). Nu se știe dacă există un DPA semnat de PAYAI-X S.R.L. (T-11). Politica GDPR spune că DPA se poate cere „din setările contului” (de confirmat).
- **Cerința legală și sursa.** GDPR art. 4 pct. 7 și 8 (definiții), art. 24 (responsabilitatea operatorului), **art. 28** (contract obligatoriu cu persoana împuternicită, conținut minim la alin. (3), inclusiv lit. g) ștergere/returnare la final), art. 26 (operatori asociați); EDPB Ghidurile 07/2020 privind conceptele de operator și persoană împuternicită — [edpb.europa.eu](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-072020-concepts-controller-and-processor-gdpr_en).
- **Riscul.** Rolurile sunt descrise pentru un produs (widget) care poate nu mai funcționează, iar pentru serviciile actuale nu sunt descrise deloc. Exemple care cer analiză: datele cumpărătorilor din comenzile eMAG/Trendyol, datele din facturile emise prin SmartBill/FGO, datele de conversie folosite pentru comisionul de 5%, datele utilizatorilor `shop.catyai.io` (unde CatyAI pare să fie operator în nume propriu), lead-urile de pe catyai.io (operator).
- **Propunere.** Matrice de roluri pe servicii (operator / împuternicit / operator asociat), validată de avocat; model de DPA art. 28 anexat contractului-cadru; mențiune în Termeni că DPA-ul face parte integrantă din contract.
- **Decizia necesară.** **Avocat** (calificare roluri) · **KIMI CTO** (fluxuri) · **Owner** (semnătura DPA-urilor).

### 3.8 Subprocesatorii (art. 28 GDPR)

- **Situația actuală.** Politica de confidențialitate numește **AWS, Google Cloud, Stripe** (P-07); Politica GDPR listează doar categorii cu locații „UE/SUA (SCC)”, „SUA (SCC + DPA)”, „UE” (G-08); furnizorii de AI nu sunt numiți (P-08). „Lista completă este disponibilă la cerere.”
- **Cerința legală și sursa.** GDPR art. 28 alin. (2) și (4) (autorizare prealabilă, specifică sau generală, a subprocesatorilor; informarea despre modificări și dreptul de obiecție); art. 13 alin. (1) lit. e) (destinatari sau categorii de destinatari).
- **Riscul.** O listă inexactă (furnizori care nu mai sunt folosiți sau furnizori lipsă) este o informare greșită; clienții B2B o vor folosi în propriile evaluări.
- **Propunere.** **Inventarul trebuie să vină de la KIMI CTO** (nume, entitate juridică, serviciu, date prelucrate, locație, mecanism de transfer, DPA semnat da/nu). Acest document **nu propune o listă**. Publicare ca pagină separată „Subprocesatori”, cu data actualizării și mecanism de notificare a clienților.
- **Decizia necesară.** **KIMI CTO** (inventar) · **DPO** (verificare DPA-uri) · **Avocat** (formulare art. 28).

### 3.9 Transferurile internaționale (cap. V GDPR)

- **Situația actuală.** Ambele politici invocă SCC, TIA, „reguli corporatiste obligatorii” (BCR) pentru transferuri intra-grup și opțiunea de „centre de date în UE la cerere” (P-09, G-07).
- **Cerința legală și sursa.**
  - GDPR art. 44–49 (cap. V); art. 13 alin. (1) lit. f).
  - Clauzele contractuale standard — Decizia de punere în aplicare (UE) 2021/914 — [eur-lex.europa.eu CELEX:32021D0914](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32021D0914).
  - Decizia de adecvare UE–SUA (EU-US Data Privacy Framework) — Decizia de punere în aplicare (UE) 2023/1795 — [eur-lex.europa.eu CELEX:32023D1795](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32023D1795). Stare la data verificării (surse secundare, 8.12.2026): Tribunalul UE a respins acțiunea în anulare în cauza T-553/23 (Latombe) la 3.9.2025; recursul C-703/25 P este, după informațiile găsite, **pendinte** — **de verificat de avocat** în registrul CJUE.
- **Riscul.** BCR presupun aprobare de către autoritate — mențiunea este aproape sigur inexactă pentru PAYAI-X S.R.L. Afirmația „efectuăm TIA” trebuie să fie dovedibilă. Fluxurile reale (Google, Meta, furnizori AI, AWS) nu sunt cartografiate. Dacă au existat fluxuri către FZE (EAU) — de analizat.
- **Propunere.** Tabel de transferuri din inventarul KIMI: destinatar → țară → mecanism (adecvare / DPF certificat / SCC 2021/914 modul X) → TIA da/nu. Eliminarea BCR dacă nu există. „Găzduire exclusiv UE la cerere” — păstrată doar dacă oferta există.
- **Decizia necesară.** **KIMI CTO** · **Avocat** · **DPO**.

### 3.10 Retenția datelor — inclusiv documentele contabile

- **Situația actuală.** Ambele politici: „evidențe de facturare — 7 ani (cerință legală)”; cont + 30 de zile; conversații 90 de zile; analitice 24 de luni; suport 3 ani; loguri 90 de zile; consimțăminte marketing — durata + 3 ani (P-14, G-11). Observația G-11 afirmă că Legea 82/1991 „prevede de regulă 10 ani” pentru documentele justificative — **afirmația nu mai corespunde textului în vigoare** (vezi mai jos).
- **Cerința legală și sursa — rezultatul cercetării (texte oficiale consultate pe legislatie.just.ro la 8.12.2026):**

| Document | Termen | Calcul | Sursa exactă |
|---|---|---|---|
| Registrele de contabilitate obligatorii (Registrul-jurnal, Registrul-inventar, Cartea mare) și **documentele justificative** care stau la baza înregistrărilor (inclusiv facturi) — **inclusiv statele de salarii** | **5 ani** | de la **1 iulie a anului următor** încheierii exercițiului financiar în care au fost întocmite | Legea contabilității nr. 82/1991, republicată, **art. 25**, astfel cum a fost modificat prin **Legea nr. 36/2023** (M. Of. nr. 36 din 12.01.2023), în vigoare de la 15.01.2023. Forma consolidată afișată de portal: 04.02.2025. [DetaliiDocument/94309](https://legislatie.just.ro/Public/DetaliiDocument/94309) |
| Datele din contabilitate păstrate pe suporturi tehnice (sisteme informatice) | **5 ani** | același mod de calcul | Legea 82/1991, **art. 23 alin. (1)** (modificat prin Legea 36/2023) |
| Situațiile financiare anuale, situațiile financiare anuale consolidate, situațiile financiare interimare | **10 ani** | — | Legea 82/1991, **art. 35 alin. (3)** (modificat prin OUG nr. 13/2021) |
| Situațiile financiare și raportările contabile de la art. 28 alin. (2) (raportări periodice cerute de MF pentru entitățile cu cifră de afaceri peste 1.000.000 euro) | **10 ani** | — | Legea 82/1991, **art. 28 alin. (2^1)** |
| Aceleași reguli în normele metodologice (registre + documente justificative, inclusiv state de salarii: 5 ani de la 1 iulie a anului următor) | 5 ani | idem | OMFP nr. 2.634/2015, Anexa nr. 1 (Norme generale), **pct. 37^1**, introdus prin **OMF nr. 1.447/2023** (M. Of. nr. 453 din 24.05.2023); pct. 38 și 39 (vechile termene) **abrogate** prin același ordin. Forma consolidată afișată: 01.08.2024. [DetaliiDocument/173682](https://legislatie.just.ro/Public/DetaliiDocument/173682) (Anexa 1: [DetaliiDocument/286044](https://legislatie.just.ro/Public/DetaliiDocument/286044)) |
| **Excepție:** documentele financiar-contabile care atestă proveniența unor bunuri cu durată de viață mai mare de 5 ani | pe **durata de viață utilă** a bunurilor | — | OMFP 2.634/2015, Anexa 1, **pct. 40** |
| Încetarea activității | conform Legii nr. 31/1990 sau predare la arhivele statului | — | Legea 82/1991 **art. 35 alin. (4)**; OMFP 2.634/2015, Anexa 1, **pct. 41** |
| Reorganizare (fuziune, divizare) | măsuri de păstrare și arhivare „potrivit legii” | — | Legea 82/1991 **art. 25^1** |
| Context fiscal (nu este un termen de arhivare, dar contează pentru decizie): prescripția dreptului organului fiscal de a stabili creanțe fiscale | **5 ani**, de la 1 iulie a anului următor celui pentru care se datorează obligația; **10 ani** dacă creanțele rezultă din săvârșirea unei fapte prevăzute de legea penală (de la data faptei constatate prin hotărâre definitivă); termenele se pot **întrerupe / suspenda** (inclusiv pe durata inspecției fiscale) | — | Codul de procedură fiscală (Legea nr. 207/2015), **art. 110 alin. (1)–(4)** și **art. 111**; forma consolidată afișată: 08.08.2026. [DetaliiDocumentAfis/312603](https://legislatie.just.ro/Public/DetaliiDocumentAfis/312603) |
| Eventuale termene speciale din Codul fiscal (Legea nr. 227/2015), de exemplu pentru TVA | **neconfirmat** | — | Nu a fost verificat pe sursă oficială — **de verificat de avocat / contabil** |

  **Concluzie (8.12.2026):** pentru o societate ca PAYAI-X S.R.L., termenul legal general pentru facturi, alte documente justificative și registre este **5 ani** de la 1 iulie a anului următor exercițiului; **10 ani** se aplică situațiilor financiare (anuale, consolidate, interimare și raportărilor de la art. 28 alin. (2)). Nici „7 ani” (din modelul anterior), nici „10 ani pentru documentele justificative” (observația G-11) nu corespund textelor în vigoare. Întrucât termenul de 5 ani poate fi depășit de o prescripție fiscală întreruptă/suspendată sau de termenul de 10 ani din art. 110 alin. (3) CPF, este posibil ca societatea să decidă o păstrare mai lungă în anumite cazuri — decizie care trebuie justificată (GDPR art. 5 alin. (1) lit. e)).
- **Celelalte termene** (cont + 30 de zile, conversații 90 de zile, loguri 90 de zile, suport 3 ani, analitice 24 luni, consimțăminte durată + 3 ani) nu sunt impuse de lege: sunt decizii ale operatorului. Trebuie (a) confirmate de KIMI că sunt efectiv implementate și (b) justificate de DPO. Termen de 3 ani pentru dovada consimțământului: justificare probabilă = termenul general de prescripție (de verificat de avocat).
- **Riscul.** Termen „legal” invocat greșit; termene declarate dar neimplementate tehnic (art. 5 alin. (1) lit. e) și art. 13 alin. (2) lit. a) GDPR).
- **Propunere.** Tabel nou de retenție, cu coloana „temei” (lege + articol sau „decizie internă — motiv”). Pentru facturi: „5 ani de la 1 iulie a anului următor exercițiului (art. 25 Legea 82/1991), cu excepțiile legale”. Pentru situații financiare: 10 ani.
- **Decizia necesară.** **Avocat** + **Contabil** (validare tabel) · **KIMI CTO** (implementare ștergere) · **Owner** (aprobarea termenelor interne).

### 3.11 Drepturile persoanelor vizate (art. 12–22 GDPR)

- **Situația actuală.** Politica GDPR listează drepturile cu articolele corecte (15–18, 20–22, 7). Ambele politici: răspuns „în 30 de zile” (G-10); DPO răspunde „în 5 zile lucrătoare”. Canale: e-mail, „setările de confidențialitate din panoul contului”, „portalul de suport” (P-17).
- **Cerința legală și sursa.** GDPR **art. 12 alin. (3)**: informații „fără întârzieri nejustificate și în orice caz în cel mult **o lună**”, prelungibil cu **două luni** (cu informarea persoanei în prima lună). Art. 12 alin. (6) (verificarea identității), art. 19 (notificarea destinatarilor), art. 21 alin. (4) (dreptul de opoziție adus explicit la cunoștință).
- **Riscul.** „30 de zile” ≠ „o lună”; nu se menționează prelungirea. Canale care pot să nu existe (panoul contului, portal de suport).
- **Propunere.** „În cel mult o lună de la primire; termenul poate fi prelungit cu două luni…”. Păstrarea doar a canalelor reale. Eliminarea angajamentului „5 zile lucrătoare” dacă nu este susținut operațional.
- **Decizia necesară.** **Avocat** (text) · **KIMI CTO** (canale existente) · **DPO** (procedură internă).

### 3.12 Datele comercianților și ale cumpărătorilor

- **Situația actuală.** Documentele descriu date de cont, plată, conversații din widget, date tehnice. Nu descriu datele specifice serviciilor actuale: catalogul și feedurile magazinului, accesul la conturile Google Merchant / Ads, datele de comenzi din marketplace-uri, datele din facturare (SmartBill, FGO), datele de vânzări folosite pentru calculul comisionului de 5%, datele de pe `shop.catyai.io` (vizitatori, clicuri de afiliere), datele din instrumentul gratuit de audit (URL, eventual e-mail), lead-urile din formularul de pe catyai.io.
- **Cerința legală și sursa.** GDPR art. 13 (date colectate direct) și **art. 14** (date obținute de la terți — de ex. datele cumpărătorilor primite de la marketplace-uri); art. 5 alin. (1) lit. c) (minimizare).
- **Riscul.** Politicile nu reflectă activitatea reală — informare incompletă; posibilă prelucrare a datelor cumpărătorilor (persoane fizice) fără descriere și fără DPA.
- **Propunere.** Secțiuni separate: (a) date despre comercianți (persoanele de contact ale clienților B2B); (b) date ale cumpărătorilor finali prelucrate în numele comercianților (CatyAI ca împuternicit — DPA); (c) vizitatorii catyai.io și shop.catyai.io (CatyAI ca operator). Verificare: este nevoie de date personale ale cumpărătorilor pentru comisionul de 5% sau sunt suficiente date agregate/pseudonimizate?
- **Decizia necesară.** **KIMI CTO** (fluxuri reale) · **Avocat** · **DPO** · **Owner** (minimizare în modelul de comision).

### 3.13 Widgetul de chat

- **Situația actuală.** Secțiuni întregi descriu widgetul (P-05, G-04, T-05): date de conversații, lead-uri, local storage, CatyAI ca împuternicit, limite de „conversații” la abonament, „widgeturile vor înceta să funcționeze” la încetare. Widgetul este descris în contextul de business ca **istoric**.
- **Cerința legală și sursa.** GDPR art. 5 alin. (1) lit. a) (transparență) și art. 13 — informarea trebuie să corespundă prelucrărilor reale.
- **Riscul.** Fie se descriu prelucrări care nu mai au loc (informare inexactă), fie widgetul încă rulează la unii clienți și atunci prelucrarea trebuie acoperită corect (DPA, retenție, furnizori AI).
- **Propunere.** KIMI confirmă: există widgeturi active? la câți clienți? ce date se stochează și unde? Dacă **nu**: eliminarea secțiunilor + o mențiune istorică privind ștergerea datelor vechi. Dacă **da**: secțiune distinctă „Serviciul de chat (pentru clienții care îl folosesc)”.
- **Decizia necesară.** **KIMI CTO** (fapt) → **Owner** (păstrare / retragere serviciu) → **Avocat** (text).

### 3.14 Serviciile AI externe (inclusiv Regulamentul (UE) 2024/1689)

- **Situația actuală.** „Furnizori de AI” nenumiți (P-08), „prelucrare AI — SUA (SCC + DPA)” (G-08), angajamentul „nu folosim datele pentru antrenarea modelelor AI generale”, secțiune despre decizii automatizate (art. 22). Termenii 9.3 descriu limitările AI.
- **Cerința legală și sursa.**
  - GDPR art. 13 alin. (1) lit. e)–f) (destinatari, transferuri); art. 22 (decizii automatizate); art. 28 (furnizorii AI ca subprocesatori).
  - Regulamentul (UE) 2024/1689 (AI Act) — [eur-lex.europa.eu CELEX:32024R1689](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32024R1689). **Doar acolo unde se aplică:** art. 50 (obligații de transparență pentru sistemele care interacționează direct cu persoane fizice — relevant pentru un chat AI, dacă mai e activ — și pentru anumite conținuturi generate); art. 4 (alfabetizarea în domeniul AI). Datele de aplicare (art. 113) și eventualele amânări propuse ulterior — **de verificat de avocat**. Generarea de descrieri de produs / curățarea catalogului cu AI nu pare, la prima vedere, să intre în categoriile cu risc ridicat (anexa III) — **de verificat de avocat**.
- **Riscul.** Promisiunea „nu antrenăm modele” trebuie să fie adevărată și pentru furnizorii folosiți (setări API / contracte). Nenumirea furnizorilor poate fi insuficientă dacă datele personale ajung la ei.
- **Propunere.** KIMI furnizează lista furnizorilor AI (nume, ce date primesc, setarea de retenție/antrenare, regiune). Secțiune scurtă „Cum folosim AI” orientată pe serviciile reale (optimizare feed, texte de produs, GEO), cu limitele răspunderii pentru conținutul generat (vezi 3.17).
- **Decizia necesară.** **KIMI CTO** · **Avocat** · **DPO**.

### 3.15 Accesul la Google Ads și la marketplace-uri

- **Situația actuală.** Termenii nu reglementează accesul delegat la conturile clientului (Google Merchant Center / CSS, Google Ads, eMAG, Trendyol, SmartBill, FGO), credențialele / cheile API, responsabilitatea pentru bugetul de publicitate sau respectarea termenilor platformelor. Secțiunea 7 „Servicii ale terților” vorbește generic despre „integrări CRM” și „furnizori de modele lingvistice”.
- **Cerința legală și sursa.** Cod civil art. 1.270 (forța obligatorie a contractului) și art. 1.203 (clauze neuzuale — limitarea răspunderii trebuie acceptată expres); GDPR art. 32 (securitatea credențialelor care dau acces la date personale). Termenii platformelor terțe (Google Ads, Merchant Center / programul CSS, eMAG, Trendyol) — **de verificat de avocat** ce obligații transferă asupra agenției / partenerului tehnic.
- **Riscul.** Fără clauze clare: dispute privind cheltuielile de publicitate, suspendări de cont (Merchant Center, marketplace) imputate furnizorului, acces menținut după încetare, scurgeri de credențiale.
- **Propunere.** Secțiune nouă „Acces delegat și conturi ale clientului”: (a) clientul rămâne titularul conturilor și plătitorul bugetului de publicitate; (b) CatyAI acționează pe baza accesului acordat, în limita mandatului; (c) clientul răspunde pentru conformitatea produselor și a datelor din catalog cu politicile platformelor; (d) CatyAI nu garantează aprobarea produselor / rezultatele campaniilor; (e) păstrarea criptată a credențialelor, acces minim necesar; (f) **revocarea accesului și ștergerea credențialelor la încetare** (termen concret); (g) regimul comisionului de 5% (bază de calcul, sursa datelor, perioada de atribuire, contestare).
- **Decizia necesară.** **Owner** (politica comercială: buget, comision, garanții) · **KIMI CTO** (cum sunt stocate credențialele; procedura de revocare) · **Avocat** (formulare).

### 3.16 Proprietatea intelectuală (inclusiv afirmația AGPL-3.0)

- **Situația actuală.** Termeni 1.4: „Software-ul CatyAI este disponibil în baza unui model de licențiere dublă: ediția comunitară sub **AGPL-3.0** + Licență Enterprise” (T-07). În paralel, 6.1–6.3 afirmă proprietate exclusivă și interzic lucrările derivate, iar 4.2 interzice ingineria inversă.
- **Cerința legală și sursa.** Legea nr. 8/1996 privind dreptul de autor și drepturile conexe (articolele aplicabile programelor pentru calculator — **de verificat de avocat**); textul licenței GNU AGPL v3 (gnu.org — sursă neoficială în sensul cerut, nu a fost verificată aici).
- **Riscul.** Dacă nu există o ediție publicată sub AGPL, clauza este falsă și poate induce în eroare. Dacă există, clauzele 4.2 și 6.3 intră în contradicție cu drepturile conferite de AGPL pentru acea ediție. Clauzele de licență asupra conținutului clientului (5.2: „licență mondială […] de a utiliza, reproduce, **modifica**”) și asupra feedbackului (6.4: „perpetuă, irevocabilă”) trebuie verificate în raport cu serviciile reale (catalogul clientului, imaginile produselor).
- **Propunere.** KIMI confirmă dacă există cod public sub AGPL. Dacă nu → eliminarea integrală a 1.4. Clarificare: cine deține drepturile asupra feedurilor, textelor de produs și materialelor generate pentru client (recomandare: clientul, după plată), și licența CatyAI limitată la executarea contractului.
- **Decizia necesară.** **KIMI CTO** (fapt AGPL) · **Owner** (politica privind livrabilele) · **Avocat**.

### 3.17 Limitarea răspunderii (Cod civil art. 1.355; Legea 193/2000 doar pentru consumatori)

- **Situația actuală.** Exonerări „ca atare”, garanții implicite de „vandabilitate” (concepte common law), excluderea prejudiciilor indirecte, plafon = taxele plătite în ultimele 12 luni sau 100 EUR; despăgubire („indemnify, defend and hold harmless”) (T-12, T-13, T-14). SLA 99,9% „depunem eforturi” (T-06). Text cu majuscule.
- **Cerința legală și sursa.**
  - Cod civil **art. 1.355 alin. (1)**: nu se poate exclude sau limita răspunderea pentru prejudiciul material cauzat cu **intenție sau din culpă gravă**; alin. (2)–(3) — alte limite. **Art. 1.356** (anunțuri privitoare la răspundere). **Art. 1.203** — clauza standard de limitare a răspunderii produce efecte doar dacă este acceptată expres, în scris.
  - Legea 193/2000, art. 4 și anexa — **numai dacă există consumatori**.
- **Riscul.** Clauzele traduse din common law pot fi interpretate restrictiv sau declarate fără efect; lipsa excepției pentru dol / culpă gravă poate compromite întreaga clauză (de evaluat de avocat). Plafonul de 100 EUR poate fi disproporționat față de valoarea contractelor (setup + abonament + comision).
- **Propunere.** Rescriere în concepte de drept român: excluderea beneficiului nerealizat și a prejudiciilor indirecte în limitele art. 1.355; plafon legat de sumele plătite în ultimele 12 luni; excepții explicite (intenție, culpă gravă, încălcarea confidențialității, a obligațiilor privind datele — de decis); „despăgubire” reformulată ca obligație de garanție / dezdăunare a clientului pentru pretențiile terților cauzate de conținutul sau conturile sale. Majusculele pot fi înlocuite cu text normal, dar evidențiat (formă de atenționare).
- **Decizia necesară.** **Owner** (nivelul plafonului, SLA asumat) · **Avocat**.

### 3.18 Încetarea contractului (Cod civil art. 1.276; reînnoire automată)

- **Situația actuală.** Termeni 12.1: anulare oricând din dashboard, efect la sfârșitul perioadei de facturare; 12.2: încetare de către CatyAI cu 30 de zile notificare „pentru orice motiv sau fără motiv” (T-15); 12.3: date păstrate 30 de zile pentru export. Modelul comercial real: contract de 6 luni, reînnoire automată, preaviz de 30 de zile — **nu apare** în Termeni.
- **Cerința legală și sursa.**
  - Cod civil **art. 1.276**: denunțarea unilaterală, dacă este recunoscută prin contract; în contractele cu executare succesivă — cu termen rezonabil de preaviz, fără efect asupra prestațiilor executate sau în curs; se aplică în lipsă de convenție contrară. **Art. 1.277**: contractul pe durată nedeterminată poate fi denunțat de oricare parte cu preaviz rezonabil; clauza contrară este nescrisă.
  - **Art. 1.203**: reînnoirea tacită și dreptul de a denunța unilateral, stipulate în clauze standard în favoarea celui care le propune, cer acceptare expresă, în scris.
  - Pentru consumatori (dacă există): regimul clauzelor abuzive — Legea 193/2000.
- **Riscul.** Contradicție între „anulare oricând” (Termeni) și „6 luni + reînnoire” (oferta comercială) — clientul poate invoca varianta favorabilă. Asimetrie: CatyAI poate denunța cu 30 de zile „fără motiv”, clientul e legat 6 luni. Modificarea entității (FZE → S.R.L.) este, potrivit chiar art. 15.7 din Termeni, o modificare semnificativă care cere notificare cu 30 de zile (T-20).
- **Propunere.** Clauze explicite: durată inițială 6 luni; reînnoire automată pe perioade de [X] luni dacă niciuna dintre părți nu notifică cu 30 de zile înainte; cazuri de reziliere pentru neexecutare (neplată, încălcarea politicii de utilizare); efectele încetării: revocarea accesului delegat, export, ștergere (vezi 3.19), comisionul pentru vânzările atribuite până la data încetării. Acceptare expresă a acestor clauze (art. 1.203).
- **Decizia necesară.** **Owner** (termeni comerciali, simetrie) · **Avocat** (formulare + procedura de notificare a clienților existenți).

### 3.19 Exportul și ștergerea datelor (art. 17, 20, 28 alin. (3) lit. g) GDPR)

- **Situația actuală.** Termeni 12.3: datele păstrate 30 de zile după încetare pentru export, apoi „pot fi șterse”; 5.4: clientul răspunde de propriile copii; „nu răspundem pentru pierderea conținutului”. Politici: dreptul la ștergere și portabilitate; cont + 30 de zile.
- **Cerința legală și sursa.** GDPR art. 17 (ștergere), art. 20 (portabilitate — doar pentru date prelucrate pe bază de consimțământ sau contract și prin mijloace automate), **art. 28 alin. (3) lit. g)** (la finalul serviciilor, împuternicitul șterge sau returnează toate datele, la alegerea operatorului, și șterge copiile existente, cu excepția obligațiilor legale de stocare).
- **Riscul.** „Pot fi șterse” ≠ obligație de ștergere; alegerea „ștergere sau returnare” aparține operatorului (clientului), nu CatyAI. Copiile de siguranță nu au termen de expirare declarat. Excluderea totală a răspunderii pentru pierderea datelor clientului intră sub art. 1.355 Cod civil.
- **Propunere.** Procedură: la încetare, clientul alege export (format, termen) sau ștergere; CatyAI șterge în [X] zile, inclusiv din backup-uri în maximum [Y] zile; confirmare scrisă; excepție doar pentru documentele contabile (vezi 3.10). KIMI confirmă ce poate fi exportat (feeduri, mapări, rapoarte) și cum se șterg backup-urile.
- **Decizia necesară.** **KIMI CTO** (capabilitate tehnică) · **Avocat** · **DPO**.

### 3.20 Arbitrajul și renunțarea la acțiuni colective (Directiva (UE) 2020/1828)

- **Situația actuală.** Termeni 13.2: „arbitraj obligatoriu” fără instituție, sediu, reguli; excepție pentru cererile cu valoare redusă; notă că nu se aplică consumatorilor din UE. 13.3: renunțarea la acțiuni colective „în măsura permisă de lege” (T-16, T-17). Introducerea Termenilor anunță „o clauză de arbitraj obligatoriu”.
- **Cerința legală și sursa.**
  - Clauza compromisorie în clauze standard: acceptare expresă, în scris — Cod civil art. 1.203. Cerințele de valabilitate ale convenției arbitrale (Codul de procedură civilă, Cartea a IV-a) — **articolele exacte de verificat de avocat**.
  - Directiva (UE) 2020/1828 privind acțiunile în reprezentare pentru protecția intereselor colective ale consumatorilor — [eur-lex.europa.eu CELEX:32020L1828](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32020L1828); transpusă în România prin **Legea nr. 414/2023** — [legislatie.just.ro/Public/DetaliiDocument/277571](https://legislatie.just.ro/Public/DetaliiDocument/277571) (identificată pe portal la 8.12.2026; conținutul articolelor — de verificat de avocat). Directiva privește **consumatorii**; într-un contract strict B2B relevanța ei este limitată.
- **Riscul.** O clauză compromisorie incompletă poate fi ineficace și generează dispute asupra competenței. Renunțarea la acțiuni colective, preluată din practica SUA, nu are echivalent util într-un contract B2B românesc și e fără efect față de consumatori.
- **Propunere.** Fie eliminarea arbitrajului (instanțele din București — vezi 3.2), fie arbitraj instituțional complet ales de Owner cu avocatul. Eliminarea secțiunii 13.3. Păstrarea etapei de negociere amiabilă (13.1), cu termen rezonabil.
- **Decizia necesară.** **Owner** · **Avocat**.

### 3.21 Responsabilul cu protecția datelor (DPO) (art. 37 GDPR)

- **Situația actuală.** Politica GDPR: „Am desemnat un responsabil cu protecția datelor (DPO)”, contact `dpo@payai-x.com`, răspuns în 5 zile lucrătoare; nu există nume și nu se știe dacă a fost comunicat la ANSPDCP (P-10, G-12).
- **Cerința legală și sursa.** GDPR **art. 37 alin. (1)** (desemnare obligatorie: autorități publice; activități principale care constau în monitorizarea periodică și sistematică pe scară largă; categorii speciale pe scară largă), **art. 37 alin. (7)** (publicarea datelor de contact și comunicarea către autoritatea de supraveghere), art. 38–39. Legea 190/2018 **art. 10** (trimite la art. 37–39 GDPR).
- **Riscul.** Afirmația „am desemnat un DPO” fără desemnare reală = informare falsă; dacă se desemnează, se aplică obligațiile de independență și resurse (art. 38). Obligativitatea pentru CatyAI (monitorizare pe scară largă prin tracking/analiză?) — **de evaluat de avocat**.
- **Propunere.** Evaluare documentată „DPO obligatoriu: da/nu”. Dacă nu: „persoană de contact pentru protecția datelor” + `privacy@payai-x.com`. Dacă da: desemnare formală, notificare ANSPDCP, publicarea datelor de contact.
- **Decizia necesară.** **Owner** · **Avocat** · **DPO** (dacă se desemnează).

### 3.22 Vârsta consimțământului (Legea 190/2018)

- **Situația actuală.** Politica de confidențialitate: secțiune „COPPA”, „nu sunt destinate copiilor sub 13 ani (sau sub 16 ani în SEE)”; observația P-15 afirmă că „în România vârsta consimțământului digital este 16 ani (Legea nr. 190/2018)”. Termeni 2.1: minimum 18 ani pentru cont.
- **Cerința legală și sursa.** GDPR **art. 8 alin. (1)**: pragul de 16 ani pentru serviciile societății informaționale oferite direct copiilor, pe bază de consimțământ; statele membre pot coborî pragul până la 13 ani. **Legea 190/2018** — conform art. 1, legea pune în aplicare art. 6 alin. (2), 9 alin. (4), 37–39, 42, 43, 83 alin. (7), 85, 87–89 GDPR; **art. 8 nu figurează** printre ele, iar textul consultat la 8.12.2026 nu conține un prag de vârstă. Prin urmare, pentru România se aplică, aparent, pragul implicit de **16 ani din art. 8 GDPR**, nu o regulă din Legea 190/2018 — **de confirmat de avocat** (posibile alte acte naționale).
- **Riscul.** Atribuire greșită a sursei; secțiunea COPPA (lege din SUA) este irelevantă pentru un serviciu B2B românesc.
- **Propunere.** Înlocuirea secțiunii COPPA cu o mențiune scurtă: serviciile se adresează profesioniștilor; nu colectăm intenționat date ale minorilor; pentru `shop.catyai.io` (public larg) — formulare separată, dacă e cazul. Eliminarea referinței la Legea 190/2018 pentru vârstă.
- **Decizia necesară.** **Avocat** · **Owner** (publicul `shop.catyai.io`).

### 3.23 Relevanța secțiunii CCPA

- **Situația actuală.** Politica de confidențialitate conține „Rezidenții din California (CCPA/CPRA)” (P-16).
- **Cerința legală și sursa.** CCPA/CPRA se aplică întreprinderilor care fac afaceri în California și depășesc anumite praguri — legislație străină, nu a fost verificată pe surse oficiale în acest document (**de verificat de avocat** doar dacă există clienți sau trafic relevant din California).
- **Riscul.** Mic juridic, dar semnalează un document-șablon neadaptat; poate crea așteptări (drepturi promise).
- **Propunere.** Eliminare, dacă Owner confirmă că serviciile nu vizează piața din California.
- **Decizia necesară.** **Owner** (confirmare piață) · **Avocat** (validare).

### 3.24 Eliminarea mențiunii „model / template”

- **Situația actuală.** Toate cele trei documente conțin o mențiune finală de tipul „acest document este un model cu scop informativ; consultați un avocat” (P-18, T-21, G-13).
- **Cerința legală și sursa.** Nu există o normă specifică; problema este de fond: un document publicat de operator / furnizor trebuie să fie un angajament, nu un model (GDPR art. 12 — informare transparentă; Cod civil art. 1.270 — forța obligatorie a contractului).
- **Riscul.** Mențiunea subminează caracterul obligatoriu al Termenilor și credibilitatea politicilor; arată că documentele nu au fost adaptate.
- **Propunere.** Eliminare în aceeași versiune în care avocatul aprobă textele; până atunci, banda „în curs de revizuire juridică” rămâne (secțiunea 1).
- **Decizia necesară.** **Avocat** (la aprobare) · **Owner**.

### 3.25 Afirmațiile de securitate și conformitate

- **Situația actuală.** „Infrastructură conformă GDPR și SOC 2 Type II”, TLS 1.3, AES-256, MFA, audit logging, HSM, teste de penetrare, sisteme de detectare a intruziunilor, instruire periodică, DPIA (P-13, G-12). Termeni 9.1: „menținem măsuri de securitate adecvate”.
- **Cerința legală și sursa.** GDPR art. 5 alin. (1) lit. a) și f), art. 32; în relația B2B — Cod civil art. 1.270 (afirmațiile pot deveni obligații contractuale). Practici comerciale înșelătoare — regimul legal aplicabil **de verificat de avocat**.
- **Riscul.** Afirmații nedemonstrabile (în special „SOC 2 Type II”, care presupune un raport de audit) pot fi considerate înșelătoare și pot crea răspundere contractuală.
- **Propunere.** KIMI confirmă fiecare măsură cu dovadă; textul public păstrează doar măsurile reale, formulate prudent; certificările numai cu raport existent.
- **Decizia necesară.** **KIMI CTO** · **Owner** · **Avocat**.

### 3.26 Prețuri, facturare, TVA și rambursări

- **Situația actuală.** Termeni secțiunea 3: perioadă de probă, plată în avans lunar/anual în EUR, preaviz de 30 de zile la modificarea prețului, limite de „conversații”, rambursări în 14 zile „de la caz la caz”, „TVA, GST sau taxa pe vânzări” (T-08, T-09, T-10). Oferta reală: setup + abonament lunar + 5% comision; contract 6 luni; prețuri fără TVA.
- **Cerința legală și sursa.** Legea 365/2002 art. 5 alin. (1) lit. h) (tarife cu precizarea TVA); Codul fiscal (Legea nr. 227/2015) — regimul TVA, inclusiv taxarea inversă pentru prestări B2B intra-UE (**articolele exacte de verificat de avocat / contabil**); OUG 34/2014 — drept de retragere (numai consumatori).
- **Riscul.** Termeni contrari ofertei comerciale; mențiunea GST irelevantă.
- **Propunere.** Rescriere completă a secțiunii 3 după modelul comercial actual sau trimitere la oferta / contractul semnat, care prevalează; TVA conform Codului fiscal; eliminarea perioadei de probă și a „conversațiilor”, dacă nu mai există.
- **Decizia necesară.** **Owner** · **Contabil** · **Avocat**.

### 3.27 Aspecte redacționale (date, structură, terminologie)

- **Situația actuală.** Data „Ultima actualizare” nu mai apare, deși textele trimit la ea (P-06, G-15, T-20); cuprinsuri transformate în secțiuni (P-19, T-24, G-14); linkuri interne adăugate (P-20, T-22); uniformizarea mărcii și a domeniului (P-03, T-02, T-03, G-02); terminologia GDPR aliniată la versiunea oficială în română (G-16); e-mail `enterprise@` (G-09).
- **Propunere.** Câmp unic „În vigoare din / Ultima actualizare” pentru fiecare document; istoric al versiunilor; data intrării în vigoare a versiunilor PAYAI-X S.R.L. stabilită după notificarea clienților (vezi 3.18). Restul observațiilor redacționale nu necesită decizie de fond — doar confirmarea avocatului la lectura finală.
- **Decizia necesară.** **Avocat** (lectură finală) · **Owner** (data intrării în vigoare).

---

## Anexa A — cele 60 de observații din `REVIEW_NOTES`

Legendă: ID = P (Politica de confidențialitate, `privacy.content.js`), T (Termeni, `terms.content.js`), G (Politica GDPR, `gdpr.content.js`); numerotarea urmează ordinea din fiecare array `REVIEW_NOTES`. „Temă” trimite la secțiunile 2 și 3 ale acestui document.

| ID | Document | Secțiunea din document | Rezumatul observației | Temă | Acțiune propusă | Decide |
|---|---|---|---|---|---|---|
| P-01 | Confidențialitate | Introducere, Contact | „PayAi-X FZE” (Dubai) înlocuit cu PAYAI-X S.R.L.; de verificat că S.R.L. este operatorul pentru CatyAI | 2, 3.7 | Confirmare scrisă a operatorului; regimul clienților FZE | Owner + Avocat |
| P-02 | Confidențialitate | Contact | Adresa din Dubai înlocuită cu sediul din București; CUI și Nr. Reg. Com. adăugate | 2 | Adăugare telefon și capital social; sursă unică `company.js` | Owner |
| P-03 | Confidențialitate | Introducere | „caty.ai” → catyai.io; „Caty.AI” → „CatyAI” | 3.27 | Doar confirmare la lectura finală | Avocat |
| P-04 | Confidențialitate | Introducere, „Cum folosim informațiile” | Descrierea „widget chatbot AI” înlocuită cu formularea neutră „servicii de distribuție și performanță…” | 3.12 | Descriere concretă a serviciilor reale și a datelor aferente | Owner + Avocat |
| P-05 | Confidențialitate | Secțiunile 1, 2, 3, 4, 6, 8 (widget) | Secțiunile despre widgetul de chat păstrate integral; de verificat dacă prelucrările mai au loc | 3.13 | Confirmare tehnică; eliminare sau secțiune separată | KIMI CTO → Owner |
| P-06 | Confidențialitate | Antet, „Modificări ale acestei politici” | „Ultima actualizare” nu mai apare, dar este invocată în text | 3.27 | Câmp „Ultima actualizare” + istoric versiuni | Avocat |
| P-07 | Confidențialitate | „Furnizori de servicii” | AWS, Google Cloud, Stripe păstrați ca în sursă; de verificat lista subprocesatorilor | 3.8 | Inventar subprocesatori; pagină dedicată | KIMI CTO |
| P-08 | Confidențialitate | „Furnizori de servicii AI” | Furnizorii AI nenumiți; suficiența formulării generale | 3.14 | Listă furnizori AI + date transmise + setări de antrenare | KIMI CTO + Avocat |
| P-09 | Confidențialitate | „Transferuri internaționale” | SCC și centre UE „la cerere” păstrate; de verificat transferurile reale (art. 44–49) | 3.9 | Tabel transferuri pe destinatar și mecanism | KIMI CTO + Avocat |
| P-10 | Confidențialitate | Contact (DPO) | DPO doar ca e-mail; desemnat și notificat ANSPDCP? | 3.21 | Evaluare art. 37; DPO sau „persoană de contact” | Owner + Avocat |
| P-11 | Confidențialitate | „Drepturile tale” | Autoritatea de supraveghere (ANSPDCP) nu este numită | 3.4 | Adăugare ANSPDCP și dreptul de plângere (art. 77) | Avocat |
| P-12 | Confidențialitate | Întreg documentul | Temeiurile juridice (art. 6) lipsesc | 3.6 | Tabel scop–date–temei–retenție; eliminarea consimțământului „prin utilizare” | Avocat + DPO |
| P-13 | Confidențialitate | „Securitatea datelor” | Afirmații SOC 2 Type II, TLS 1.3, AES-256, MFA — de verificat că sunt reale | 3.25 | Dovadă pentru fiecare măsură; eliminarea celor nedemonstrabile | KIMI CTO + Owner |
| P-14 | Confidențialitate | „Păstrarea datelor” | Termenele păstrate; „7 ani (cerință legală)” pentru facturare de verificat față de Legea 82/1991 | 3.10 | Înlocuire: 5 ani (art. 25 L82) / 10 ani situații financiare; justificare termene interne | Avocat + Contabil |
| P-15 | Confidențialitate | „Confidențialitatea copiilor (COPPA)” | Praguri 13/16 ani; nota atribuie pragul de 16 ani Legii 190/2018 | 3.22 | Eliminare COPPA; prag conform art. 8 GDPR; corectarea sursei | Avocat |
| P-16 | Confidențialitate | „Rezidenții din California” | Secțiunea CCPA/CPRA — relevanță pentru publicul țintă | 3.23 | Eliminare dacă nu se vizează California | Owner |
| P-17 | Confidențialitate | „Cum îți poți exercita drepturile” | „Setările de confidențialitate din cont” și „portalul de suport” — există? | 3.11 | Păstrarea doar a canalelor reale | KIMI CTO |
| P-18 | Confidențialitate | Contact (notă finală) | Mențiunea „model cu scop informativ” nu este potrivită pentru o politică publicată | 3.24 | Eliminare la aprobarea avocatului | Avocat |
| P-19 | Confidențialitate | Structură | Cuprinsul cu 12 puncte transformat în 12 secțiuni fără numerotare | 3.27 | Fără acțiune de fond; lectură finală | Avocat |
| P-20 | Confidențialitate | Secțiunile 2 și 3 | „Termenii serviciului” transformat în link către /terms | 3.27 | Fără acțiune de fond | Avocat |
| T-01 | Termeni | Întreg documentul | „PayAi-X FZE” înlocuit cu PAYAI-X S.R.L.; adresa din Dubai eliminată | 2, 3.18 | Confirmare parte contractantă; notificarea / transferul clienților FZE | Owner + Avocat |
| T-02 | Termeni | 5.2, 6.1, 10.1, 10.2, 11, 15.1 | „Caty.AI” → „CatyAI” | 3.27 | Doar confirmare | Avocat |
| T-03 | Termeni | Introducere, Date de contact | „caty.ai” → catyai.io | 3.27 | Doar confirmare | Avocat |
| T-04 | Termeni | Introducere, 1.1 | Lista funcțiilor de chatbot înlocuită cu formularea neutră; de confirmat obiectul contractului | 3.3, 3.12 | Descrierea serviciilor reale ca obiect al contractului | Owner + Avocat |
| T-05 | Termeni | 3.3, 3.4, 5.1, 5.3, 7, 12.3 | Rămășițe „chatbot widget” (conversații, date de antrenare, CRM) | 3.13, 3.26 | Eliminare sau adaptare după confirmarea serviciilor | KIMI CTO → Owner |
| T-06 | Termeni | 1.2 | Disponibilitate 99,9% — realistă / asumată? | 3.17 | Decizie SLA (asumat, „efort rezonabil” sau eliminat) | Owner |
| T-07 | Termeni | 1.4 | Licențiere dublă AGPL-3.0 / Enterprise — mai este reală? | 3.16 | Confirmare existență cod AGPL; altfel eliminare | KIMI CTO + Owner |
| T-08 | Termeni | 3 (Abonament și facturare) | Probă gratuită, plată lunar/anual, EUR, rambursări — pot să nu corespundă modelului actual | 3.26, 3.3 | Rescriere după setup + abonament + 5% comision, 6 luni, fără TVA | Owner + Avocat |
| T-09 | Termeni | 3.4, 12.1 | „În general nerambursabile” vs dreptul de retragere de 14 zile al consumatorilor | 3.3 | Declarație B2B exclusiv sau regim B2C complet | Owner + Avocat |
| T-10 | Termeni | 3.5 | „GST sau taxa pe vânzări” — pentru o societate românească relevant e TVA | 3.26 | Formulare TVA conform Codului fiscal | Contabil + Avocat |
| T-11 | Termeni | 5.3 | Roluri GDPR și trimitere la DPA; există un DPA încheiat de PAYAI-X S.R.L.? | 3.7 | Model DPA art. 28 anexat contractului | Avocat + Owner |
| T-12 | Termeni | 9.2, 10.1, 10.2 | Exonerări common law; art. 1355 Cod civil; Legea 193/2000 pentru consumatori | 3.17 | Rescriere în concepte de drept român, cu excepțiile legale | Avocat + Owner |
| T-13 | Termeni | 10.1, 10.2 | Textul cu majuscule păstrat pentru echivalență; poate fi trecut în litere obișnuite | 3.17, 3.27 | Decizie de formă după rescriere | Avocat |
| T-14 | Termeni | 11 (Despăgubire) | „Indemnify, defend and hold harmless” — concept common law | 3.17 | Reformulare ca obligație de dezdăunare / garanție | Avocat |
| T-15 | Termeni | 12.2 | Încetare de către CatyAI cu 30 de zile „fără motiv” vs art. 1276 Cod civil și protecția consumatorilor | 3.18 | Clauze de încetare simetrice, acceptate expres (art. 1203) | Owner + Avocat |
| T-16 | Termeni | 13.2 | Arbitraj fără instituție, sediu, reguli; abuziv față de consumatori; small claims → art. 1025 CPC | 3.20, 3.2 | Eliminare sau arbitraj instituțional complet | Owner + Avocat |
| T-17 | Termeni | 13.3 | Renunțarea la acțiuni colective vs Directiva (UE) 2020/1828 | 3.20 | Eliminare | Avocat |
| T-18 | Termeni | 14 (Legea aplicabilă) | Legea EAU păstrată; probabil trebuie legea română și instanțele din București | 3.1 | Legea română, cu acceptare expresă | Owner + Avocat |
| T-19 | Termeni | 14 | Nu există clauză explicită de jurisdicție (Dubai/EAU) | 3.2 | Clauză atributivă de competență, validată juridic | Avocat |
| T-20 | Termeni | Antet, 15.7 | Schimbarea entității = modificare semnificativă; notificare cu 30 de zile; actualizarea datei | 3.18, 3.27 | Plan de notificare a clienților; data intrării în vigoare | Owner + Avocat |
| T-21 | Termeni | Date de contact (exonerare finală) | Mențiunea „model cu scop informativ” subminează caracterul obligatoriu | 3.24 | Eliminare la aprobare | Avocat |
| T-22 | Termeni | 15.1 | Link intern către /privacy adăugat | 3.27 | Fără acțiune de fond | Avocat |
| T-23 | Termeni | Date de contact | Linia cu CUI, Nr. Reg. Com., sediu adăugată (nu exista în sursă) | 2 | Completare cu capital social și telefon | Owner |
| T-24 | Termeni | Structură | Cuprinsul nu e redat separat; numerotarea subsecțiunilor păstrată | 3.27 | Fără acțiune de fond | Avocat |
| G-01 | GDPR | Operator, DPO, Contact | Operatorul schimbat din „PayAi-X FZE” (licența L-3702) în PAYAI-X S.R.L. | 2, 3.7 | Confirmare operator; matrice de roluri pe servicii | Owner + Avocat |
| G-02 | GDPR | Întreg documentul | „caty.ai” → catyai.io; „Caty.AI” → „CatyAI” | 3.27 | Doar confirmare | Avocat |
| G-03 | GDPR | Temeiul juridic (art. 6 alin. (1) lit. b)), „Furnizarea serviciilor” | Descrierea „widget chatbot AI” înlocuită cu formularea neutră | 3.6 | Temeiuri legate de fiecare serviciu real | Avocat + DPO |
| G-04 | GDPR | Operator/împuternicit, „Antrenarea AI”, cookie-uri widget, date din conversații | Mențiunile despre widget păstrate unde descriu o prelucrare | 3.13 | Confirmare tehnică; eliminare sau secțiune separată | KIMI CTO → Owner |
| G-05 | GDPR | Autoritatea de supraveghere | Dubai World Trade Centre Authority nu este autoritate GDPR; ar trebui ANSPDCP | 3.4 | **Prioritar:** înlocuire cu ANSPDCP | Avocat |
| G-06 | GDPR | — (lipsă) | Reprezentant în UE (art. 27) nu este necesar pentru un operator stabilit în UE | 3.4 | Confirmare; fără secțiune | Avocat |
| G-07 | GDPR | Transferuri internaționale | Mecanisme (adecvare, SCC, BCR, TIA) și găzduire exclusiv UE de reverificat | 3.9 | Tabel transferuri; eliminare BCR dacă nu există | KIMI CTO + Avocat |
| G-08 | GDPR | Persoane împuternicite secundare | Doar categorii și locații din sursă | 3.8 | Inventar real (nu listă inventată) | KIMI CTO |
| G-09 | GDPR | Transferuri („Stocarea datelor în UE”) | `enterprise@payai-x.com` există în sursă, nu și în `company.js` | 2, 3.27 | Decizie: păstrare (în `company.js`) sau eliminare | Owner |
| G-10 | GDPR | Drepturile persoanei vizate | „30 de zile” vs „o lună” (art. 12 alin. (3)) | 3.11 | „O lună, prelungibil cu două luni” | Avocat |
| G-11 | GDPR | Perioadele de stocare | 7 ani din sursă; nota susține „10 ani” pentru documente justificative | 3.10 | Corectare: 5 ani (art. 25 L82, după Legea 36/2023); 10 ani doar situații financiare | Avocat + Contabil |
| G-12 | GDPR | Măsuri de securitate, DPO | IDS, HSM, teste de penetrare, DPO — de confirmat pentru PAYAI-X S.R.L. | 3.25, 3.21 | Dovezi; eliminarea afirmațiilor nereale | KIMI CTO + Owner |
| G-13 | GDPR | Mențiune (Disclaimer) | „Model cu caracter informativ” nepotrivit pentru o politică publicată | 3.24 | Eliminare la aprobare | Avocat |
| G-14 | GDPR | Structură | „Contact” și „Mențiune” incluse ca secțiunile 15 și 16; cuprinsul nu e redat | 3.27 | Fără acțiune de fond | Avocat |
| G-15 | GDPR | Antet, „Actualizarea politicii” | Effective / Last Updated 1.1.2025; „Ultima actualizare” invocată dar neafișată | 3.27 | Câmp „Ultima actualizare” | Avocat |
| G-16 | GDPR | Terminologie | Termeni GDPR aliniați la versiunea oficială română a Regulamentului | 3.27 | Confirmare la lectura finală | Avocat |

**Numărătoare (verificată din cod la 8.12.2026):** P = 20, T = 24, G = 16 → **total 60**.

---

## Anexa B — decizii necesare de la Owner

1. **Partea contractantă și operatorul:** confirmați în scris că PAYAI-X S.R.L. este furnizorul serviciilor CatyAI și operatorul de date; ce se întâmplă cu contractele / clienții încheiați de PayAi-X FZE (transfer, contract nou, notificare).
2. **Publicul țintă:** exclusiv profesioniști (B2B) sau și consumatori? (Determină regimul B2C, dreptul de retragere, clauzele abuzive, arbitrajul.)
3. **Legea aplicabilă:** legea română (recomandarea de lucru) — aprobare.
4. **Soluționarea litigiilor:** instanțele din București **sau** arbitraj instituțional complet; renunțarea la secțiunea „acțiuni colective”.
5. **Bannerul de cookie-uri:** aprobarea implementării unui CMP conform Legii 506/2004 art. 4 alin. (5)–(5^6) și decizia dacă GA4 / Google Ads / Meta Pixel se opresc până la implementare.
6. **Widgetul de chat:** mai este un serviciu oferit / activ la clienți? (păstrare cu secțiune dedicată sau retragere și eliminare din politici).
7. **DPO:** desemnare formală (cu notificare ANSPDCP) sau „persoană de contact pentru protecția datelor”.
8. **Modelul comercial în Termeni:** setup + abonament + 5% comision (bază de calcul, atribuire, raportare), durată 6 luni, reînnoire automată, preaviz 30 de zile, prețuri fără TVA — confirmare și includere în Termeni / contract-cadru cu acceptare expresă.
9. **Plafonul răspunderii și SLA:** nivelul plafonului (ex. sumele din ultimele 12 luni) și dacă se asumă 99,9%.
10. **Accesul delegat:** politica privind bugetele de publicitate, conturile clientului, credențialele și revocarea acestora la încetare.
11. **AGPL-3.0:** există o ediție publică sub AGPL? Dacă nu, eliminarea clauzei 1.4.
12. **Livrabilele:** cine deține feedurile, textele de produs și materialele generate pentru client.
13. **Afirmațiile de securitate:** păstrarea doar a celor dovedite (în special „SOC 2 Type II”).
14. **Retenția:** aprobarea tabelului (5 ani documente justificative/registre, 10 ani situații financiare, termene interne pentru restul) și dacă se păstrează documente peste 5 ani din motive de prescripție fiscală.
15. **Date de identificare pe site:** număr de telefon public și capital social.
16. **Secțiunea CCPA:** eliminare (dacă nu se vizează California).
17. **`enterprise@payai-x.com` și oferta „găzduire exclusiv în UE”:** se păstrează sau se elimină.
18. **Formularul de lead:** reformularea bifei (informare vs consimțământ) și a textului „Datele nu se transmit terților”.
19. **Data intrării în vigoare și notificarea clienților existenți** (minimum 30 de zile, conform 15.7 din Termenii actuali).
20. **Avocatul și bugetul revizuirii:** desemnarea avocatului și ordinea priorităților (recomandare: G-05/ANSPDCP, cookie-uri, legea aplicabilă/jurisdicția, apoi restul).

---

## Anexa C — surse (verificate la 8.12.2026)

### Legislație națională (portalul legislativ oficial — legislatie.just.ro)

| Act | Articole folosite | Link | Stare verificată |
|---|---|---|---|
| Legea contabilității nr. 82/1991, republicată | art. 23 alin. (1), 25, 25^1, 28 alin. (2) și (2^1), 35 alin. (3)–(4) | https://legislatie.just.ro/Public/DetaliiDocument/94309 | Text citit 8.12.2026; ultima formă consolidată afișată: 04.02.2025 |
| Legea nr. 36/2023 (modificarea art. 23 și 25 din Legea 82/1991) | — | menționată în forma consolidată a Legii 82/1991 (M. Of. nr. 36 din 12.01.2023) | Verificat indirect, prin nota de modificare din forma consolidată |
| Legea nr. 195/2022 (completarea art. 25 din Legea 82/1991) | — | https://legislatie.just.ro/Public/DetaliiDocument/257002 | Identificată în căutare 8.12.2026 (art. 25 a fost ulterior modificat de Legea 36/2023) |
| OMFP nr. 2.634/2015 privind documentele financiar-contabile — Anexa nr. 1 (Norme generale) | pct. 37^1, 38–39 (abrogate), 40, 41 | https://legislatie.just.ro/Public/DetaliiDocument/173682 · Anexa 1: https://legislatie.just.ro/Public/DetaliiDocument/286044 | Text citit 8.12.2026; ultima formă consolidată afișată: 01.08.2024 (OMF nr. 1.447/2023 a introdus pct. 37^1) |
| Codul de procedură fiscală (Legea nr. 207/2015) | art. 110, 111 | https://legislatie.just.ro/Public/DetaliiDocumentAfis/312603 | Text citit 8.12.2026; ultima formă consolidată afișată: 08.08.2026 |
| Legea nr. 506/2004 (comunicații electronice / cookie-uri) | art. 4 alin. (5), (5^1)–(5^6), (6); art. 13 alin. (1) lit. i) | https://legislatie.just.ro/Public/DetaliiDocument/56973 | Text citit 8.12.2026; formă consolidată 22.11.2026 (Legea nr. 219/2026, M. Of. nr. 964 din 19.11.2026) |
| Legea nr. 190/2018 (punerea în aplicare a GDPR) | art. 1, art. 10 | https://legislatie.just.ro/Public/DetaliiDocument/203151 | Text citit 8.12.2026; ultima formă consolidată afișată: 01.12.2019 |
| Legea nr. 365/2002 privind comerțul electronic, republicată | art. 5 alin. (1) | https://legislatie.just.ro/Public/DetaliiDocument/37075 | Text citit 8.12.2026; ultima formă consolidată afișată: 08.10.2024 |
| Legea nr. 31/1990 privind societățile, republicată | art. 74 | https://legislatie.just.ro/Public/DetaliiDocument/798 | Text citit 8.12.2026; ultima formă consolidată afișată: 18.12.2025 |
| Codul civil (Legea nr. 287/2009), republicat | art. 1.203, 1.270, 1.276, 1.277, 1.355, 1.356 | https://legislatie.just.ro/Public/DetaliiDocument/109884 | Text citit 8.12.2026; ultima formă consolidată afișată: 03.05.2026 |
| Legea nr. 193/2000 privind clauzele abuzive, republicată | art. 4 | https://legislatie.just.ro/Public/DetaliiDocument/140214 | Text citit 8.12.2026; ultima formă consolidată afișată: 28.05.2022 |
| OUG nr. 34/2014 privind drepturile consumatorilor | (articolele — de verificat de avocat) | https://legislatie.just.ro/Public/DetaliiDocument/158913 | Doar identificată în căutare 8.12.2026 |
| Legea nr. 414/2023 privind acțiunile în reprezentare (transpunerea Directivei 2020/1828) | (articolele — de verificat de avocat) | https://legislatie.just.ro/Public/DetaliiDocument/277571 | Doar identificată în căutare 8.12.2026 |
| Codul de procedură civilă — art. 1.025 și urm. (cereri cu valoare redusă); convenția arbitrală | — | — | **Neverificat** în acest document — de verificat de avocat |
| Codul fiscal (Legea nr. 227/2015) — TVA, eventuale termene de păstrare | — | — | **Neverificat** — de verificat de avocat / contabil |
| Legea nr. 8/1996 privind dreptul de autor | — | — | **Neverificat** — de verificat de avocat |

### Legislație și ghiduri UE

| Act / document | Link | Stare |
|---|---|---|
| Regulamentul (UE) 2016/679 (GDPR) — art. 4, 5, 6, 7, 8, 12–22, 24, 26, 27, 28, 32, 37–39, 44–49, 77 | https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32016R0679 | Link verificat 8.12.2026 |
| Directiva 2002/58/CE (ePrivacy), art. 5 alin. (3) | https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32002L0058 | Link construit pe CELEX; conținut neverificat separat |
| Decizia de punere în aplicare (UE) 2021/914 (SCC) | https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32021D0914 | Link verificat 8.12.2026 |
| Decizia de punere în aplicare (UE) 2023/1795 (EU-US Data Privacy Framework) | https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32023D1795 | Link verificat 8.12.2026; stare litigiu (T-553/23 respins la 3.9.2025; recurs C-703/25 P) din surse secundare — de verificat |
| Regulamentul (UE) 2024/1689 (AI Act) — art. 4, 50, 113 | https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32024R1689 | Link verificat 8.12.2026; datele de aplicare și eventualele amânări — de verificat |
| Directiva (UE) 2020/1828 (acțiuni în reprezentare) | https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32020L1828 | Link verificat 8.12.2026 |
| Regulamentul (CE) nr. 593/2008 (Roma I), art. 3, 6 | https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32008R0593 | Link construit pe CELEX; conținut neverificat separat |
| Regulamentul (UE) nr. 1215/2012 (Bruxelles I bis), art. 17–19, 25 | https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32012R1215 | Link construit pe CELEX; conținut neverificat separat |
| EDPB — Ghidurile 05/2020 privind consimțământul | https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en | Link verificat 8.12.2026 |
| EDPB — Ghidurile 2/2023 privind domeniul tehnic al art. 5 alin. (3) ePrivacy | https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en | Link verificat 8.12.2026 |
| EDPB — Ghidurile 07/2020 privind conceptele de operator și persoană împuternicită | https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-072020-concepts-controller-and-processor-gdpr_en | Link verificat 8.12.2026 |
| ANSPDCP — autoritatea națională de supraveghere | https://www.dataprotection.ro/ | Link verificat 8.12.2026 |

### Surse interne (proiect)

- `src/pages/legal/privacy.content.js`, `terms.content.js`, `gdpr.content.js`, `company.js` — citite integral la 8.12.2026.
- `index.html` — scripturile de analiză și publicitate (rândurile cu `gtag` / `fbq` / `<noscript>`), citite la 8.12.2026; nu există CMP / banner de consimțământ.
- `src/pages/home-commerce/FaqFormFooter.jsx`, `src/pages/ChatGPTFeed.jsx` — formularele de lead cu bifă obligatorie `gdpr_consent` și evenimentul `generate_lead`.
