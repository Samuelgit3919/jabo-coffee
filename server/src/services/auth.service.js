import crypto from 'node:crypto';
import { config } from '../config/env.js';
import { query, queryOne, transaction } from '../db/pool.js';
import { HttpError } from '../utils/HttpError.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { text } from '../validators/common.js';

export const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const digest = (token) => crypto.createHash('sha256').update(token).digest('hex');
const getAdmin = () => queryOne('SELECT * FROM admin WHERE id = 1');

export const getUsername = async () => (await getAdmin()).username;

export async function setAdmin(username, password) {
  await transaction(async (client) => {
    await client.query(
      `INSERT INTO admin (id, username, password) VALUES (1, $1, $2)
       ON CONFLICT (id) DO UPDATE SET username = EXCLUDED.username, password = EXCLUDED.password`,
      [username, hashPassword(password)],
    );
    await client.query('DELETE FROM sessions');
  });
}

export async function ensureAdmin() {
  if (await getAdmin()) return;
  const password = config.adminPassword || crypto.randomBytes(9).toString('base64url');
  await setAdmin(config.adminUser, password);
  console.log(`\n  Admin account created\n  Username: ${config.adminUser}\n  Password: ${config.adminPassword ? '(the ADMIN_PASSWORD you set)' : password}\n  Write this down. You can change it in Admin > Account.\n`);
}

export async function createSession() {
  const token = crypto.randomBytes(32).toString('base64url');
  await query('DELETE FROM sessions WHERE expires < now()');
  await query('INSERT INTO sessions (token, expires) VALUES ($1, $2)', [digest(token), new Date(Date.now() + SESSION_MS)]);
  return token;
}

export async function signIn(username, password) {
  const admin = await getAdmin();
  const passwordOk = verifyPassword(String(password ?? ''), admin.password);
  if (!passwordOk || text(username) !== admin.username) throw new HttpError('Wrong username or password.', 401);
  return createSession();
}

export const isValidSession = async (token) =>
  Boolean(token && (await queryOne('SELECT 1 FROM sessions WHERE token = $1 AND expires > now()', [digest(token)])));

export async function signOut(token) {
  if (token) await query('DELETE FROM sessions WHERE token = $1', [digest(token)]);
}

export async function changeAccount({ username, currentPassword, newPassword }) {
  const admin = await getAdmin();
  const name = text(username, 40), next = String(newPassword ?? '');
  if (!verifyPassword(String(currentPassword ?? ''), admin.password)) throw new HttpError('Your current password is wrong.');
  if (!name) throw new HttpError('Enter a username.');
  if (next.length < 8) throw new HttpError('The new password needs 8 characters or more.');
  await setAdmin(name, next);
  return createSession();
}
