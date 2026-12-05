import { query } from '../db/pool.js';
import { HttpError } from '../utils/HttpError.js';
import { id, text } from '../validators/common.js';

export const listMessages = () => query('SELECT * FROM messages ORDER BY id DESC');

export async function createMessage(body) {
  const values = [text(body.name, 80), text(body.contact, 120), text(body.body, 1500)];
  if (values.some((v) => !v)) throw new HttpError('Fill in your name, contact and message.');
  await query('INSERT INTO messages (name, contact, body) VALUES ($1,$2,$3)', values);
}

export const markMessage = (rawId, isRead) => query('UPDATE messages SET is_read = $1 WHERE id = $2', [Boolean(isRead), id(rawId)]);

export const deleteMessage = (rawId) => query('DELETE FROM messages WHERE id = $1', [id(rawId)]);
