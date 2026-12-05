import { createApp } from './app.js';
import { config } from './config/env.js';
import { initDatabase } from './db/init.js';
import { ensureAdmin } from './services/auth.service.js';

try {
  await initDatabase();
  await ensureAdmin();
} catch (err) {
  console.error(`\nCannot set up the PostgreSQL database: ${err.message || err.code}`);
  console.error('Check that PostgreSQL is running and that DATABASE_URL in server/.env is correct.\n');
  process.exit(1);
}

createApp().listen(config.port, () =>
  console.log(`Jabo Coffee is running at http://localhost:${config.port}\nAdmin panel: http://localhost:${config.port}/admin`));
