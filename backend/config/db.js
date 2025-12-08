const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const connectionString = process.env.DATABASE_URL || process.env.SUPABASE_DB_URL;

if (!connectionString) {
  console.error('DATABASE_URL or SUPABASE_DB_URL not set in env');
  // Do not exit here to allow scripts that don't require DB to run; callers should handle failures.
}

const pool = new Pool({
  connectionString,
  ssl: connectionString ? { rejectUnauthorized: false } : false
});

pool.on('connect', () => {
  console.log('Postgres connected');
});

pool.on('error', (err) => {
  console.error('Unexpected Postgres error', err);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
