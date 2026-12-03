const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const dbPath = process.env.DATABASE_PATH || './profile_site.db';

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database:', dbPath);
    initDb();
  }
});

// Initialize tables
const initDb = () => {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS reviews (
        id           INTEGER PRIMARY KEY AUTOINCREMENT,
        username     VARCHAR(100)  NOT NULL,
        stars        INTEGER       NOT NULL CHECK (stars >= 1 AND stars <= 5),
        service      VARCHAR(200)  NOT NULL,
        text         TEXT          NOT NULL,
        response     TEXT,
        status       VARCHAR(20)   NOT NULL DEFAULT 'pending'
                                   CHECK (status IN ('pending', 'published', 'rejected')),
        created_at   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
        published_at DATETIME
      )
    `);

    db.run(`CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status)`);

    db.run(`
      CREATE TABLE IF NOT EXISTS certificates (
        id           INTEGER PRIMARY KEY AUTOINCREMENT,
        filename     VARCHAR(255)  NOT NULL,
        size         INTEGER       NOT NULL,
        data         BLOB          NOT NULL,
        mime_type    VARCHAR(50)   NOT NULL,
        created_at   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
  });
};

module.exports = db;

