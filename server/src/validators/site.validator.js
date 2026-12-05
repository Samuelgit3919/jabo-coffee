import { image, text, translated, webLink } from './common.js';

export const validateSite = (body, current) => ({
  shopName: text(body.shopName, 60) || current.shopName,
  currency: text(body.currency, 8) || current.currency,
  heroTitle: translated(body.heroTitle, 'Home headline', { required: true, max: 90 }),
  heroText: translated(body.heroText, 'Home text', { max: 300 }),
  heroImage: image(body.heroImage),
  menuButton: translated(body.menuButton, 'Menu button', { max: 40 }),
  visitButton: translated(body.visitButton, 'Visit button', { max: 40 }),
  favoritesTitle: translated(body.favoritesTitle, 'Favorites title', { max: 90 }),
  favoritesButton: translated(body.favoritesButton, 'Favorites button', { max: 40 }),
  favoritesLimit: (() => {
    const limit = Number(body.favoritesLimit);
    return Number.isInteger(limit) && limit >= 0 && limit <= 12 ? limit : (current.favoritesLimit ?? 4);
  })(),
  aboutTitle: translated(body.aboutTitle, 'About title', { required: true, max: 90 }),
  aboutText: translated(body.aboutText, 'About text', { max: 5000 }),
  aboutImage: image(body.aboutImage),
  aboutButton: translated(body.aboutButton, 'Story button', { max: 40 }),
  galleryTitle: translated(body.galleryTitle, 'Gallery title', { max: 90 }),
  galleryButton: translated(body.galleryButton, 'Gallery button', { max: 40 }),
  address: translated(body.address, 'Address'),
  hours: translated(body.hours, 'Opening hours'),
  phone: text(body.phone, 40),
  email: text(body.email, 120),
  mapQuery: text(body.mapQuery, 200),
  facebook: webLink(body.facebook),
  instagram: webLink(body.instagram),
  telegram: webLink(body.telegram),
  tiktok: webLink(body.tiktok),
});
