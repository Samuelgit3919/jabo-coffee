import { initDatabase } from '../src/db/init.js';
import { pool } from '../src/db/pool.js';
import { setAdmin } from '../src/services/auth.service.js';

const [password, username = 'admin'] = process.argv.slice(2);
if (!password || password.length < 8) {
  console.log('Usage: npm run reset-password -- NewPassword123 [username]   (8 characters or more)');
  process.exit(1);
}
await initDatabase();
await setAdmin(username, password);
await pool.end();
console.log(`Password updated for "${username}".`);
