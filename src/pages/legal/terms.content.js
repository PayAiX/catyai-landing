// Traducere în română a TermsOfService.jsx (substanța păstrată). Vezi REVIEW_NOTES pentru ce trebuie verificat juridic.
const doc = {
  title: 'Termeni și condiții',
  summary:
    'Acest document stabilește regulile care guvernează accesul la serviciile CatyAI și utilizarea lor: contul, abonamentul și facturarea, utilizarea acceptabilă, datele și conținutul, proprietatea intelectuală, răspunderea, încetarea și soluționarea litigiilor.',
  dates: 'În vigoare din 1 ianuarie 2025 · versiunea în limba română: 8 decembrie 2026',
  intro: [
    {
      p: 'Bine ați venit la CatyAI. Acești Termeni și condiții („Termenii”) guvernează accesul la și utilizarea site-ului CatyAI ([catyai.io](https://catyai.io)), a serviciilor CatyAI de distribuție și performanță pentru comerțul online, descrise pe catyai.io, a panoului de control (dashboard), a API-urilor și a tuturor serviciilor conexe (denumite împreună „Serviciile”), furnizate de PAYAI-X S.R.L. („Compania”, „noi”, „al nostru” sau „nouă”).',
    },
    {
      p: 'Prin accesarea sau utilizarea Serviciilor, sunteți de acord să respectați acești Termeni. Dacă nu sunteți de acord cu acești Termeni, nu puteți accesa și nici utiliza Serviciile.',
    },
    {
      note: '**Vă rugăm să citiți cu atenție acești Termeni.** Ei conțin informații importante despre drepturile, căile de atac și obligațiile dumneavoastră legale, inclusiv limitări ale răspunderii și o clauză de arbitraj obligatoriu.',
    },
  ],
  sections: [
    {
      id: 'descrierea-serviciului',
      title: 'Descrierea serviciului',
      blocks: [
        { h: '1.1 Prezentare generală' },
        {
          p: 'CatyAI furnizează serviciile CatyAI de distribuție și performanță pentru comerțul online, descrise pe [catyai.io](https://catyai.io).',
        },
        { h: '1.2 Disponibilitatea serviciului' },
        {
          ul: [
            'Depunem eforturi pentru a menține Serviciile disponibile 99,9% din timp.',
            'Ferestrele de mentenanță programată vor fi comunicate în avans.',
            'Mentenanța de urgență poate avea loc fără notificare prealabilă.',
            'Nu garantăm un serviciu neîntrerupt sau lipsit de erori.',
          ],
        },
        { h: '1.3 Modificarea serviciilor' },
        {
          p: 'Ne rezervăm dreptul de a modifica, suspenda sau întrerupe orice aspect al Serviciilor în orice moment. Vom acorda o notificare rezonabilă în cazul modificărilor semnificative care afectează negativ utilizarea Serviciilor de către dumneavoastră. Continuarea utilizării Serviciilor după astfel de modificări constituie acceptarea acestora.',
        },
        { h: '1.4 Licențierea software-ului' },
        { p: 'Software-ul CatyAI este disponibil în baza unui model de licențiere dublă:' },
        {
          ul: [
            '**Licența comunitară (AGPL-3.0):** ediția comunitară este disponibilă sub licența GNU Affero General Public License v3.0, care permite utilizarea, modificarea și distribuirea gratuită în condițiile AGPL-3.0.',
            '**Licența Enterprise:** companiile comerciale care au nevoie de funcționalități suplimentare, asistență sau condiții de licențiere neacoperite de AGPL-3.0 pot obține o Licență Enterprise contactându-ne la [enterprise@payai-x.com](mailto:enterprise@payai-x.com).',
          ],
        },
      ],
    },
    {
      id: 'contul',
      title: 'Condiții privind contul',
      blocks: [
        { h: '2.1 Eligibilitate' },
        {
          ul: [
            'Trebuie să aveți cel puțin 18 ani pentru a crea un cont.',
            'Trebuie să aveți autoritatea legală de a angaja orice entitate comercială pe care o reprezentați.',
            'Trebuie să furnizați informații de înregistrare exacte și complete.',
            'O persoană fizică sau juridică nu poate deține mai mult de un cont gratuit.',
          ],
        },
        { h: '2.2 Securitatea contului' },
        {
          ul: [
            'Sunteți responsabil pentru păstrarea în siguranță a datelor de autentificare ale contului.',
            'Trebuie să ne anunțați imediat despre orice acces neautorizat sau încălcare a securității.',
            'Răspundeți pentru toate activitățile desfășurate prin contul dumneavoastră.',
            'Vă recomandăm insistent activarea autentificării în doi pași.',
            'Nu puteți partaja datele de autentificare ale contului cu terți.',
          ],
        },
        { h: '2.3 Informațiile contului' },
        {
          ul: [
            'Trebuie să păstrați informațiile contului exacte și actualizate.',
            'Trebuie să furnizați date de contact valide pentru comunicările legate de cont.',
            'Conturile de firmă trebuie să furnizeze, la cerere, informații și documente valide privind activitatea comercială.',
          ],
        },
      ],
    },
    {
      id: 'abonament-si-facturare',
      title: 'Abonament și facturare',
      blocks: [
        { h: '3.1 Perioada de probă gratuită' },
        {
          ul: [
            'Putem oferi utilizatorilor noi o perioadă de probă gratuită.',
            'Perioadele de probă gratuite sunt limitate la una per persoană sau entitate comercială.',
            'Putem solicita datele de plată pentru a începe perioada de probă gratuită.',
            'La sfârșitul perioadei de probă, contul dumneavoastră va fi convertit într-un abonament plătit, cu excepția cazului în care îl anulați.',
          ],
        },
        { h: '3.2 Prețuri și plată' },
        {
          ul: [
            'Taxele de abonament se percep în avans, lunar sau anual.',
            'Toate taxele sunt exprimate în euro (EUR), dacă nu se specifică altfel.',
            'Prețurile se pot modifica cu o notificare de 30 de zile; abonamentele existente sunt onorate până la reînnoire.',
            'Plata este datorată imediat la abonare sau la reînnoire.',
            'Plățile eșuate pot duce la suspendarea serviciului.',
          ],
        },
        { h: '3.3 Limite de utilizare' },
        {
          ul: [
            'Fiecare plan de abonament are limite definite de conversații.',
            'Depășirea limitelor poate duce la taxe suplimentare sau la restricționarea serviciului.',
            'Vă vom anunța când vă apropiați de limitele de utilizare.',
            'Conversațiile neutilizate nu se reportează în perioada de facturare următoare.',
          ],
        },
        { h: '3.4 Rambursări' },
        {
          ul: [
            'Taxele de abonament nu sunt, în general, rambursabile.',
            'Cererile de rambursare pot fi analizate de la caz la caz, în termen de 14 zile de la achiziție.',
            'Rambursările pentru abonamentele anuale se calculează proporțional cu perioada neutilizată.',
            'Nu se acordă rambursări pentru fracțiuni de lună sau pentru creditele de conversații neutilizate.',
          ],
        },
        { h: '3.5 Taxe și impozite' },
        {
          p: 'Toate taxele sunt exclusiv taxele și impozitele aplicabile (inclusiv TVA, GST sau taxa pe vânzări). Sunteți responsabil pentru plata tuturor taxelor și impozitelor asociate utilizării Serviciilor. Dacă suntem obligați să colectăm taxe, acestea vor fi adăugate pe factura dumneavoastră.',
        },
      ],
    },
    {
      id: 'utilizare-acceptabila',
      title: 'Politica de utilizare acceptabilă',
      blocks: [
        { h: '4.1 Utilizare permisă' },
        {
          p: 'Puteți utiliza Serviciile noastre numai în scopuri comerciale legale, în conformitate cu acești Termeni.',
        },
        { h: '4.2 Activități interzise' },
        { p: 'Sunteți de acord să NU utilizați Serviciile pentru:' },
        { p: '**Conținut ilegal sau dăunător**' },
        {
          ul: [
            'a desfășura activități ilegale sau a promova violența;',
            'a distribui malware, viruși sau cod dăunător;',
            'a facilita frauda, phishingul sau practicile înșelătoare;',
            'a încălca drepturile de proprietate intelectuală ale altora;',
            'a distribui materiale cu abuz sexual asupra copiilor (CSAM) sau a exploata minori.',
          ],
        },
        { p: '**Abuz și hărțuire**' },
        {
          ul: [
            'a hărțui, abuza, amenința sau intimida alte persoane;',
            'a distribui discurs de ură sau conținut discriminatoriu;',
            'a urmări (stalking) alte persoane sau a le încălca viața privată;',
            'a uzurpa identitatea oricărei persoane sau entități.',
          ],
        },
        { p: '**Abuz tehnic**' },
        {
          ul: [
            'a încerca obținerea accesului neautorizat la sistemele noastre;',
            'a interfera cu Serviciile sau serverele ori a le perturba funcționarea;',
            'a eluda limitele de utilizare sau măsurile de securitate;',
            'a extrage date prin scraping, data mining sau alte mijloace automatizate;',
            'a decompila, dezasambla sau a efectua inginerie inversă asupra Serviciilor.',
          ],
        },
        { p: '**Spam și manipulare**' },
        {
          ul: [
            'a trimite comunicări nesolicitate în masă (spam);',
            'a manipula sau a umfla artificial indicatorii;',
            'a crea mai multe conturi pentru a eluda restricțiile;',
            'a utiliza Serviciile pentru a construi un produs concurent.',
          ],
        },
        { h: '4.3 Aplicarea politicii' },
        {
          p: 'Ne rezervăm dreptul de a investiga și de a lua măsurile corespunzătoare împotriva încălcărilor acestei politici, inclusiv eliminarea conținutului, suspendarea sau închiderea conturilor și sesizarea autorităților competente.',
        },
      ],
    },
    {
      id: 'continut-si-date',
      title: 'Conținutul și datele utilizatorului',
      blocks: [
        { h: '5.1 Conținutul dumneavoastră' },
        {
          p: '„Conținutul utilizatorului” include toate datele, textele, documentele și alte materiale pe care le încărcați, transmiteți sau trimiteți prin intermediul Serviciilor, inclusiv documentele din baza de cunoștințe și datele de antrenare pentru chatbot.',
        },
        {
          ul: [
            'Păstrați dreptul de proprietate asupra întregului Conținut al utilizatorului pe care îl transmiteți.',
            'Ne acordați o licență limitată de a utiliza Conținutul utilizatorului pentru a furniza și îmbunătăți Serviciile.',
            'Sunteți responsabil pentru exactitatea și legalitatea Conținutului utilizatorului.',
            'Trebuie să dețineți toate drepturile necesare pentru a transmite Conținutul utilizatorului.',
          ],
        },
        { h: '5.2 Acordarea licenței' },
        {
          p: 'Prin transmiterea Conținutului utilizatorului, acordați CatyAI o licență mondială, neexclusivă și fără redevențe de a utiliza, reproduce, modifica și afișa acest conținut exclusiv în scopul furnizării Serviciilor. Această licență încetează atunci când ștergeți conținutul sau închideți contul, cu excepția conținutului partajat cu terți sau păstrat pentru respectarea obligațiilor legale.',
        },
        { h: '5.3 Datele utilizatorilor finali' },
        {
          p: 'Atunci când utilizatorii finali interacționează cu widgetul de chatbot, colectăm date în numele dumneavoastră. Luați la cunoștință că:',
        },
        {
          ul: [
            'sunteți operatorul de date pentru datele utilizatorilor finali colectate prin widgetul dumneavoastră;',
            'sunteți responsabil pentru obținerea consimțămintelor corespunzătoare de la utilizatorii finali;',
            'trebuie să aveți o politică de confidențialitate care să menționeze utilizarea Serviciilor noastre;',
            'acționăm ca persoană împuternicită de operator, în numele dumneavoastră, în baza Acordului nostru de prelucrare a datelor.',
          ],
        },
        { h: '5.4 Copii de siguranță' },
        {
          p: 'Deși efectuăm copii de siguranță periodice, sunteți responsabil pentru păstrarea propriilor copii ale Conținutului utilizatorului. Nu răspundem pentru pierderea sau coruperea Conținutului utilizatorului.',
        },
      ],
    },
    {
      id: 'proprietate-intelectuala',
      title: 'Drepturi de proprietate intelectuală',
      blocks: [
        { h: '6.1 Proprietatea noastră intelectuală' },
        {
          p: 'Serviciile și toate drepturile de proprietate intelectuală asociate aparțin CatyAI sau licențiatorilor noștri. Acestea includ:',
        },
        {
          ul: [
            'numele, logoul și identitatea vizuală CatyAI;',
            'designul site-ului, elementele grafice și interfața cu utilizatorul;',
            'software-ul, codul, algoritmii și modelele de inteligență artificială;',
            'documentația, tutorialele și materialele de marketing;',
            'toate îmbunătățirile, modificările și lucrările derivate.',
          ],
        },
        { h: '6.2 Licență limitată' },
        {
          p: 'Vă acordăm o licență limitată, neexclusivă, netransferabilă și revocabilă de a accesa și utiliza Serviciile pe durata abonamentului, exclusiv pentru nevoile interne ale afacerii dumneavoastră, în conformitate cu acești Termeni.',
        },
        { h: '6.3 Restricții' },
        { p: 'Nu aveți dreptul:' },
        {
          ul: [
            'să copiați, să modificați sau să distribuiți proprietatea noastră intelectuală fără autorizare;',
            'să eliminați sau să modificați orice mențiuni ori etichete privind drepturile de proprietate;',
            'să utilizați mărcile noastre fără consimțământul nostru prealabil scris;',
            'să creați lucrări derivate pe baza Serviciilor;',
            'să sublicențiați, să închiriați, să dați în leasing sau să împrumutați Serviciile unor terți.',
          ],
        },
        { h: '6.4 Feedback' },
        {
          p: 'Dacă ne transmiteți feedback, sugestii sau idei privind Serviciile, ne acordați o licență perpetuă, irevocabilă și fără redevențe de a le utiliza în orice scop, inclusiv pentru îmbunătățirea Serviciilor, fără nicio obligație față de dumneavoastră.',
        },
      ],
    },
    {
      id: 'servicii-terte',
      title: 'Servicii ale terților',
      blocks: [
        {
          p: 'Serviciile noastre se pot integra cu servicii ale terților sau pot trimite către acestea, inclusiv:',
        },
        {
          ul: [
            'furnizori de modele lingvistice de inteligență artificială;',
            'procesatori de plăți (de exemplu, Stripe);',
            'servicii de analiză;',
            'integrări CRM;',
            'furnizori de infrastructură cloud.',
          ],
        },
        {
          p: 'Utilizarea serviciilor terților este supusă termenilor și politicilor de confidențialitate ale acestora. Nu suntem responsabili pentru disponibilitatea, exactitatea sau conținutul serviciilor terților și nici pentru prejudiciile rezultate din utilizarea lor.',
        },
      ],
    },
    {
      id: 'confidentialitate',
      title: 'Confidențialitate',
      blocks: [
        { h: '8.1 Definiție' },
        {
          p: '„Informații confidențiale” înseamnă orice informații nepublice dezvăluite de oricare dintre părți, verbal sau în scris, care sunt desemnate drept confidențiale sau care, în mod rezonabil, ar trebui înțelese ca fiind confidențiale, inclusiv planuri de afaceri, date tehnice, idei de produs și informații despre clienți.',
        },
        { h: '8.2 Obligații' },
        {
          ul: [
            'Ambele părți sunt de acord să protejeze Informațiile confidențiale cu o diligență rezonabilă.',
            'Informațiile confidențiale pot fi utilizate numai în scopuri legate de acești Termeni.',
            'Dezvăluirea către angajați sau colaboratori este permisă numai în măsura în care aceștia trebuie să le cunoască.',
            'Obligațiile de confidențialitate rămân în vigoare timp de trei (3) ani după încetare.',
          ],
        },
        { h: '8.3 Excepții' },
        { p: 'Obligațiile de confidențialitate nu se aplică informațiilor care:' },
        {
          ul: [
            'sunt sau devin publice fără încălcarea acestor obligații;',
            'erau cunoscute înainte de dezvăluire;',
            'sunt dezvoltate independent, fără utilizarea Informațiilor confidențiale;',
            'trebuie dezvăluite potrivit legii sau unei hotărâri judecătorești.',
          ],
        },
      ],
    },
    {
      id: 'garantii-si-exonerari',
      title: 'Garanții și exonerări de răspundere',
      blocks: [
        { h: '9.1 Garanțiile noastre' },
        { p: 'Garantăm că:' },
        {
          ul: [
            'avem dreptul de a furniza Serviciile;',
            'Serviciile vor funcționa, în esență, conform descrierii din documentația noastră;',
            'vom furniza Serviciile cu pricepere și diligență rezonabile;',
            'menținem măsuri de securitate adecvate pentru protejarea datelor dumneavoastră.',
          ],
        },
        { h: '9.2 Exonerarea de garanții' },
        {
          note: '**EXONERARE IMPORTANTĂ.** CU EXCEPȚIA CELOR PREVĂZUTE EXPRES ÎN PREZENTUL DOCUMENT, SERVICIILE SUNT FURNIZATE „CA ATARE” ȘI „ÎN MĂSURA DISPONIBILITĂȚII”, FĂRĂ GARANȚII DE NICIUN FEL, EXPRESE SAU IMPLICITE, INCLUSIV, DAR FĂRĂ A SE LIMITA LA, GARANȚIILE IMPLICITE DE VANDABILITATE, DE ADECVARE LA UN ANUMIT SCOP, DE TITLU ȘI DE NEÎNCĂLCARE A DREPTURILOR TERȚILOR.',
        },
        {
          note: 'NU GARANTĂM CĂ SERVICIILE VOR FI NEÎNTRERUPTE, LIPSITE DE ERORI SAU COMPLET SIGURE. NU GARANTĂM EXACTITATEA SAU CARACTERUL COMPLET AL RĂSPUNSURILOR GENERATE DE INTELIGENȚA ARTIFICIALĂ.',
        },
        { h: '9.3 Limitările inteligenței artificiale' },
        {
          p: 'Luați la cunoștință că răspunsurile generate de inteligența artificială pot conține erori, inexactități sau conținut nepotrivit. Inteligența artificială nu înlocuiește consultanța de specialitate în domeniul juridic, medical, financiar sau în alte domenii specializate. Sunteți responsabil pentru verificarea și validarea rezultatelor generate de inteligența artificială înainte de a vă baza pe ele.',
        },
      ],
    },
    {
      id: 'limitarea-raspunderii',
      title: 'Limitarea răspunderii',
      blocks: [
        { h: '10.1 Excluderea prejudiciilor indirecte' },
        {
          note: 'ÎN MĂSURA MAXIMĂ PERMISĂ DE LEGE, CATYAI NU VA RĂSPUNDE ÎN NICIUN CAZ PENTRU PREJUDICII INDIRECTE, INCIDENTALE, SPECIALE, SUBSECVENTE SAU PUNITIVE, INCLUSIV, DAR FĂRĂ A SE LIMITA LA, PIERDEREA PROFITULUI, A DATELOR, A AFACERILOR, A CLIENTELEI SAU ALTE PIERDERI NECORPORALE, CARE DECURG DIN SAU SUNT LEGATE DE UTILIZAREA SERVICIILOR DE CĂTRE DUMNEAVOASTRĂ.',
        },
        { h: '10.2 Plafonul răspunderii' },
        {
          note: 'RĂSPUNDEREA NOASTRĂ TOTALĂ CUMULATĂ CARE DECURGE DIN SAU ESTE LEGATĂ DE ACEȘTI TERMENI SAU DE SERVICII NU VA DEPĂȘI VALOAREA CEA MAI MARE DINTRE: (A) TOTALUL TAXELOR PLĂTITE DE DUMNEAVOASTRĂ CĂTRE CATYAI ÎN CELE DOUĂSPREZECE (12) LUNI ANTERIOARE PRETENȚIEI SAU (B) O SUTĂ DE EURO (100 EUR).',
        },
        { h: '10.3 Excepții' },
        {
          p: 'Limitările din această secțiune nu se aplică: (a) încălcării de către dumneavoastră a Politicii de utilizare acceptabilă; (b) obligațiilor dumneavoastră de despăgubire; (c) încălcării de către dumneavoastră a drepturilor noastre de proprietate intelectuală; sau (d) răspunderii care nu poate fi limitată potrivit legii aplicabile.',
        },
      ],
    },
    {
      id: 'despagubire',
      title: 'Despăgubire',
      blocks: [
        {
          p: 'Sunteți de acord să despăgubiți, să apărați și să exonerați de răspundere CatyAI, conducătorii, administratorii, angajații, agenții și afiliații săi față de orice pretenții, prejudicii, pierderi, obligații, costuri și cheltuieli (inclusiv onorarii rezonabile de avocat) care decurg din sau sunt legate de:',
        },
        {
          ul: [
            'utilizarea Serviciilor de către dumneavoastră;',
            'încălcarea de către dumneavoastră a acestor Termeni;',
            'încălcarea de către dumneavoastră a drepturilor oricărei alte părți;',
            'Conținutul utilizatorului transmis de dumneavoastră;',
            'încălcarea de către dumneavoastră a legilor sau reglementărilor aplicabile;',
            'pretențiile utilizatorilor dumneavoastră finali legate de utilizarea Serviciilor de către dumneavoastră.',
          ],
        },
      ],
    },
    {
      id: 'incetare',
      title: 'Încetare',
      blocks: [
        { h: '12.1 Încetarea de către dumneavoastră' },
        {
          ul: [
            'Vă puteți anula abonamentul în orice moment din panoul de control al contului.',
            'Anularea produce efecte la sfârșitul perioadei de facturare în curs.',
            'Nu se acordă rambursări pentru anularea anticipată (cu excepția cazurilor prevăzute de lege).',
            'Puteți solicita ștergerea contului și a datelor dumneavoastră.',
          ],
        },
        { h: '12.2 Încetarea de către noi' },
        { p: 'Putem suspenda sau înceta accesul dumneavoastră la Servicii:' },
        {
          ul: [
            'imediat, pentru încălcarea Politicii de utilizare acceptabilă;',
            'imediat, pentru neplată după o notificare rezonabilă;',
            'cu o notificare de 30 de zile, pentru orice motiv sau fără motiv;',
            'imediat, dacă legea o impune sau pentru a ne proteja drepturile.',
          ],
        },
        { h: '12.3 Efectele încetării' },
        {
          ul: [
            'Dreptul dumneavoastră de a accesa și utiliza Serviciile încetează imediat.',
            'Widgeturile de chatbot vor înceta să funcționeze.',
            'Vă vom păstra datele timp de 30 de zile pentru a permite exportul acestora.',
            'După 30 de zile, datele dumneavoastră pot fi șterse definitiv.',
            'Prevederile care, prin natura lor, trebuie să supraviețuiască încetării rămân în vigoare.',
          ],
        },
      ],
    },
    {
      id: 'solutionarea-litigiilor',
      title: 'Soluționarea litigiilor',
      blocks: [
        { h: '13.1 Soluționarea pe cale amiabilă' },
        {
          p: 'Înainte de a iniția orice procedură formală de soluționare a unui litigiu, sunteți de acord să ne contactați mai întâi la [legal@payai-x.com](mailto:legal@payai-x.com) și să încercați să soluționați litigiul pe cale amiabilă timp de cel puțin 30 de zile.',
        },
        { h: '13.2 Convenția de arbitraj' },
        {
          p: 'Dacă soluționarea amiabilă nu reușește, sunteți de acord ca orice litigiu, pretenție sau neînțelegere care decurge din sau este legată de acești Termeni sau de Servicii să fie soluționată prin arbitraj obligatoriu, și nu în instanță, cu excepția faptului că puteți formula pretenții în fața instanței competente pentru cererile cu valoare redusă, dacă pretențiile dumneavoastră se încadrează în această categorie.',
        },
        {
          note: 'Notă: această convenție de arbitraj nu se aplică acolo unde este interzisă de legea aplicabilă, inclusiv în cazul consumatorilor din UE, care au dreptul de a se adresa instanțelor din țara lor.',
        },
        { h: '13.3 Renunțarea la acțiunile colective' },
        {
          p: 'În măsura permisă de lege, sunteți de acord ca orice procedură de soluționare a litigiilor să se desfășoare exclusiv la nivel individual, și nu în cadrul unei acțiuni colective, conexate sau în reprezentare.',
        },
      ],
    },
    {
      id: 'legea-aplicabila',
      title: 'Legea aplicabilă',
      blocks: [
        {
          p: 'Acești Termeni sunt guvernați de și interpretați în conformitate cu legile Emiratelor Arabe Unite, fără a ține seama de normele acestora privind conflictul de legi.',
        },
        {
          p: 'Dacă sunteți consumator în Uniunea Europeană, puteți beneficia de dispozițiile imperative ale legii țării dumneavoastră de reședință, iar nicio prevedere a acestor Termeni nu vă afectează dreptul, în calitate de consumator, de a vă prevala de aceste dispoziții imperative.',
        },
      ],
    },
    {
      id: 'dispozitii-generale',
      title: 'Dispoziții generale',
      blocks: [
        { h: '15.1 Acordul integral' },
        {
          p: 'Acești Termeni, împreună cu [Politica noastră de confidențialitate](/privacy) și cu orice alte acorduri încorporate expres prin trimitere, constituie acordul integral dintre dumneavoastră și CatyAI cu privire la Servicii.',
        },
        { h: '15.2 Divizibilitate' },
        {
          p: 'Dacă oricare dintre prevederile acestor Termeni este considerată inaplicabilă, celelalte prevederi rămân pe deplin în vigoare.',
        },
        { h: '15.3 Lipsa renunțării' },
        {
          p: 'Faptul că nu ne exercităm un drept sau nu aplicăm o prevedere a acestor Termeni nu va fi considerat o renunțare la dreptul sau la prevederea respectivă.',
        },
        { h: '15.4 Cesiunea' },
        {
          p: 'Nu puteți cesiona sau transfera acești Termeni fără consimțământul nostru prealabil scris. Noi putem cesiona acești Termeni fără nicio restricție.',
        },
        { h: '15.5 Forța majoră' },
        {
          p: 'Niciuna dintre părți nu va răspunde pentru neexecutarea sau executarea cu întârziere a obligațiilor din cauza unor împrejurări aflate în afara controlului său rezonabil, inclusiv dezastre naturale, război, terorism, revolte, embargouri, acte ale autorităților civile sau militare, incendii, inundații, accidente, pandemii, greve sau lipsa mijloacelor de transport, a instalațiilor, a combustibilului, a energiei, a forței de muncă ori a materialelor.',
        },
        { h: '15.6 Notificări' },
        {
          p: 'Notificările către dumneavoastră pot fi trimise la adresa de e-mail asociată contului. Notificările către noi trebuie trimise la [legal@payai-x.com](mailto:legal@payai-x.com).',
        },
        { h: '15.7 Modificarea Termenilor' },
        {
          p: 'Putem modifica acești Termeni în orice moment. Modificările semnificative vor fi notificate prin e-mail sau prin intermediul Serviciilor cu cel puțin 30 de zile înainte de intrarea lor în vigoare. Continuarea utilizării Serviciilor după intrarea în vigoare a modificărilor constituie acceptarea Termenilor modificați.',
        },
      ],
    },
    {
      id: 'date-de-contact',
      title: 'Date de contact',
      blocks: [
        { p: 'Dacă aveți întrebări despre acești Termeni și condiții, vă rugăm să ne contactați:' },
        {
          table: {
            head: ['Subiect', 'Contact'],
            rows: [
              ['Aspecte juridice', '[legal@payai-x.com](mailto:legal@payai-x.com)'],
              ['Asistență generală', '[contact@payai-x.com](mailto:contact@payai-x.com)'],
              ['Site web', '[https://catyai.io](https://catyai.io)'],
              [
                'Adresă poștală',
                'PAYAI-X S.R.L., Str. Trapezului nr. 2, bl. M6, sc. C, et. 6, ap. 113, Sector 3, București, România',
              ],
            ],
          },
        },
        {
          p: 'PAYAI-X S.R.L. · CUI 48134813 · Nr. Reg. Com. J2023008653407 · sediu: Str. Trapezului nr. 2, bl. M6, sc. C, et. 6, ap. 113, Sector 3, București, România.',
        },
        {
          note: '**Exonerare:** acești Termeni și condiții reprezintă un model cu scop informativ. Consultați un avocat calificat pentru consultanță juridică adaptată situației și jurisdicției dumneavoastră.',
        },
      ],
    },
  ],
};

export default doc;

export const REVIEW_NOTES = [
  'Entitatea: „PayAi-X FZE” (Dubai, Sheikh Rashid Tower, Dubai World Trade Centre) a fost înlocuită peste tot cu PAYAI-X S.R.L. (CUI 48134813, J2023008653407, sediu în București). Adresa poștală din Dubai a fost eliminată.',
  'Brand: „Caty.AI” a fost înlocuit cu „CatyAI” în tot textul (inclusiv în clauzele cu majuscule de la 10.1 și 10.2 și în 5.2, 6.1, 11, 15.1).',
  'Site: „caty.ai” (introducere) și „https://caty.ai” (Date de contact) au fost corectate în catyai.io / https://catyai.io.',
  'Introducere și 1.1: descrierea serviciului ca „AI chatbot widget services” și lista de funcții de la 1.1 (chatbot pe site, suport 24/7, captare lead-uri, intenția vizitatorului, antrenare pe baze de cunoștințe, analize) au fost înlocuite cu formularea neutră „serviciile CatyAI de distribuție și performanță pentru comerțul online, descrise pe catyai.io”. Trebuie confirmat că această formulare descrie corect obiectul contractului.',
  'Rămășițe din modelul „chatbot widget” păstrate fidel, dar probabil depășite: 3.3 și 3.4 (limite de „conversații” și credite de conversații neutilizate), 5.1 („date de antrenare pentru chatbot”), 5.3 („widgetul de chatbot”, CatyAI ca persoană împuternicită), 12.3 („widgeturile de chatbot vor înceta să funcționeze”), 7 („furnizori de modele lingvistice”, „integrări CRM”). De verificat dacă se mai aplică serviciilor actuale.',
  '1.2: angajamentul de disponibilitate 99,9% este păstrat ca în sursă; de verificat dacă mai este realist/asumat.',
  '1.4: modelul de licențiere dublă AGPL-3.0 / Enterprise este păstrat ca în sursă; de verificat dacă software-ul CatyAI mai este efectiv publicat sub AGPL-3.0 (altfel clauza este inexactă).',
  'Secțiunea 3 (perioadă de probă gratuită, plată în avans lunar/anual, prețuri în EUR, preaviz de 30 de zile pentru modificarea prețului, limite de utilizare, rambursări în 14 zile, proratare la abonamente anuale) este păstrată integral; condițiile pot să nu mai corespundă prețurilor și modelului comercial actual.',
  '3.4 / 12.1: regimul rambursărilor („în general nerambursabile”) poate intra în conflict cu dreptul de retragere de 14 zile al consumatorilor din UE (OUG 34/2014 / Directiva 2011/83/UE), dacă serviciile se adresează și consumatorilor.',
  '3.5: mențiunea „GST sau taxa pe vânzări” provine din sursă; pentru o societate românească regimul relevant este TVA (Codul fiscal, inclusiv taxarea inversă B2B intra-UE).',
  '5.3: rolurile GDPR (client = operator, CatyAI = persoană împuternicită) și trimiterea la un „Acord de prelucrare a datelor” sunt păstrate; trebuie verificat că există un DPA în vigoare, încheiat de PAYAI-X S.R.L.',
  '9.2 / 10.1 / 10.2: exonerările de garanții („ca atare”, vandabilitate, neîncălcare) și plafonul răspunderii (max. taxele din ultimele 12 luni sau 100 EUR) sunt formulate după modelul common law; în dreptul român răspunderea pentru dol și culpă gravă nu poate fi exclusă (art. 1355 Cod civil), iar față de consumatori clauzele pot fi abuzive (Legea 193/2000).',
  '10.1 / 10.2: textul cu majuscule a fost păstrat pentru echivalență cu sursa; poate fi trecut în litere obișnuite, ca stil, fără modificare de fond.',
  '11: obligația de despăgubire („indemnify, defend and hold harmless”) este un concept de common law; de verificat formularea echivalentă în dreptul român.',
  '12.2: dreptul nostru de a înceta „cu 30 de zile notificare, pentru orice motiv sau fără motiv” este păstrat; de verificat compatibilitatea cu regimul denunțării unilaterale (art. 1276 Cod civil) și cu protecția consumatorilor.',
  '13.2: arbitrajul obligatoriu este păstrat ca în sursă, deși nu se precizează instituția, sediul și regulile arbitrale; o clauză compromisorie incompletă poate fi ineficace, iar față de consumatori arbitrajul impus este, de regulă, clauză abuzivă. „Small claims court” a fost redat ca „instanța competentă pentru cererile cu valoare redusă” (în România: procedura cererilor cu valoare redusă, art. 1025 și urm. Cod procedură civilă).',
  '13.3: renunțarea la acțiuni colective este păstrată; în UE există acțiuni în reprezentare pentru consumatori (Directiva (UE) 2020/1828), la care consumatorii nu pot renunța prin contract.',
  '14: legea aplicabilă rămâne legea Emiratelor Arabe Unite, ca în sursă, deși furnizorul este acum o societate românească; probabil trebuie schimbată în legea română, cu instanțele din București.',
  'Sursa nu conține un termen explicit de jurisdicție (instanțe din Dubai/EAU); singurele elemente teritoriale sunt legea EAU (secțiunea 14) și adresa din Dubai (eliminată).',
  'Data: sursa indică „Effective Date” și „Last Updated” 1 ianuarie 2025; schimbarea entității juridice (din FZE în S.R.L.) este o modificare semnificativă — potrivit 15.7, ar trebui notificată utilizatorilor cu 30 de zile înainte și ar trebui actualizată data intrării în vigoare.',
  'Exonerarea finală din sursă („acești Termeni reprezintă un model cu scop informativ; consultați un avocat”) a fost păstrată la finalul secțiunii „Date de contact”; pe o pagină de termeni contractuali în vigoare, această mențiune subminează caracterul obligatoriu al documentului și ar trebui probabil eliminată după revizuirea juridică.',
  '15.1: s-a adăugat doar legătura internă către /privacy pentru „Politica de confidențialitate” (sursa nu avea link); conținutul nu s-a schimbat.',
  'Linia cu datele de identificare (CUI, Nr. Reg. Com., sediu) din „Date de contact” este adăugată conform instrucțiunii de înlocuire a entității; nu exista în sursă.',
  'Cuprinsul (Table of Contents) nu a fost redat separat; cele 16 secțiuni sunt în aceeași ordine ca în sursă, fără numerotare în titlu (numerotarea subsecțiunilor 1.1–15.7 a fost păstrată în subtitluri).',
];
