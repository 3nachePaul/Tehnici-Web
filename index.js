const express = require('express');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const sass = require('sass');
const { Pool } = require('pg');
const crypto = require('crypto');
const session = require('express-session');
const multer = require('multer');
const Utilizator = require('./module/utilizator');

// Etapa4.2
// EXERCITIU: node-ejs
const app = express();
const PORT = process.env.PORT || 8080;
const INTERVAL_OFERTA_MS = 2 * 60 * 1000;
const RETENTIE_OFERTE_MS = 15 * 60 * 1000;
const INTERVAL_PRODUS_NOU_MS = 420 * 24 * 60 * 60 * 1000;
const LOGIN_MAX_INCERCARI = 5;
const LOGIN_INTERVAL_MS = 10 * 60 * 1000;
const LOGIN_BLOCARE_MS = 60 * 60 * 1000;
const incercariLogin = new Map();
// EXERCITIU: format-entitati
const pool = new Pool({
    host: process.env.PGHOST || "localhost",
    port: process.env.PGPORT || 5432,
    database: process.env.PGDATABASE || "our_coffee_shop",
    user: process.env.PGUSER || "coffee_app",
    password: process.env.PGPASSWORD || "coffee_app"
});

// EXERCITIU: bonus-seturi-produse
const seturiFallback = [
    { id: 1, nume: "Dimineață Espresso", descriere: "Un set scurt pentru început de zi.", produse: [1, 12] },
    { id: 2, nume: "Latte & Desert", descriere: "Cafea cu lapte și desert cremos.", produse: [3, 9] },
    { id: 3, nume: "Ceai Liniștit", descriere: "Două infuzii pentru pauze calme.", produse: [6, 8] },
    { id: 4, nume: "Pachet Rece", descriere: "Băuturi reci pentru zile calde.", produse: [15, 16, 17] },
    { id: 5, nume: "Atelier Dulce", descriere: "Cafea aromată și patiserie.", produse: [4, 13, 14] }
];

// Etapa4.3, Etapa4.4, Etapa4.6
// EXERCITIU: node-ejs
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

console.log("Calea folderului proiectului:", __dirname);
console.log("Calea fisierului curent:", __filename);
console.log("Folderul curent de lucru:", process.cwd());
console.log("__dirname si process.cwd() nu sunt intotdeauna acelasi lucru; process.cwd() depinde de folderul din care pornim comanda node.");

app.use("/resurse", express.static(path.join(__dirname, "resurse")));
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/js", express.static(path.join(__dirname, "resurse", "js")));
app.use("/bootstrap-icons", express.static(path.join(__dirname, "node_modules", "bootstrap-icons", "font")));
app.use("/bootstrap-js", express.static(path.join(__dirname, "node_modules", "bootstrap", "dist", "js")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET || "secret-didactic-our-coffee-shop",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60 * 1000 }
}));

// Etapa4.20, Etapa4.23, Etapa5.2
// EXERCITIU: node-foldere-generate
const vect_foldere = ["temp", "logs", "backup", "fisiere_uploadate", path.join("resurse", "imagini_utilizatori")];
vect_foldere.forEach(folder => {
    const caleFolder = path.join(__dirname, folder);
    if (!fs.existsSync(caleFolder)) {
        fs.mkdirSync(caleFolder);
    }
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-upload-poza
const uploadUtilizatori = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            const username = req.body.username || req.session?.utilizator?.username || "temporar";
            const folder = path.join(__dirname, "resurse", "imagini_utilizatori", username);
            fs.mkdirSync(folder, { recursive: true });
            cb(null, folder);
        },
        filename: (req, file, cb) => {
            const extensie = path.extname(file.originalname || "").toLowerCase() || ".png";
            cb(null, `poza${extensie}`);
        }
    }),
    fileFilter: (req, file, cb) => {
        cb(null, /^image\/(png|jpeg|webp|gif)$/.test(file.mimetype));
    },
    limits: { fileSize: 2 * 1024 * 1024 }
});

// Etapa4.11, Etapa4.13, Etapa5.2
// EXERCITIU: node-erori-json
const obGlobal = {
    folderScss: path.join(__dirname, "scss"),
    folderCss: path.join(__dirname, "css"),
    obErori: null,
    initErori: function() {
        const caleErori = path.join(__dirname, 'erori.json');
        verificaFisierErori(caleErori);
        const continutErori = fs.readFileSync(caleErori).toString("utf-8");
        verificaDuplicateProprietatiJSON(continutErori);
        this.obErori = JSON.parse(continutErori);

        verificaStructuraErori(this.obErori);

        this.obErori.info_erori.forEach(eroare => {
            eroare.imagine = path.posix.join("/", this.obErori.cale_baza, eroare.imagine);
        });
        this.obErori.eroare_default.imagine = path.posix.join("/", this.obErori.cale_baza, this.obErori.eroare_default.imagine);
    }
};

function rezolvaCaleScss(caleScss) {
    return path.isAbsolute(caleScss) ? caleScss : path.join(obGlobal.folderScss, caleScss);
}

function rezolvaCaleCss(caleScssAbsoluta, caleCss) {
    // Etapa5.8
    if (caleCss) {
        return path.isAbsolute(caleCss) ? caleCss : path.join(obGlobal.folderCss, caleCss);
    }

    const numeCss = path.basename(caleScssAbsoluta, path.extname(caleScssAbsoluta)) + ".css";
    return path.join(obGlobal.folderCss, numeCss);
}

function caleBackupCss(caleCssAbsoluta) {
    // Etapa5.7
    const caleRelativaCss = path.relative(obGlobal.folderCss, caleCssAbsoluta);
    return path.join(__dirname, "backup", "resurse", "css", caleRelativaCss);
}

// Etapa5.2
function salveazaBackupCss(caleCssAbsoluta) {
    if (!fs.existsSync(caleCssAbsoluta)) {
        return;
    }

    const caleBackup = caleBackupCss(caleCssAbsoluta);
    try {
        fs.mkdirSync(path.dirname(caleBackup), { recursive: true });
        fs.copyFileSync(caleCssAbsoluta, caleBackup);
    } catch (eroare) {
        console.error(`Nu am putut copia backup pentru ${caleCssAbsoluta}: ${eroare.message}`);
    }
}

// Etapa5.2
// EXERCITIU: compilare-automata-scss
function compileazaScss(caleScss, caleCss) {
    const caleScssAbsoluta = rezolvaCaleScss(caleScss);
    const caleCssAbsoluta = rezolvaCaleCss(caleScssAbsoluta, caleCss);

    if (!fs.existsSync(caleScssAbsoluta)) {
        console.error(`Fisierul SCSS nu exista: ${caleScssAbsoluta}`);
        return;
    }

    salveazaBackupCss(caleCssAbsoluta);

    try {
        const rezultat = sass.compile(caleScssAbsoluta, {
            loadPaths: [
                obGlobal.folderScss,
                path.join(__dirname, "node_modules")
            ],
            style: "expanded",
            sourceMap: false,
            logger: {
                warn: () => {},
                debug: () => {}
            }
        });
        fs.mkdirSync(path.dirname(caleCssAbsoluta), { recursive: true });
        fs.writeFileSync(caleCssAbsoluta, rezultat.css);
        console.log(`Compilat SCSS: ${caleScssAbsoluta} -> ${caleCssAbsoluta}`);
    } catch (eroare) {
        console.error(`Eroare la compilarea ${caleScssAbsoluta}: ${eroare.message}`);
    }
}

// Etapa5.2
// EXERCITIU: compilare-initiala-scss
function compileazaToateScss() {
    if (!fs.existsSync(obGlobal.folderScss)) {
        console.error(`Folderul SCSS nu exista: ${obGlobal.folderScss}`);
        return;
    }

    fs.readdirSync(obGlobal.folderScss)
        .filter(numeFisier => path.extname(numeFisier) === ".scss" && !path.basename(numeFisier).startsWith("_"))
        .forEach(numeFisier => compileazaScss(numeFisier));
}

// Etapa5.2
// EXERCITIU: compilare-watch-scss
function urmaresteScss() {
    if (!fs.existsSync(obGlobal.folderScss)) {
        return;
    }

    const timereCompilare = new Map();
    fs.watch(obGlobal.folderScss, (eveniment, numeFisier) => {
        if (!numeFisier || path.extname(numeFisier) !== ".scss" || path.basename(numeFisier).startsWith("_") || path.basename(numeFisier) === "galerie-animata.scss") {
            return;
        }

        clearTimeout(timereCompilare.get(numeFisier));
        timereCompilare.set(numeFisier, setTimeout(() => {
            const caleScss = path.join(obGlobal.folderScss, numeFisier);
            if (fs.existsSync(caleScss)) {
                compileazaScss(caleScss);
            }
            timereCompilare.delete(numeFisier);
        }, 100));
    });
}

// EXERCITIU: bonus-verificare-erori-json
function verificaFisierErori(caleErori) {
    if (!fs.existsSync(caleErori)) {
        console.error(`Lipseste fisierul ${caleErori}. Aplicatia nu poate porni fara configuratia erorilor.`);
        process.exit(1);
    }
}

function verificaStructuraErori(obErori) {
    ["info_erori", "cale_baza", "eroare_default"].forEach(prop => {
        if (!Object.prototype.hasOwnProperty.call(obErori, prop)) {
            console.error(`Fisierul erori.json nu contine proprietatea obligatorie "${prop}".`);
        }
    });

    if (!obErori.eroare_default) {
        return;
    }

    ["titlu", "text", "imagine"].forEach(prop => {
        if (!Object.prototype.hasOwnProperty.call(obErori.eroare_default, prop)) {
            console.error(`Eroarea default din erori.json nu contine proprietatea obligatorie "${prop}".`);
        }
    });

    const caleFolderErori = path.join(__dirname, obErori.cale_baza || "");
    if (!fs.existsSync(caleFolderErori)) {
        console.error(`Folderul pentru imaginile de eroare nu exista: ${caleFolderErori}. Verificati proprietatea "cale_baza".`);
    }

    const toateErorile = [obErori.eroare_default, ...(Array.isArray(obErori.info_erori) ? obErori.info_erori : [])];
    toateErorile.forEach(eroare => {
        if (!eroare || !eroare.imagine) {
            return;
        }
        const caleImagine = path.join(caleFolderErori, eroare.imagine);
        if (!fs.existsSync(caleImagine)) {
            const id = eroare.identificator ? ` pentru eroarea ${eroare.identificator}` : " pentru eroarea default";
            console.error(`Nu exista imaginea${id}: ${caleImagine}.`);
        }
    });

    if (Array.isArray(obErori.info_erori)) {
        const eroriDupaId = new Map();
        obErori.info_erori.forEach(eroare => {
            if (!eroriDupaId.has(eroare.identificator)) {
                eroriDupaId.set(eroare.identificator, []);
            }
            eroriDupaId.get(eroare.identificator).push(eroare);
        });

        eroriDupaId.forEach((erori, identificator) => {
            if (erori.length > 1) {
                const detalii = erori.map(eroare => {
                    const { identificator: _, ...rest } = eroare;
                    return JSON.stringify(rest);
                }).join(" | ");
                console.error(`Exista mai multe erori cu identificatorul ${identificator}: ${detalii}`);
            }
        });
    }
}

function verificaDuplicateProprietatiJSON(textJSON) {
    const stivaObiecte = [];
    let inString = false;
    let escape = false;
    let textCheie = "";
    let citesteCheie = false;
    let asteaptaDouaPuncte = false;

    for (let i = 0; i < textJSON.length; i++) {
        const caracter = textJSON[i];

        if (inString) {
            if (escape) {
                escape = false;
                if (citesteCheie) {
                    textCheie += caracter;
                }
                continue;
            }
            if (caracter === "\\") {
                escape = true;
                continue;
            }
            if (caracter === "\"") {
                inString = false;
                if (citesteCheie) {
                    citesteCheie = false;
                    asteaptaDouaPuncte = true;
                }
                continue;
            }
            if (citesteCheie) {
                textCheie += caracter;
            }
            continue;
        }

        if (caracter === "{") {
            stivaObiecte.push(new Set());
            continue;
        }
        if (caracter === "}") {
            stivaObiecte.pop();
            continue;
        }
        if (caracter === "\"") {
            const anterior = textJSON.slice(0, i).trimEnd().at(-1);
            if (stivaObiecte.length && (anterior === "{" || anterior === ",")) {
                citesteCheie = true;
                textCheie = "";
            }
            inString = true;
            continue;
        }
        if (asteaptaDouaPuncte && /\S/.test(caracter)) {
            if (caracter === ":") {
                const chei = stivaObiecte[stivaObiecte.length - 1];
                if (chei.has(textCheie)) {
                    console.error(`In erori.json proprietatea "${textCheie}" apare de mai multe ori in acelasi obiect.`);
                }
                chei.add(textCheie);
            }
            asteaptaDouaPuncte = false;
        }
    }
}

// Etapa5.9
// EXERCITIU: bonus-verificare-galerie-json
function verificaGalerieJSON() {
    const caleJSON = path.join(__dirname, "resurse", "galerie", "galerie.json");
    if (!fs.existsSync(caleJSON)) {
        console.error(`Lipsește fișierul galeriei: ${caleJSON}`);
        return;
    }
    try {
        const dateGalerie = JSON.parse(fs.readFileSync(caleJSON).toString("utf-8"));
        const caleGalerie = path.join(__dirname, dateGalerie.cale_galerie || "");
        if (!fs.existsSync(caleGalerie)) {
            console.error(`Folderul cale_galerie nu există: ${caleGalerie}`);
        }
        (dateGalerie.imagini || []).forEach(imagine => {
            const caleImagine = path.join(caleGalerie, imagine.cale_relativa);
            if (!fs.existsSync(caleImagine)) {
                console.error(`Imaginea declarată în galerie nu există: ${caleImagine}`);
            }
        });
    } catch (eroare) {
        console.error(`Nu am putut valida JSON-ul galeriei: ${eroare.message}`);
    }
}

// Etapa6.18
// EXERCITIU: bonus-curatare-backup
// Etapa5.2
function curataBackupuriVechi() {
    const limitaMs = 45 * 60 * 1000;
    const radacinaBackup = path.join(__dirname, "backup");
    if (!fs.existsSync(radacinaBackup)) {
        return;
    }
    const parcurge = (folder) => {
        fs.readdirSync(folder, { withFileTypes: true }).forEach(intrare => {
            const cale = path.join(folder, intrare.name);
            if (intrare.isDirectory()) {
                parcurge(cale);
                return;
            }
            try {
                const stat = fs.statSync(cale);
                if (Date.now() - stat.mtimeMs > limitaMs) {
                    fs.unlinkSync(cale);
                }
            } catch (eroare) {
                console.error(`Nu am putut șterge backup-ul ${cale}: ${eroare.message}`);
            }
        });
    };
    parcurge(radacinaBackup);
}

compileazaToateScss();
urmaresteScss();
obGlobal.initErori();
verificaGalerieJSON();
setInterval(curataBackupuriVechi, 10 * 60 * 1000);
setInterval(stergeAccesariVechi, 60 * 60 * 1000);

// Etapa8.6, Etapa8.8
// EXERCITIU: sistem_utilizatori-mentenanta-sesiune
app.use(async (req, res, next) => {
    const optiuni = citesteOptiuniServer();
    if (req.session && !req.session.utilizator?.mentine_logat) {
        req.session.cookie.maxAge = Number(optiuni.durata_sesiune_minute || 1) * 60 * 1000;
    }
    if (optiuni.mentenanta && !req.path.startsWith("/resurse") && !req.path.startsWith("/css") && !req.path.startsWith("/js") && !req.path.startsWith("/bootstrap")) {
        res.status(503).render("pagini/mentenanta", { mesaj: optiuni.mesaj_mentenanta });
        return;
    }
    const utilizator = await utilizatorCurent(req);
    if (utilizator) {
        await inregistreazaAccesare(req, utilizator);
    }
    try {
        const ultimaModificare = await dataUltimaModificareSite();
        const ultimaVazuta = req.session.ultimaModificareVazuta ? new Date(req.session.ultimaModificareVazuta) : null;
        req.session.arataMesajModificari = Boolean(ultimaVazuta && ultimaVazuta < ultimaModificare);
        req.session.ultimaModificareVazuta = new Date().toISOString();
    } catch (eroare) {
        req.session.arataMesajModificari = false;
    }
    next();
});

function oraPentruGalerie() {
    if (process.env.GALERIE_ORA_TEST) {
        const oraTest = Number(process.env.GALERIE_ORA_TEST);
        if (!Number.isNaN(oraTest) && oraTest >= 0 && oraTest < 24) {
            return oraTest;
        }
    }
    return new Date().getHours();
}

function intervalGalerie(ora) {
    if (ora >= 5 && ora < 12) {
        return "dimineata";
    }
    if (ora >= 12 && ora < 20) {
        return "zi";
    }
    return "noapte";
}

function caleWeb(...fragmente) {
    return path.posix.join("/", ...fragmente);
}

function redimensioneazaImagine(caleSursa, caleDestinatie, latime, inaltime) {
    if (fs.existsSync(caleDestinatie)) {
        return;
    }

    fs.mkdirSync(path.dirname(caleDestinatie), { recursive: true });

    try {
        execFileSync("sips", [
            "--resampleHeightWidth",
            String(inaltime),
            String(latime),
            caleSursa,
            "--out",
            caleDestinatie
        ], { stdio: "ignore" });
    } catch (eroare) {
        fs.copyFileSync(caleSursa, caleDestinatie);
        console.warn(`Nu am putut redimensiona ${caleSursa}; am copiat imaginea originala in ${caleDestinatie}.`);
    }
}

// Etapa5.1
// EXERCITIU: galerie-statica
function pregatesteGalerieStatica() {
    const caleJSON = path.join(__dirname, "resurse", "galerie", "galerie.json");
    const dateGalerie = JSON.parse(fs.readFileSync(caleJSON).toString("utf-8"));
    const ora = oraPentruGalerie();
    const interval = intervalGalerie(ora);

    const imaginiInterval = dateGalerie.imagini.filter(imagine => imagine.timp === interval);
    const nrDivizibilCuTrei = imaginiInterval.length - (imaginiInterval.length % 3);
    const imaginiAfisate = imaginiInterval.slice(0, nrDivizibilCuTrei);

    const imagini = imaginiAfisate.map(imagine => {
        const caleOriginala = path.join(__dirname, dateGalerie.cale_originale, imagine.cale_relativa);
        const caleMare = path.join(__dirname, dateGalerie.cale_galerie, imagine.cale_relativa);
        const caleMediu = path.join(__dirname, dateGalerie.cale_mediu, imagine.cale_relativa);
        const caleMic = path.join(__dirname, dateGalerie.cale_mic, imagine.cale_relativa);

        redimensioneazaImagine(caleOriginala, caleMare, 480, 320);
        redimensioneazaImagine(caleOriginala, caleMediu, 360, 240);
        redimensioneazaImagine(caleOriginala, caleMic, 260, 174);

        return {
            ...imagine,
            cale_mare: caleWeb(dateGalerie.cale_galerie, imagine.cale_relativa),
            cale_mediu: caleWeb(dateGalerie.cale_mediu, imagine.cale_relativa),
            cale_mic: caleWeb(dateGalerie.cale_mic, imagine.cale_relativa)
        };
    });

    return {
        interval,
        ora,
        imagini
    };
}

// Etapa5.5
// EXERCITIU: galerie-animata
function numarAleatorPutereDoi(maxDisponibil) {
    const variante = [2, 4, 8, 16].filter(numar => numar <= maxDisponibil);
    if (!variante.length) {
        return 0;
    }
    return variante[Math.floor(Math.random() * variante.length)];
}

// EXERCITIU: galerie-animata
function continutScssGalerieAnimata(nrImagini) {
    const durataSlot = 4;
    const durataTotala = nrImagini * durataSlot;
    const procentSlot = 100 / nrImagini;
    const procentPauza = procentSlot * 0.72;
    const procentDecupare = procentSlot * 0.96;
    const procentReset = Math.min(100, procentSlot + 0.01);

    return `/* EXERCITIU: galerie-animata */
$nr-imagini: ${nrImagini};
$durata-slot: ${durataSlot}s;
$durata-totala: ${durataTotala}s;

#galerie-animata {
    grid-column: 1 / -1;
}

.galerie-animata {
    display: block;
    text-align: center;
}

.galerie-animata-cadru {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    width: min(760px, 92vw);
    aspect-ratio: 16 / 9;
    margin: 1rem auto 0;
    border: 18px solid transparent;
    border-image-source: url("../resurse/AdobeColor-My Color Theme.jpeg");
    border-image-slice: 34;
    border-image-repeat: round;
    background-image: var(--prima-imagine);
    background-position: center;
    background-size: cover;
    box-shadow: 0 1rem 2.4rem rgba(65, 39, 21, 0.28);
}

.galerie-animata-slide {
    position: absolute;
    inset: 0;
    z-index: 1;
    clip-path: inset(0 0 0 0);
    animation-name: galerie-animata-decupare;
    animation-duration: $durata-totala;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
}

.galerie-animata-slide img {
    display: block;
    width: 100%;
    min-width: 0;
    max-width: none;
    height: 100%;
    object-fit: cover;
}

.galerie-animata-cadru:hover .galerie-animata-slide {
    animation-play-state: paused;
}

@for $i from 1 through $nr-imagini {
    .galerie-animata-slide:nth-child(#{$i}) {
        animation-delay: ($i - 1) * $durata-slot;
    }
}

@keyframes galerie-animata-decupare {
    0% {
        z-index: 3;
        clip-path: inset(0 0 0 0);
    }
    ${procentPauza.toFixed(4)}% {
        z-index: 3;
        clip-path: inset(0 0 0 0);
    }
    ${procentDecupare.toFixed(4)}% {
        z-index: 3;
        clip-path: inset(50% 0 50% 0);
    }
    ${procentSlot.toFixed(4)}% {
        z-index: 1;
        clip-path: inset(50% 0 50% 0);
    }
    ${procentReset.toFixed(4)}% {
        z-index: 1;
        clip-path: inset(0 0 0 0);
    }
    100% {
        z-index: 1;
        clip-path: inset(0 0 0 0);
    }
}

@media (max-width: 1199px) {
    #galerie-animata {
        display: none;
    }
}
`;
}

function compileazaScssGalerieAnimata(nrImagini) {
    const caleScss = path.join(obGlobal.folderScss, "galerie-animata.scss");
    fs.mkdirSync(path.dirname(caleScss), { recursive: true });
    fs.writeFileSync(caleScss, continutScssGalerieAnimata(nrImagini));
    compileazaScss(caleScss, "galerie-animata.css");
}

// EXERCITIU: galerie-animata
function pregatesteGalerieAnimata() {
    const caleJSON = path.join(__dirname, "resurse", "galerie", "galerie.json");
    const dateGalerie = JSON.parse(fs.readFileSync(caleJSON).toString("utf-8"));
    const caiFolosite = new Set();
    const imaginiPareDistincte = dateGalerie.imagini
        .map((imagine, index) => ({ ...imagine, indexOriginal: index }))
        .filter(imagine => imagine.indexOriginal % 2 === 0)
        .filter(imagine => {
            if (caiFolosite.has(imagine.cale_relativa)) {
                return false;
            }
            caiFolosite.add(imagine.cale_relativa);
            return true;
        });

    const nrImagini = numarAleatorPutereDoi(imaginiPareDistincte.length);
    if (!nrImagini) {
        return {
            nrImagini: 0,
            versiune: Date.now(),
            imagini: []
        };
    }

    compileazaScssGalerieAnimata(nrImagini);

    const imagini = imaginiPareDistincte.slice(0, nrImagini).map(imagine => {
        const caleOriginala = path.join(__dirname, dateGalerie.cale_originale, imagine.cale_relativa);
        const caleMare = path.join(__dirname, dateGalerie.cale_galerie, imagine.cale_relativa);
        redimensioneazaImagine(caleOriginala, caleMare, 760, 428);

        return {
            ...imagine,
            cale_mare: caleWeb(dateGalerie.cale_galerie, imagine.cale_relativa)
        };
    });

    return {
        nrImagini,
        versiune: Date.now(),
        imagini
    };
}

// Etapa4.16
// EXERCITIU: node-ejs
function dateRandare(req) {
    return {
        ip: req.ip,
        galerie: pregatesteGalerieStatica(),
        galerieAnimata: pregatesteGalerieAnimata()
    };
}

function formateazaDataRomana(data) {
    const formatter = new Intl.DateTimeFormat("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
        weekday: "long"
    });
    const parti = formatter.formatToParts(new Date(data));
    const valori = Object.fromEntries(parti.map(parte => [parte.type, parte.value]));
    const luna = valori.month.charAt(0).toUpperCase() + valori.month.slice(1);
    const ziSaptamana = valori.weekday.charAt(0).toUpperCase() + valori.weekday.slice(1);
    return `${valori.day} ${luna} ${valori.year} (${ziSaptamana})`;
}

// EXERCITIU: format-entitati
function proceseazaProdus(produs) {
    return {
        ...produs,
        pret_numar: Number(produs.pret),
        ingrediente_vector: produs.ingrediente.split(",").map(ingredient => ingredient.trim()).filter(Boolean),
        data_iso: new Date(produs.data_adaugare).toISOString().split("T")[0],
        data_formatata: formateazaDataRomana(produs.data_adaugare),
        clasa_categorie: String(produs.categorie).replace(/\s+/g, "-")
    };
}

let cacheProduseFallback = null;

function parseazaValoriSql(randSql) {
    const continut = randSql.trim().replace(/^\(/, "").replace(/\)$/, "");
    const valori = [];
    let valoare = "";
    let inString = false;

    for (let i = 0; i < continut.length; i++) {
        const caracter = continut[i];

        if (caracter === "'" && continut[i + 1] === "'") {
            valoare += "'";
            i++;
            continue;
        }

        if (caracter === "'") {
            inString = !inString;
            continue;
        }

        if (caracter === "," && !inString) {
            valori.push(valoare.trim());
            valoare = "";
            continue;
        }

        valoare += caracter;
    }

    valori.push(valoare.trim());
    return valori.map(val => {
        if (val === "true" || val === "false") {
            return val === "true";
        }
        if (/^-?\d+(\.\d+)?$/.test(val)) {
            return Number(val);
        }
        return val;
    });
}

function extrageRanduriInsertProduse(textSql) {
    const potrivire = textSql.match(/INSERT INTO produse VALUES\s*([\s\S]*?);/);
    if (!potrivire) {
        return [];
    }

    const bloc = potrivire[1];
    const randuri = [];
    let rand = "";
    let adancime = 0;
    let inString = false;

    for (let i = 0; i < bloc.length; i++) {
        const caracter = bloc[i];

        if (caracter === "'" && bloc[i + 1] === "'") {
            if (adancime > 0) {
                rand += "''";
            }
            i++;
            continue;
        }

        if (caracter === "'") {
            inString = !inString;
        }

        if (!inString && caracter === "(") {
            adancime++;
        }

        if (adancime > 0) {
            rand += caracter;
        }

        if (!inString && caracter === ")") {
            adancime--;
            if (adancime === 0) {
                randuri.push(rand);
                rand = "";
            }
        }
    }

    return randuri;
}

// EXERCITIU: format-entitati
function getProduseFallback() {
    if (cacheProduseFallback) {
        return cacheProduseFallback;
    }

    const caleSql = path.join(__dirname, "sql", "produse.sql");
    const coloane = [
        "id",
        "nume",
        "descriere",
        "imagine",
        "categorie",
        "subcategorie",
        "pret",
        "gramaj_ml",
        "data_adaugare",
        "intensitate",
        "ingrediente",
        "disponibil",
        "origine",
        "calorii",
        "stoc"
    ];

    try {
        const textSql = fs.readFileSync(caleSql).toString("utf-8");
        cacheProduseFallback = extrageRanduriInsertProduse(textSql).map(randSql => {
            const valori = parseazaValoriSql(randSql);
            return proceseazaProdus(Object.fromEntries(coloane.map((coloana, index) => [coloana, valori[index]])));
        });
    } catch (eroare) {
        console.error(`Nu am putut citi fallback-ul de produse din ${caleSql}: ${eroare.message}`);
        cacheProduseFallback = [];
    }

    return cacheProduseFallback;
}

function getCategoriiProduseFallback() {
    return [...new Set(getProduseFallback().map(produs => produs.categorie))];
}

// Etapa6.17
// EXERCITIU: bonus-oferte
function citesteOferte() {
    const cale = path.join(__dirname, "resurse", "json", "oferte.json");
    fs.mkdirSync(path.dirname(cale), { recursive: true });
    if (!fs.existsSync(cale)) {
        fs.writeFileSync(cale, JSON.stringify({ oferte: [] }, null, 4));
    }
    try {
        const date = JSON.parse(fs.readFileSync(cale).toString("utf-8"));
        return Array.isArray(date.oferte) ? date : { oferte: [] };
    } catch (eroare) {
        console.error(`Nu am putut citi oferte.json: ${eroare.message}`);
        return { oferte: [] };
    }
}

function scrieOferte(dateOferte) {
    const cale = path.join(__dirname, "resurse", "json", "oferte.json");
    fs.mkdirSync(path.dirname(cale), { recursive: true });
    fs.writeFileSync(cale, JSON.stringify(dateOferte, null, 4));
}

function genereazaOferta(categorii, ofertaAnterioara) {
    const categoriiDisponibile = categorii.length ? categorii : getCategoriiProduseFallback();
    const categoriiCandidate = categoriiDisponibile.filter(categorie => !ofertaAnterioara || categorie !== ofertaAnterioara.categorie);
    const categorie = (categoriiCandidate.length ? categoriiCandidate : categoriiDisponibile)[Math.floor(Math.random() * (categoriiCandidate.length || categoriiDisponibile.length))];
    const reduceri = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
    const acum = Date.now();
    return {
        categorie,
        "data-incepere": new Date(acum).toISOString(),
        "data-finalizare": new Date(acum + INTERVAL_OFERTA_MS).toISOString(),
        reducere: reduceri[Math.floor(Math.random() * reduceri.length)]
    };
}

function obtineOfertaCurenta(categorii) {
    const dateOferte = citesteOferte();
    const acum = Date.now();
    dateOferte.oferte = dateOferte.oferte.filter(oferta => new Date(oferta["data-finalizare"]).getTime() + RETENTIE_OFERTE_MS > acum);

    if (!dateOferte.oferte.length || new Date(dateOferte.oferte[0]["data-finalizare"]).getTime() <= acum) {
        dateOferte.oferte.unshift(genereazaOferta(categorii, dateOferte.oferte[0]));
    }

    scrieOferte(dateOferte);
    const oferta = dateOferte.oferte[0];
    return {
        ...oferta,
        data_incepere: oferta["data-incepere"],
        data_finalizare: oferta["data-finalizare"]
    };
}

// Etapa6.19, Etapa6.23
// EXERCITIU: bonus-produse-noi-oferte-ieftin
function aplicaDateSuplimentareProduse(produse, ofertaCurenta) {
    const minimeCategorie = new Map();
    produse.forEach(produs => {
        const pret = Number(produs.pret_numar);
        if (!minimeCategorie.has(produs.categorie) || pret < minimeCategorie.get(produs.categorie)) {
            minimeCategorie.set(produs.categorie, pret);
        }
    });

    return produse.map(produs => {
        const inOferta = ofertaCurenta && produs.categorie === ofertaCurenta.categorie;
        const pretRedus = inOferta ? Number(produs.pret_numar) * (100 - Number(ofertaCurenta.reducere)) / 100 : null;
        return {
            ...produs,
            este_nou: Date.now() - new Date(produs.data_adaugare).getTime() <= INTERVAL_PRODUS_NOU_MS,
            este_cel_mai_ieftin: Number(produs.pret_numar) === minimeCategorie.get(produs.categorie),
            in_oferta: inOferta,
            pret_redus: pretRedus
        };
    });
}

// Etapa6.13
// EXERCITIU: bonus-imagini-multiple-produs
function imaginiMultipleProdus(produs, produse) {
    const cai = [produs.imagine, ...produse.filter(p => p.categorie === produs.categorie).map(p => p.imagine)];
    return [...new Set(cai)].slice(0, 5);
}

// Etapa6.22
// EXERCITIU: bonus-seturi-produse
function calculeazaSeturi(produse = getProduseFallback()) {
    const dupaId = new Map(produse.map(produs => [Number(produs.id), produs]));
    return seturiFallback.map(set => {
        const produseSet = set.produse.map(id => dupaId.get(id)).filter(Boolean);
        const suma = produseSet.reduce((total, produs) => total + Number(produs.pret_numar), 0);
        const reducere = Math.min(5, produseSet.length) * 5;
        return {
            ...set,
            produse: produseSet,
            pret_initial: suma,
            reducere,
            pret_final: suma * (100 - reducere) / 100
        };
    });
}

function seturiPentruProdus(id, produse = getProduseFallback()) {
    return calculeazaSeturi(produse).filter(set => set.produse.some(produs => Number(produs.id) === Number(id)));
}

async function getSeturi(produse = getProduseFallback()) {
    try {
        const rezultat = await pool.query(`
            SELECT s.id, s.nume_set AS nume, s.descriere_set AS descriere, array_agg(a.id_produs ORDER BY a.id) AS produse_ids
            FROM seturi s
            JOIN asociere_set a ON a.id_set = s.id
            GROUP BY s.id, s.nume_set, s.descriere_set
            ORDER BY s.id
        `);
        if (!rezultat.rows.length) {
            return calculeazaSeturi(produse);
        }
        const dupaId = new Map(produse.map(produs => [Number(produs.id), produs]));
        return rezultat.rows.map(set => {
            const produseSet = set.produse_ids.map(id => dupaId.get(Number(id))).filter(Boolean);
            const suma = produseSet.reduce((total, produs) => total + Number(produs.pret_numar), 0);
            const reducere = Math.min(5, produseSet.length) * 5;
            return {
                id: set.id,
                nume: set.nume,
                descriere: set.descriere,
                produse: produseSet,
                pret_initial: suma,
                reducere,
                pret_final: suma * (100 - reducere) / 100
            };
        });
    } catch (eroare) {
        console.error(`Nu am putut prelua seturile din baza de date; folosesc fallback-ul local: ${eroare.message}`);
        return calculeazaSeturi(produse);
    }
}

let cacheCategoriiProduse = {
    moment: 0,
    categorii: []
};

// EXERCITIU: meniu-produse-categorii
async function getCategoriiProduse() {
    const acum = Date.now();
    if (acum - cacheCategoriiProduse.moment < 30000) {
        return cacheCategoriiProduse.categorii;
    }

    try {
        const rezultat = await pool.query("SELECT unnest(enum_range(NULL::categorie_produs)) AS categorie");
        cacheCategoriiProduse = {
            moment: acum,
            categorii: rezultat.rows.map(rand => rand.categorie)
        };
    } catch (eroare) {
        console.error(`Nu am putut prelua categoriile produselor din baza de date: ${eroare.message}`);
        cacheCategoriiProduse = {
            moment: acum,
            categorii: getCategoriiProduseFallback()
        };
    }
    return cacheCategoriiProduse.categorii;
}

// EXERCITIU: format-entitati
async function getProduse(categorie) {
    const categorii = await getCategoriiProduse();
    if (categorie && !categorii.includes(categorie)) {
        return [];
    }

    const sql = categorie
        ? "SELECT * FROM produse WHERE categorie=$1 ORDER BY id"
        : "SELECT * FROM produse ORDER BY id";
    const params = categorie ? [categorie] : [];
    try {
        const rezultat = await pool.query(sql, params);
        return rezultat.rows.map(proceseazaProdus);
    } catch (eroare) {
        console.error(`Nu am putut prelua produsele din baza de date; folosesc datele fallback din sql/produse.sql: ${eroare.message}`);
        return getProduseFallback().filter(produs => !categorie || produs.categorie === categorie);
    }
}

// EXERCITIU: produs-unic
async function getProdusDupaId(id) {
    try {
        const rezultat = await pool.query("SELECT * FROM produse WHERE id=$1", [id]);
        return rezultat.rows[0] ? proceseazaProdus(rezultat.rows[0]) : null;
    } catch (eroare) {
        console.error(`Nu am putut prelua produsul din baza de date; folosesc datele fallback din sql/produse.sql: ${eroare.message}`);
        return getProduseFallback().find(produs => produs.id === Number(id)) || null;
    }
}

// Etapa6.5
// EXERCITIU: filtre-produse
function optiuniFiltre(produse) {
    const unice = (camp) => [...new Set(produse.map(produs => produs[camp]))].sort((a, b) => String(a).localeCompare(String(b), "ro"));
    const ingrediente = [...new Set(produse.flatMap(produs => produs.ingrediente_vector))].sort((a, b) => a.localeCompare(b, "ro"));
    const gramaje = produse.map(produs => produs.gramaj_ml);
    return {
        subcategorii: unice("subcategorie"),
        intensitati: unice("intensitate"),
        origini: unice("origine"),
        ingrediente,
        gramajMin: Math.min(...gramaje, 0),
        gramajMax: Math.max(...gramaje, 0)
    };
}

function citesteOptiuniServer() {
    const cale = path.join(__dirname, "resurse", "json", "optiuni-server.json");
    try {
        return JSON.parse(fs.readFileSync(cale).toString("utf-8"));
    } catch (eroare) {
        console.error(`Nu am putut citi optiunile serverului: ${eroare.message}`);
        return { mentenanta: false, durata_sesiune_minute: 1 };
    }
}

function mesajFlash(req) {
    const mesaj = req.session.mesajFlash;
    delete req.session.mesajFlash;
    return mesaj || null;
}

async function utilizatorCurent(req) {
    if (!req.session.utilizator?.username) {
        return null;
    }
    try {
        const utilizator = await Utilizator.getUtilizDupaUsernameAsync(req.session.utilizator.username);
        if (!utilizator) {
            req.session.destroy(() => {});
            return null;
        }
        req.session.utilizator = {
            id: utilizator.id,
            username: utilizator.username,
            nume: utilizator.nume,
            prenume: utilizator.prenume,
            rol: utilizator.rol,
            tema_site: utilizator.tema_site,
            imagine: utilizator.imagine,
            mentine_logat: utilizator.mentine_logat
        };
        return utilizator;
    } catch (eroare) {
        console.error(`Nu am putut prelua utilizatorul curent: ${eroare.message}`);
        return req.session.utilizator ? new Utilizator(req.session.utilizator) : null;
    }
}

// EXERCITIU: sistem_utilizatori-admin
function esteAdmin(utilizator) {
    return utilizator?.rol === "admin";
}

// Etapa8.1
// EXERCITIU: sistem_utilizatori-online
async function inregistreazaAccesare(req, utilizator) {
    if (!utilizator?.id) {
        return;
    }
    try {
        await pool.query(
            "INSERT INTO accesari_utilizatori (id_utilizator, username, prenume, ip) VALUES ($1, $2, $3, $4)",
            [utilizator.id, utilizator.username, utilizator.prenume, req.ip]
        );
    } catch (eroare) {
        console.error(`Nu am putut salva accesarea utilizatorului: ${eroare.message}`);
    }
}

// EXERCITIU: sistem_utilizatori-online
async function utilizatoriOnline() {
    try {
        const rezultat = await pool.query(`
            SELECT DISTINCT ON (username) username, prenume, data_inregistrare, moment
            FROM accesari_utilizatori a
            JOIN utilizatori u ON u.id = a.id_utilizator
            WHERE moment >= NOW() - INTERVAL '7 minutes'
            ORDER BY username, moment DESC
        `);
        return rezultat.rows.sort((a, b) => a.username.localeCompare(b.username, "ro"));
    } catch (eroare) {
        return [];
    }
}

// Etapa8.1
// EXERCITIU: sistem_utilizatori-online
function stergeAccesariVechi() {
    pool.query("DELETE FROM accesari_utilizatori WHERE moment < NOW() - INTERVAL '1 day'")
        .catch(eroare => console.error(`Nu am putut sterge accesarile vechi: ${eroare.message}`));
}

// Etapa8.12
// EXERCITIU: data-ultima-modificare-site
function dataMaxModifEjs(folder = path.join(__dirname, "views")) {
    let maxim = 0;
    fs.readdirSync(folder, { withFileTypes: true }).forEach(intrare => {
        const cale = path.join(folder, intrare.name);
        if (intrare.isDirectory()) {
            maxim = Math.max(maxim, dataMaxModifEjs(cale));
        } else if (path.extname(intrare.name) === ".ejs") {
            maxim = Math.max(maxim, fs.statSync(cale).mtimeMs);
        }
    });
    return maxim;
}

// EXERCITIU: data-ultima-modificare-site
async function dataUltimaModificareSite() {
    let dataProdus = 0;
    try {
        const rezultat = await pool.query("SELECT MAX(data_adaugare) AS data FROM produse");
        dataProdus = rezultat.rows[0]?.data ? new Date(rezultat.rows[0].data).getTime() : 0;
    } catch (eroare) {
        const produse = getProduseFallback();
        dataProdus = Math.max(...produse.map(produs => new Date(produs.data_adaugare).getTime()), 0);
    }
    return new Date(Math.max(dataProdus, dataMaxModifEjs()));
}

// Etapa8.1
// EXERCITIU: sistem_utilizatori-upload-poza
function caleImagineUtilizator(req) {
    if (!req.file) {
        return null;
    }
    return path.posix.join("/resurse/imagini_utilizatori", req.body.username || req.session.utilizator.username, req.file.filename);
}

// Etapa8.4
// EXERCITIU: sistem_utilizatori-sugestii-username
function genereazaSugestiiUsername(username, existente) {
    const prefix = String(username).replace(/\d{0,4}$/, "").replace(/[^A-Za-z0-9_]/g, "").slice(0, 6) || "user";
    const sugestii = [];
    for (let i = 1; sugestii.length < 3 && i < 10000; i++) {
        const candidat = `${prefix.slice(0, 6)}${String(i).padStart(4, "0")}`.slice(0, 10);
        if (!existente.has(candidat) && /^[A-Za-z][A-Za-z0-9_]{0,5}\d{4}$/.test(candidat)) {
            sugestii.push(candidat);
        }
    }
    return sugestii;
}

// Etapa8.1
// EXERCITIU: sistem_utilizatori-validare-inregistrare
async function valideazaInregistrare(body) {
    const erori = [];
    const utilizator = new Utilizator(body);
    ["nume", "prenume", "username", "parola", "reparola", "email"].forEach(camp => {
        if (!body[camp]) {
            erori.push(`Campul ${camp} este obligatoriu.`);
        }
    });
    if (body.parola !== body.reparola) {
        erori.push("Parola si reintroducerea parolei trebuie sa fie egale.");
    }
    if (!utilizator.verificaUsername(body.username)) {
        erori.push("Username-ul trebuie sa aiba maxim 10 caractere, sa inceapa cu litera si ultimele 4 caractere sa fie cifre.");
    }
    if (!utilizator.verificaNume(body.nume)) {
        erori.push("Numele trebuie sa inceapa cu litera mare si sa contina doar litere, spatii sau cratima.");
    }
    if (!utilizator.verificaNume(body.prenume)) {
        erori.push("Prenumele trebuie sa inceapa cu litera mare si sa contina doar litere, spatii sau cratima.");
    }
    if (!utilizator.verificaEmail(body.email)) {
        erori.push("Adresa de e-mail nu este valida.");
    }
    if (!utilizator.verificaParola(body.parola)) {
        erori.push("Parola trebuie sa aiba minim 8 caractere, o litera mare, o litera mica si o cifra.");
    }
    if (body.data_nasterii && new Date(body.data_nasterii) > new Date()) {
        erori.push("Data nasterii nu poate fi in viitor.");
    }
    return erori;
}

// EXERCITIU: node-rute
async function localsComune(req) {
    const categoriiProduse = await getCategoriiProduse();
    const utilizator = await utilizatorCurent(req);
    const optiuniServer = citesteOptiuniServer();
    const ultimaModificareSite = await dataUltimaModificareSite();
    return {
        ...dateRandare(req),
        categoriiProduse,
        ofertaCurenta: obtineOfertaCurenta(categoriiProduse),
        utilizator,
        esteAdminLogat: esteAdmin(utilizator),
        utilizatoriOnline: await utilizatoriOnline(),
        mesajFlash: mesajFlash(req),
        optiuniServer,
        arataMesajModificari: req.session.arataMesajModificari || false,
        ultimaModificareSite
    };
}

// Etapa4.14
// EXERCITIU: node-erori-json
function afisareEroare(res, identificator, titlu, text, imagine) {
    let eroare = obGlobal.obErori.info_erori.find(e => e.identificator === identificator);
    if (eroare) {
        if (eroare.status) {
            res.status(identificator);
        }
        res.render('pagini/eroare', {
            titlu: titlu || eroare.titlu,
            text: text || eroare.text,
            imagine: imagine || eroare.imagine
        });
    } else {
        const eroareDefault = obGlobal.obErori.eroare_default;
        res.render('pagini/eroare', {
            titlu: titlu || eroareDefault.titlu,
            text: text || eroareDefault.text,
            imagine: imagine || eroareDefault.imagine
        });
    }
}

function necesitaLogin(req, res, next) {
    if (!req.session.utilizator) {
        req.session.mesajFlash = { tip: "warning", text: "Trebuie sa fii logat pentru aceasta pagina." };
        res.redirect("/");
        return;
    }
    next();
}

// EXERCITIU: sistem_utilizatori-admin
async function necesitaAdmin(req, res, next) {
    const utilizator = await utilizatorCurent(req);
    if (!esteAdmin(utilizator)) {
        afisareEroare(res, 403, "Acces interzis", "Pagina este disponibila doar administratorilor.");
        return;
    }
    next();
}

// Etapa8.1
// EXERCITIU: sistem_utilizatori-inregistrare
app.get("/inregistrare", async (req, res) => {
    res.render("pagini/inregistrare", {
        ...(await localsComune(req)),
        erori: [],
        sugestii: [],
        valori: {}
    });
});

// Etapa8.1, Etapa8.2
// EXERCITIU: sistem_utilizatori-inregistrare
app.post("/inregistrare", uploadUtilizatori.single("imagine"), async (req, res) => {
    const erori = await valideazaInregistrare(req.body);
    let sugestii = [];
    try {
        const existent = await Utilizator.getUtilizDupaUsernameAsync(req.body.username);
        if (existent) {
            erori.push("Username-ul exista deja.");
            const rezultat = await pool.query("SELECT username FROM utilizatori");
            sugestii = genereazaSugestiiUsername(req.body.username, new Set(rezultat.rows.map(rand => rand.username)));
        }
        if (erori.length) {
            res.status(400).render("pagini/inregistrare", {
                ...(await localsComune(req)),
                erori,
                sugestii,
                valori: req.body
            });
            return;
        }
        const imagine = caleImagineUtilizator(req) || "/resurse/ImaginiGenerale/faviconPicture.png";
        const utilizator = new Utilizator({
            ...req.body,
            imagine,
            rol: "comun",
            ocupatie: req.body.ocupatie || "client",
            confirmat_mail: false,
            mentine_logat: req.body.mentine_logat === "on"
        });
        await utilizator.salvareUtilizator();
        await pool.query(`
            INSERT INTO utilizatori_roluri (id_utilizator, id_rol, data_inceput, data_expirare)
            SELECT $1, id, CURRENT_DATE, NULL FROM roluri WHERE nume='comun'
        `, [utilizator.id]);
        const domeniu = `${req.protocol}://${req.get("host")}`;
        const linkConfirmare = `${domeniu}/confirmare_mail/${utilizator.token_confirmare}/${encodeURIComponent(utilizator.username)}`;
        await utilizator.trimiteMail(
            `Salut, ${utilizator.prenume} ${utilizator.nume}`,
            `Te-ai inregistrat pe Our Coffee Shop cu username-ul ${utilizator.username}. Confirma contul: ${linkConfirmare}`,
            `<p>Te-ai inregistrat pe <a href="${domeniu}">Our Coffee Shop</a> cu username-ul <i>${utilizator.username}</i>.</p><p><a href="${linkConfirmare}">Confirma adresa de e-mail</a></p>`
        );
        req.session.mesajFlash = { tip: "success", text: "Contul a fost creat. Verifica e-mailul pentru confirmare." };
        res.redirect("/");
    } catch (eroare) {
        erori.push(`Nu am putut crea utilizatorul: ${eroare.message}`);
        res.status(500).render("pagini/inregistrare", {
            ...(await localsComune(req)),
            erori,
            sugestii,
            valori: req.body
        });
    }
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-confirmare-mail
app.get("/confirmare_mail/:token/:username", async (req, res) => {
    try {
        const utilizator = await Utilizator.getUtilizDupaUsernameAsync(req.params.username);
        if (!utilizator || utilizator.token_confirmare !== req.params.token) {
            afisareEroare(res, 400, "Confirmare invalida", "Linkul de confirmare nu este valid.");
            return;
        }
        await utilizator.modifica({ confirmat_mail: true, token_confirmare: null });
        req.session.mesajFlash = { tip: "success", text: "E-mailul a fost confirmat. Te poti loga." };
        res.redirect("/");
    } catch (eroare) {
        afisareEroare(res, 400, "Confirmare esuata", eroare.message);
    }
});

// Etapa8.1, Etapa8.5, Etapa8.8
// EXERCITIU: sistem_utilizatori-login
app.post("/login", async (req, res) => {
    const username = req.body.username_login;
    const parola = req.body.parola_login;
    const cheia = `${req.ip}:${username}`;
    const stare = incercariLogin.get(cheia);
    if (stare?.blocatPana && stare.blocatPana > Date.now()) {
        req.session.mesajFlash = { tip: "danger", text: "Login blocat temporar din cauza incercarilor esuate." };
        res.redirect(req.get("referer") || "/");
        return;
    }
    try {
        const utilizator = await Utilizator.getUtilizDupaUsernameAsync(username);
        if (!utilizator) {
            req.session.mesajFlash = { tip: "danger", text: "Username sau parola gresite." };
            res.redirect(req.get("referer") || "/");
            return;
        }
        if (!utilizator.confirmat_mail) {
            req.session.mesajFlash = { tip: "warning", text: "Contul exista, dar e-mailul nu a fost confirmat inca." };
            res.redirect(req.get("referer") || "/");
            return;
        }
        const hash = Utilizator.cripteazaParola(parola, utilizator.salt);
        if (hash !== utilizator.parola) {
            const acum = Date.now();
            const intrari = (stare?.intrari || []).filter(moment => acum - moment < LOGIN_INTERVAL_MS);
            intrari.push(acum);
            const blocatPana = intrari.length >= LOGIN_MAX_INCERCARI ? acum + LOGIN_BLOCARE_MS : null;
            incercariLogin.set(cheia, { intrari, blocatPana });
            if (blocatPana) {
                await utilizator.trimiteMail("Avertizare login", "Au fost prea multe incercari esuate de autentificare.", "<p>Au fost prea multe incercari esuate de autentificare.</p>");
            }
            req.session.mesajFlash = { tip: "danger", text: "Username sau parola gresite." };
            res.redirect(req.get("referer") || "/");
            return;
        }
        incercariLogin.delete(cheia);
        await utilizator.modifica({ login_anterior: utilizator.ultim_login, ultim_login: new Date() });
        req.session.regenerate(err => {
            if (err) {
                res.redirect("/");
                return;
            }
            req.session.utilizator = {
                id: utilizator.id,
                username: utilizator.username,
                nume: utilizator.nume,
                prenume: utilizator.prenume,
                rol: utilizator.rol,
                tema_site: utilizator.tema_site,
                imagine: utilizator.imagine,
                mentine_logat: utilizator.mentine_logat
            };
            if (utilizator.mentine_logat) {
                req.session.cookie.maxAge = 30 * 24 * 60 * 60 * 1000;
            }
            req.session.mesajFlash = { tip: "success", text: "Te-ai autentificat cu succes." };
            res.redirect(req.get("referer") || "/");
        });
    } catch (eroare) {
        req.session.mesajFlash = { tip: "danger", text: `Login indisponibil: ${eroare.message}` };
        res.redirect(req.get("referer") || "/");
    }
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-logout
app.post("/logout", (req, res) => {
    req.session.destroy(() => res.redirect("/"));
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-profil
app.get("/profil", necesitaLogin, async (req, res) => {
    const utilizator = await utilizatorCurent(req);
    res.render("pagini/profil", {
        ...(await localsComune(req)),
        utilizatorProfil: utilizator,
        erori: []
    });
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-profil
app.post("/profil", necesitaLogin, uploadUtilizatori.single("imagine"), async (req, res) => {
    const utilizator = await utilizatorCurent(req);
    const erori = [];
    try {
        if (Utilizator.cripteazaParola(req.body.parola_curenta, utilizator.salt) !== utilizator.parola) {
            erori.push("Parola curenta nu este corecta.");
        }
        if (!utilizator.verificaNume(req.body.nume)) {
            erori.push("Numele nu are format valid.");
        }
        if (!utilizator.verificaNume(req.body.prenume)) {
            erori.push("Prenumele nu are format valid.");
        }
        if (!utilizator.verificaEmail(req.body.email)) {
            erori.push("E-mailul nu este valid.");
        }
        if (req.body.parola_noua && !utilizator.verificaParola(req.body.parola_noua)) {
            erori.push("Parola noua trebuie sa aiba minim 8 caractere, o litera mare, o litera mica si o cifra.");
        }
        if (erori.length) {
            res.status(400).render("pagini/profil", {
                ...(await localsComune(req)),
                utilizatorProfil: utilizator,
                erori
            });
            return;
        }
        const dateNoi = {
            nume: req.body.nume,
            prenume: req.body.prenume,
            email: req.body.email,
            data_nasterii: req.body.data_nasterii || null,
            culoare_chat: req.body.culoare_chat,
            ocupatie: req.body.ocupatie,
            tema_site: req.body.tema_site || "light",
            mentine_logat: req.body.mentine_logat === "on"
        };
        const imagine = caleImagineUtilizator(req);
        if (imagine) {
            dateNoi.imagine = imagine;
        }
        if (req.body.parola_noua) {
            const salt = Utilizator.genereazaSalt();
            dateNoi.salt = salt;
            dateNoi.parola = Utilizator.cripteazaParola(req.body.parola_noua, salt);
        }
        await utilizator.modifica(dateNoi);
        await utilizator.trimiteMail("Date profil modificate", `Noile date: ${utilizator.prenume} ${utilizator.nume}, ${utilizator.email}`, `<p>Noile date: <strong>${utilizator.prenume} ${utilizator.nume}</strong>, ${utilizator.email}</p>`);
        req.session.mesajFlash = { tip: "success", text: "Profilul a fost actualizat." };
        res.redirect("/profil");
    } catch (eroare) {
        erori.push(eroare.message);
        res.status(500).render("pagini/profil", {
            ...(await localsComune(req)),
            utilizatorProfil: utilizator,
            erori
        });
    }
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-stergere-cont
app.post("/stergere-cont", necesitaLogin, async (req, res) => {
    const utilizator = await utilizatorCurent(req);
    if (Utilizator.cripteazaParola(req.body.parola_stergere, utilizator.salt) !== utilizator.parola) {
        req.session.mesajFlash = { tip: "danger", text: "Parola pentru stergerea contului nu este corecta." };
        res.redirect("/profil");
        return;
    }
    await utilizator.trimiteMail("La revedere", "Contul tau a fost sters.", "<p>Contul tau a fost sters. Iti multumim ca ai fost alaturi de noi.</p>");
    await utilizator.sterge();
    req.session.destroy(() => res.redirect("/"));
});

// Etapa8.1, Etapa8.3
// EXERCITIU: sistem_utilizatori-tema-server
app.post("/api/tema", necesitaLogin, async (req, res) => {
    try {
        const utilizator = await utilizatorCurent(req);
        const tema = ["light", "dark", "sepia"].includes(req.body.tema) ? req.body.tema : "light";
        await utilizator.modifica({ tema_site: tema });
        req.session.utilizator.tema_site = tema;
        res.json({ ok: true });
    } catch (eroare) {
        res.status(500).json({ ok: false, eroare: eroare.message });
    }
});

// Etapa8.9
// EXERCITIU: sistem_utilizatori-resetare-parola
app.get("/resetare-parola", async (req, res) => {
    res.render("pagini/resetare-parola", { ...(await localsComune(req)), trimis: false, erori: [] });
});

// EXERCITIU: sistem_utilizatori-resetare-parola
app.post("/resetare-parola", async (req, res) => {
    const erori = [];
    try {
        const utilizator = await Utilizator.getUtilizDupaUsernameAsync(req.body.username);
        if (!utilizator) {
            erori.push("Nu exista un utilizator cu acest username.");
        } else {
            const token = crypto.randomBytes(32).toString("hex");
            await utilizator.modifica({ token_resetare: token, token_resetare_expira: new Date(Date.now() + 30 * 60 * 1000) });
            const link = `${req.protocol}://${req.get("host")}/resetare-parola/${token}/${encodeURIComponent(utilizator.username)}`;
            await utilizator.trimiteMail("Resetare parola", `Link resetare: ${link}`, `<p><a href="${link}">Reseteaza parola</a></p>`);
        }
        res.render("pagini/resetare-parola", { ...(await localsComune(req)), trimis: true, erori });
    } catch (eroare) {
        erori.push(eroare.message);
        res.status(500).render("pagini/resetare-parola", { ...(await localsComune(req)), trimis: false, erori });
    }
});

// EXERCITIU: sistem_utilizatori-resetare-parola
app.get("/resetare-parola/:token/:username", async (req, res) => {
    res.render("pagini/parola-noua", { ...(await localsComune(req)), token: req.params.token, username: req.params.username, erori: [] });
});

// EXERCITIU: sistem_utilizatori-resetare-parola
app.post("/resetare-parola/:token/:username", async (req, res) => {
    const erori = [];
    try {
        const utilizator = await Utilizator.getUtilizDupaUsernameAsync(req.params.username);
        if (!utilizator || utilizator.token_resetare !== req.params.token || new Date(utilizator.token_resetare_expira) < new Date()) {
            erori.push("Tokenul de resetare nu este valid.");
        }
        if (req.body.parola !== req.body.reparola) {
            erori.push("Parolele nu coincid.");
        }
        if (!new Utilizator().verificaParola(req.body.parola)) {
            erori.push("Parola noua nu respecta formatul cerut.");
        }
        if (erori.length) {
            res.status(400).render("pagini/parola-noua", { ...(await localsComune(req)), token: req.params.token, username: req.params.username, erori });
            return;
        }
        const salt = Utilizator.genereazaSalt();
        await utilizator.modifica({ parola: Utilizator.cripteazaParola(req.body.parola, salt), salt, token_resetare: null, token_resetare_expira: null });
        req.session.mesajFlash = { tip: "success", text: "Parola a fost resetata." };
        res.redirect("/");
    } catch (eroare) {
        erori.push(eroare.message);
        res.status(500).render("pagini/parola-noua", { ...(await localsComune(req)), token: req.params.token, username: req.params.username, erori });
    }
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-admin-utilizatori
app.get("/utilizatori", necesitaAdmin, async (req, res) => {
    const curent = await utilizatorCurent(req);
    const rezultat = await pool.query("SELECT id, username, nume, prenume, ocupatie, rol, email FROM utilizatori WHERE id<>$1 ORDER BY username", [curent.id]);
    res.render("pagini/utilizatori", { ...(await localsComune(req)), utilizatori: rezultat.rows });
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-admin-resetare-parola
app.post("/admin/resetare-parola-utilizator", necesitaAdmin, async (req, res) => {
    const parolaNoua = Utilizator.genereazaParolaTemporara();
    const salt = Utilizator.genereazaSalt();
    const rezultat = await pool.query(
        `UPDATE utilizatori SET parola=$1, salt=$2 WHERE id=$3 RETURNING ${Utilizator.campuriSelect().join(", ")}`,
        [Utilizator.cripteazaParola(parolaNoua, salt), salt, req.body.id_utilizator]
    );
    if (rezultat.rows[0]) {
        const utilizator = new Utilizator(rezultat.rows[0]);
        await utilizator.trimiteMail("Parola schimbata", `Ne-am gandit ca numa bine ai reusit sa-ti retii in sfarsit parola asa ca am schimbat-o intr-una noua: ${parolaNoua}`, `<p>Ne-am gandit ca numa bine ai reusit sa-ti retii in sfarsit parola asa ca am schimbat-o intr-una noua: <strong>${parolaNoua}</strong></p>`);
    }
    req.session.mesajFlash = { tip: "success", text: "Parola utilizatorului a fost resetata." };
    res.redirect("/utilizatori");
});

// Etapa8.11
// EXERCITIU: sistem_utilizatori-admin-roluri
app.get("/admin/roluri", necesitaAdmin, async (req, res) => {
    const utilizatori = await pool.query("SELECT id, username, nume, prenume FROM utilizatori ORDER BY username");
    const roluri = await pool.query("SELECT id, nume FROM roluri ORDER BY nume");
    const asocieri = await pool.query(`
        SELECT ur.id, u.username, r.nume AS rol, ur.data_inceput, ur.data_expirare
        FROM utilizatori_roluri ur
        JOIN utilizatori u ON u.id=ur.id_utilizator
        JOIN roluri r ON r.id=ur.id_rol
        ORDER BY u.username, r.nume
    `);
    res.render("pagini/admin-roluri", { ...(await localsComune(req)), utilizatori: utilizatori.rows, roluri: roluri.rows, asocieri: asocieri.rows, erori: [] });
});

// EXERCITIU: sistem_utilizatori-admin-roluri
app.post("/admin/roluri", necesitaAdmin, async (req, res) => {
    if (req.body.data_inceput && req.body.data_expirare && new Date(req.body.data_inceput) > new Date(req.body.data_expirare)) {
        req.session.mesajFlash = { tip: "danger", text: "Data de inceput trebuie sa fie inaintea datei de final." };
        res.redirect("/admin/roluri");
        return;
    }
    await pool.query(
        "INSERT INTO utilizatori_roluri (id_utilizator, id_rol, data_inceput, data_expirare) VALUES ($1, $2, $3, $4)",
        [
            req.body.id_utilizator,
            req.body.id_rol,
            req.body.inceput_nedeterminat ? null : (req.body.data_inceput || null),
            req.body.final_nedeterminat ? null : (req.body.data_expirare || null)
        ]
    );
    req.session.mesajFlash = { tip: "success", text: "Rolul a fost alocat." };
    res.redirect("/admin/roluri");
});

// EXERCITIU: sistem_utilizatori-admin-roluri
app.post("/admin/roluri/sterge", necesitaAdmin, async (req, res) => {
    await pool.query("DELETE FROM utilizatori_roluri WHERE id=$1", [req.body.id_asociere]);
    res.redirect("/admin/roluri");
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-administrare-produse
app.get("/administrare", necesitaAdmin, async (req, res) => {
    const produse = aplicaDateSuplimentareProduse(await getProduse(null), (await localsComune(req)).ofertaCurenta);
    res.render("pagini/administrare", { ...(await localsComune(req)), produse });
});

// EXERCITIU: sistem_utilizatori-administrare-produse
app.post("/admin/produse/adauga", necesitaAdmin, async (req, res) => {
    try {
        await pool.query(`
            INSERT INTO produse (id, nume, descriere, imagine, categorie, subcategorie, pret, gramaj_ml, data_adaugare, intensitate, ingrediente, disponibil, origine, calorii, stoc)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,CURRENT_DATE,$9,$10,$11,$12,$13,$14)
        `, [
            req.body.id, req.body.nume, req.body.descriere, req.body.imagine || "/resurse/ImaginiGenerale/ImagineTask1Origial.webp",
            req.body.categorie, req.body.subcategorie, req.body.pret, req.body.gramaj_ml,
            req.body.intensitate, req.body.ingrediente, req.body.disponibil === "on", req.body.origine,
            req.body.calorii || 0, req.body.stoc || 0
        ]);
        req.session.mesajFlash = { tip: "success", text: "Produsul a fost adaugat." };
    } catch (eroare) {
        req.session.mesajFlash = { tip: "danger", text: `Nu am putut adauga produsul: ${eroare.message}` };
    }
    res.redirect("/administrare");
});

// EXERCITIU: sistem_utilizatori-administrare-produse
app.post("/admin/produse/modifica", necesitaAdmin, async (req, res) => {
    try {
        await pool.query(
            "UPDATE produse SET nume=$1, pret=$2, stoc=$3 WHERE id=$4",
            [req.body.nume, req.body.pret, req.body.stoc, req.body.id]
        );
        req.session.mesajFlash = { tip: "success", text: "Produsul a fost modificat." };
    } catch (eroare) {
        req.session.mesajFlash = { tip: "danger", text: `Nu am putut modifica produsul: ${eroare.message}` };
    }
    res.redirect("/administrare");
});

// EXERCITIU: sistem_utilizatori-administrare-produse
app.post("/admin/produse/sterge", necesitaAdmin, async (req, res) => {
    try {
        await pool.query("DELETE FROM produse WHERE id=$1", [req.body.id]);
        req.session.mesajFlash = { tip: "success", text: "Produsul a fost sters." };
    } catch (eroare) {
        req.session.mesajFlash = { tip: "danger", text: `Nu am putut sterge produsul: ${eroare.message}` };
    }
    res.redirect("/administrare");
});

// Etapa8.1
// EXERCITIU: sistem_utilizatori-pagini-legale
app.get("/termeni-conditii", async (req, res) => {
    res.render("pagini/termeni-conditii", await localsComune(req));
});

// EXERCITIU: sistem_utilizatori-pagini-legale
app.get("/politica-confidentialitate", async (req, res) => {
    res.render("pagini/politica-confidentialitate", await localsComune(req));
});

// Etapa4.8, Etapa8.7
// EXERCITIU: node-rute
app.get(["/", "/index", "/home"], async (req, res) => {
    const comune = await localsComune(req);
    const produse = aplicaDateSuplimentareProduse(await getProduse(null), comune.ofertaCurenta);
    const utilizator = comune.utilizator;
    const referintaLogin = utilizator?.login_anterior || utilizator?.ultim_login;
    const timpDeLaUltimaLogare = referintaLogin ? Math.max(0, Date.now() - new Date(referintaLogin).getTime()) : null;
    res.render('pagini/index', {
        ...comune,
        produseNoi: produse.filter(produs => produs.este_nou).sort((a, b) => new Date(b.data_adaugare) - new Date(a.data_adaugare)).slice(0, 6),
        timpDeLaUltimaLogare
    });
});

// Etapa6.2
// EXERCITIU: format-entitati
app.get("/produse", async (req, res) => {
    try {
        const categorie = req.query.categorie || null;
        const comune = await localsComune(req);
        const produse = aplicaDateSuplimentareProduse(await getProduse(categorie), comune.ofertaCurenta);
        const categoriiProduse = comune.categoriiProduse;
        res.render("pagini/produse", {
            ...comune,
            produse,
            filtre: optiuniFiltre(produse),
            categorieSelectata: categorie,
            categoriiProduse
        });
    } catch (eroare) {
        console.error("Eroare la afisarea produselor:", eroare);
        afisareEroare(res);
    }
});

// Etapa6.21
// EXERCITIU: produs-unic
app.get("/produs/:id", async (req, res) => {
    try {
        const comune = await localsComune(req);
        const toateProdusele = aplicaDateSuplimentareProduse(await getProduse(null), comune.ofertaCurenta);
        const produs = toateProdusele.find(p => Number(p.id) === Number(req.params.id)) || await getProdusDupaId(req.params.id);
        if (!produs) {
            afisareEroare(res, 404);
            return;
        }
        res.render("pagini/produs", {
            ...comune,
            produs: {
                ...produs,
                imagini_multiple: imaginiMultipleProdus(produs, toateProdusele)
            },
            produseSimilare: toateProdusele.filter(p => p.id !== produs.id && p.categorie === produs.categorie).slice(0, 4),
            seturiProdus: (await getSeturi(toateProdusele)).filter(set => set.produse.some(p => Number(p.id) === Number(produs.id)))
        });
    } catch (eroare) {
        console.error("Eroare la afisarea produsului:", eroare);
        afisareEroare(res);
    }
});

// EXERCITIU: bonus-seturi-produse
app.get("/seturi", async (req, res) => {
    try {
        const comune = await localsComune(req);
        const produse = aplicaDateSuplimentareProduse(await getProduse(null), comune.ofertaCurenta);
        res.render("pagini/seturi", {
            ...comune,
            seturi: await getSeturi(produse)
        });
    } catch (eroare) {
        console.error("Eroare la afisarea seturilor:", eroare);
        afisareEroare(res);
    }
});

// Etapa6.14
// EXERCITIU: bonus-filtrare-server
app.get("/api/produse", async (req, res) => {
    try {
        const comune = await localsComune(req);
        const categorie = req.query.categorie || null;
        let produse = aplicaDateSuplimentareProduse(await getProduse(categorie), comune.ofertaCurenta);
        if (req.query.nume) {
            const nume = String(req.query.nume).toLowerCase();
            produse = produse.filter(produs => produs.nume.toLowerCase().includes(nume));
        }
        if (req.query.sort1) {
            const sens = req.query.sens === "desc" ? -1 : 1;
            const chei = [req.query.sort1, req.query.sort2].filter(Boolean);
            const valoare = (produs, cheie) => cheie === "raport" ? produs.gramaj_ml / produs.pret_numar : produs[cheie];
            produse.sort((a, b) => {
                for (const cheie of chei) {
                    const va = valoare(a, cheie);
                    const vb = valoare(b, cheie);
                    const comparatie = typeof va === "number" && typeof vb === "number" ? va - vb : String(va).localeCompare(String(vb), "ro");
                    if (comparatie !== 0) {
                        return sens * comparatie;
                    }
                }
                return 0;
            });
        }
        res.json({ produse });
    } catch (eroare) {
        res.status(500).json({ eroare: eroare.message });
    }
});

// Etapa4.19
// EXERCITIU: node-favicon
app.get("/favicon.ico", (req, res) => {
    res.sendFile(path.join(__dirname, "resurse/ImaginiGenerale/favicon_tehnci_web/favicon.ico"));
});

// Etapa4.17
// EXERCITIU: node-erori-json
app.get(/^\/resurse(\/.*)?$/, (req, res) => {
    if (req.path.endsWith('/')) {
        afisareEroare(res, 403);
    }
    else {
        afisareEroare(res, 404);
    }
});

// EXERCITIU: node-erori-json
app.get(/.*\.ejs$/, (req, res) => {
    afisareEroare(res, 400);
});

// Etapa0.4, Etapa4.9, Etapa4.10, Etapa4.18
// EXERCITIU: node-ruta-generala
app.get('/*', async (req, res) => {
    const pagina = req.params[0];
    res.render(path.join('pagini', pagina), await localsComune(req), (err, html) => {
        if (err) {
            if (err.message.startsWith("Failed to lookup view")) {
                afisareEroare(res, 404);
            } else {
                console.error("Eroare la randare:", err);
                afisareEroare(res);
            }
        } else {
            res.send(html);
        }
    });
});

// Etapa4.2
app.listen(PORT, () => {
    console.log(`Serverul a pornit pe portul ${PORT}`);
});
