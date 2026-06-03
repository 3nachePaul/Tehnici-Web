-- Etapa6.2, Etapa6.22, Etapa8.1, Etapa8.10
-- EXERCITIU: format-entitati - baza de date, produse, categorii enum si seturi
-- Rulati ca utilizator cu drepturi de creare baza/user, apoi conectati aplicatia cu:
-- PGHOST=localhost PGPORT=5432 PGDATABASE=our_coffee_shop PGUSER=coffee_app PGPASSWORD=coffee_app

CREATE DATABASE our_coffee_shop;

\c our_coffee_shop

CREATE TYPE categorie_produs AS ENUM ('cafea', 'ceai', 'desert', 'patiserie', 'bautura_rece');

CREATE TABLE produse (
    id INTEGER PRIMARY KEY,
    nume VARCHAR(120) NOT NULL,
    descriere TEXT NOT NULL,
    imagine VARCHAR(255) NOT NULL,
    categorie categorie_produs NOT NULL,
    subcategorie VARCHAR(80) NOT NULL,
    pret NUMERIC(8, 2) NOT NULL,
    gramaj_ml INTEGER NOT NULL,
    data_adaugare DATE NOT NULL,
    intensitate VARCHAR(40) NOT NULL,
    ingrediente TEXT NOT NULL,
    disponibil BOOLEAN NOT NULL,
    origine VARCHAR(80) NOT NULL,
    calorii INTEGER NOT NULL,
    stoc INTEGER NOT NULL
);

CREATE TABLE seturi (
    id INTEGER PRIMARY KEY,
    nume_set VARCHAR(120) NOT NULL,
    descriere_set TEXT NOT NULL
);

CREATE TABLE asociere_set (
    id INTEGER PRIMARY KEY,
    id_set INTEGER REFERENCES seturi(id),
    id_produs INTEGER REFERENCES produse(id)
);

CREATE TABLE utilizatori (
    id SERIAL PRIMARY KEY,
    username VARCHAR(10) UNIQUE NOT NULL,
    nume VARCHAR(100) NOT NULL,
    prenume VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    parola VARCHAR(255) NOT NULL,
    salt VARCHAR(80) NOT NULL,
    data_nasterii DATE,
    data_inregistrare TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    culoare_chat VARCHAR(30) DEFAULT 'black',
    rol VARCHAR(30) NOT NULL DEFAULT 'comun',
    ocupatie VARCHAR(120) DEFAULT 'client',
    tema_site VARCHAR(20) DEFAULT 'light',
    imagine VARCHAR(255),
    confirmat_mail BOOLEAN DEFAULT false,
    token_confirmare VARCHAR(120),
    token_resetare VARCHAR(120),
    token_resetare_expira TIMESTAMP,
    login_anterior TIMESTAMP,
    ultim_login TIMESTAMP,
    mentine_logat BOOLEAN DEFAULT false
);

CREATE TABLE roluri (
    id SERIAL PRIMARY KEY,
    nume VARCHAR(40) UNIQUE NOT NULL,
    descriere TEXT
);

CREATE TABLE drepturi (
    id SERIAL PRIMARY KEY,
    nume VARCHAR(80) UNIQUE NOT NULL,
    descriere TEXT
);

CREATE TABLE roluri_drepturi (
    id SERIAL PRIMARY KEY,
    id_rol INTEGER REFERENCES roluri(id) ON DELETE CASCADE,
    id_drept INTEGER REFERENCES drepturi(id) ON DELETE CASCADE
);

CREATE TABLE utilizatori_roluri (
    id SERIAL PRIMARY KEY,
    id_utilizator INTEGER REFERENCES utilizatori(id) ON DELETE CASCADE,
    id_rol INTEGER REFERENCES roluri(id) ON DELETE CASCADE,
    data_inceput DATE,
    data_expirare DATE
);

CREATE TABLE accesari_utilizatori (
    id SERIAL PRIMARY KEY,
    id_utilizator INTEGER REFERENCES utilizatori(id) ON DELETE CASCADE,
    username VARCHAR(10) NOT NULL,
    prenume VARCHAR(100) NOT NULL,
    ip VARCHAR(80),
    moment TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO roluri (nume, descriere) VALUES
('admin', 'Administrator cu acces complet'),
('comun', 'Client logat'),
('moderator', 'Moderator pentru utilizatori si comentarii'),
('manager_produse', 'Manager pentru administrarea produselor');

INSERT INTO drepturi (nume, descriere) VALUES
('vizualizareUtilizatori', 'Poate vedea lista de utilizatori'),
('adaugareUtilizatori', 'Poate adauga utilizatori'),
('modificareUtilizatori', 'Poate modifica utilizatori'),
('stergereUtilizatori', 'Poate sterge utilizatori'),
('blocareUtilizatori', 'Poate bloca utilizatori'),
('stergereComentarii', 'Poate sterge comentarii'),
('adaugareProduse', 'Poate adauga produse'),
('modificareProduse', 'Poate modifica produse'),
('stergereProduse', 'Poate sterge produse'),
('cumparareProduse', 'Poate cumpara produse'),
('comentareProduse', 'Poate lasa comentarii'),
('notareProduse', 'Poate nota produse'),
('alocareRoluri', 'Poate aloca roluri');

INSERT INTO roluri_drepturi (id_rol, id_drept)
SELECT r.id, d.id FROM roluri r CROSS JOIN drepturi d WHERE r.nume = 'admin';

INSERT INTO roluri_drepturi (id_rol, id_drept)
SELECT r.id, d.id FROM roluri r JOIN drepturi d ON d.nume IN ('cumparareProduse', 'comentareProduse', 'notareProduse') WHERE r.nume = 'comun';

INSERT INTO roluri_drepturi (id_rol, id_drept)
SELECT r.id, d.id FROM roluri r JOIN drepturi d ON d.nume IN ('vizualizareUtilizatori', 'adaugareUtilizatori', 'modificareUtilizatori', 'stergereUtilizatori', 'blocareUtilizatori', 'stergereComentarii') WHERE r.nume = 'moderator';

INSERT INTO roluri_drepturi (id_rol, id_drept)
SELECT r.id, d.id FROM roluri r JOIN drepturi d ON d.nume IN ('adaugareProduse', 'modificareProduse', 'stergereProduse') WHERE r.nume = 'manager_produse';

INSERT INTO utilizatori (username, nume, prenume, email, parola, salt, rol, ocupatie, tema_site, imagine, confirmat_mail) VALUES
('admin10001', 'Admin', 'Unu', 'admin1@ourcoffeeshop.ro', '3c848ee35dad6368941350f1b82b29ff0131a4bf1c99b34d582262c174417eca', '488d379b768faebf6f8efe5a', 'admin', 'administrator', 'dark', '/resurse/ImaginiGenerale/faviconPicture.png', true),
('admin20002', 'Admin', 'Doi', 'admin2@ourcoffeeshop.ro', '2d7279d82cf6831b97f97a385d11c81bc333114cd108271469340efcf72769bc', 'c824e865df6ccf7d84686c66', 'admin', 'administrator', 'light', '/resurse/ImaginiGenerale/faviconPicture.png', true),
('modera0003', 'Popescu', 'Mara', 'moderator@ourcoffeeshop.ro', '091f75f8c168566b24fc856a51dad10ad72aa4dc4790ef655c0512d8af173ae7', 'ea7165cca5834c7733094046', 'moderator', 'moderator', 'sepia', '/resurse/ImaginiGenerale/faviconPicture.png', true),
('manag0004', 'Ionescu', 'Radu', 'manager@ourcoffeeshop.ro', '5b84e51d29df20ba9afaffd7e763310e4a36d0e134eed5713fc61782ca766608', '06d71e4620a55ec8ab4d266e', 'manager_produse', 'manager produse', 'light', '/resurse/ImaginiGenerale/faviconPicture.png', true),
('mixrol0005', 'Dumitru', 'Ioana', 'mixrol@ourcoffeeshop.ro', 'b08819ca26193db0cb61c9bde283dea8363d1f0a252e97914932e907cd309117', '6277684f65e4c6762762d206', 'manager_produse', 'manager si moderator', 'dark', '/resurse/ImaginiGenerale/faviconPicture.png', true),
('client0006', 'Stan', 'Ana', 'client1@ourcoffeeshop.ro', '507feacf07a1e581cb5e34cc87b2ec50d8b4fd0a054e4e31926118640b7abab9', 'a0ace3c017e71310b72218d1', 'comun', 'client', 'light', '/resurse/ImaginiGenerale/faviconPicture.png', true),
('client0007', 'Matei', 'Paul', 'client2@ourcoffeeshop.ro', '179b129ef3f4bab17df462acc95640293f0d1f7d76b7575d410b8d579ac6f8d8', '33f973d7d1ae432f2be7f693', 'comun', 'client', 'sepia', '/resurse/ImaginiGenerale/faviconPicture.png', true);

INSERT INTO utilizatori_roluri (id_utilizator, id_rol, data_inceput, data_expirare)
SELECT u.id, r.id, CURRENT_DATE, NULL FROM utilizatori u JOIN roluri r ON r.nume = u.rol;

INSERT INTO utilizatori_roluri (id_utilizator, id_rol, data_inceput, data_expirare)
SELECT u.id, r.id, CURRENT_DATE, NULL FROM utilizatori u JOIN roluri r ON u.username='mixrol0005' AND r.nume='moderator';

INSERT INTO produse VALUES
(1, 'Espresso Clasic', 'Espresso scurt, intens, cu crema densa si gust echilibrat.', '/resurse/galerie/mari/espresso-shot.jpg', 'cafea', 'espresso', 9.50, 40, '2025-01-12', 'intensa', 'cafea arabica, apa', true, 'Brazilia', 5, 30),
(2, 'Cappuccino Casa', 'Cappuccino cu lapte fin spumat si espresso dublu.', '/resurse/galerie/mari/latte-art.jpg', 'cafea', 'lapte', 15.00, 180, '2025-01-18', 'medie', 'espresso, lapte, cacao', true, 'Columbia', 120, 24),
(3, 'Latte Vanilie', 'Latte cremos cu sirop de vanilie si lapte catifelat.', '/resurse/galerie/mari/vivace-latte.jpg', 'cafea', 'lapte', 17.50, 250, '2025-02-02', 'usoara', 'espresso, lapte, sirop vanilie', true, 'Etiopia', 180, 18),
(4, 'Macchiato Caramel', 'Macchiato cu aroma de caramel si spuma fina.', '/resurse/galerie/mari/macchiato.jpg', 'cafea', 'aromat', 16.00, 160, '2025-02-14', 'medie', 'espresso, lapte, caramel', true, 'Guatemala', 150, 15),
(5, 'Flat White', 'Cafea cu textura catifelata si raport puternic de espresso.', '/resurse/galerie/mari/espresso-machine.jpg', 'cafea', 'lapte', 18.00, 200, '2025-03-01', 'intensa', 'espresso, lapte', true, 'Kenya', 130, 12),
(6, 'Ceai Verde Sencha', 'Infuzie proaspata de ceai verde, cu note vegetale.', '/resurse/galerie/mari/coffee-shop-interior.jpg', 'ceai', 'verde', 12.00, 300, '2025-01-20', 'usoara', 'ceai verde, apa', true, 'Japonia', 2, 20),
(7, 'Ceai Negru Earl Grey', 'Ceai negru parfumat cu bergamota.', '/resurse/galerie/mari/coffee-shop-interior.jpg', 'ceai', 'negru', 13.00, 300, '2025-02-09', 'medie', 'ceai negru, bergamota, apa', true, 'India', 2, 17),
(8, 'Infuzie Fructe Rosii', 'Infuzie fara cofeina cu hibiscus si fructe rosii.', '/resurse/galerie/mari/coffee-shop-interior.jpg', 'ceai', 'infuzie', 13.50, 320, '2025-02-25', 'usoara', 'hibiscus, mar, zmeura, apa', false, 'Romania', 18, 9),
(9, 'Cheesecake Cafea', 'Desert cremos cu blat crocant si aroma discreta de cafea.', '/resurse/ImaginiGenerale/ImagineTask1Origial.webp', 'desert', 'prajitura', 22.00, 140, '2025-03-10', 'medie', 'branza, cafea, biscuiti, zahar', true, 'Reteta casei', 410, 8),
(10, 'Brownie Espresso', 'Brownie dens cu ciocolata neagra si shot de espresso.', '/resurse/ImaginiGenerale/ImagineTask1Origial.webp', 'desert', 'ciocolata', 19.00, 120, '2025-03-18', 'intensa', 'ciocolata, faina, oua, espresso', true, 'Reteta casei', 390, 11),
(11, 'Tarta Lamaie', 'Tarta racoritoare cu crema de lamaie si bezea fina.', '/resurse/ImaginiGenerale/ImagineTask1Origial.webp', 'desert', 'tarta', 20.00, 130, '2025-04-01', 'usoara', 'lamaie, oua, unt, faina', true, 'Franta', 330, 10),
(12, 'Croissant Unt', 'Croissant fraged cu unt, copt dimineata.', '/resurse/ImaginiGenerale/ImagineTask1Origial.webp', 'patiserie', 'croissant', 11.00, 90, '2025-01-11', 'usoara', 'faina, unt, lapte, drojdie', true, 'Franta', 260, 25),
(13, 'Pain au Chocolat', 'Foietaj cu doua batoane de ciocolata amaruie.', '/resurse/ImaginiGenerale/ImagineTask1Origial.webp', 'patiserie', 'foietaj', 13.00, 100, '2025-01-15', 'medie', 'faina, unt, ciocolata, lapte', true, 'Franta', 320, 16),
(14, 'Melc cu Scortisoara', 'Rulou pufos cu scortisoara si glazura usoara.', '/resurse/ImaginiGenerale/ImagineTask1Origial.webp', 'patiserie', 'rulou', 14.50, 110, '2025-04-12', 'medie', 'faina, scortisoara, unt, zahar', false, 'Danemarca', 350, 6),
(15, 'Iced Latte', 'Latte rece cu gheata, potrivit pentru zile calde.', '/resurse/galerie/mari/vivace-latte.jpg', 'bautura_rece', 'iced coffee', 18.50, 330, '2025-05-01', 'medie', 'espresso, lapte, gheata', true, 'Columbia', 160, 14),
(16, 'Cold Brew', 'Cafea extrasa lent la rece, cu aciditate redusa.', '/resurse/galerie/mari/espresso-shot.jpg', 'bautura_rece', 'cold brew', 19.50, 300, '2025-05-03', 'intensa', 'cafea arabica, apa rece, gheata', true, 'Brazilia', 15, 10),
(17, 'Limonada Menta', 'Limonada proaspata cu menta si felii de lamaie.', '/resurse/ImaginiGenerale/ImagineTask1Telefon.jpg', 'bautura_rece', 'limonada', 16.50, 400, '2025-05-09', 'usoara', 'lamaie, menta, apa, miere', true, 'Romania', 90, 13),
(18, 'Frappe Ciocolata', 'Bautura rece cu cafea, lapte si ciocolata.', '/resurse/galerie/mari/latte-art.jpg', 'bautura_rece', 'frappe', 21.00, 350, '2025-05-12', 'medie', 'cafea, lapte, ciocolata, gheata', false, 'Reteta casei', 310, 5);

INSERT INTO seturi VALUES
(1, 'Dimineață Espresso', 'Un set scurt pentru început de zi.'),
(2, 'Latte & Desert', 'Cafea cu lapte și desert cremos.'),
(3, 'Ceai Liniștit', 'Două infuzii pentru pauze calme.'),
(4, 'Pachet Rece', 'Băuturi reci pentru zile calde.'),
(5, 'Atelier Dulce', 'Cafea aromată și patiserie.');

INSERT INTO asociere_set VALUES
(1, 1, 1), (2, 1, 12),
(3, 2, 3), (4, 2, 9),
(5, 3, 6), (6, 3, 8),
(7, 4, 15), (8, 4, 16), (9, 4, 17),
(10, 5, 4), (11, 5, 13), (12, 5, 14);

CREATE USER coffee_app WITH ENCRYPTED PASSWORD 'coffee_app';
GRANT CONNECT ON DATABASE our_coffee_shop TO coffee_app;
GRANT USAGE ON SCHEMA public TO coffee_app;
GRANT SELECT ON produse TO coffee_app;
GRANT SELECT ON seturi TO coffee_app;
GRANT SELECT ON asociere_set TO coffee_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON utilizatori TO coffee_app;
GRANT USAGE, SELECT ON SEQUENCE utilizatori_id_seq TO coffee_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON roluri TO coffee_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON drepturi TO coffee_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON roluri_drepturi TO coffee_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON utilizatori_roluri TO coffee_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON accesari_utilizatori TO coffee_app;
GRANT USAGE, SELECT ON SEQUENCE roluri_id_seq TO coffee_app;
GRANT USAGE, SELECT ON SEQUENCE drepturi_id_seq TO coffee_app;
GRANT USAGE, SELECT ON SEQUENCE roluri_drepturi_id_seq TO coffee_app;
GRANT USAGE, SELECT ON SEQUENCE utilizatori_roluri_id_seq TO coffee_app;
GRANT USAGE, SELECT ON SEQUENCE accesari_utilizatori_id_seq TO coffee_app;
GRANT USAGE ON TYPE categorie_produs TO coffee_app;
