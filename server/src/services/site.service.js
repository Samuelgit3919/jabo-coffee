import { query, queryOne } from '../db/pool.js';
import { defaultSite } from '../db/seedData.js';
import { validateSite } from '../validators/site.validator.js';
import { removeIfUnused } from './image.service.js';

export async function getSite() {
  const row = await queryOne("SELECT value FROM settings WHERE key = 'site'");
  return { ...defaultSite, ...row?.value };
}

export async function updateSite(body) {
  const old = await getSite();
  const site = validateSite(body, old);
  await query("UPDATE settings SET value = $1 WHERE key = 'site'", [site]);
  if (old.aboutImage !== site.aboutImage) await removeIfUnused(old.aboutImage);
  if (old.heroImage !== site.heroImage) await removeIfUnused(old.heroImage);
  return site;
}
