# Planificarea proiectului

## Regulament de notare a proiectului

În acest document vom avea împărțirea în etape a proiectului cu detalii despre taskuri și penalizări.

**Deadline final (pentru trimiterea proiectului si referate):** duminica din saptamana 13

## Bonusuri și penalizări

În saptămâna cu punctaj normal poate fi în continuare cu bonus în următoarele situații:
- studentul a prezentat în săptămâna cu bonus dar avea greșeli sau taskuri incomplete și a decis să îndrepte situația
- am reprogramat pe cineva din motive justificate: probleme tehnice (unuia dintre noi nu ne-a mers calculatorul sau netul etc), probleme administrative (nu a putut prezenta avand probleme cu căminul, cu secretariatul etc), probleme de sănătate, e om serios și ar fi terminat complet tema dar s-a aglomerat cu alte materii etc.
- o amânare oficială, de comun acord cu toți studenții, fiind necesare explicații suplimentare la curs/laborator.

> Atentie! Perioada de punctaj normal nu va avea bonus aplicat dacă studentul se prezintă pentru prima oară cu etapa proiectului rezolvată și fără o amânare justificată.

- Bonusul e în valoare de 10%. 15%
- Penalizările sunt de 10%.

## Alte precizări

- Conteaza ora la care ati trimis etapa si nu momentul prezentarii. Puteti trimite etapa si daca e undeva pe la 90% gata sau cu mici buguri si tot consider bonusul cat timp imi spuneti situatia, si chiar puteti remedia problema pana la prezentare. (evident nu se considera bonusul pentru o etapa care e abia inceputa sau cu foarte multe lucruri gresite). De asemenea consider bonusul si daca ati intarziat cateva minute (nu cateva zile!). Deci incercarea mea e sa nu vedeti deadline-ul ca fiind ceva stresant ci dimpotriva sa aveti curaj sa trimiteti ce ati lucrat si sa puneti interbari cu privire la ce nu a mers.
- O etapa poate fi prezentata oricand in cadrul semestrului insa e bine sa prezentati cat mai curand cand aveti codul proaspat in minte. De asemenea, daca aveti greseli ori lucruri lipsa la o etapa, care ar duce la depunctari, puteti sa recuperati punctele in etapa urmatoare, daca ati modificat/completat acele lucruri in cadrul proiectului.
- În cazul depunctărilor rezultate din greșeli sau lipsa unor taskuri, se poate recupera punctajul dacă remediați acele probleme până la prezentările următoare. Punctele nu sunt pierdute pentru totdeauna, putețî aduce completări în săptămâna 14 pentru etapa 1 fără a afecta bonusul sau penalizarea etapei deja scrise în tabel.
- Va rog sa trimiteti etapele pe teams (fisierul html), nu pe mail sau pe site. Cei care au pus proiectul pe github doar imi trimit linkul sau daca l-au trimis deja, anunta pe teams ca au facut modificarea (mesajul cu anuțul trebuie trimis înainte de deadline, ca să pot verifica).
- Etapele de la 1 incolo trebuie prezentate pentru a lua puncte pe ele.
- Bonusurile din cadrul unei etape pot fi rezolvate și mai târziu fără penalizări (adică puteți, de exemplu să faceți bonusul dupa 3 săptămâni de la deadline) însă bonusului i se va aplica penalizarea sau bonusul de timp al etapei. De exemplu, etapa a fost făcută cu bonus de timp, și după 3 săptămâni de la deadline trimiteți și un task bonus, i se va aplica și lui bonusul de timp al etapei (iar dacă există penalizare de timp i se va aplica penalizarea). Motivul: încurajarea studentului de a face taskurile obligatorii la timp..

## Linkuri utile pentru proiect

- https://pixabay.com/ (imagini gratuite)
- https://www.videvo.net/ (videoclipuri gratuite - cele marcate cu "free")

## Etapele proiectului

| Etapa | Perioadă bonus | Perioadă punctaj normal | De când încep penalizările săptămânale |
| --- | --- | --- | --- |
| Etapa 0 (0.3) |  | 02.03. 2026 |  |
| Etapa 1 (punctaj recomandat 1.1) | 09.03. 2026 | 16.03. 2026 |  |
| Etapa 2 (punctaj recomandat 0.7) | 18.03. 2026 | 23.03.2026 |  |
| Etapa 3 (punctaj recomandat 0.4) | 30.03.2026 | 02.04.2026 |  |

## Etapa 0 (0.3)

### Taskuri etapa 0 (0.35)

- [ ] Etapa0.1 (0.025) Alegerea temei (titlul site-ului). Cod: [titlul site-ului în header](views/fragmente/header.ejs#L1), [pagina principală](views/pagini/index.ejs#L1), [pagina statică inițială](html/index.html#L1)
- [ ] Etapa0.2 Descrierea succintă a temei (google docs, 1/2-1 pagina). Va contine următoarele informații. Cod: [pagina Despre](views/pagini/despre.ejs#L15), [meta descriere](views/fragmente/head.ejs#L1)
- [ ] Etapa0.3 (0.025) Impartirea informatiilor, serviciilor etc. pe categorii si subcategorii. Cod: [meniul cu pagini/categorii](views/fragmente/header.ejs#L27), [pagina produse cu categorii](views/pagini/produse.ejs#L16)
- [ ] Etapa0.4 (0.025) Identificarea efectiva a paginilor (încercați să fie doar 4-5) și partial a legaturilor dintre ele (ce informatii vor avea pagini separate si care informații vor fi subsecțiuni în aceeași pagină. Cod: [meniul principal](views/fragmente/header.ejs#L27), [ruta generală pentru pagini](index.js#L1886)
- [ ] Etapa0.5 (0.025) Stabilirea cuvintelor/sintagmelor cheie (o lista cu cuvintele cheie ale site-ului cât și cate o lista pentru fiecare pagină în parte). Cod: [meta keywords](views/fragmente/head.ejs#L1), [cuvinte cheie în conținut](views/pagini/index.ejs#L188)
- [ ] Etapa0.6 (0.2-0.25) Căutarea unor site-uri similare (4-5 site-uri) ca tema pentru a observa modul de organizare a informației. Veti observa pentru fiecare site cum au impartit informatiile si cum au facut designul. Veti nota pentru fiecare site ideile demne de implementat, dar și neajunsurile acelor site-uri (pentru fiecare site minim 2 lucruri pro si 2 contra). Veți pune linkuri către ele în fișier. Cod: [link extern relevant în pagină](views/pagini/index.ejs#L198)



## Etapa 1 (punctaj recomandat 1.1)

**Perioadă bonus:** 09.03. 2026  
**Perioadă punctaj normal:** 16.03. 2026

### Taskuri etapa 1

Creați prima pagină a site-ului (doar prima pagină; fără stilizare încă, fiindcă veți primi taskuri legate de acest aspect). Puteți pune în această pagină text care va fi mutat în alte pagini, mai târziu, dar nu faceți încă mai multe pagini fiindcă le vom genera prin Node! La prezentare vă rog să aveți pentru fiecare task notată linia din program la care l-ați rezolvat ca să nu dureze prezentarea mai mult de 3-4 minute. Tagurile și atributele cerute mai jos trebuie să fie relevante în raport cu conținutul și tema de proiect pentru a fi punctate.

#### Punctaj total pentru cerințe

- [ ] Etapa1.1 (0.025) Creați un folder al proiectului care va cuprinde toate fisierele necesare site-ului vostru. Creați în el un fisier  numit index.html. Deschideți acest fișier cu un editor de text care marchează sintaxa. Adăugați în fișier doctype și setați limba documentului în tagul html. Cod: [html/index.html](html/index.html#L1), [views/pagini/index.ejs](views/pagini/index.ejs#L1)
- [ ] Etapa1.2 (0.05) Adaugati un title corespunzător conținutului textului. Folosiți 4 taguri meta relevante pentru a specifica: charset-ul, autorul, cuvintele cheie, descrierea. Punctajul se va da în funcție de cât de precise și relevante sunt conținuturile tagurilor meta. Cod: [meta și title în HTML static](html/index.html#L6), [fragment head EJS](views/fragmente/head.ejs#L1)
- [ ] Etapa1.3 (0.025) Textul din pagină  trebuie să conțină toate cuvintele cheie decise pentru pagina curentă (și enumerate în tagul meta). Puteți găsi mai multe sintagme cheie pe care le puteți folosi, cu https://www.wordtracker.com/  sau https://app.neilpatel.com/en/ubersuggest/keyword_ideas.  Acestea trebuie să apară de mai multe ori în pagină, în taguri relevante. Cod: [text semantic cu keywords](views/pagini/index.ejs#L188), [meta keywords](views/fragmente/head.ejs#L1)
- [ ] Etapa1.4 (0.025) Creați un folder (de exemplu numit "resurse") care va conține toate fișierele folosite de site, dar care nu sunt pagini html (de exemplu imagini, fisiere de stilizare etc). In el creati un folder numit ico. Adaugati un favicon relevant pentru temă. Folosiți https://realfavicongenerator.net pentru a genera toate dimensiunile necesare de favicon și codul compatibil pentru diversele browsere și sisteme de operare. Pentru favicon transparent, trebuie sa setati si o culoare a tile-ului (de background), care trebuie specificata și în tagul meta: `<meta name="msapplication-TileColor" content="...culoarea aleasa de voi...">`. Cod: [favicon în head](views/fragmente/head.ejs#L9), [favicon generat](resurse/ImaginiGenerale/favicon_tehnci_web/favicon.ico)
- [ ] Etapa1.5 (0.025) Împărțiți body-ul în header, main, footer. Cod: [include header/main/footer](views/pagini/index.ejs#L13), [header](views/fragmente/header.ejs#L1), [footer](views/fragmente/footer.ejs#L1)
- [ ] Etapa1.6 (0.05) Folosiți minim un tag dintre: section, article, aside. Trebuie să existe măcar un caz de taguri de secționare imbricate (secțiune în secțiune). Puneți headingul cu nivelul corespunzător nivelului imbricării. Atenție, nu folosim headinguri decât ca titluri pentru tagurile de secționare. Observație: nivelul headingului trebuie să corespundă nivelului de imbricare a secțiunii (de exemplu un tag de secționare aflat direct în body  are titlul scris cu h2, dar un tag de sectionare aflat intr-un tag de secționare care la rândul lui se află în body, va avea titlul scris cu h3. Cod: [section imbricat](views/pagini/index.ejs#L34), [article în extra](views/pagini/index.ejs#L244), [aside utilizator](views/fragmente/header.ejs#L94)
- [ ] Etapa1.7 (0.025) Minim un heading din pagină va fi acompaniat de un subtitlu, folosind tag-ul `<hgroup>`. Cod: [hgroup About Us](views/pagini/index.ejs#L37)
- [ ] Etapa1.8 (0.05) În header faceți un sistem de navigare ca în curs (nav cu listă neordonată de linkuri), cu opțiuni  principale (care vor reprezenta paginile site-ului) și secundare (pentru opțiunea "Acasă", adică pagina principală, subopțiunile vor cuprinde linkuri către secțiunile paginii, care vor avea id-uri relevante). Subopțiunile vor fi puse într-o listă imbricată în lista de opțiuni principale. Folosiți în header tagul h1 pentru titlul site-ului. Cod: [nav cu liste și submeniuri](views/fragmente/header.ejs#L27), [h1 titlu site](views/fragmente/header.ejs#L1)
- [ ] Etapa1.9 (0.025) În cadrul secțiunilor folosiți minim 2 taguri dintre următoare taguri de grupare: p, blockquote, dl. Cod: [p și blockquote](views/pagini/index.ejs#L43), [dl pe pagina produsului](views/pagini/produs.ejs#L15)
- [ ] Etapa1.10 (0.05) Veți crea o secțiune de evenimente, cu date și ore (folosind tagul `<time>` si atributul datetime cu informații de dată și oră). Evenimentele vor fi enumerate într-o listă ordonată ( `<ol>` ) sau neordonată ( `<ul>` ). Evenimentele vor avea un nume pus in tagul `<b>`, urmat de o descriere. De exemplu: 5 ianuarie ora 12, Prajituri cadou - oferim tuturor vizitatorilor câte o prăjitură gratis în funcție de stocul disponibil. Cod: [secțiunea Events](views/pagini/index.ejs#L164)
- [ ] Etapa1.11 (0.05) Adăugați în pagină o imagine cu descriere, folosind figure și figcaption. Imaginea va avea si o descriere mai scurtă în atributul title (care se vede când venim cu cursorul pe ea). Pe ecran mic (mobil) trebuie să se încarce o variantă mai redusă în dimensiune (bytes) a imaginii, pe tabletă o variantă medie, iar pe ecran mare varianta cea mai mare a imaginii (folosiți tagul picture). Folosiți un editor grafic pentru cropping și redimensionare pentru a obține cele 3 variante de imagini. Cod: [figure/picture/figcaption](views/pagini/index.ejs#L50), [variante imagini](resurse/ImaginiGenerale/ImagineTask1Telefon.jpg)
- [ ] Etapa1.12 (0.075) În cadrul textului îndepliniți 3 dintre cerințele de mai jos, la alegere. Cod: [text semantic complet](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 marcați minim 3 cuvintele și sintagme cheie cu ajutorul tagului b. Cod: [taguri `b`](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 Marcați minim 2 cazuri de text idiomatic (termeni științifici, în altă limbă, termeni tehnici, de jargon, etc) cu tagul i. Trebuie să fie termeni relevanți pentru site. Cod: [tag `i`](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 Realizăti un text care anunță ceva urgent, important și marcați-l cu  tagul strong. Cod: [tag `strong`](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 În cadrul textului folosiți un cuvant în mod ironic, sau considerați că puneți accentul (la citire)  pe un cuvânt din text. Marcați cuvântul accentuat cu em. Cod: [tag `em`](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 marcați textul șters (corectat sau care nu mai e relevant) cu tagul s și textul inserat în loc cu tagul ins. Cod: [`s` și `ins`](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 marcați o abreviere (relevanta pentru site) cu tagul abbr și cu atributul title specificați sintagma abreviată. Cod: [tag `abbr`](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 Alegeti un termen relevat temei, dar mai putin cunoscut, dintre cei care apar pe site. Marcați acel termen definit cu dfn, si scrieți definiția pentru el. Cod: [tag `dfn`](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 marcați un citat relevant pentru conținutul site-ului cu tagul q. Cod: [tag `q`](views/pagini/index.ejs#L188)
  - [ ] Etapa1.12 marcați titlul unei lucrări citate cu tagul cite. Cod: [tag `cite`](views/pagini/index.ejs#L188)
- [ ] Etapa1.13 (0.1=5*0.02) Creați următoarele linkuri (folosind tagul `<a>`), cu mențiunea că trebuie să fie relevante în pagină. Cod: [linkuri în index](views/pagini/index.ejs#L198), [linkuri în footer](views/fragmente/footer.ejs#L35)
  - [ ] Etapa1.13 un link către o resursă externă (de exemplu un alt site cu temă relevantă pentru conținut). Acest link nu se va plasa in meniu. Linkul se va deschide intr-un tab nou. Cod: [link extern](views/pagini/index.ejs#L198)
  - [ ] Etapa1.13 un alt link către un element dintr-o resursă externă (referențiat prin id). Exemplu: http://ceva.com#referinta. Textul tagului `<a>` va fi chiar adresa indicată de link. Adresa trebuie să fie mai lunguță. Dacă linkul nu are loc pe rândul său, trebuie să se separe în bucăți trecând pe rând nou (vedeți exemplul din curs de la `<wbr>`). Cod: [link cu fragment și `wbr`](views/pagini/index.ejs#L198)
  - [ ] Etapa1.13 un link în footer care duce către începutul paginii. Cod: [link sus](views/fragmente/footer.ejs#L35)
  - [ ] Etapa1.13 un link care conține o imagine. La click pe imagine, se va deschide aceasta în tabul curent, într-o versiune mai mare. Cod: [imagine în link](views/pagini/index.ejs#L50)
  - [ ] Etapa1.13 un link de tip download, care va seta numele fișierului de descărcat la altul decât cel inițial (de exemplu, se numea poza.png dar se descarcă automat cu numele poza_descarcata.png). Pentru ca descărcarea să funcționeze, pagina html trebuie să funcționeze pe un server. Des©arcați extensia Live Server (pentru VSCode) și apasați pe "Go Live" care apare în dreapta-jos (poate necesita restart după instalare). Cod: [download PDF](views/pagini/index.ejs#L260)
- [ ] Etapa1.14 (0.05) Creați un iframe în pagină care conține un videoclip de youtube embedded (vedeți: https://developers.google.com/youtube/player_parameters). Imediat deasupra iframe-ului într-un tag div veți crea minim două linkuri (tagul `<a>`) către alte videoclipuri de youtube și un al treilea link către videoclipul de youtube deja încărcat în iframe. Toate aceste inkuri se vor deschide în iframe (vedetî exemplul de la curs). Cod: [iframe și linkuri video](views/pagini/index.ejs#L249)
- [ ] Etapa1.15 (0.1) Creați un tabel cu sens în site (de exemplu: cu oferte, cu programul de lucru, cu detalii despre evenimentele importante care urmează, cu date despre cei mai buni angajati, cu date despre niste proiecte în care a fost implicată firma pentru care faceți site-ul, cu date despre cele mai vândute produse etc.). Tabelul trebuie să fie împarțit în thead (antet), tbody, tfoot (fiecare conținând date relevante). În antet vor fi celule cu numele coloanelor (folosiți th). Tabelul trebuie să aibă minim 5 rânduri și 4 coloane. Minim una dintre celule va avea rowspan sau colspan setat la valoare diferită de 1. Tabelul va avea și descriere (caption). Cod: [tabel HTML](views/pagini/index.ejs#L98)
- [ ] Etapa1.16 (0.025) Creați în pagină mai multe zone de details și summary. Pot fi întrebări frecvente, pot fi niște oferte pentru care afișăm titlul și utilizatorul le deschide pe cele care îl interesează, pot fi secțiuni explicative etc. Cod: [details/summary](views/pagini/index.ejs#L274)
- [ ] Etapa1.17 (0.05) Folosiți în site tagul meter (de cel puțin doua ori în pagină) setănd o valoare existentă, minimul, maximul, de la ce punct se consideră valoare mică, de la ce punct se consideră valoare mare și care e valoarea optimă. Un tag meter va avea o valoare mică (până în limita low) iar celălalt valoare mare (peste valoarea atributului high). Exemple de folosire: număr de participanți confirmați la evenimente, review-uri date de ziare, utilizatori etc cu o notă din partea lor, numărul de clienți într-un anumit interval orar în raport cu capacitatea magazinului etc.). Cod: [meter în evenimente](views/pagini/index.ejs#L164)
- [ ] Etapa1.18 (0.1 =4* 0.025) În footer se vor adăuga cu ajutorul tagului address informații de contact. Cod: [address footer](views/fragmente/footer.ejs#L9)
  - [ ] Etapa1.18 telefon fictiv, marcat cu tagul `<a>` si URI Scheme-ul corespunzător. Cod: [telefon `tel:`](views/fragmente/footer.ejs#L12)
  - [ ] Etapa1.18 adresă fictivă care la click deschide o locatie pe Google Maps (locatia in mod normal ar corespunde cu adresa dar voi veti pune drept locatie in maps, Facultatea de Matematica si Informatica). Adresa fictivă va fi separată cu `<br>` pe două sau mai multe rânduri. Cod: [adresă + Maps](views/fragmente/footer.ejs#L15)
  - [ ] Etapa1.18 e-mail fictiv, marcat cu tagul `<a>` si URI Scheme-ul corespunzător în href. Cod: [email `mailto:`](views/fragmente/footer.ejs#L26)
  - [ ] Etapa1.18 Link care deschide o aplicatie de comunicare precum  whatsapp pentru chat. Cod: [WhatsApp](views/fragmente/footer.ejs#L30)
- [ ] Etapa1.19 (0.05) În footer se va adăuga informație de copyright, folosind tagul small, simbolul specific de copyright cu codul html necesar (forma &cod;) și data creării paginii scrisă în limba română și pusă în tagul time cu atributul datetime corespunzător (doar cu informații despre dată, nu și oră). Cod: [copyright footer](views/fragmente/footer.ejs#L39)
- [ ] Etapa1.20 (0.15) Cerință obligatorie! Pagina trebuie sa fie validă din punct de vedere sintactic. Deci verificați cu validatorul html. Validatorul va fi pregătit într-un tab, la prezentare, și pagina se va valida pe loc. Doar după ce s-a demonstrat că pagina e validă se începe prezentarea. Cod: [pagina HTML statică](html/index.html#L1), [pagina EJS generată](views/pagini/index.ejs#L1)

Se poate da bonus pentru o temă bine făcută sau pentru folosirea mai multor taguri decât minimul specificat (dar studentul trebuie să anunțe la prezentare că le-a folosit)

Evitați pentru moment să adăugați alte taguri fiindcă vor apărea în taskurile următoare.

### Bonusuri Etapa 1

- [ ] Etapa1.21 Bonus (0.05-0.2 in functie de complexitate) Folosirea unei formule scrise în MathML - formula trebuie să aibă sens în contextul site-ului. Cod: [formula MathML](html/index.html#L228)
- [ ] Etapa1.22 Bonus (0.05) Afișarea unui pdf în pagină cu ajutorul tagului `<embed>` sau `<object>`. Cod: [object PDF](views/pagini/index.ejs#L260)
- [ ] Etapa1.23 Bonus (0.2-0.3 in functie de complexitate) Crearea unei hărți de imagini,  folosind tagurile `<map>`,  `<area>`.
- [ ] Etapa1.24 Bonus (0.05) Adăugați pentru adresa facultății (de la un subpunct anterior) și un iframe cu locația marcată pe google maps. Cod: [iframe Google Maps](views/fragmente/footer.ejs#L23)
- [ ] Etapa1.25 Bonus (0.05) Crearea unui iframe în care se afișează pe rând (în mod automat) videoclipurile dintr-un playlist de pe youtube (playlist-ul va avea minim 2 videoclipuri), cu butoanele de controlare a videoclipurilor afișate. Playlist-ul se va relua automat de la început după redarea ultimului videoclip. Cerința se va rezolva doar din parametri în cadrul linkului youtube. Documentație: https://developers.google.com/youtube/player_parameters. Cod: [iframe video](views/pagini/index.ejs#L249)

## Etapa 2  (punctaj recomandat 0.7)

**Perioadă bonus:** 18.03. 2026  
**Perioadă punctaj normal:** 23.03.2026

### Taskuri etapa 2 (punctaj recomandat: 0.4)

Atentie - unele cerinte au enunt diferit pentru fiecare student (si sunt marcate printr-un link). Trebuie sa va inregistrati pe site pentru a le vedea.

Daca stilizarea dintr-o cerinta nu va place, puteti sa imi cereti o alta varianta (imi scrieti pe chat). Culorile din imaginile si videoclipurile date ca exemplu nu trebuie respectate (folositi culorile din schema cromatică aleasă de voi).
- [ ] Etapa2.1 (0.05) Se va face un repository local si se va pune proiectul pe Github. Cod: [.gitignore](.gitignore#L1), [package.json](package.json#L1)
- [ ] Etapa2.2 (0.05) Task schema cromatica: (cerință individuală). Cod: [schema cromatică în CSS](css/style.css#L1)
- [ ] Etapa2.3 (0.15) Task layout:   (cerință individuală). Cod: [layout grid responsive](css/grid.css#L32), [zonele HTML ale layoutului](views/pagini/index.ejs#L16)
- [ ] Etapa2.4 (0.25) Task design rudimentar. Cod: [variabile și zone vizuale](css/grid.css#L1), [secțiuni stilizate](css/grid.css#L39)
  - [ ] Etapa2.4 Folosind variabile css, să se adauge o spațiere în stânga și dreapta paginii, comprimând un pic conținutul, dar aerisind pagina. Spațierea trebuie să fie identică în cele două direcții. Spațierea va fi mai mică pe ecran mediu și de valoare minimă pe ecran mic. Cod: [variabile spațiere](css/grid.css#L1), [breakpointuri margin](css/grid.css#L102)
  - [ ] Etapa2.4 Folosiți gap pentru a realiza o spațiere între celulele gridului paginii. Spațierea trebuie să descrească pe ecran mediu și mic. Cod: [gap mare/mediu/mic](css/grid.css#L102)
  - [ ] Etapa2.4 Izolați vizual zonele paginii: header, footer, și zonele gridului folosind minim 3 dintre următoarele efecte css: background  de culoare (aleasă din schema cromatică) diferită pe zone diferite, border, colțuri rotunjite ale box-ului, box-shadow. Cod: [secțiuni izolate vizual](css/grid.css#L39), [header/footer](css/grid.css#L67)
  - [ ] Etapa2.4 Folosiți padding pentru a distanța textul din zone de granițele zonelor. Padding-ul ar trebui să fie egal pentru toate zonele de text. Folosiți variabile CSS în cazul în care nu puteți asigura acest lucru prin simplii selectori. Cod: [padding comun](css/grid.css#L39)
  - [ ] Etapa2.4 Elementele media (imagini, videoclipuri etc.) care vin cu o lățime presetată vor primi lățimea în procentaje, setând, totuși, o lățime maximă si minimă pentru ele, pentru a nu avea efecte vizuale nedorite. Aceste valori pot să difere în funcție de dimensiunea ecranului. Cod: [media responsive](css/grid.css#L88)
- [ ] Etapa2.5 (0.05) Task iconuri și font extern. Folosiți in prima pagină a site-ului un font extern prin Google API.  Folosiți în pagină, într-un loc relevant un icon static și unul animat (diferite de iconurile cerute în eventuale alte taskuri) din colecția Font Awesome (fie folosind kit - recomandat - fie folosind linkul CDN ca in exemplu: https://replit.com/@IrinaCiocan/curs4-exemple#fontawesome.html). Cod: [Google Fonts + Font Awesome](views/fragmente/head.ejs#L36), [iconuri în footer](views/fragmente/footer.ejs#L3)
- [ ] Etapa2.6 (0.05) Stilizare tabel: (cerință individuală). Cod: [CSS tabel](css/table.css#L1), [tabel HTML](views/pagini/index.ejs#L98)

#### Indicații de rezolvare

1. Pentru taskul cu valori alternate folosiți pseudoclasele :nth-child(odd), :nth-child(even) cu elementele cerute (td pentru celule(coloane) și tr pentru rânduri)
2. Proprietățile de care aveți nevoie sunt în special la CSS Styling Tables (w3schools.com)
3. Bara de scroll se poate realiza cu ajutorul proprietății overflow.

- [ ] Etapa2.7 (0.05) Task stilizare-taburi: (cerință individuală). Cod: [CSS taburi iframe](css/video.css#L31), [HTML taburi iframe](views/pagini/index.ejs#L249)

#### Indicatii de rezolvare

1. Creati un container în care puneti linkurile care se deschid in iframe (cel care are clasa "taburi-iframe" in exemplul de mai jos). De asemenea grupați containerul linkuri și iframe-ul într-un alt container (cel cu clasa container-iframe din exemplul de mai jos)

```html
<div class="container-iframe">
    <div class="taburi-iframe">
    <a href="https://www.youtube.com/embed/qtlhdIfojmc" target="ifr-video">Reteta tort vanilie</a>
    <a href="https://www.youtube.com/embed/dsJtgmAhFF4" target="ifr-video" >Reteta tort ciocolata</a>
    <a href="https://www.youtube.com/embed/Wtxbt-CpA2s" target="ifr-video" >Reteta tort căpșuni</a><br/>
    </div>         
    <iframe name="ifr-video" width="560" height="315" src="https://www.youtube.com/embed/qtlhdIfojmc" 
    frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>
```

2. Stilizati tagurile <a> sub forma de butoane (width si height setat, background, border)
3. Aplicati display:flex pe containerul care trebuie sa contina coloane (fie container-iframe, fie taburi-iframe in functie de cerinta)

- [ ] Etapa2.8 (0.05) Link top:  (cerință individuală). Cod: [HTML link top](views/fragmente/footer.ejs#L51), [CSS link top](css/arrow.css#L1)

#### Indicatie de rezolvare

Porniti de la exemplul: exemplu_layout-1 - Replit - cautati in html elementul cu id-ul "link-top", si fiul lui care e un div cu id-ul "triunghi". Preluati codul css pentru ele si il modificati pentru a obtine rezolvarea la acest task.
-
-
### Bonusuri Etapa 2

- [ ] Etapa2.9 (0.05 - 0.15 in functie de complexitate) Resetarea css-ului cu redefinirea spațierilor, dimensiunilor, culorilor, stilurilor bol si italic, eventual a bulleturilor și indicilor de listă, a stilului tabelelor). In afară de body și html care vor primi dimensiuni în unități fixe, toate celelalte elemente vor folosi unități relative. Se vor folosi variabile pentru valori care se repetă și depind logic unele de altele. Puteti folosi de exemplu: https://meyerweb.com/eric/tools/css/reset/ Resetarea css-ului se va face intr-un fisier separat. Cod: [box sizing/reset minimal](css/grid.css#L18), [variabile CSS](css/grid.css#L1)
- [ ] Etapa2.10 (0.05-0.1 in functie de complexitate) Stilizarea unei formule scrise în MathML: părți diferite din formulă trebuie să aibă stil diferit, de exemplu schimbarea culorii, a dimensiunii de font, italicizarea sau îngroșarea caracterelor etc. Cod: [MathML stilizat](html/index.html#L228)

## Etapa 3 (punctaj recomandat 0.4)

**Perioadă bonus:** 30.03.2026  
**Perioadă punctaj normal:** 02.04.2026

### Taskuri etapa 3

Atentie - unele cerinte au enunt diferit pentru fiecare student (si sunt marcate printr-un link). Trebuie sa va inregistrati pe site pentru a le vedea.


- [ ] Etapa3.1 (0.25) Task meniu: (cerință individuală). Cod: [HTML meniu](views/fragmente/header.ejs#L27), [SCSS meniu](scss/menu.scss#L1), [CSS compilat meniu](css/menu.css#L1)
- [ ] Etapa3.2 (0.15)  Stil printare  (cerință individuală). Cod: [includere print.css](views/fragmente/head.ejs#L36), [CSS printare](css/print.css#L1), [banner print](views/fragmente/footer.ejs#L43)


### Bonusuri Etapa 3

- [ ] Etapa3.3 (0.05) Icon-ul meniului "hamburger" să fie creat cu 3 divuri/span (eventual puse într-un div container în locul unei imagini), cele 3 divuri vor primi background, width și height pentru a simula dreptunghiuri și vor fi pozitionate absolut în interiorul containerului. Cod: [span-uri hamburger](views/fragmente/header.ejs#L5), [stil bare hamburger](css/menu.css#L119)
- [ ] Etapa3.4 (0.05) Cand se trece pe ecran mic și apare iconul pentru meniu, apariția să fie făcută printr-o animație asupra divurilor care să implice schimbarea tuturor următoarelor proprietăți: culoarea celor 3 bare, o transformare geometrică, opacitate. Puteți schimba și alte proprietăți dacă doriți. Animația trebuie să aibă minim 3 cadre cheie. Cod: [keyframes hamburger](css/menu.css#L32), [aplicare animație](css/menu.css#L119)
- [ ] Etapa3.5 (0.05) Pentru bonusul anterior, fiecare bară din hamburger-menu să aibă asociată o animație, însă animațiile să înceapă succesiv cu o diferența de t milisecunde (de exemplu t=300). Delayurile diferite în cadrul animației se vor genera cu o instrucțiune for scrisă în sass. Cod: [delay-uri compilate](css/menu.css#L1), [SCSS meniu](scss/menu.scss#L1)

## Etapa 4




### Taskuri etapa 4 (punctaj recomandat 1p)

#### (1p)Trecerea site-ului pe node și crearea de fișiere EJS conform  cerințelor

1. [ ] Etapa4.1 În folderul proiectului dați comanda "npm init" și setatți numele, autorul, descrierea și cuvintele cheie pentru proiectul vostru. Instalați express și ejs. Cod: [package.json](package.json#L1)
2. [ ] Etapa4.2 Se va crea în rădăcina proiectului un fișier index.js. În el se va crea un obiect server express care va asculta pe portul 8080. (sau alt port daca aveti deja folosit 8080). Cod: [creare server Express](index.js#L12), [pornire server](index.js#L1904)
3. [ ] Etapa4.3 Să se afișeze calea folderului în care se găsește fișierul index.js (__dirname), calea fișierului (__filename) și folderul curent de lucru (process.cwd()). Sunt __dirname și process.cwd() același lucru întotdeauna? Cod: [afișări cale proiect](index.js#L41)
4. [ ] Etapa4.4 Se va folosi EJS pentru generarea (randarea) paginilor. Se va face un folder numit views în rădăcina proiectului. În el veți face un folder numit pagini (care conține paginile întregi) și altul numit fragmente (care conține părți de pagini (bucățele de cod html) ce pot fi refolosite pe mai multe pagini). Instalați în Visual Studio Code extensia EJS language support. Cod: [setare view engine și folder views](index.js#L41), [views/pagini/index.ejs](views/pagini/index.ejs#L1), [views/fragmente/head.ejs](views/fragmente/head.ejs#L1)
5. [ ] Etapa4.5 Din index (care va fi redenumit index.ejs) se vor decupa headerul și footerul și se vor pune în ejs-uri separate. De asemenea se va decupa partea de head care conține codul care nu se schimbă în funcție de pagină (de exemplu, tagul meta cu encodingul sau autorul, includerea faviconului, fișierelor css generale (nu specifice paginii) a scripturilor generale etc). Se va folosi funcția include() în fișierele ejs, pentru a include toate aceste fragmente în pagini. Cod: [include-uri în index.ejs](views/pagini/index.ejs#L4), [head.ejs](views/fragmente/head.ejs#L1), [header.ejs](views/fragmente/header.ejs#L1), [footer.ejs](views/fragmente/footer.ejs#L1)
6. [ ] Etapa4.6 Se va realiza (dacă nu l-ați făcut deja) un folder special cu toate resursele site-ului (în stilul exemplului de la curs în care am pus toate fișierele statice, precum imagini, fișiere de stil, videoclipuri etc în folderul "resurse"). Numele folderului îl decideți voi, însă va trebui să fie structurat, de asemenea, în subfoldere în funcție de tipul și modul de utilizarea al fișierelor. Se va defini în program acest folder ca fiind static. Cod: [foldere statice Express](index.js#L41), [folder resurse](resurse)
7. [ ] Etapa4.7 Se vor schimba căile fișierelor-resursă folosite în pagini, astfel încât să nu mai fie relative ci stil cerere către server (de exemplu, /resurse/stiluri/ceva.css în loc de, de exemplu, ../resurse/stiluri/ceva.css). Cod: [căi absolute în head](views/fragmente/head.ejs#L18), [căi absolute în index](views/pagini/index.ejs#L50)
8. [ ] Etapa4.8 Prima pagină (index) trebuie să se poată accesa atât cu localhost:8080 cât și cu localhost:8080/index,  localhost:8080/home. Realizați acest lucru folosind un vector în apelul app.get() care transmite pagina principală. Cod: [ruta `/`, `/index`, `/home`](index.js#L1754)
9. [ ] Etapa4.9 Veți declara un app.get() general pentru calea "/*", care tratează orice cerere de forma /pagina randând fișierul pagina.ejs (unde "pagina" e un nume generic și trebuie să funcționeze pentru orice string). Atenție, acest app.get() trebuie să fie ultimul în lista de app.get()-uri.  Dacă pagina cerută nu există, se va randa o pagină specială de eroare 404 (în modul descris mai jos). Cod: [ruta generală](index.js#L1886)
10. [ ] Etapa4.10 Se va da ca argument în funcția render o funcție callback function(eroare, rezultatRandare) care, în cazul în care mesajul erorii începe cu "Failed to lookup view" va afișa pagina pentru eroarea 404 (vezi mai jos). în cazul în care e altă eroare va afișa pagina de eroare generică (vezi mai jos), iar dacă nu sunt erori va trimite către client rezultatul randării. Cod: [callback `render`](index.js#L1886)
11. [ ] Etapa4.11 Pentru randarea erorilor, veți folosi un fișier json, numit erori.json. Acesta va avea următoarele proprietăți: Cod: [erori.json](erori.json#L1), [inițializare erori](index.js#L96)
    - cale_baza: calea la care se găsesc imaginile corespunzătoare erorilor
    - eroare_default: va fi un obiect JSON cu proprietățile: titlu (titlul paginii de eroare), text, imagine
    - info_erori: un vector de obiecte. fiecare obiect descrie o eraore și are proprietățile: identificator (un cod numeric; pentru erorile http, precum 403, 404 e chiar codul http), status (boolean prin care indicăm dacă trebuie alt cod status decât 200 pentru răspuns), titlu (titlul erorii, pus in heading), text (descrierea erorii),  imagine(o imagine descriptiva pentru eroare; se va da calea relativa la cale_baza). Se vor adăuga în proiect în calea specificată în cale_baza imagini pentru erorile definite.
12. [ ] Etapa4.12 Se va crea un template (eroare.ejs) cu ajutorul căruia să se afișeze erorile. Acesta va avea, preluate din locals, titlul, textul imaginea erorii. Cod: [template eroare](views/pagini/eroare.ejs#L1)
13. [ ] Etapa4.13 Se va crea o variabila globala numita obGlobal de tip obiect. Aceasta va avea o proprietate numita obErori, implicit cu valoare null. Se va crea o funcție, numita initErori(), fară parametri, care citește JSON-ul cu erorile și creează un obiect corespunzător lui cu toate datele erorilor (pentru a le avea încărcate în memorie), acest obiect va fi salvat in proprietatea obErori a variabilei obGlobal. Pentru fiecare eroare, se va seta calea absoluta in proprietatea imagine (folosind proprietatea cale_baza). Cod: [`obGlobal` și `initErori`](index.js#L96)
14. [ ] Etapa4.14 Se va crea o funcție de afișare a erorilor, numita afisareEroare() care va primi un obiect de tip Response, identificatorul, titlul, textul și imaginea erorii. În cazul în care există o eroare cu acel identificator, și titlul, textul și imaginea nu sunt precizate, se preiau datele încărcate din JSON pentru afișarea erorii. Dacă una dintre cele 3 proprietăți ale erorii e dată ca argument în funcție, are prioritate asupra datelor din JSON și se va afișa în pagină (de exemplu dacă titlul e dat ca argument, se afișează argumentul nu titlul citit din JSON). În cazul în care identificatorul nu se specifică, se afișează o pagină de eroare cu datele din eroare_default, însă tot cu posibilitatea de a afișa titlul, textul și imaginea din argumente, dacă sunt precizate. Cod: [funcția `afisareEroare`](index.js#L1268)
15. [ ] Etapa4.15 Veți mai face încă o pagină (cu puțin text sau imagini, ca să aibă conținut), de exemplu o pagină cu descrierea site-ului sau istoricul său, al firmei virtuale pentru care este făcut etc. Această pagină trebuie să poată fi accesată prin meniu (linkul să fie corect și să transmită o cerere de tip get). Nu faceti încă pagina de produse, findcă pe acelea le preluăm din baza de date. Nici paginile de înregistrare sau login, fiindca le tratăm separat. Cod: [pagina Despre](views/pagini/despre.ejs#L15), [link Despre în meniu](views/fragmente/header.ejs#L43)
16. [ ] Etapa4.16 În zona din layout de date despre utilizator vom afișa ip-ul utilizatorului (prin program). Deocamdată, site-ul fiind local, veți vedea mereu ip-ul de localhost (adică ::1). Ip-ul real se va vedea când adăugați site-ul pe Internet. Cod: [locals comune cu IP](index.js#L691), [afișare IP în index](views/pagini/index.ejs#L232)
17. [ ] Etapa4.17 La o cerere către o cale din /resurse(de exemplu,localhost:8080/resurse/css/ ) fără fișier specificat (către folderul care ar conține fișierul) se va returna eroarea 403 Forbidden. Pagina de 403 va avea format similar cu cea de 404, folosind același template (eroare.ejs), dar textul și imaginea schimbate corespunzător, preluate din JSON. Cod: [rută `/resurse`](index.js#L1870), [date 403 în JSON](erori.json#L1)
18. [ ] Etapa4.18 La cererea oricărui fișier cu extensia ejs se va transmite o eroare de tip 400 Bad Request. Pagina de 400 va folosi același template (eroare.ejs), dar textul și imaginea schimbate corespunzător, preluate din JSON. Cod: [rută `.ejs`](index.js#L1886), [date 400 în JSON](erori.json#L1)
19. [ ] Etapa4.19 Să se adauge un app.get() pentru "/favicon.ico". Uneori browserele cer favicon pentru diverse răspunsuri primite de la server (nu neapărat fisiere html, unde putem specifica faviconul prin taguri link). Pentru această cerere vom trimite un favicon cu metoda sendFile(). Cod: [rută favicon](index.js#L1864)
20. [ ] Etapa4.20 Proiectul nostru va folosi niște foldere în care generează fișiere. Scrieți un vector cu numele folderelor de creat , numit vect_foldere, (vectorul va conține numele folderelor: "temp", "logs", "backup", "fisiere_uploadate"). Se va itera prin vector și se va testa dacă folderele există. Dacă un folder nu există, este creat. Peste tot unde aveți concatenare de căi folosiți path.join(). Cod: [vector foldere generate](index.js#L65)

- [ ] Etapa4.21 (0.05) Task video (cerință individuală). Cod: [video local în pagină](views/pagini/index.ejs#L67), [CSS video](css/video.css#L1), [subtitrare RO](resurse/subtritari/subtitrare_ro.vtt#L1), [subtitrare EN](resurse/subtritari/subtitrare_en.vtt#L1)
- [ ] Etapa4.22 (0.05) Task linkuri  (cerință individuală). Cod: [stilizare linkuri](css/style.css#L43), [linkuri în conținut](views/pagini/index.ejs#L198)
- [ ] Etapa4.23 (0.05) Adăugați în .gitignore folderul node_modules împreună cu cele create de aplicație (subpunctul 20). Cod: [.gitignore](.gitignore#L1), [foldere generate](index.js#L65)

## Etapa 5

Perioadă bonus: 24.04.2026  
Perioadă punctaj normal: 27.04.2026

### Etapa 5 (1.1p)

- [ ] Etapa5.1 (0.35) Galeria statică (cerință individuală). Cod: [fragment galerie statică](views/fragmente/galerie-statica.ejs#L1), [pagina galerie statică](views/pagini/galerie-statica.ejs#L15), [CSS galerie statică](css/galerie-statica.css#L1), [pregătire imagini galerie](index.js#L487)
- [ ] Etapa5.2 (0.25) Compilare automată SCSS. Cod: [funcții compilare SCSS](index.js#L153), [watch SCSS](index.js#L200)
  1. [ ] Etapa5.2 În obiectul global se definesc proprietățile `folderScss` și `folderCss`, cu căi dependente de `__dirname`; folderul `backup` este în lista folderelor create automat. Cod: [`obGlobal.folderScss/folderCss`](index.js#L96), [foldere generate](index.js#L65)
  2. [ ] Etapa5.2 Funcția `compileazaScss(caleScss, caleCss)` compilează un fișier SCSS în CSS cu pachetul `sass`; căile absolute se folosesc direct, iar cele relative sunt raportate la `folderScss`, respectiv `folderCss`. Dacă lipsește calea CSS, se folosește același nume cu extensia `.css`. Cod: [`compileazaScss`](index.js#L153)
  3. [ ] Etapa5.2 Înainte de compilare se copiază CSS-ul vechi în subcalea `resurse/css` a folderului `backup`; folderele necesare se creează automat și se afișează mesaj de eroare la eșec. Cod: [`salveazaBackupCss`](index.js#L138)
  4. [ ] Etapa5.2 La pornirea serverului se compilează toate fișierele SCSS din `folderScss`. Cod: [`compileazaToateScss`](index.js#L187), [apel la pornire](index.js#L381)
  5. [ ] Etapa5.2 Cu `fs.watch()` se urmăresc modificările/creările de fișiere SCSS și se recompilază automat CSS-ul asociat. Cod: [`urmaresteScss`](index.js#L200)
- [ ] Etapa5.3 (0.25) Customizare Bootstrap prin `custom.scss`. Cod: [custom.scss](scss/custom.scss#L1), [custom.css inclus primul](views/fragmente/head.ejs#L18)
  - [ ] Etapa5.3 culori de background pentru minim 2 teme. Cod: [custom.scss](scss/custom.scss#L1), [custom.css](css/custom.css#L2)
  - [ ] Etapa5.3 culori de font. Cod: [custom.scss](scss/custom.scss#L1)
  - [ ] Etapa5.3 dimensiuni de ecran diferite pentru ecrane medii și mari. Cod: [custom.scss](scss/custom.scss#L1)
  - [ ] Etapa5.3 raze de border. Cod: [custom.scss](scss/custom.scss#L1)
  - [ ] Etapa5.3 dimensiuni pentru headinguri. Cod: [custom.scss](scss/custom.scss#L1)
  - [ ] Etapa5.3 familia de font implicită. Cod: [custom.scss](scss/custom.scss#L1), [font inclus în head](views/fragmente/head.ejs#L36)
  - [ ] Etapa5.3 încă una sau mai multe variabile alese. Cod: [custom.scss](scss/custom.scss#L1)
  - [ ] Etapa5.3 CSS-ul Bootstrap trebuie inclus primul, iar site-ul trebuie corectat dacă stilurile implicite afectează aspectul. Cod: [includere custom.css primul](views/fragmente/head.ejs#L18)
- [ ] Etapa5.4 (0.25) Efecte CSS, alese astfel încât să însumeze 0.25p. Cod: [efecte în style.css](css/style.css#L94), [extra-style.css](css/extra-style.css#L1)
  - [ ] Etapa5.4 (0.05) Duotone (cerință individuală). Cod: [element duotone](views/pagini/index.ejs#L63), [CSS duotone](css/style.css#L133)
  - [ ] Etapa5.4 (0.15) Reflexie text (cerință individuală). Cod: [h1 cu `data-text`](views/fragmente/header.ejs#L1), [CSS reflexie](css/style.css#L177)
  - [ ] Etapa5.4 (0.025) Text pe coloane cu `column-count`, o coloană pe ecran mediu/mic și `column-rule`. Cod: [coloane announcements](css/style.css#L32)
  - [ ] Etapa5.4 (0.025) Stilizare `::selection` cu minim 2 proprietăți bazate pe schema cromatică. Cod: [`::selection`](css/style.css#L20)
  - [ ] Etapa5.4 (0.05) Text care se plimbă prin animație `keyframes`, responsive. Cod: [ofertă animată](css/style.css#L216)
  - [ ] Etapa5.4 (0.05) Background fix la scroll cu `background-attachment`, imagine schimbată prin animație. Cod: [extra-style.css](css/extra-style.css#L1)
  - [ ] Etapa5.4 (0.05) Tabel responsive conform exemplului, minim 4 coloane, fără `rowspan`/`colspan`. Cod: [tabel produse](views/pagini/produse.ejs#L186), [CSS produse](css/produse.css#L1)
  - [ ] Etapa5.4 (0.025) Tabel transpus prin media query pe o dimensiune de ecran. Cod: [CSS produse responsive](css/produse.css#L1)
  - [ ] Etapa5.4 (0.1) Stilizare `hr` (cerință individuală). Cod: [separator în HTML](views/pagini/index.ejs#L188), [CSS hr](css/style.css#L94)
  - [ ] Etapa5.4 (0.05) Videoclip care se comportă ca background. Cod: [video local](views/pagini/index.ejs#L67), [CSS video](css/video.css#L1)

### Bonusuri Etapa 5

- [ ] Etapa5.5 Bonus 1: (0.5) Galerie animată (cerință individuală). Cod: [fragment galerie animată](views/fragmente/galerie-animata.ejs#L1), [generare CSS galerie animată](index.js#L524), [CSS galerie animată](css/galerie-animata.css#L1)
- [ ] Etapa5.6 Bonus 2: Efecte CSS suplimentare peste cele 0.25p. Cod: [duotone](css/style.css#L133), [reflexie](css/style.css#L177), [hr](css/style.css#L94)
- [ ] Etapa5.7 Bonus 3: (0.05) Backup-urile CSS generate la compilarea SCSS să conțină timestamp în nume. Cod: [funcții backup CSS](index.js#L133)
- [ ] Etapa5.8 Bonus 4: (0.025) Corectarea compilării SCSS pentru fișiere cu puncte în nume, de exemplu `stil.frumos.scss`. Cod: [rezolvare nume CSS din basename/extname](index.js#L123)
- [ ] Etapa5.9 Bonus 5: Verificarea JSON-ului de imagini la pornirea serverului. Cod: [verificare galerie JSON](index.js#L354), [galerie.json](resurse/galerie/galerie.json#L1)
  1. [ ] Etapa5.9 (0.025) Folderul specificat în `cale_galerie` există. Cod: [verificare folder galerie](index.js#L354), [galerie.json](resurse/galerie/galerie.json#L1)
  2. [ ] Etapa5.9 (0.025) Toate fișierele imagine din lista JSON există în sistemul de fișiere. Cod: [verificare fișiere imagine](index.js#L354), [galerie.json](resurse/galerie/galerie.json#L1)

## Etapa 6

### Taskuri etapa 6 (baza de date + JavaScript introductiv) - afișarea produselor (punctaj recomandat 1.75p)

- [ ] Etapa6.1 (0.05) Corectarea linkurilor din meniu, dacă nu s-a făcut deja. Cod: [linkuri meniu](views/fragmente/header.ejs#L27)
- [ ] Etapa6.2 (1.2p) Afișare + sortare/filtrare/calculare pentru produse (cerință individuală). Cod: [rută produse](index.js#L1769), [pagina produse](views/pagini/produse.ejs#L16), [JS produse](resurse/js/produse.js#L1), [SQL produse](sql/produse.sql#L1)
- [ ] Etapa6.3 (0.3p, câte 0.05 fiecare) Stilizare inputuri pe pagina de produse cu Bootstrap și customizări SASS. Cod: [inputuri produse](views/pagini/produse.ejs#L24), [CSS produse](css/produse.css#L1), [custom.scss](scss/custom.scss#L1)
  1. [ ] Etapa6.3 Butoanele de filtrare/sortare/resetare sunt stilizate cu tema Bootstrap customizată, au rază și grosime de border definite în SASS, sunt dimensionate cu clase Bootstrap și au iconuri Bootstrap Icons; pe ecran mic se afișează doar iconurile. Cod: [butoane produse](views/pagini/produse.ejs#L114), [custom.scss](scss/custom.scss#L1), [CSS produse](css/produse.css#L1)
  2. [ ] Etapa6.3 Textarea are floating label Bootstrap; la validare eșuată se setează `is-invalid` prin JavaScript și se corectează automat când valoarea devine validă. Cod: [textarea floating label](views/pagini/produse.ejs#L104), [validare `is-invalid`](resurse/js/produse.js#L127)
  3. [ ] Etapa6.3 Checkboxurile sau radiourile sunt stilizate ca toggle buttons Bootstrap, cu stare deselectată `btn-outline` și stare selectată colorată. Cod: [radio/checkbox toggle](views/pagini/produse.ejs#L52)
  4. [ ] Etapa6.3 Inputurile sunt așezate ordonat cu grid Bootstrap (`row`, `col`, clase responsive). Cod: [grid Bootstrap filtre](views/pagini/produse.ejs#L35)
  5. [ ] Etapa6.3 Butonul de schimbare a temei este switch Bootstrap cu icon soare/lună și același comportament. Cod: [theme switch](views/fragmente/header.ejs#L12), [JS temă](resurse/js/tema.js#L1)
  6. [ ] Etapa6.3 Pentru `range`, prin variabile Bootstrap SCSS se schimbă dimensiunea thumb-ului la 150% din font-size-ul HTML, culoarea thumb-ului și culoarea sliderului. Cod: [range input](views/pagini/produse.ejs#L42), [custom.scss](scss/custom.scss#L1)
- [ ] Etapa6.4 (0.2p) Light/dark theme cu variabile CSS; tema se schimbă dintr-un buton cu icon soare/lună, se memorează în `localStorage` și se păstrează pe restul paginilor. Cod: [theme switch](views/fragmente/header.ejs#L12), [JS temă localStorage](resurse/js/tema.js#L1), [variabile temă sepia](css/style.css#L643)

### Bonusuri Etapa 6

- [ ] Etapa6.5 Bonus 1: Generarea atributelor și etichetelor inputurilor din baza de date, pentru până la 8 tipuri distincte de input. Cod: [opțiuni filtre generate](index.js#L1060), [inputuri produse](views/pagini/produse.ejs#L24)
- [ ] Etapa6.6 Bonus 2: (0.15p) Alegere între 3 sau mai multe teme, memorată în `localStorage`. Cod: [select temă](views/fragmente/header.ejs#L20), [JS temă](resurse/js/tema.js#L1)
- [ ] Etapa6.7 Bonus 3: (0.05p) Mesaj când nu există produse conform filtrării curente. Cod: [mesaj fără produse](views/pagini/produse.ejs#L146), [afișare mesaj JS](resurse/js/produse.js#L193)
- [ ] Etapa6.8 Bonus 4: Filtrare `onchange` pentru filtrele existente. Cod: [event listeners input/change](resurse/js/produse.js#L378)
- [ ] Etapa6.9 Bonus 5: (0.5p) Paginare pentru produse/utilizatori/comenzi. Cod: [nav paginare](views/pagini/produse.ejs#L232), [logică paginare](resurse/js/produse.js#L193)
- [ ] Etapa6.10 Bonus 6: (0.5p) Trei butoane per produs: păstrează pe ecran, șterge temporar din afișarea curentă, șterge pe durata sesiunii cu `sessionStorage`. Cod: [butoane produs](views/pagini/produse.ejs#L170), [logică acțiuni produs](resurse/js/produse.js#L320)
- [ ] Etapa6.11 Bonus 7: (0.15p) Căutare insensibilă la diacritice pentru text/textarea. Cod: [normalizare diacritice](resurse/js/produse.js#L35)
- [ ] Etapa6.12 Bonus 8: (0.35p) Utilizatorul poate alege cele două chei de sortare din minim 3 valori. Cod: [selecturi sortare](views/pagini/produse.ejs#L120), [sortare pe chei](resurse/js/produse.js#L236)
- [ ] Etapa6.13 Bonus 9: (0.5p) Imagini multiple pe pagina proprie a produsului, cu butoane sau carusel Bootstrap. Cod: [imagini multiple produs](views/pagini/produs.ejs#L24), [pregătire imagini multiple](index.js#L939), [JS schimbare imagine](resurse/js/comparare.js#L1)
- [ ] Etapa6.14 Bonus 10a: (0.5p) Filtrare și sortare la nivel de server prin formular. Cod: [endpoint produse server](index.js#L1831)
- [ ] Etapa6.15 Bonus 10b: (+0.1p) Trimiterea datelor de filtrare/sortare cu `fetch()`. Cod: [fetch către `/api/produse`](resurse/js/produse.js#L401)
- [ ] Etapa6.16 Bonus 11: (0.4p) Modal box cu datele produsului la click pe container. Cod: [modal produs rapid](resurse/js/produse.js#L336)
- [ ] Etapa6.17 Bonus 12: (1.2p) Sistem de oferte în `oferte.json`, generare periodică, afișare pe prima pagină cu timer, preț redus în produse și ștergere oferte expirate. Cod: [oferte.json](resurse/json/oferte.json#L1), [logică oferte server](index.js#L860), [afișare ofertă](views/pagini/index.ejs#L18), [timer ofertă](resurse/js/oferte.js#L1)
- [ ] Etapa6.18 Bonus 13: (0.15p) Ștergerea periodică a fișierelor vechi din `backup`. Cod: [`curataBackupuriVechi`](index.js#L379)
- [ ] Etapa6.19 Bonus 14: (0.3p) Marcarea celui mai ieftin produs din fiecare categorie. Cod: [marcare produse](index.js#L915), [badge cel mai ieftin](views/pagini/produse.ejs#L179)
- [ ] Etapa6.20 Bonus 15: (0.05p) Afișarea numărului total de produse afișate, actualizat după filtrări. Cod: [număr produse](views/pagini/produse.ejs#L31), [actualizare număr](resurse/js/produse.js#L193)
- [ ] Etapa6.21 Bonus 16: (0.3p) Produse similare pe pagina produsului unic. Cod: [produse similare](views/pagini/produs.ejs#L81), [rută produs unic](index.js#L1790)
- [ ] Etapa6.22 Bonus 17: (1p) Seturi de produse cu tabele `seturi` și `asociere_set`, pagină de seturi și preț redus calculat. Cod: [SQL seturi](sql/produse.sql#L1), [logică seturi](index.js#L946), [pagina seturi](views/pagini/seturi.ejs#L15)
- [ ] Etapa6.23 Bonus 18: (0.2p) Marcaj pentru produse noi și secțiune cu cele mai noi produse pe prima pagină. Cod: [marcare produse noi](index.js#L915), [produse noi pe index](views/pagini/index.ejs#L216)
- [ ] Etapa6.24 Bonus 19: (0.2p) Orarul vizibil pe orice pagină într-un container închis/deschis, cu ziua curentă marcată și status deschis/închis. Cod: [fragment orar](views/fragmente/orar.ejs#L1), [JS orar](resurse/js/orar.js#L1), [include orar în footer](views/fragmente/footer.ejs#L48)
- [ ] Etapa6.25 Bonus 20: (1.5p) Compararea a două produse. Cod: [JS comparare](resurse/js/comparare.js#L1), [buton comparare produse](views/pagini/produse.ejs#L170)
  - [ ] Etapa6.25 buton `compară` pe pagina fiecărui produs și în tabelul/lista de produse. Cod: [buton compară în listă](views/pagini/produse.ejs#L170), [buton compară produs](views/pagini/produs.ejs#L62)
  - [ ] Etapa6.25 container fix `container-comparare` pentru primul produs. Cod: [CSS container comparare](css/style.css#L293), [JS comparare](resurse/js/comparare.js#L1)
  - [ ] Etapa6.25 containerul persistă pe paginile cu produse și la reîncărcare, dar dispare după o zi de inactivitate. Cod: [persistență comparare](resurse/js/comparare.js#L1)
  - [ ] Etapa6.25 produsele pot fi șterse din lista de comparare. Cod: [ștergere din comparare](resurse/js/comparare.js#L1)
  - [ ] Etapa6.25 la două produse selectate se dezactivează butoanele de comparare și apare mesaj informativ. Cod: [limitare la două produse](resurse/js/comparare.js#L1)
  - [ ] Etapa6.25 butonul `afișează` deschide o fereastră cu tabel comparativ al caracteristicilor. Cod: [fereastră comparare](resurse/js/comparare.js#L1)

## Etapa 7

Perioadă bonus: 25.05.2026  
Perioadă punctaj normal: 02.06.2026

### Taskuri etapa 7 - Bootstrap avansat, cookie-uri, pregătirea sistemului de utilizatori

- [ ] Etapa7.1 (0.3p) `bootstrap_js_`. Cod: [accordion Bootstrap](views/pagini/produse.ejs#L201), [persistență accordion](resurse/js/produse.js#L401)
  - [ ] Etapa7.1 componentă Bootstrap Accordion pentru descrierea produselor. Cod: [accordion produs](views/pagini/produse.ejs#L201)
  - [ ] Etapa7.1 acordeoanele sunt inițial închise. Cod: [clasa `collapsed`](views/pagini/produse.ejs#L201)
  - [ ] Etapa7.1 starea deschis/închis este memorată în `localStorage`. Cod: [localStorage accordion](resurse/js/produse.js#L401)
  - [ ] Etapa7.1 la refresh, acordeoanele apar cum le-a lăsat utilizatorul. Cod: [restaurare accordion](resurse/js/produse.js#L401)
- [ ] Etapa7.2 (0.3p) `animatie-banner`. Cod: [banner footer](views/fragmente/footer.ejs#L58), [CSS banner](css/style.css#L434), [JS cookie banner](resurse/js/cookies-banner.js#L1)
  - [ ] Etapa7.2 banner fix în stânga jos. Cod: [HTML banner](views/fragmente/footer.ejs#L58), [CSS banner](css/style.css#L434)
  - [ ] Etapa7.2 pătrat cu latura raportată la lățimea ecranului. Cod: [dimensiuni banner](css/style.css#L434)
  - [ ] Etapa7.2 animație de scalare/opacitate/background pe ecran mare. Cod: [`@keyframes aparitie-banner`](css/style.css#L502)
  - [ ] Etapa7.2 static pe ecran mediu și mic. Cod: [media query banner](css/style.css#L525)
  - [ ] Etapa7.2 buton `Ok` care setează cookie pentru acceptare. Cod: [buton banner](views/fragmente/footer.ejs#L58), [setare cookie](resurse/js/cookies-banner.js#L55)
  - [ ] Etapa7.2 funcții `deleteCookie(nume)` și `deleteAllCookies()`. Cod: [funcții cookie](resurse/js/cookies-banner.js#L18)
  - [ ] Etapa7.2 cookie suplimentar pentru ultima pagină/produs accesat. Cod: [cookie navigare/produs](resurse/js/cookies-banner.js#L18)
- [ ] Etapa7.3 (0.5p) Clasa `AccesBD`. Cod: [module/accesbd.js](module/accesbd.js#L1)
  - [ ] Etapa7.3 singleton. Cod: [singleton `AccesBD`](module/accesbd.js#L8)
  - [ ] Etapa7.3 inițializare conexiune PostgreSQL. Cod: [init conexiune](module/accesbd.js#L21)
  - [ ] Etapa7.3 metode `select`, `selectAsync`, `update`, `insert`, `delete`. Cod: [metode acces BD](module/accesbd.js#L66)
  - [ ] Etapa7.3 suport bonus pentru grupuri de condiții `OR`. Cod: [`conditiiWhere`](module/accesbd.js#L50)
- [ ] Etapa7.4 (0.05p) `drepturi.js`. Cod: [module/drepturi.js](module/drepturi.js#L1)
  - [ ] Etapa7.4 obiect `Drepturi` cu minim 7 drepturi, exportat. Cod: [drepturi.js](module/drepturi.js#L1)
- [ ] Etapa7.5 (0.25p) `roluri.js`. Cod: [module/roluri.js](module/roluri.js#L1)
  - [ ] Etapa7.5 clase `Rol`, `RolClient`, `RolAdmin`, `RolModerator`, `RolManagerProduse`. Cod: [clase roluri](module/roluri.js#L1)
  - [ ] Etapa7.5 factory `RolFactory.creeazaRol(tip)`. Cod: [RolFactory](module/roluri.js#L1)
- [ ] Etapa7.6 (0.7p) `utilizator.js`. Cod: [module/utilizator.js](module/utilizator.js#L1)
  - [ ] Etapa7.6 proprietăți pentru tabela `utilizatori`. Cod: [clasa Utilizator](module/utilizator.js#L1)
  - [ ] Etapa7.6 validări. Cod: [validări Utilizator](module/utilizator.js#L1)
  - [ ] Etapa7.6 metode salvare/modificare/ștergere/căutare. Cod: [metode Utilizator](module/utilizator.js#L1)
  - [ ] Etapa7.6 `areDreptul`. Cod: [`areDreptul`](module/utilizator.js#L1)
  - [ ] Etapa7.6 `trimiteMail`. Cod: [`trimiteMail`](module/utilizator.js#L1)
- [ ] Etapa7.7 (0.3p) JSDoc pentru clasele și funcțiile proprii. Cod: [JSDoc AccesBD](module/accesbd.js#L4), [JSDoc cookies](resurse/js/cookies-banner.js#L1), [JSDoc Utilizator](module/utilizator.js#L1)

## Etapa 8

Perioadă bonus / predare: 02.06.2026

### Taskuri etapa 8 - Înregistrare utilizatori, login, logout

- [ ] Etapa8.1 `sistem_utilizatori`. Cod: [rute utilizatori în index.js](index.js#L1310), [model Utilizator](module/utilizator.js#L1), [formular înregistrare](views/pagini/inregistrare.ejs#L11)
  - [ ] Etapa8.1 tabel `utilizatori` cu `id`, `username`, `nume`, `prenume`, `email`, `parola`, `data_nasterii`, `data_inregistrare`, `culoare_chat`, `rol`, `tema_site`, `imagine`. Cod: [SQL utilizatori](sql/produse.sql#L1), [model Utilizator](module/utilizator.js#L1)
  - [ ] Etapa8.1 formular de înregistrare cu validări client-side și server-side. Cod: [formular înregistrare](views/pagini/inregistrare.ejs#L11), [validări client](resurse/js/utilizatori.js#L1), [validări server](index.js#L1214)
  - [ ] Etapa8.1 regula username: maxim 10 caractere, începe cu literă și ultimele 4 caractere sunt cifre. Cod: [validare username](index.js#L1214), [validări Utilizator](module/utilizator.js#L1)
  - [ ] Etapa8.1 două validări suplimentare: nume/prenume cu literă mare și parolă puternică. Cod: [validări server](index.js#L1214), [validări client](resurse/js/utilizatori.js#L1)
  - [ ] Etapa8.1 parolă criptată cu salt individual. Cod: [criptare parolă](module/utilizator.js#L1), [salvare utilizator](index.js#L1321)
  - [ ] Etapa8.1 upload poză profil cu `multer`. Cod: [configurare multer](index.js#L75), [cale web poză](index.js#L1191)
  - [ ] Etapa8.1 mail de confirmare cu token în formatul cerut. Cod: [înregistrare + token + mail](index.js#L1321)
  - [ ] Etapa8.1 login permis doar după confirmarea e-mailului. Cod: [confirmare mail](index.js#L1376), [login](index.js#L1393)
  - [ ] Etapa8.1 formular login în header când utilizatorul nu este logat. Cod: [formular login header](views/fragmente/header.ejs#L94)
  - [ ] Etapa8.1 poză profil + logout în header când utilizatorul este logat. Cod: [utilizator logat în header](views/fragmente/header.ejs#L94), [logout](index.js#L1460)
  - [ ] Etapa8.1 tema preferată se aplică automat după login. Cod: [tema server](index.js#L1553), [JS temă](resurse/js/tema.js#L1)
  - [ ] Etapa8.1 pagină profil cu modificare date, poză și parolă. Cod: [pagina profil](views/pagini/profil.ejs#L10), [profil GET](index.js#L1466), [profil POST](index.js#L1477)
  - [ ] Etapa8.1 ștergere cont cu verificarea parolei și mail de la revedere. Cod: [ștergere cont](index.js#L1539)
  - [ ] Etapa8.1 minim doi admini demo și utilizatori demo pentru moderator, manager produse, rol mixt și clienți. Cod: [SQL utilizatori/roluri](sql/produse.sql#L1), [roluri](module/roluri.js#L1)
  - [ ] Etapa8.1 pagină admin `Utilizatori` cu tabel Bootstrap și resetare parolă. Cod: [pagina utilizatori](views/pagini/utilizatori.ejs#L10), [rută utilizatori](index.js#L1626), [resetare parolă admin](index.js#L1634)
  - [ ] Etapa8.1 pagină `administrare` pentru adăugare/modificare/ștergere produse. Cod: [pagina administrare](views/pagini/administrare.ejs#L10), [rute CRUD produse](index.js#L1692)
  - [ ] Etapa8.1 pagini `Termeni și condiții` și `Politică de confidențialitate`. Cod: [Termeni](views/pagini/termeni-conditii.ejs#L1), [Politică](views/pagini/politica-confidentialitate.ejs#L1), [rute pagini legale](index.js#L1743)
  - [ ] Etapa8.1 utilizatori online în header, cu tooltip pentru vechime. Cod: [afișare online header](views/fragmente/header.ejs#L119), [logică online](index.js#L1124)
  - [ ] Etapa8.1 curățarea accesărilor vechi. Cod: [ștergere accesări vechi](index.js#L1156)

### Bonusuri implementate/parțial implementate în Etapa 8

- [ ] Etapa8.2 Salt diferit pentru fiecare utilizator. Cod: [salt/parolă Utilizator](module/utilizator.js#L1), [salvare utilizator](index.js#L1321)
- [ ] Etapa8.3 Tema se memorează pe server pentru utilizatorul logat. Cod: [API temă server](index.js#L1553), [JS temă](resurse/js/tema.js#L1)
- [ ] Etapa8.4 Sugestii de username când username-ul există deja. Cod: [sugestii username](index.js#L1200)
- [ ] Etapa8.5 Blocare temporară login după prea multe parole greșite și mail de avertizare. Cod: [login cu blocare](index.js#L1393)
- [ ] Etapa8.6 Site în mentenanță controlat prin JSON și middleware global. Cod: [opțiuni server JSON](resurse/json/optiuni-server.json#L1), [middleware mentenanță](index.js#L415), [pagina mentenanță](views/pagini/mentenanta.ejs#L1)
- [ ] Etapa8.7 Afișare pe prima pagină a timpului trecut de la ultima logare. Cod: [calcul timp ultima logare](index.js#L1754), [afișare în index](views/pagini/index.ejs#L27)
- [ ] Etapa8.8 Expirare sesiune după `M` minute, cu opțiune de a rămâne logat. Cod: [middleware sesiune](index.js#L415), [login](index.js#L1393)
- [ ] Etapa8.9 Resetare parolă prin token trimis pe mail. Cod: [formular resetare](views/pagini/resetare-parola.ejs#L1), [parolă nouă](views/pagini/parola-noua.ejs#L1), [rute resetare](index.js#L1567)
- [ ] Etapa8.10 Minim 4 roluri și tabele pentru roluri/drepturi/asocieri. Cod: [roluri.js](module/roluri.js#L1), [drepturi.js](module/drepturi.js#L1), [SQL roluri](sql/produse.sql#L1)
- [ ] Etapa8.11 Adminul poate aloca roluri cu perioadă determinată sau nedeterminată. Cod: [pagina admin roluri](views/pagini/admin-roluri.ejs#L10), [rute admin roluri](index.js#L1651)
- [ ] Etapa8.12 Data ultimei modificări a site-ului calculată prin program și mesaj temporar. Cod: [calcul modificare site](index.js#L1163), [mesaj în header](views/fragmente/header.ejs#L133)
