// Etapa7.3
const { Pool } = require("pg");

// Etapa7.7
class AccesBD {
    static instanta = null;

    // Etapa7.3
    constructor() {
        if (AccesBD.instanta) {
            throw new Error("Clasa AccesBD a fost deja instantiata.");
        }
        this._client = null;
        AccesBD.instanta = this;
    }

    get client() {
        return this._client;
    }

    // Etapa7.3
    init(config = {}) {
        this._client = new Pool({
            host: config.host || process.env.PGHOST || "localhost",
            port: config.port || process.env.PGPORT || 5432,
            database: config.database || process.env.PGDATABASE || "our_coffee_shop",
            user: config.user || process.env.PGUSER || "coffee_app",
            password: config.password || process.env.PGPASSWORD || "coffee_app"
        });
        return this._client;
    }

    static getInstanta(config = {}) {
        if (!AccesBD.instanta) {
            new AccesBD();
        }
        if (!AccesBD.instanta.client) {
            AccesBD.instanta.init(config);
        }
        return AccesBD.instanta;
    }

    static identificator(nume) {
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(String(nume))) {
            throw new Error(`Identificator SQL invalid: ${nume}`);
        }
        return nume;
    }

    // Etapa7.3
    static conditiiWhere(conditii = []) {
        if (!Array.isArray(conditii) || conditii.length === 0) {
            return "";
        }
        const esteGrupata = conditii.some(conditie => Array.isArray(conditie));
        if (!esteGrupata) {
            return ` WHERE ${conditii.filter(Boolean).join(" AND ")}`;
        }
        const grupuri = conditii
            .map(grup => Array.isArray(grup) ? grup.filter(Boolean) : [grup].filter(Boolean))
            .filter(grup => grup.length)
            .map(grup => `(${grup.join(" AND ")})`);
        return grupuri.length ? ` WHERE ${grupuri.join(" OR ")}` : "";
    }

    // Etapa7.3
    select(obiect, callback) {
        this.selectAsync(obiect)
            .then(rez => callback(null, rez))
            .catch(err => callback(err, null));
    }

    async selectAsync(obiect) {
        const tabel = AccesBD.identificator(obiect.tabel);
        const campuri = obiect.campuri?.length
            ? obiect.campuri.map(AccesBD.identificator).join(", ")
            : "*";
        const query = `SELECT ${campuri} FROM ${tabel}${AccesBD.conditiiWhere(obiect.conditii)}`;
        return this.client.query(query);
    }

    update(obiect, callback) {
        const tabel = AccesBD.identificator(obiect.tabel);
        const setari = obiect.campuri.map((camp, index) => `${AccesBD.identificator(camp)}=$${index + 1}`).join(", ");
        const query = `UPDATE ${tabel} SET ${setari}${AccesBD.conditiiWhere(obiect.conditii)} RETURNING *`;
        this.client.query(query, obiect.valori, callback);
    }

    insert(obiect, callback) {
        const tabel = AccesBD.identificator(obiect.tabel);
        const date = obiect.date || Object.fromEntries((obiect.campuri || []).map((camp, index) => [camp, obiect.valori[index]]));
        const campuri = Object.keys(date);
        const valori = Object.values(date);
        const listaCampuri = campuri.map(AccesBD.identificator).join(", ");
        const parametri = valori.map((_, index) => `$${index + 1}`).join(", ");
        const query = `INSERT INTO ${tabel} (${listaCampuri}) VALUES (${parametri}) RETURNING *`;
        this.client.query(query, valori, callback);
    }

    delete(obiect, callback) {
        const tabel = AccesBD.identificator(obiect.tabel);
        const query = `DELETE FROM ${tabel}${AccesBD.conditiiWhere(obiect.conditii)} RETURNING *`;
        this.client.query(query, callback);
    }
}

module.exports = AccesBD;
