const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();

app.use(express.json());

const db = new sqlite3.Database('./database.db');

db.run(`
CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT
)
`);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/news', (req, res) => {
    db.all("SELECT * FROM news", [], (err, rows) => {
        res.json(rows);
    });
});

app.post('/news', (req, res) => {
    const { title, content } = req.body;
    db.run("INSERT INTO news (title, content) VALUES (?, ?)", [title, content]);
    res.json({ message: "Қосылды" });
});

app.listen(3000, () => {
    console.log("Server іске қосылды: http://localhost:3000");
});
