const express = require ("express")
const app = express()
const port = 3333
const sqlite3 = require("sqlite3")

let db = new sqlite3.Database(__dirname + "/" + "mydb.db")

app.use(express.static(__dirname))

app.listen(port,() => {
    console.log("il server è in ascolto sulla porta ",port)
})

app.get("/",(req, res) => {
    res.status(200).sendFile(__dirname + "/" + "home.html")
})

app.get("/N2N",(req, res) => {
    console.log("rotta: N2N, metodo: GET")
    db.serialize(() => {
        db.run(`CREATE TABLE Groups(
            ID_groups INT PRIMARY KEY,
            nome VARCHAR(20)
        )`)
        db.run(`CREATE TABLE Contacts(
            CF VARCHAR(20) PRIMARY KEY,
            nome VARCHAR(20),
            cognome VARCHAR(20)
        )`)
        db.run(`CREATE TABLE contacts_groups (
            ID_groups	INT,
	        CF	VARCHAR(20),
	        PRIMARY KEY(ID_groups,CF),
            FOREIGN KEY(ID_groups)
                REFERENCES Groups(ID_groups),
            FOREIGN KEY(CF)
                REFERENCES Contacts(CF)
            );
        `)
        db.run(`INSERT INTO Groups
            VALUES
            (1, "amici"),
            (2, "lavoro"),
            (3, "lavoro")
        `)
        db.run(`INSERT INTO Contacts
            VALUES
            ("ABC", "davide", "anastasi"),
            ("DEF", "michele", "italiano"),
            ("GHI", "christian", "campo")
        `)
        db.run(`INSERT INTO contacts_groups
            VALUES
            (1, "ABC"),
            (2, "DEF"),
            (3, "GHI"),
            (2, "ABC")
        `)
    })
    res.status(200).send("OK")
})

app.delete("/N2N", (req, res) => {
    console.log("rotta: DN2N, metodo: DELETE")
    db.serialize(() => {
        db.run(`DROP TABLE contacts_groups`)
        db.run(`DROP TABLE Groups`)
        db.run(`DROP TABLE Contacts`)
    })
    res.status(200).send("OK")
})