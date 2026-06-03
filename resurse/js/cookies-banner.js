// Etapa7.2, Etapa7.7
function getCookie(nume) {
    const cautat = `${encodeURIComponent(nume)}=`;
    const cookie = document.cookie.split("; ").find(item => item.startsWith(cautat));
    return cookie ? decodeURIComponent(cookie.slice(cautat.length)) : "";
}

function setCookie(nume, valoare, zile) {
    const data = new Date();
    data.setTime(data.getTime() + zile * 24 * 60 * 60 * 1000);
    document.cookie = `${encodeURIComponent(nume)}=${encodeURIComponent(valoare)}; expires=${data.toUTCString()}; path=/; SameSite=Lax`;
}

function deleteCookie(nume) {
    document.cookie = `${encodeURIComponent(nume)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

// Etapa7.2
function deleteAllCookies() {
    document.cookie.split(";").forEach(cookie => {
        const nume = cookie.split("=")[0].trim();
        if (nume) {
            deleteCookie(decodeURIComponent(nume));
        }
    });
}

window.getCookie = getCookie;
window.setCookie = setCookie;
window.deleteCookie = deleteCookie;
window.deleteAllCookies = deleteAllCookies;

window.addEventListener("DOMContentLoaded", () => {
    const banner = document.getElementById("banner");
    if (banner) {
        if (getCookie("cookies_acceptate") === "da") {
            banner.hidden = true;
        } else {
            banner.hidden = false;
        }
        document.getElementById("ok_cookies")?.addEventListener("click", () => {
            setCookie("cookies_acceptate", "da", 7);
            banner.hidden = true;
        });
    }

    const paginaAnterioara = getCookie("ultima_pagina_accesata");
    setCookie("ultima_pagina_accesata", window.location.pathname, 7);

    const produsCurent = document.querySelector("[data-produs-curent]");
    if (produsCurent) {
        setCookie("ultimul_produs_accesat", produsCurent.dataset.produsCurent, 7);
    }

    // Etapa7.2
    const infoCookie = document.getElementById("info-cookie-ultima-pagina");
    if (infoCookie) {
        const ultimulProdus = getCookie("ultimul_produs_accesat");
        const detalii = [];
        if (paginaAnterioara) {
            detalii.push(`ultima pagină accesată anterior a fost ${paginaAnterioara}`);
        }
        if (ultimulProdus) {
            detalii.push(`ultimul produs accesat are ID-ul ${ultimulProdus}`);
        }
        infoCookie.textContent = detalii.length ? detalii.join("; ") + "." : "Nu există încă date în cookie-urile de navigare.";
    }
});
