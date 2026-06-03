// Etapa6.3, Etapa6.4, Etapa6.6, Etapa8.1, Etapa8.3
// EXERCITIU: schimbare-tema
(function() {
    const temaSalvata = window.temaServer || localStorage.getItem("tema-site") || "light";
    document.documentElement.dataset.theme = temaSalvata;

    window.addEventListener("DOMContentLoaded", () => {
        const switchTema = document.getElementById("theme-switch");
        const selectTema = document.getElementById("theme-select");

        function seteazaTema(tema) {
            document.documentElement.dataset.theme = tema;
            localStorage.setItem("tema-site", tema);
            if (window.temaServer) {
                fetch("/api/tema", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ tema })
                }).catch(() => {});
            }
            if (switchTema) {
                switchTema.checked = tema === "dark";
            }
            if (selectTema) {
                selectTema.value = tema;
            }
        }

        seteazaTema(temaSalvata);

        if (switchTema) {
            switchTema.addEventListener("change", () => {
                seteazaTema(switchTema.checked ? "dark" : "light");
            });
        }

        if (selectTema) {
            selectTema.addEventListener("change", () => seteazaTema(selectTema.value));
        }
    });
})();
