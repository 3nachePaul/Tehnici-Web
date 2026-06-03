// Etapa6.2
// EXERCITIU: format-entitati
// EXERCITIU: stilizare-inputuri
// EXERCITIU: bonus-diacritice
// EXERCITIU: bonus-actiuni-produs
window.addEventListener("DOMContentLoaded", () => {
    const listaProduse = document.getElementById("lista-produse");
    if (!listaProduse) {
        return;
    }

    const produseInitiale = Array.from(listaProduse.querySelectorAll(".produs-card"));
    const produse = () => Array.from(listaProduse.querySelectorAll(".produs-card"));
    const mesaj = document.getElementById("mesaj-validare-produse");
    const mesajFaraProduse = document.getElementById("mesaj-fara-produse");
    const numarProduse = document.getElementById("numar-produse-afisate");
    const paginare = document.getElementById("paginare-produse");
    const produseAscunseSesiune = new Set(JSON.parse(sessionStorage.getItem("produse-ascunse-sesiune") || "[]"));
    const produsePePagina = 6;
    let paginaCurenta = 1;

    const inputNume = document.getElementById("filtru-nume");
    const inputGramaj = document.getElementById("filtru-gramaj");
    const outputGramaj = document.getElementById("valoare-gramaj");
    const inputOrigine = document.getElementById("filtru-origine");
    const inputDescriere = document.getElementById("filtru-descriere");
    const selectSubcategorie = document.getElementById("filtru-subcategorie");
    const selectIngrediente = document.getElementById("filtru-ingrediente");
    const sortCheie1 = document.getElementById("sort-cheie-1");
    const sortCheie2 = document.getElementById("sort-cheie-2");
    const checkboxSalveazaFiltrare = document.getElementById("salveaza-filtrare");
    const cheieFiltrePersistente = "filtre-produse-persistente";
    const cheieAcordeoane = "acordeoane-produse-deschise";

    // Etapa6.11
    function normalizeazaText(text) {
        return text
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/ș/g, "s")
            .replace(/ț/g, "t")
            .replace(/ă/g, "a")
            .replace(/â/g, "a")
            .replace(/î/g, "i");
    }

    produseInitiale.forEach(produs => {
        produs.dataset.numeNormalizat = normalizeazaText(produs.dataset.nume);
        produs.dataset.descriereNormalizata = normalizeazaText(produs.dataset.descriere);
        if (produseAscunseSesiune.has(produs.dataset.id)) {
            produs.dataset.ascunsSesiune = "true";
        }
    });

    inputGramaj.addEventListener("input", () => {
        outputGramaj.value = inputGramaj.value;
    });

    function valoriSelectMultiplu(select) {
        return Array.from(select.selectedOptions).map(optiune => optiune.value);
    }

    function intensitatiSelectate() {
        return Array.from(document.querySelectorAll("input[name='filtru-intensitate']:checked")).map(input => input.value);
    }

    function disponibilSelectat() {
        return document.querySelector("input[name='filtru-disponibil']:checked")?.value || "toate";
    }

    function dateFiltrareCurente() {
        return {
            nume: inputNume.value,
            gramaj: inputGramaj.value,
            origine: inputOrigine.value,
            descriere: inputDescriere.value,
            subcategorie: selectSubcategorie.value,
            ingrediente: valoriSelectMultiplu(selectIngrediente),
            disponibil: disponibilSelectat(),
            intensitati: intensitatiSelectate(),
            sort1: sortCheie1.value,
            sort2: sortCheie2.value,
            salveaza: checkboxSalveazaFiltrare?.checked || false
        };
    }

    function aplicaDateFiltrare(date) {
        if (!date) {
            return;
        }
        inputNume.value = date.nume || "";
        inputGramaj.value = date.gramaj || inputGramaj.min;
        outputGramaj.value = inputGramaj.value;
        inputOrigine.value = date.origine || "";
        inputDescriere.value = date.descriere || "";
        selectSubcategorie.value = date.subcategorie || "";
        Array.from(selectIngrediente.options).forEach(optiune => {
            optiune.selected = Array.isArray(date.ingrediente) && date.ingrediente.includes(optiune.value);
        });
        document.querySelector(`input[name='filtru-disponibil'][value='${date.disponibil || "toate"}']`)?.click();
        document.querySelectorAll("input[name='filtru-intensitate']").forEach(input => {
            input.checked = Array.isArray(date.intensitati) && date.intensitati.includes(input.value);
        });
        sortCheie1.value = date.sort1 || sortCheie1.value;
        sortCheie2.value = date.sort2 || sortCheie2.value;
        if (checkboxSalveazaFiltrare) {
            checkboxSalveazaFiltrare.checked = Boolean(date.salveaza);
        }
    }

    function salveazaFiltrarePersistenta() {
        if (checkboxSalveazaFiltrare?.checked) {
            localStorage.setItem(cheieFiltrePersistente, JSON.stringify(dateFiltrareCurente()));
        }
    }

    function restaureazaFiltrarePersistenta() {
        const date = JSON.parse(localStorage.getItem(cheieFiltrePersistente) || "null");
        if (date?.salveaza) {
            aplicaDateFiltrare(date);
            return true;
        }
        return false;
    }

    // Etapa6.3
    function valideazaInputuri() {
        const probleme = [];
        const regexText = /^[a-zA-ZăâîșțĂÂÎȘȚ\s-]*$/;
        if (!regexText.test(inputNume.value.trim())) {
            probleme.push("Numele poate conține doar litere, spații și cratimă.");
        }
        if (/[<>]/.test(inputDescriere.value)) {
            probleme.push("Textul din descriere nu poate conține caracterele < sau >.");
            inputDescriere.classList.add("is-invalid");
        } else {
            inputDescriere.classList.remove("is-invalid");
        }
        if (Number.isNaN(Number(inputGramaj.value))) {
            probleme.push("Gramajul selectat nu este valid.");
        }

        mesaj.textContent = probleme.join(" ");
        return probleme.length === 0;
    }

    function produsTreceFiltrele(produs) {
        if (produs.dataset.ascunsSesiune === "true") {
            return false;
        }
        if (produs.dataset.pastrat === "true") {
            return true;
        }

        const nume = normalizeazaText(inputNume.value.trim());
        const gramajMinim = Number(inputGramaj.value);
        const origine = normalizeazaText(inputOrigine.value.trim());
        const disponibil = disponibilSelectat();
        const intensitati = intensitatiSelectate();
        const descriere = normalizeazaText(inputDescriere.value.trim());
        const subcategorie = selectSubcategorie.value;
        const ingredienteSelectate = valoriSelectMultiplu(selectIngrediente);
        const ingredienteProdus = produs.dataset.ingrediente.split("|");

        if (nume && !produs.dataset.numeNormalizat.includes(nume)) {
            return false;
        }
        if (Number(produs.dataset.gramaj) < gramajMinim) {
            return false;
        }
        if (origine && normalizeazaText(produs.dataset.origine) !== origine) {
            return false;
        }
        if (disponibil !== "toate" && produs.dataset.disponibil !== disponibil) {
            return false;
        }
        if (intensitati.length && !intensitati.includes(produs.dataset.intensitate)) {
            return false;
        }
        if (descriere && !produs.dataset.descriereNormalizata.includes(descriere)) {
            return false;
        }
        if (subcategorie && produs.dataset.subcategorie !== subcategorie) {
            return false;
        }
        if (ingredienteSelectate.length && !ingredienteSelectate.every(ingredient => ingredienteProdus.includes(ingredient))) {
            return false;
        }
        return true;
    }

    // Etapa6.7, Etapa6.9, Etapa6.20
    function actualizeazaStareLista() {
        const filtrate = produse().filter(produs => produs.dataset.treceFiltru === "true");
        const totalPagini = Math.max(1, Math.ceil(filtrate.length / produsePePagina));
        if (paginaCurenta > totalPagini) {
            paginaCurenta = totalPagini;
        }
        const start = (paginaCurenta - 1) * produsePePagina;
        const end = start + produsePePagina;
        produse().forEach(produs => {
            const index = filtrate.indexOf(produs);
            produs.hidden = index < start || index >= end;
        });
        mesajFaraProduse.hidden = filtrate.length !== 0;
        numarProduse.textContent = `Produse afișate: ${filtrate.length}`;
        paginare.innerHTML = "";
        if (filtrate.length > produsePePagina) {
            for (let i = 1; i <= totalPagini; i++) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = `btn btn-sm ${i === paginaCurenta ? "btn-primary" : "btn-outline-primary"}`;
                btn.textContent = i;
                btn.addEventListener("click", () => {
                    paginaCurenta = i;
                    actualizeazaStareLista();
                });
                paginare.appendChild(btn);
            }
        }
    }

    function filtreazaProduse() {
        if (!valideazaInputuri()) {
            return;
        }
        produse().forEach(produs => {
            produs.dataset.treceFiltru = produsTreceFiltrele(produs) ? "true" : "false";
        });
        salveazaFiltrarePersistenta();
        paginaCurenta = 1;
        actualizeazaStareLista();
    }

    // Etapa6.12
    function valoareSortare(produs, cheie) {
        if (cheie === "raport") {
            return Number(produs.dataset.gramaj) / Number(produs.dataset.pret);
        }
        if (cheie === "pret") {
            return Number(produs.dataset.pret);
        }
        if (cheie === "gramaj") {
            return Number(produs.dataset.gramaj);
        }
        return produs.dataset[cheie] || "";
    }

    function comparaProduse(a, b, sens) {
        const chei = [sortCheie1.value, sortCheie2.value];
        for (const cheie of chei) {
            const va = valoareSortare(a, cheie);
            const vb = valoareSortare(b, cheie);
            const comparatie = typeof va === "number" && typeof vb === "number" ? va - vb : String(va).localeCompare(String(vb), "ro");
            if (comparatie !== 0) {
                return sens * comparatie;
            }
        }
        return 0;
    }

    function sorteazaProduse(sens) {
        if (!valideazaInputuri()) {
            return;
        }
        produse()
            .sort((a, b) => comparaProduse(a, b, sens))
            .forEach(produs => listaProduse.appendChild(produs));
        actualizeazaStareLista();
    }

    function calculeazaMediaPreturilor() {
        if (!valideazaInputuri()) {
            return;
        }
        const produseVizibile = produse().filter(produs => !produs.hidden);
        const suma = produseVizibile.reduce((total, produs) => total + Number(produs.dataset.pret), 0);
        const media = produseVizibile.length ? suma / produseVizibile.length : 0;

        const div = document.createElement("div");
        div.className = "toast-calcul-produse";
        div.textContent = `Media prețurilor produselor afișate: ${media.toFixed(2)} lei`;
        document.body.appendChild(div);
        setTimeout(() => div.remove(), 2000);
    }

    function reseteazaProduse() {
        if (!confirm("Vrei cu adevărat să resetezi filtrele și sortarea?")) {
            return;
        }
        inputNume.value = "";
        inputGramaj.value = inputGramaj.min;
        outputGramaj.value = inputGramaj.min;
        inputOrigine.value = "";
        inputDescriere.value = "";
        inputDescriere.classList.remove("is-invalid");
        selectSubcategorie.value = "";
        Array.from(selectIngrediente.options).forEach(optiune => {
            optiune.selected = false;
        });
        document.querySelector("input[name='filtru-disponibil'][value='toate']").checked = true;
        document.querySelectorAll("input[name='filtru-intensitate']").forEach(input => {
            input.checked = false;
        });
        if (checkboxSalveazaFiltrare) {
            checkboxSalveazaFiltrare.checked = false;
        }
        localStorage.removeItem(cheieFiltrePersistente);
        mesaj.textContent = "";
        produseInitiale.forEach(produs => {
            produs.dataset.ascunsSesiune = produseAscunseSesiune.has(produs.dataset.id) ? "true" : "false";
            produs.dataset.treceFiltru = produs.dataset.ascunsSesiune === "true" ? "false" : "true";
            listaProduse.appendChild(produs);
        });
        paginaCurenta = 1;
        actualizeazaStareLista();
    }

    // Etapa6.10
    function salveazaProduseAscunseSesiune() {
        sessionStorage.setItem("produse-ascunse-sesiune", JSON.stringify(Array.from(produseAscunseSesiune)));
    }

    listaProduse.addEventListener("click", event => {
        const produs = event.target.closest(".produs-card");
        const butonPastreaza = event.target.closest(".btn-pastreaza");
        const butonAscundeTemporar = event.target.closest(".btn-ascunde-temporar");
        const butonAscundeSesiune = event.target.closest(".btn-ascunde-sesiune");
        const butonCompara = event.target.closest(".btn-compara");

        if (!produs) {
            return;
        }

        // Etapa6.16
        if (!butonPastreaza && !butonAscundeTemporar && !butonAscundeSesiune && !butonCompara) {
            if (event.target.closest("a, button")) {
                return;
            }
            const modal = document.createElement("div");
            modal.className = "modal-produs-rapid";
            modal.innerHTML = `<div class="modal-produs-continut"><button type="button" aria-label="Închide">×</button><img src="${produs.dataset.imagine}" alt="${produs.dataset.nume}"><h2>${produs.querySelector("h3").textContent}</h2><p>${produs.querySelector("p")?.textContent || ""}</p><dl><dt>Preț</dt><dd>${Number(produs.dataset.pret).toFixed(2)} lei</dd><dt>Gramaj</dt><dd>${produs.dataset.gramaj} ml/g</dd><dt>Categorie</dt><dd>${produs.dataset.categorie.replaceAll("_", " ")}</dd></dl></div>`;
            document.body.appendChild(modal);
            modal.addEventListener("click", ev => {
                if (ev.target === modal || ev.target.closest("button")) {
                    modal.remove();
                }
            });
            return;
        }

        if (butonCompara) {
            return;
        }
        event.preventDefault();

        if (butonPastreaza) {
            const activ = produs.dataset.pastrat === "true";
            produs.dataset.pastrat = activ ? "false" : "true";
            produs.classList.toggle("produs-pastrat", !activ);
            butonPastreaza.classList.toggle("btn-success", !activ);
            butonPastreaza.classList.toggle("btn-outline-success", activ);
            filtreazaProduse();
        }
        if (butonAscundeTemporar) {
            produs.dataset.treceFiltru = "false";
            actualizeazaStareLista();
        }
        if (butonAscundeSesiune) {
            produseAscunseSesiune.add(produs.dataset.id);
            produs.dataset.ascunsSesiune = "true";
            salveazaProduseAscunseSesiune();
            filtreazaProduse();
        }
    });

    // Etapa6.8
    const controaleLive = [
        inputNume,
        inputGramaj,
        inputOrigine,
        inputDescriere,
        selectSubcategorie,
        selectIngrediente,
        ...document.querySelectorAll("input[name='filtru-disponibil'], input[name='filtru-intensitate']")
    ];
    controaleLive.forEach(control => {
        control.addEventListener("input", filtreazaProduse);
        control.addEventListener("change", filtreazaProduse);
    });
    checkboxSalveazaFiltrare?.addEventListener("change", () => {
        if (checkboxSalveazaFiltrare.checked) {
            salveazaFiltrarePersistenta();
        }
    });
    [sortCheie1, sortCheie2].forEach(select => {
        select.addEventListener("change", salveazaFiltrarePersistenta);
    });

    // Etapa6.15, Etapa7.1
    function initializeazaAcordeoanePersistente() {
        const deschise = new Set(JSON.parse(localStorage.getItem(cheieAcordeoane) || "[]"));
        document.querySelectorAll("[data-accordion-produs]").forEach(accordion => {
            const idProdus = accordion.dataset.accordionProdus;
            const collapse = accordion.querySelector(".accordion-collapse");
            const buton = accordion.querySelector(".accordion-button");
            if (!collapse || !buton) {
                return;
            }
            if (deschise.has(idProdus) && window.bootstrap?.Collapse) {
                window.bootstrap.Collapse.getOrCreateInstance(collapse, { toggle: false }).show();
                buton.classList.remove("collapsed");
                buton.setAttribute("aria-expanded", "true");
            }
            collapse.addEventListener("shown.bs.collapse", () => {
                deschise.add(idProdus);
                localStorage.setItem(cheieAcordeoane, JSON.stringify(Array.from(deschise)));
            });
            collapse.addEventListener("hidden.bs.collapse", () => {
                deschise.delete(idProdus);
                localStorage.setItem(cheieAcordeoane, JSON.stringify(Array.from(deschise)));
            });
        });
    }

    document.getElementById("btn-filtreaza").addEventListener("click", filtreazaProduse);
    document.getElementById("btn-filtreaza-server").addEventListener("click", async () => {
        if (!valideazaInputuri()) {
            return;
        }
        const params = new URLSearchParams({
            nume: inputNume.value.trim(),
            sort1: sortCheie1.value,
            sort2: sortCheie2.value,
            sens: "asc"
        });
        const raspuns = await fetch(`/api/produse?${params.toString()}`);
        const date = await raspuns.json();
        const ids = new Set((date.produse || []).map(produs => String(produs.id)));
        produse().forEach(produs => {
            produs.dataset.treceFiltru = ids.has(produs.dataset.id) && produsTreceFiltrele(produs) ? "true" : "false";
        });
        paginaCurenta = 1;
        actualizeazaStareLista();
    });
    document.getElementById("btn-sort-asc").addEventListener("click", () => sorteazaProduse(1));
    document.getElementById("btn-sort-desc").addEventListener("click", () => sorteazaProduse(-1));
    document.getElementById("btn-calculeaza").addEventListener("click", calculeazaMediaPreturilor);
    document.getElementById("btn-reseteaza").addEventListener("click", reseteazaProduse);

    produse().forEach(produs => {
        produs.dataset.treceFiltru = produs.dataset.ascunsSesiune === "true" ? "false" : "true";
    });
    initializeazaAcordeoanePersistente();
    if (restaureazaFiltrarePersistenta()) {
        filtreazaProduse();
    } else {
        actualizeazaStareLista();
    }
});
