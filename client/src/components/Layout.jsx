import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import { api } from '../api.js';
import { LANGS, pick, translate } from '../i18n.js';

const Ctx = createContext(null);
export const useSite = () => useContext(Ctx);

const store = {
  get: () => { try { return localStorage.getItem('jabo-lang'); } catch { return null; } },
  set: (v) => { try { localStorage.setItem('jabo-lang', v); } catch { /* private mode */ } },
};
const PAGES = [['/', 'home'], ['/menu', 'menu'], ['/about', 'about'], ['/gallery', 'gallery'], ['/contact', 'contact']];
const SOCIALS = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['telegram', 'Telegram'], ['tiktok', 'TikTok']];

export function Socials({ site }) {
  const links = SOCIALS.filter(([k]) => site[k]);
  if (!links.length) return null;
  return <p className="socials">{links.map(([k, n]) => <a key={k} href={site[k]} target="_blank" rel="noreferrer">{n}</a>)}</p>;
}

export default function Layout() {
  const [lang, setLang] = useState(() => {
    const wanted = new URLSearchParams(window.location.search).get('lang') || store.get();
    return LANGS.some((l) => l.code === wanted) ? wanted : 'en';
  });
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const load = useCallback(() => {
    setFailed(false);
    api('GET', '/api/public').then(setData).catch(() => setFailed(true));
  }, []);
  useEffect(load, [load]);
  useEffect(() => { document.documentElement.lang = lang; store.set(lang); }, [lang]);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);

  const t = useCallback((k) => translate(lang, k), [lang]);
  const value = useMemo(() => data && { ...data, lang, t, tr: (v) => pick(v, lang) }, [data, lang, t]);
  const name = data?.site.shopName || 'Jabo Coffee';
  useEffect(() => {
    const page = PAGES.find(([p]) => p === pathname)?.[1];
    document.title = page && page !== 'home' ? `${t(page)} | ${name}` : name;
  }, [pathname, name, t]);

  return (
    <>
      <header className="top">
        <div className="wrap top-row">
          <Link to="/" className="brand">
            <span className="brand-pot"><img src="/brand/pot.png" alt="" /></span>
            <span>{name}</span>
          </Link>
          <nav className={open ? 'nav open' : 'nav'} id="nav">
            {PAGES.map(([to, key]) => <NavLink key={to} to={to} end>{t(key)}</NavLink>)}
          </nav>
          <div className="langs" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button key={l.code} type="button" aria-pressed={lang === l.code} title={l.name} onClick={() => setLang(l.code)}>{l.label}</button>
            ))}
          </div>
          <button type="button" className="burger" aria-expanded={open} aria-controls="nav" aria-label={t('menu')} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main>
        {value ? <Ctx.Provider value={value}><Outlet /></Ctx.Provider> : (
          <div className="state">
            {failed
              ? <><p>{t('loadError')}</p><button className="btn dark" onClick={load}>{t('retry')}</button></>
              : <img src="/brand/pot.png" alt="" className="loading" />}
          </div>
        )}
      </main>

      {value && (
        <>
          <div className="tibeb" aria-hidden="true" />
          <footer className="foot">
            <div className="wrap foot-grid">
              <Reveal fx="pop" className="foot-logo"><img src="/brand/logo-full.png" alt={name} /></Reveal>
              <Reveal delay={120}><h3>{t('hours')}</h3><p>{value.tr(data.site.hours)}</p></Reveal>
              <Reveal delay={240}>
                <h3>{t('visit')}</h3>
                <p>{value.tr(data.site.address)}</p>
                {data.site.phone && <p><a href={`tel:${data.site.phone.replace(/\s/g, '')}`}>{data.site.phone}</a></p>}
                <Socials site={data.site} />
              </Reveal>
            </div>
            <p className="wrap fine">© {new Date().getFullYear()} {name}</p>
          </footer>
        </>
      )}
    </>
  );
}
