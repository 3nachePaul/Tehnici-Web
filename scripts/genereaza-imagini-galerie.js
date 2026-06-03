const fs = require("fs");
const path = require("path");

const radacina = path.join(__dirname, "..");
const foldere = {
    originale: { cale: path.join(radacina, "resurse", "galerie", "originale"), width: 960, height: 640 },
    mari: { cale: path.join(radacina, "resurse", "galerie", "mari"), width: 480, height: 320 },
    medii: { cale: path.join(radacina, "resurse", "galerie", "medii"), width: 360, height: 240 },
    mici: { cale: path.join(radacina, "resurse", "galerie", "mici"), width: 260, height: 174 }
};

const imagini = [
    ["espresso-steam.svg", "Espresso cu abur", "Ceasca de espresso cu abur cald.", "Ceasca de espresso cu abur", "dimineata", ["#6f4e37", "#f1ebd7", "#ff8c42"], "cup"],
    ["latte-rosetta.svg", "Latte rosetta", "Latte cu model rosetta in spuma.", "Latte art rosetta", "dimineata", ["#8b5e3c", "#fff3d0", "#d2b48c"], "latte"],
    ["copper-machine.svg", "Espressor de cupru", "Espressor stilizat pregatit pentru prima cafea.", "Espressor de cupru", "dimineata", ["#7b3f20", "#f7c873", "#556b2f"], "machine"],
    ["morning-window.svg", "Fereastra de dimineata", "Masa de cafenea luminata de soare.", "Masa langa fereastra", "dimineata", ["#f1ebd7", "#ffbf69", "#6f4e37"], "window"],
    ["grinder-beans.svg", "Rasnita si boabe", "Boabe proaspete langa rasnita cafenelei.", "Rasnita cu boabe de cafea", "dimineata", ["#5a3523", "#c08a55", "#f1ebd7"], "beans"],
    ["moka-pot.svg", "Moka pot", "Cafetiera moka cu aroma intensa.", "Cafetiera moka", "dimineata", ["#3d2a1f", "#b08d57", "#ff8c42"], "pot"],
    ["pour-over.svg", "Pour over", "Cafea filtrata manual in ritm lent.", "Pour over cu filtru", "zi", ["#556b2f", "#f1ebd7", "#6f4e37"], "pour"],
    ["cold-brew.svg", "Cold brew", "Pahar rece cu cuburi de gheata si cafea.", "Pahar de cold brew", "zi", ["#273f46", "#aee0e6", "#6f4e37"], "cold"],
    ["tea-green.svg", "Ceai verde", "Ceasca de ceai verde cu frunze aromate.", "Ceasca de ceai verde", "zi", ["#556b2f", "#cfe8a9", "#f1ebd7"], "tea"],
    ["pastry-case.svg", "Vitrina cu patiserie", "Croissante si prajituri in vitrina cafenelei.", "Vitrina cu patiserie", "zi", ["#d2b48c", "#fff1c7", "#7a4b2a"], "pastry"],
    ["lemon-tart.svg", "Tarta cu lamaie", "Felie luminoasa de tarta cu lamaie.", "Tarta cu lamaie", "zi", ["#f3d34a", "#f1ebd7", "#6f4e37"], "tart"],
    ["cafe-books.svg", "Cafea si carti", "Pauza de lectura cu o cafea calda.", "Cafea langa carti", "zi", ["#6f4e37", "#8aa29e", "#f1ebd7"], "books"],
    ["night-counter.svg", "Tejghea de seara", "Lumini calde peste tejgheaua cafenelei.", "Tejghea de cafenea seara", "noapte", ["#1f1712", "#ff8c42", "#d2b48c"], "counter"],
    ["macchiato-moon.svg", "Macchiato de seara", "Macchiato cu spuma sub lumina lunii.", "Macchiato seara", "noapte", ["#1e2633", "#f1ebd7", "#6f4e37"], "latte"],
    ["brownie-espresso.svg", "Brownie espresso", "Desert de ciocolata langa espresso.", "Brownie si espresso", "noapte", ["#2b1712", "#7d4b35", "#ff8c42"], "brownie"],
    ["cinnamon-roll.svg", "Rulou cu scortisoara", "Rulou dulce pentru final de zi.", "Rulou cu scortisoara", "noapte", ["#7a3d1d", "#e7b477", "#f1ebd7"], "roll"],
    ["iced-latte-night.svg", "Iced latte nocturn", "Pahar rece de latte pe fundal intunecat.", "Iced latte de seara", "noapte", ["#192f35", "#bde7ee", "#f1ebd7"], "cold"],
    ["quiet-booth.svg", "Colt linistit", "Canapea de cafenea pentru seri calme.", "Colt linistit de cafenea", "noapte", ["#2d211b", "#556b2f", "#d2b48c"], "booth"]
];

function elementeTip(tip, culori) {
    const [c1, c2, c3] = culori;
    const comune = `
        <ellipse cx="480" cy="512" rx="300" ry="44" fill="#000" opacity="0.12"/>
        <path d="M120 560 C260 500 700 500 840 560" fill="none" stroke="${c1}" stroke-width="18" opacity="0.28"/>
    `;

    const forme = {
        cup: `<rect x="320" y="292" width="270" height="165" rx="44" fill="${c2}"/><path d="M585 325 h70 c45 0 45 88 0 88 h-68" fill="none" stroke="${c2}" stroke-width="34"/><ellipse cx="455" cy="292" rx="138" ry="34" fill="${c1}"/><path d="M395 190 C335 135 460 120 405 70 M485 190 C430 130 560 112 508 64" fill="none" stroke="${c3}" stroke-width="16" stroke-linecap="round"/>`,
        latte: `<circle cx="480" cy="330" r="160" fill="${c2}"/><circle cx="480" cy="330" r="126" fill="${c1}"/><path d="M480 235 C360 310 402 418 480 435 C558 418 600 310 480 235 Z" fill="${c2}" opacity="0.92"/><path d="M480 255 C420 315 440 375 480 392 C520 375 540 315 480 255 Z" fill="${c3}" opacity="0.65"/>`,
        machine: `<rect x="245" y="190" width="470" height="260" rx="34" fill="${c1}"/><rect x="300" y="238" width="160" height="86" rx="16" fill="${c2}"/><circle cx="595" cy="280" r="50" fill="${c2}"/><rect x="438" y="355" width="86" height="40" fill="${c3}"/><path d="M415 395 h132 v54 h-132z" fill="${c2}"/><path d="M565 360 h95" stroke="${c3}" stroke-width="22" stroke-linecap="round"/>`,
        window: `<rect x="185" y="105" width="590" height="330" rx="28" fill="${c2}"/><path d="M480 105 v330 M185 270 h590" stroke="${c1}" stroke-width="18"/><circle cx="650" cy="190" r="55" fill="${c3}"/><rect x="330" y="454" width="300" height="36" rx="18" fill="${c1}"/><rect x="390" y="380" width="170" height="95" rx="22" fill="${c3}"/>`,
        beans: `<rect x="350" y="150" width="260" height="260" rx="48" fill="${c1}"/><circle cx="480" cy="280" r="84" fill="${c2}"/><path d="M440 225 C500 250 438 315 520 342" fill="none" stroke="${c1}" stroke-width="15"/><g fill="${c3}">${[0,1,2,3,4].map((_,i)=>`<ellipse cx="${250+i*105}" cy="${470+(i%2)*25}" rx="42" ry="25" transform="rotate(${i*22} ${250+i*105} ${470+(i%2)*25})"/>`).join("")}</g>`,
        pot: `<path d="M350 250 h260 l-42 210 h-176z" fill="${c2}"/><path d="M390 160 h180 l40 90 h-260z" fill="${c1}"/><path d="M610 285 c90 0 105 120 20 145" fill="none" stroke="${c3}" stroke-width="28"/><rect x="438" y="88" width="86" height="72" rx="20" fill="${c3}"/>`,
        pour: `<path d="M405 220 h150 l50 210 h-250z" fill="${c2}"/><path d="M378 190 h204 l-28 54 h-148z" fill="${c1}"/><path d="M640 125 C520 175 560 250 480 300" fill="none" stroke="${c3}" stroke-width="18" stroke-linecap="round"/><rect x="365" y="445" width="230" height="45" rx="22" fill="${c1}"/>`,
        cold: `<path d="M365 160 h230 l-45 325 h-140z" fill="${c2}" opacity="0.92"/><path d="M390 285 h180 l-22 165 h-136z" fill="${c1}"/><rect x="420" y="210" width="55" height="45" rx="10" fill="#fff" opacity="0.55"/><rect x="500" y="245" width="52" height="44" rx="10" fill="#fff" opacity="0.45"/><path d="M532 95 l-82 180" stroke="${c3}" stroke-width="16"/>`,
        tea: `<circle cx="480" cy="330" r="145" fill="${c2}"/><path d="M390 320 C445 230 520 410 575 280" fill="none" stroke="${c1}" stroke-width="20" stroke-linecap="round"/><path d="M610 315 c88 0 88 105 0 105" fill="none" stroke="${c2}" stroke-width="28"/><ellipse cx="365" cy="192" rx="62" ry="25" fill="${c3}" transform="rotate(-25 365 192)"/><ellipse cx="595" cy="190" rx="62" ry="25" fill="${c3}" transform="rotate(25 595 190)"/>`,
        pastry: `<rect x="185" y="230" width="590" height="245" rx="30" fill="${c2}"/><rect x="220" y="270" width="520" height="150" rx="24" fill="#fff" opacity="0.48"/><g fill="${c1}"><circle cx="325" cy="355" r="45"/><circle cx="480" cy="355" r="45"/><circle cx="635" cy="355" r="45"/></g><path d="M275 250 h410" stroke="${c3}" stroke-width="18" stroke-linecap="round"/>`,
        tart: `<path d="M280 395 C335 255 625 255 680 395 Z" fill="${c3}"/><path d="M315 390 C380 305 580 305 645 390 Z" fill="${c2}"/><circle cx="480" cy="318" r="55" fill="${c1}" opacity="0.28"/>`,
        books: `<rect x="285" y="330" width="320" height="62" rx="10" fill="${c1}"/><rect x="315" y="395" width="300" height="58" rx="10" fill="${c3}"/><rect x="365" y="225" width="190" height="95" rx="28" fill="${c2}"/><ellipse cx="460" cy="225" rx="92" ry="22" fill="${c1}"/>`,
        counter: `<rect x="150" y="360" width="660" height="105" rx="16" fill="${c1}"/><circle cx="270" cy="190" r="34" fill="${c3}"/><circle cx="480" cy="165" r="46" fill="${c3}"/><circle cx="690" cy="190" r="34" fill="${c3}"/><rect x="350" y="255" width="260" height="95" rx="24" fill="${c2}"/>`,
        brownie: `<rect x="335" y="292" width="300" height="145" rx="24" fill="${c1}"/><path d="M360 320 h250 M375 365 h220" stroke="${c2}" stroke-width="14" opacity="0.55"/><circle cx="625" cy="245" r="72" fill="${c2}"/><circle cx="625" cy="245" r="45" fill="${c3}"/>`,
        roll: `<circle cx="480" cy="330" r="150" fill="${c2}"/><path d="M480 330 m-86 0 a86 86 0 1 0 172 0 a62 62 0 1 0 -124 0 a38 38 0 1 0 76 0" fill="none" stroke="${c1}" stroke-width="28" stroke-linecap="round"/><path d="M350 460 h260" stroke="${c3}" stroke-width="18" stroke-linecap="round"/>`,
        booth: `<rect x="240" y="265" width="480" height="155" rx="42" fill="${c2}"/><rect x="280" y="190" width="400" height="125" rx="45" fill="${c1}"/><rect x="410" y="335" width="140" height="105" rx="18" fill="${c3}"/><path d="M320 470 h320" stroke="${c1}" stroke-width="24" stroke-linecap="round"/>`
    };

    return comune + (forme[tip] || forme.cup);
}

function svgPentru(asset, width, height) {
    const [filename, nume, descriere, alt, timp, culori, tip] = asset;
    const [c1, c2, c3] = culori;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 960 640" role="img" aria-label="${alt}">
    <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c2}"/>
            <stop offset="55%" stop-color="#f1ebd7"/>
            <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="38%" r="62%">
            <stop offset="0%" stop-color="#fff" stop-opacity="0.62"/>
            <stop offset="100%" stop-color="${c1}" stop-opacity="0.18"/>
        </radialGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#2b160b" flood-opacity="0.22"/>
        </filter>
    </defs>
    <rect width="960" height="640" fill="url(#bg)"/>
    <rect width="960" height="640" fill="url(#glow)"/>
    <g opacity="0.16" fill="none" stroke="${c1}" stroke-width="4">
        <path d="M-40 155 C160 80 260 230 455 150 S770 95 1010 185"/>
        <path d="M-40 520 C170 440 300 585 505 500 S810 445 1010 535"/>
    </g>
    <g filter="url(#shadow)">
        ${elementeTip(tip, culori)}
    </g>
</svg>
`;
}

Object.values(foldere).forEach(({ cale }) => fs.mkdirSync(cale, { recursive: true }));

for (const asset of imagini) {
    for (const { cale, width, height } of Object.values(foldere)) {
        fs.writeFileSync(path.join(cale, asset[0]), svgPentru(asset, width, height));
    }
}

const json = {
    cale_originale: "resurse/galerie/originale",
    cale_galerie: "resurse/galerie/mari",
    cale_mediu: "resurse/galerie/medii",
    cale_mic: "resurse/galerie/mici",
    imagini: imagini.map(([cale_relativa, nume, descriere, alt, timp]) => ({
        cale_relativa,
        nume,
        descriere,
        alt,
        timp,
        autor: "Enache Paul",
        licenta: "CC0 / imagine originala generata local pentru proiect",
        sursa: "resurse proprii"
    }))
};

fs.writeFileSync(path.join(radacina, "resurse", "galerie", "galerie.json"), JSON.stringify(json, null, 4));
console.log(`Generate ${imagini.length} imagini pentru galerie.`);
