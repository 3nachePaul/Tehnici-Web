// Etapa7.6, Etapa7.7, Etapa8.1, Etapa8.2
// EXERCITIU: sistem_utilizatori-clasa-utilizator
const crypto = require("crypto");
const AccesBD = require("./accesbd");
const { RolFactory } = require("./roluri");

class Utilizator {
    constructor(ob = {}) {
        this.id = ob.id || null;
        this.username = ob.username || "";
        this.nume = ob.nume || "";
        this.prenume = ob.prenume || "";
        this.email = ob.email || "";
        this.parola = ob.parola || "";
        this.salt = ob.salt || "";
        this.data_nasterii = ob.data_nasterii || null;
        this.data_inregistrare = ob.data_inregistrare || new Date();
        this.culoare_chat = ob.culoare_chat || "black";
        this.rol = ob.rol || "comun";
        this.ocupatie = ob.ocupatie || "client";
        this.tema_site = ob.tema_site || "light";
        this.imagine = ob.imagine || "/resurse/ImaginiGenerale/faviconPicture.png";
        this.confirmat_mail = Boolean(ob.confirmat_mail);
        this.token_confirmare = ob.token_confirmare || "";
        this.token_resetare = ob.token_resetare || "";
        this.token_resetare_expira = ob.token_resetare_expira || null;
        this.login_anterior = ob.login_anterior || null;
        this.ultim_login = ob.ultim_login || null;
        this.mentine_logat = Boolean(ob.mentine_logat);
    }

    static campuriSelect() {
        return [
            "id", "username", "nume", "prenume", "email", "parola", "salt",
            "data_nasterii", "data_inregistrare", "culoare_chat", "rol", "ocupatie",
            "tema_site", "imagine", "confirmat_mail", "token_confirmare",
            "token_resetare", "token_resetare_expira", "login_anterior", "ultim_login",
            "mentine_logat"
        ];
    }

    verificaNume(nume = this.nume) {
        return /^[A-ZĂÂÎȘȚ][a-zăâîșț]+(?:[- ][A-ZĂÂÎȘȚ][a-zăâîșț]+)*$/.test(String(nume));
    }

    verificaUsername(username = this.username) {
        return /^[A-Za-z][A-Za-z0-9_]{0,5}\d{4}$/.test(String(username));
    }

    verificaEmail(email = this.email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email));
    }

    verificaParola(parola) {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(String(parola));
    }

    static genereazaSalt() {
        return crypto.randomBytes(24).toString("hex");
    }

    static cripteazaParola(parola, salt = "") {
        return crypto.createHash("sha256").update(`${salt}:${parola}`).digest("hex");
    }

    static genereazaTokenConfirmare(data = new Date()) {
        const timestamp = Math.floor(new Date(data).getTime() / 1000);
        const alfabet = "abcdefrstuvwxyz0123456789";
        const lungime = 40 + crypto.randomInt(0, 11);
        let random = "";
        for (let i = 0; i < lungime; i++) {
            random += alfabet[crypto.randomInt(0, alfabet.length)];
        }
        return `${timestamp}${random}`;
    }

    static genereazaParolaTemporara() {
        const alfabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let parola = "";
        for (let i = 0; i < 7; i++) {
            parola += alfabet[crypto.randomInt(0, alfabet.length)];
        }
        return parola;
    }

    dateBD() {
        return {
            username: this.username,
            nume: this.nume,
            prenume: this.prenume,
            email: this.email,
            parola: this.parola,
            salt: this.salt,
            data_nasterii: this.data_nasterii || null,
            culoare_chat: this.culoare_chat,
            rol: this.rol,
            ocupatie: this.ocupatie,
            tema_site: this.tema_site,
            imagine: this.imagine,
            confirmat_mail: this.confirmat_mail,
            token_confirmare: this.token_confirmare,
            mentine_logat: this.mentine_logat
        };
    }

    async modifica(dateNoi) {
        const campuri = Object.keys(dateNoi);
        const valori = Object.values(dateNoi);
        if (!campuri.length) {
            return this;
        }
        const setari = campuri.map((camp, index) => `${AccesBD.identificator(camp)}=$${index + 1}`).join(", ");
        const rezultat = await AccesBD.getInstanta().client.query(
            `UPDATE utilizatori SET ${setari} WHERE username=$${campuri.length + 1} RETURNING ${Utilizator.campuriSelect().join(", ")}`,
            [...valori, this.username]
        );
        if (!rezultat.rows.length) {
            throw new Error(`Utilizatorul ${this.username} nu exista.`);
        }
        Object.assign(this, new Utilizator(rezultat.rows[0]));
        return this;
    }

    async salvareUtilizator() {
        if (!this.verificaUsername() || !this.verificaNume(this.nume) || !this.verificaNume(this.prenume) || !this.verificaEmail(this.email)) {
            throw new Error("Datele utilizatorului nu respecta formatul cerut.");
        }
        const existent = await Utilizator.getUtilizDupaUsernameAsync(this.username);
        if (existent) {
            throw new Error(`Username-ul ${this.username} exista deja.`);
        }
        this.salt = this.salt || Utilizator.genereazaSalt();
        this.parola = Utilizator.cripteazaParola(this.parola, this.salt);
        this.token_confirmare = this.token_confirmare || Utilizator.genereazaTokenConfirmare(new Date());
        const date = this.dateBD();
        const campuri = Object.keys(date);
        const valori = Object.values(date);
        const parametri = campuri.map((_, index) => `$${index + 1}`).join(", ");
        const rezultat = await AccesBD.getInstanta().client.query(
            `INSERT INTO utilizatori (${campuri.join(", ")}) VALUES (${parametri}) RETURNING ${Utilizator.campuriSelect().join(", ")}`,
            valori
        );
        Object.assign(this, new Utilizator(rezultat.rows[0]));
        return this;
    }

    async sterge() {
        const rezultat = await AccesBD.getInstanta().client.query("DELETE FROM utilizatori WHERE username=$1 RETURNING id", [this.username]);
        if (!rezultat.rows.length) {
            throw new Error(`Utilizatorul ${this.username} nu exista.`);
        }
        return true;
    }

    static getUtilizDupaUsername(username, obParam, callback) {
        Utilizator.getUtilizDupaUsernameAsync(username)
            .then(utilizator => callback(null, utilizator, obParam))
            .catch(err => callback(err, null, obParam));
    }

    static async getUtilizDupaUsernameAsync(username) {
        const rezultat = await AccesBD.getInstanta().client.query(
            `SELECT ${Utilizator.campuriSelect().join(", ")} FROM utilizatori WHERE username=$1`,
            [username]
        );
        return rezultat.rows[0] ? new Utilizator(rezultat.rows[0]) : null;
    }

    static cauta(obParam, callback) {
        Utilizator.cautaAsync(obParam)
            .then(lista => callback(null, lista))
            .catch(err => callback(err, []));
    }

    static async cautaAsync(obParam) {
        const intrari = Object.entries(obParam || {}).filter(([, valoare]) => valoare !== undefined && valoare !== null && valoare !== "");
        const conditii = intrari.map(([camp], index) => `${AccesBD.identificator(camp)}=$${index + 1}`);
        const valori = intrari.map(([, valoare]) => valoare);
        const where = conditii.length ? ` WHERE ${conditii.join(" AND ")}` : "";
        const rezultat = await AccesBD.getInstanta().client.query(
            `SELECT ${Utilizator.campuriSelect().join(", ")} FROM utilizatori${where} ORDER BY username`,
            valori
        );
        return rezultat.rows.map(rand => new Utilizator(rand));
    }

    async areDreptul(drept) {
        const numeDrept = typeof drept === "symbol" ? drept.description : String(drept);
        if (this.rol === "admin") {
            return true;
        }
        const rezultat = await AccesBD.getInstanta().client.query(`
            SELECT 1
            FROM utilizatori u
            JOIN utilizatori_roluri ur ON ur.id_utilizator = u.id
            JOIN roluri r ON r.id = ur.id_rol
            JOIN roluri_drepturi rd ON rd.id_rol = r.id
            JOIN drepturi d ON d.id = rd.id_drept
            WHERE u.id=$1
              AND d.nume=$2
              AND (ur.data_inceput IS NULL OR ur.data_inceput <= CURRENT_DATE)
              AND (ur.data_expirare IS NULL OR ur.data_expirare >= CURRENT_DATE)
            LIMIT 1
        `, [this.id, numeDrept]);
        if (rezultat.rows.length) {
            return true;
        }
        return RolFactory.creeazaRol(this.rol).areDreptul(drept);
    }

    async trimiteMail(subiect, mesajText, mesajHtml, atasamente = []) {
        const nodemailer = require("nodemailer");
        const transporter = process.env.MAIL_HOST
            ? nodemailer.createTransport({
                host: process.env.MAIL_HOST,
                port: Number(process.env.MAIL_PORT || 587),
                secure: process.env.MAIL_SECURE === "true",
                auth: process.env.MAIL_USER ? {
                    user: process.env.MAIL_USER,
                    pass: process.env.MAIL_PASS
                } : undefined
            })
            : nodemailer.createTransport({
                streamTransport: true,
                newline: "unix",
                buffer: true
            });
        const rezultat = await transporter.sendMail({
            from: process.env.MAIL_FROM || "Our Coffee Shop <no-reply@ourcoffeeshop.ro>",
            to: this.email,
            subject: subiect,
            text: mesajText,
            html: mesajHtml,
            attachments: atasamente
        });
        if (!process.env.MAIL_HOST) {
            console.log(`Mail demo catre ${this.email}:\n${rezultat.message.toString()}`);
        }
        return rezultat;
    }
}

module.exports = Utilizator;
