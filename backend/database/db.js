import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('./backend/database/users.db', (err) => {
    if(err) console.error(err.message);
    else console.log('Connected to the SQLite database.');
});

db.serialize(() => {

    db.run(`CREATE TABLE IF NOT EXISTS users(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE,
            password TEXT,
            otp TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS news(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid TEXT ,
        title TEXT,
        description TEXT,
        image_url TEXT,
        url TEXT,
        categories TEXT,
        user_id INTEGER,

        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )`)
    });


db.close((err) => {
    if(err) console.error(err.message);
    else console.log('Closed the database connection.');
});