import pg from 'pg';
import { config } from '../config/env.js';

// NUMERIC (prices) arrives as text by default; the app works with numbers.
pg.types.setTypeParser(pg.types.builtins.NUMERIC, Number);

export const ssl = config.databaseSsl ? { rejectUnauthorized: true } : undefined;
export const pool = new pg.Pool({ connectionString: config.databaseUrl, ssl });
pool.on('error', (err) => console.error('PostgreSQL connection error:', err.message));

export const query = async (text, params) => (await pool.query(text, params)).rows;
export const queryOne = async (text, params) => (await query(text, params))[0];

export async function transaction(work) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
