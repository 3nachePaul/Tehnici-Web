// Etapa8.1
// EXERCITIU: sistem_utilizatori-validare-inregistrare
window.addEventListener("DOMContentLoaded", () => {
    const formular = document.getElementById("formular-inregistrare");
    if (!formular) {
        return;
    }
    const mesaj = document.getElementById("mesaj-validare-inregistrare");
    formular.addEventListener("submit", event => {
        const erori = [];
        const date = new FormData(formular);
        ["nume", "prenume", "username", "parola", "reparola", "email"].forEach(camp => {
            if (!String(date.get(camp) || "").trim()) {
                erori.push(`Campul ${camp} este obligatoriu.`);
            }
        });
        if (date.get("parola") !== date.get("reparola")) {
            erori.push("Parola si reintroducerea parolei trebuie sa fie egale.");
        }
        if (!/^[A-Za-z][A-Za-z0-9_]{0,5}\d{4}$/.test(String(date.get("username") || ""))) {
            erori.push("Username-ul incepe cu litera si se termina cu 4 cifre.");
        }
        if (erori.length) {
            event.preventDefault();
            mesaj.textContent = erori.join(" ");
        }
    });
});
