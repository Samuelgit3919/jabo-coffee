import { Link } from 'react-router-dom';
import BrewStory from '../components/BrewStory.jsx';
import FloatingBeans from '../components/FloatingBeans.jsx';
import Reveal from '../components/Reveal.jsx';
import MenuItem from '../components/MenuItem.jsx';
import { useSite } from '../components/Layout.jsx';

export default function Home() {
  const { site, items, gallery, t, tr } = useSite();
  const favorites = items.filter((i) => i.featured).slice(0, Math.max(0, Number(site.favoritesLimit ?? 4)));
  return (
    <>
      <section className="hero">
        <FloatingBeans />
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1>{tr(site.heroTitle)}</h1>
            <p>{tr(site.heroText)}</p>
            <div className="actions">
              <Link className="btn gold" to="/menu">{tr(site.menuButton) || t('openMenu')}</Link>
              <Link className="btn ghost" to="/contact">{tr(site.visitButton) || t('visit')}</Link>
            </div>
          </div>
          {site.heroImage ? <Reveal fx="right" className="hero-photo-wrap"><img className="hero-photo" src={site.heroImage} alt={tr(site.heroTitle)} /></Reveal> : <BrewStory />}
        </div>
      </section>
      <div className="tibeb" aria-hidden="true" />

      {favorites.length > 0 && (
        <section className="band">
          <div className="wrap">
            <Reveal as="h2">{tr(site.favoritesTitle) || t('favorites')}</Reveal>
            <div className="items">{favorites.map((i, n) => <Reveal key={i.id} delay={n * 90}><MenuItem item={i} /></Reveal>)}</div>
            <Reveal as="p" fx="pop" className="center"><Link className="btn dark" to="/menu">{tr(site.favoritesButton) || t('fullMenu')}</Link></Reveal>
          </div>
        </section>
      )}

      <section className="band leaf">
        <div className="wrap split">
          {site.aboutImage && <Reveal fx="left"><img className="frame" src={site.aboutImage} alt="" loading="lazy" /></Reveal>}
          <Reveal fx="right" delay={120}>
            <h2>{tr(site.aboutTitle)}</h2>
            <p>{tr(site.aboutText).split('\n')[0]}</p>
            <Link className="btn cream" to="/about">{tr(site.aboutButton) || t('readStory')}</Link>
          </Reveal>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="band">
          <div className="wrap">
            <Reveal as="h2">{tr(site.galleryTitle) || t('gallery')}</Reveal>
            <div className="strip">
              {gallery.slice(0, 4).map((g, n) => (
                <Reveal key={g.id} fx="pop" delay={n * 110}><Link className="shot" to="/gallery"><img src={g.image} alt={tr(g.caption)} /></Link></Reveal>
              ))}
            </div>
            <Reveal as="p" fx="pop" className="center"><Link className="btn dark" to="/gallery">{tr(site.galleryButton) || t('moreGallery')}</Link></Reveal>
          </div>
        </section>
      )}
    </>
  );
}
