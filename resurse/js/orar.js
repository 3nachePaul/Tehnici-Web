// Etapa6.24
// EXERCITIU: orar-global
window.addEventListener("DOMContentLoaded", () => {
    const orar = document.getElementById("orar-global");
    if (!orar) {
        return;
    }

    const buton = document.createElement("button");
    buton.type = "button";
    buton.id = "btn-orar-global";
    buton.className = "btn btn-warning btn-sm";
    buton.innerHTML = '<i class="bi bi-clock"></i><span> Orar</span>';
    document.body.appendChild(buton);

    const status = document.getElementById("status-orar");
    const inchide = document.getElementById("inchide-orar");

    function minute(text) {
        if (!text) {
            return null;
        }
        const [ora, min] = text.split(":").map(Number);
        return ora * 60 + min;
    }

    function actualizeazaOrar() {
        const acum = new Date();
        const zi = acum.getDay();
        const minutCurent = acum.getHours() * 60 + acum.getMinutes();
        orar.querySelectorAll("tr").forEach(rand => rand.classList.toggle("zi-curenta", Number(rand.dataset.zi) === zi));
        const randCurent = orar.querySelector(`tr[data-zi="${zi}"] td`);
        const start = minute(randCurent?.dataset.start);
        const end = minute(randCurent?.dataset.end);
        const deschis = start !== null && end !== null && minutCurent >= start && minutCurent < end;
        status.textContent = deschis ? "Acum cafeneaua este deschisă." : "Acum cafeneaua este închisă.";
        status.className = deschis ? "status-deschis" : "status-inchis";
    }

    buton.addEventListener("click", () => {
        actualizeazaOrar();
        orar.hidden = false;
        clearTimeout(orar.timerInchidere);
        orar.timerInchidere = setTimeout(() => {
            orar.hidden = true;
        }, 12000);
    });

    inchide?.addEventListener("click", () => {
        orar.hidden = true;
    });
});
