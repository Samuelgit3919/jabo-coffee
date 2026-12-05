import { defaultSite, sampleCategories, sampleGallery } from './seedData.js';

// Sample content is added only the very first time, so deleted samples stay deleted.
export async function seed(client) {
  const done = await client.query("SELECT 1 FROM settings WHERE key = 'site'");
  if (done.rowCount) return;

  for (const [i, category] of sampleCategories.entries()) {
    const { rows } = await client.query('INSERT INTO categories (name, sort) VALUES ($1, $2) RETURNING id', [category.name, i]);
    for (const [j, item] of category.items.entries()) {
      await client.query(
        'INSERT INTO items (category_id, name, description, price, image, featured, sort) VALUES ($1,$2,$3,$4,$5,$6,$7)',
        [rows[0].id, item.name, item.description, item.price, item.image || '', Boolean(item.featured), j],
      );
    }
  }
  for (const [i, photo] of sampleGallery.entries()) {
    await client.query('INSERT INTO gallery (image, caption, sort) VALUES ($1,$2,$3)', [photo.image, photo.caption, i]);
  }
  await client.query("INSERT INTO settings (key, value) VALUES ('site', $1)", [defaultSite]);
}
