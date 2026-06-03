// Etapa7.5, Etapa8.1, Etapa8.10
const Drepturi = require("./drepturi");

class Rol {
    constructor(cod = "comun") {
        this.cod = cod;
    }

    get drepturi() {
        return [Drepturi.vizualizareProduse, Drepturi.cumparareProduse];
    }

    areDreptul(drept) {
        return this.drepturi.includes(drept);
    }
}

class RolClient extends Rol {
    constructor() {
        super("comun");
    }
}

class RolManagerProduse extends Rol {
    constructor() {
        super("manager_produse");
    }

    get drepturi() {
        return [
            Drepturi.vizualizareProduse,
            Drepturi.adaugareProduse,
            Drepturi.modificareProduse,
            Drepturi.stergereProduse
        ];
    }
}

class RolAdmin extends Rol {
    constructor() {
        super("admin");
    }

    get drepturi() {
        return Object.values(Drepturi);
    }
}

class RolModerator extends Rol {
    constructor() {
        super("moderator");
    }

    get drepturi() {
        return [
            Drepturi.vizualizareUtilizatori,
            Drepturi.adaugareUtilizatori,
            Drepturi.modificareUtilizatori,
            Drepturi.stergereUtilizatori,
            Drepturi.blocareUtilizatori,
            Drepturi.stergereComentarii
        ];
    }
}

class RolFactory {
    static creeazaRol(tip) {
        switch (tip) {
            case "admin":
                return new RolAdmin();
            case "moderator":
                return new RolModerator();
            case "manager_produse":
                return new RolManagerProduse();
            case "comun":
            case "client":
            default:
                return new RolClient();
        }
    }
}

module.exports = { Rol, RolClient, RolAdmin, RolModerator, RolManagerProduse, RolFactory };
