// Needs a running PostgreSQL. Uses a separate throwaway database and removes it afterwards.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import pg from 'pg';

const base = new URL(process.env.TEST_DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/postgres');
const dbName = `jabo_test_${process.pid}`;
process.env.DATABASE_URL = Object.assign(new URL(base), { pathname: `/${dbName}` }).toString();
process.env.DATABASE_SSL = 'false';
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'jabo-'));
process.env.ADMIN_USER = 'admin';
process.env.ADMIN_PASSWORD = 'test-password-1';

const { createApp } = await import('../src/app.js');
const { initDatabase } = await import('../src/db/init.js');
const { pool } = await import('../src/db/pool.js');
const { ensureAdmin } = await import('../src/services/auth.service.js');

test('admin controls the menu end to end', async (t) => {
  await initDatabase();
  await initDatabase(); // running setup twice must not duplicate sample data
  await ensureAdmin();
  const server = createApp().listen(0);
  t.after(async () => {
    server.close();
    await pool.end();
    const client = new pg.Client({ connectionString: base.toString() });
    await client.connect();
    await client.query(`DROP DATABASE ${dbName} WITH (FORCE)`);
    await client.end();
  });
  const origin = `http://localhost:${server.address().port}`;
  let cookie = '';
  const call = async (method, url, body) => {
    const form = body instanceof FormData;
    const r = await fetch(origin + url, {
      method, headers: { cookie, ...(body && !form ? { 'content-type': 'application/json' } : {}) },
      body: form ? body : body && JSON.stringify(body),
    });
    if (r.headers.get('set-cookie')) cookie = r.headers.get('set-cookie').split(';')[0];
    return { status: r.status, data: await r.json() };
  };
  const pub = async () => (await call('GET', '/api/public')).data;
  assert.equal((await pub()).categories.length, 4);

  assert.equal((await call('GET', '/api/admin/data')).status, 401);
  assert.equal((await call('POST', '/api/admin/items', {})).status, 401);
  assert.equal((await call('POST', '/api/login', { username: 'admin', password: 'nope' })).status, 401);
  assert.equal((await call('POST', '/api/login', { username: 'admin', password: 'test-password-1' })).status, 200);

  const cat = (await call('POST', '/api/admin/categories', { name: { en: 'Specials' } })).data;
  const item = (await call('POST', '/api/admin/items', { category_id: cat.id, name: { en: 'Honey coffee', am: 'የማር ቡና' }, price: 65.5, image: 'i.pinimg.com/736x/4d/e4/0c/4d4e40c8bbd7ca5c9a7e.jpg' })).data;
  assert.equal(item.price, 65.5);
  assert.equal(item.name.am, 'የማር ቡና');
  assert.equal(item.image, 'https://i.pinimg.com/736x/4d/e4/0c/4d4e40c8bbd7ca5c9a7e.jpg');
  const shown = async () => (await pub()).items.some((i) => i.id === item.id);
  assert.ok(await shown());

  await call('PUT', `/api/admin/items/${item.id}`, { price: 75, enabled: false });
  assert.equal(await shown(), false, 'disabled item is hidden');
  await call('PUT', `/api/admin/items/${item.id}`, { enabled: true });
  assert.equal((await pub()).items.find((i) => i.id === item.id).price, 75);
  await call('PUT', `/api/admin/categories/${cat.id}`, { enabled: false });
  assert.equal(await shown(), false, 'disabled category hides its items');

  const second = (await call('POST', '/api/admin/items', { category_id: cat.id, name: { en: 'Second' }, price: 1 })).data;
  await call('POST', `/api/admin/items/${second.id}/move`, { direction: 'up' });
  const order = (await call('GET', '/api/admin/data')).data.items.filter((i) => i.category_id === cat.id).map((i) => i.id);
  assert.deepEqual(order, [second.id, item.id]);

  assert.equal((await call('POST', '/api/admin/items', { category_id: cat.id, name: { en: 'x' }, price: -1 })).status, 400);
  assert.equal((await call('POST', '/api/admin/items', { category_id: 99999, name: { en: 'x' }, price: 1 })).status, 409);
  assert.equal((await call('PUT', '/api/admin/items/99999999999999', {})).status, 404);
  assert.equal((await call('DELETE', `/api/admin/categories/${cat.id}`)).status, 409);
  assert.equal((await call('DELETE', `/api/admin/items/${item.id}`)).status, 200);
  assert.equal((await call('DELETE', `/api/admin/items/${second.id}`)).status, 200);
  assert.equal((await call('DELETE', `/api/admin/categories/${cat.id}`)).status, 200);

  const fake = new FormData(); fake.append('file', new Blob(['<script>'], { type: 'image/png' }), 'a.png');
  assert.equal((await call('POST', '/api/admin/upload', fake)).status, 400);
  const png = new FormData(); png.append('file', new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0])]), 'a.png');
  const up = (await call('POST', '/api/admin/upload', png)).data;
  const photo = (await call('POST', '/api/admin/gallery', { image: up.url })).data;
  assert.equal((await fetch(origin + up.url)).status, 200);
  await call('DELETE', `/api/admin/gallery/${photo.id}`);
  assert.equal(fs.readdirSync(path.join(process.env.DATA_DIR, 'uploads')).length, 0, 'unused photo is removed');

  const { site } = await pub();
  assert.equal((await call('PUT', '/api/admin/site', { ...site, phone: '+251 911 111 111', instagram: 'instagram.com/jabo' })).status, 200);
  assert.equal((await pub()).site.instagram, 'https://instagram.com/jabo');
  assert.equal((await call('PUT', '/api/admin/site', { ...site, facebook: 'javascript:alert(1)' })).status, 400);

  assert.equal((await call('POST', '/api/messages', { name: "A'); DROP TABLE items;--", contact: 'b', body: 'Hello' })).status, 201);
  const { data } = await call('GET', '/api/admin/data');
  assert.equal(data.messages.length, 1);
  assert.equal((await call('PUT', `/api/admin/messages/${data.messages[0].id}`, { is_read: true })).status, 200);

  assert.equal((await call('PUT', '/api/admin/account', { username: 'owner', currentPassword: 'test-password-1', newPassword: 'another-pass-2' })).status, 200);
  assert.equal((await call('GET', '/api/admin/data')).data.username, 'owner');
  await call('POST', '/api/logout');
  assert.equal((await call('GET', '/api/admin/data')).status, 401);
});
