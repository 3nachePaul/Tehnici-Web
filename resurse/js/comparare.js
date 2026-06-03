// Etapa6.13, Etapa6.25
// EXERCITIU: bonus-comparare-produse
// EXERCITIU: bonus-imagini-multiple-produs
window.addEventListener("DOMContentLoaded", () => {
    const imagineProdus = document.getElementById("imagine-produs-curenta");
    document.querySelectorAll(".btn-imagine-produs").forEach(buton => {
        buton.addEventListener("click", () => {
            if (imagineProdus) {
                imagineProdus.src = buton.dataset.imagine;
            }
        });
    });

    const butoane = Array.from(document.querySelectorAll(".btn-compara"));
    if (!butoane.length) {
        return;
    }

    const cheie = "produse-comparare";
    const cheieMoment = "produse-comparare-moment";
    const oZi = 24 * 60 * 60 * 1000;

    function citeste() {
        const moment = Number(localStorage.getItem(cheieMoment) || 0);
        if (Date.now() - moment > oZi) {
            localStorage.removeItem(cheie);
            return [];
        }
        return JSON.parse(localStorage.getItem(cheie) || "[]");
    }

    function scrie(lista) {
        localStorage.setItem(cheie, JSON.stringify(lista.slice(0, 2)));
        localStorage.setItem(cheieMoment, String(Date.now()));
    }

    function dateProdus(buton) {
        const articol = buton.closest(".produs-card");
        const sursa = articol || buton;
        return {
            id: sursa.dataset.id,
            nume: articol?.querySelector("h3")?.textContent.trim() || sursa.dataset.nume || buton.dataset.nume,
            pret: sursa.dataset.pret || buton.dataset.pret,
            gramaj: sursa.dataset.gramaj || buton.dataset.gramaj,
            categorie: sursa.dataset.categorie || buton.dataset.categorie,
            subcategorie: sursa.dataset.subcategorie || buton.dataset.subcategorie,
            intensitate: sursa.dataset.intensitate || buton.dataset.intensitate
        };
    }

    function tabelComparare(lista) {
        const randuri = ["pret", "gramaj", "categorie", "subcategorie", "intensitate"];
        const html = `<!DOCTYPE html><html lang="ro"><head><title>Comparare produse</title><style>body{font-family:Arial,sans-serif;padding:1rem}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:.5rem}</style></head><body><h1>Comparare produse</h1><table><thead><tr><th>Caracteristică</th>${lista.map(p => `<th>${p.nume}</th>`).join("")}</tr></thead><tbody>${randuri.map(r => `<tr><th>${r}</th>${lista.map(p => `<td>${p[r] || "-"}</td>`).join("")}</tr>`).join("")}</tbody></table></body></html>`;
        const fereastra = window.open("", "comparare-produse", "width=760,height=520");
        fereastra.document.write(html);
        fereastra.document.close();
    }

    function randare() {
        const lista = citeste();
        let container = document.getElementById("container-comparare");
        if (!lista.length) {
            container?.remove();
        } else {
            if (!container) {
                container = document.createElement("aside");
                container.id = "container-comparare";
                document.body.appendChild(container);
            }
            container.innerHTML = `<strong>Comparare</strong>${lista.map(p => `<span>${p.nume}<button type="button" data-id="${p.id}" aria-label="Șterge ${p.nume}">×</button></span>`).join("")}${lista.length === 2 ? '<button type="button" id="afiseaza-comparare">afișează</button>' : ""}`;
            container.querySelectorAll("button[data-id]").forEach(btn => {
                btn.addEventListener("click", () => {
                    scrie(citeste().filter(p => p.id !== btn.dataset.id));
                    randare();
                });
            });
            container.querySelector("#afiseaza-comparare")?.addEventListener("click", () => tabelComparare(citeste()));
        }

        const plin = lista.length >= 2;
        butoane.forEach(buton => {
            const deja = lista.some(p => p.id === dateProdus(buton).id);
            buton.disabled = plin && !deja;
            buton.title = buton.disabled ? "ștergeți un produs din lista de comparare" : "Compară produsul";
        });
    }

    butoane.forEach(buton => {
        buton.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            const lista = citeste();
            const produs = dateProdus(buton);
            if (!lista.some(p => p.id === produs.id) && lista.length < 2) {
                lista.push(produs);
                scrie(lista);
            }
            randare();
        });
    });

    randare();
});
