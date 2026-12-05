// Shared database actions for the things admin manages: categories, items and gallery photos.
// Table and column names come only from the code below and the validators, never from a request.
import { query, queryOne, transaction } from '../db/pool.js';
import { HttpError } from '../utils/HttpError.js';
import { id as toId } from '../validators/common.js';
import { validateCategory } from '../validators/category.validator.js';
import { validatePhoto } from '../validators/gallery.validator.js';
import { validateItem } from '../validators/item.validator.js';
import { removeIfUnused } from './image.service.js';

const FOREIGN_KEY = '23503';
const RESTRICT = '23001';

function createResource(table, validate, { groupBy, foreignKeyMessage } = {}) {
  const explain = (err) => {
    if (err.code === FOREIGN_KEY || err.code === RESTRICT) throw new HttpError(foreignKeyMessage, 409);
    throw err;
  };

  async function find(rawId) {
    const row = await queryOne(`SELECT * FROM ${table} WHERE id = $1`, [toId(rawId)]);
    if (!row) throw new HttpError('That entry no longer exists. Refresh the page.', 404);
    return row;
  }

  return {
    list: ({ enabledOnly = false } = {}) => query(`SELECT * FROM ${table} ${enabledOnly ? 'WHERE enabled' : ''} ORDER BY sort, id`),

    async create(body) {
      const data = validate({ enabled: true, ...body });
      const columns = Object.keys(data);
      return queryOne(
        `INSERT INTO ${table} (${columns}, sort)
         VALUES (${columns.map((_, i) => `$${i + 1}`)}, (SELECT COALESCE(MAX(sort), -1) + 1 FROM ${table}))
         RETURNING *`,
        Object.values(data),
      ).catch(explain);
    },

    async update(rawId, body) {
      const old = await find(rawId);
      const data = validate({ ...old, ...body });
      const columns = Object.keys(data);
      const row = await queryOne(
        `UPDATE ${table} SET ${columns.map((c, i) => `${c} = $${i + 1}`)} WHERE id = $${columns.length + 1} RETURNING *`,
        [...Object.values(data), old.id],
      ).catch(explain);
      if (old.image && old.image !== data.image) await removeIfUnused(old.image);
      return row;
    },

    async remove(rawId) {
      const old = await find(rawId);
      await query(`DELETE FROM ${table} WHERE id = $1`, [old.id]).catch(explain);
      if (old.image) await removeIfUnused(old.image);
    },

    // Swap with the neighbour above or below (items stay inside their category).
    async move(rawId, direction) {
      const target = await find(rawId);
      await transaction(async (client) => {
        const { rows } = await client.query(
          `SELECT id, sort FROM ${table} ${groupBy ? `WHERE ${groupBy} = $1` : ''} ORDER BY sort, id FOR UPDATE`,
          groupBy ? [target[groupBy]] : [],
        );
        const from = rows.findIndex((r) => r.id === target.id);
        const to = from + (direction === 'up' ? -1 : 1);
        if (from < 0 || !rows[to]) return;
        const slots = rows.map((r) => r.sort);
        [rows[from], rows[to]] = [rows[to], rows[from]];
        for (const [i, row] of rows.entries()) {
          await client.query(`UPDATE ${table} SET sort = $1 WHERE id = $2`, [slots[i], row.id]);
        }
      });
    },
  };
}

export const categories = createResource('categories', validateCategory, {
  foreignKeyMessage: 'This category still has menu items. Move or delete them first, or disable the category.',
});
export const items = createResource('items', validateItem, { groupBy: 'category_id', foreignKeyMessage: 'Choose a category.' });
export const gallery = createResource('gallery', validatePhoto);
