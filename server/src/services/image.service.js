import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config/env.js';
import { queryOne } from '../db/pool.js';
import { HttpError } from '../utils/HttpError.js';

// Check the file's real contents, not the type the browser claims.
function detectType(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (buf.toString('ascii', 0, 4) === 'GIF8') return 'gif';
  return null;
}

export async function saveImage(file) {
  const type = file && detectType(file.buffer);
  if (!type) throw new HttpError('Upload a JPG, PNG, WEBP or GIF photo.');
  const name = `${crypto.randomUUID()}.${type}`;
  await fs.writeFile(path.join(config.uploadDir, name), file.buffer);
  return `/uploads/${name}`;
}

// Delete an uploaded file once nothing points to it any more.
export async function removeIfUnused(url) {
  if (!url?.startsWith('/uploads/')) return;
  const used = await queryOne(
    `SELECT 1 FROM items WHERE image = $1
     UNION ALL SELECT 1 FROM gallery WHERE image = $1
     UNION ALL SELECT 1 FROM settings WHERE key = 'site' AND (
       value->>'aboutImage' = $1 OR value->>'heroImage' = $1
     )`,
    [url],
  );
  if (!used) await fs.rm(path.join(config.uploadDir, path.basename(url)), { force: true });
}
