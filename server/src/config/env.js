import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const envFile = path.join(serverDir, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

const dataDir = path.resolve(process.env.DATA_DIR || path.join(serverDir, 'data'));

export const config = {
  port: Number(process.env.PORT) || 4000,
  databaseUrl: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/jabo_coffee',
  databaseSsl: process.env.DATABASE_SSL === 'true',
  uploadDir: path.join(dataDir, 'uploads'),
  clientDist: path.join(serverDir, '..', 'client', 'dist'),
  trustProxy: Number(process.env.TRUST_PROXY ?? 1),
  adminUser: process.env.ADMIN_USER || 'admin',
  adminPassword: process.env.ADMIN_PASSWORD || '',
};

fs.mkdirSync(config.uploadDir, { recursive: true });
