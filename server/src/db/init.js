import fs from 'node:fs';
import pg from 'pg';
import { config } from '../config/env.js';
import { ssl, transaction } from './pool.js';
import { seed } from './seed.js';

// Create the database itself on first run, if the PostgreSQL user is allowed to.
async function ensureDatabase() {
  const probe = new pg.Client({ connectionString: config.databaseUrl, ssl });
  try {
    await probe.connect();
    await probe.end();
  } catch (err) {
    if (err.code !== '3D000') throw err; // 3D000: database does not exist
    const url = new URL(config.databaseUrl);
    const name = decodeURIComponent(url.pathname.slice(1));
    url.pathname = '/postgres';
    const admin = new pg.Client({ connectionString: url.toString(), ssl });
    await admin.connect();
    await admin.query(`CREATE DATABASE ${pg.escapeIdentifier(name)}`);
    await admin.end();
    console.log(`Created database "${name}".`);
  }
}

export async function initDatabase() {
  await ensureDatabase();
  const schema = fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');
  await transaction(async (client) => {
    await client.query('SELECT pg_advisory_xact_lock(724001)'); // one instance sets up at a time
    await client.query(schema);
    await seed(client);
  });
}
