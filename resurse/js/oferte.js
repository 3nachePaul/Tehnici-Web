// Etapa6.17
// EXERCITIU: bonus-oferte
window.addEventListener("DOMContentLoaded", () => {
    const oferta = document.getElementById("oferta-curenta");
    const timer = document.getElementById("timer-oferta");
    if (!oferta || !timer) {
        return;
    }

    const final = new Date(oferta.dataset.finalizare).getTime();
    const formateaza = (valoare) => String(valoare).padStart(2, "0");

    function actualizeazaTimer() {
        const ramas = Math.max(0, final - Date.now());
        const ore = Math.floor(ramas / 3600000);
        const minute = Math.floor((ramas % 3600000) / 60000);
        const secunde = Math.floor((ramas % 60000) / 1000);
        timer.textContent = `${formateaza(ore)}:${formateaza(minute)}:${formateaza(secunde)}`;
        oferta.classList.toggle("oferta-expira", ramas <= 10000);
        if (ramas === 0) {
            window.location.reload();
        }
    }

    actualizeazaTimer();
    setInterval(actualizeazaTimer, 1000);
});
