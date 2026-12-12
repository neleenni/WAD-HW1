const { Pool } = require('pg');

// Muuda parool enda PostgreSQL-i omaks. Andmebaas "postit" peab olemas olema.
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: process.env.PGPASSWORD || 'postgres',
  database: 'postit',
});

// Tabelid luuakse automaatselt serveri käivitamisel
async function createTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(200) NOT NULL UNIQUE,
      password VARCHAR(200) NOT NULL
    );
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      body TEXT NOT NULL,
      date TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

module.exports = { pool, createTables };