import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { api } from '../api.js';
import { Categories, Items } from './MenuAdmin.jsx';
import { Account, Content, GalleryAdmin, Messages, QrCode } from './OtherAdmin.jsx';
import './admin.css';

function Login({ onDone }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault(); setError('');
    try { await api('POST', '/api/login', form); onDone(); } catch (err) { setError(err.message); }
  }
  return (
    <div className="login">
      <form onSubmit={submit}>
        <img src="/brand/logo-full.png" alt="Jabo Coffee" />
        <h1>Admin sign in</h1>
        <label>Username<input required autoComplete="username" autoCapitalize="none" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></label>
        <label>Password<input required type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="a-btn primary">Sign in</button>
        <Link to="/">Back to website</Link>
      </form>
    </div>
  );
}

export default function Admin() {
  const [data, setData] = useState(null);
  const [signedOut, setSignedOut] = useState(false);
  const [toast, setToast] = useState(null);

  const load = useCallback(async () => {
    try { setData(await api('GET', '/api/admin/data')); setSignedOut(false); }
    catch (err) { if (err.status === 401) setSignedOut(true); else setToast({ text: err.message, bad: true }); }
  }, []);
  useEffect(() => { document.title = 'Admin | Jabo Coffee'; load(); }, [load]);
  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), toast.bad ? 7000 : 3000);
    return () => clearTimeout(id);
  }, [toast]);

  // Run a change, report the result, and refresh the lists.
  const run = useCallback(async (action, success) => {
    try { await action?.(); if (success) setToast({ text: success }); }
    catch (err) { setToast({ text: err.message, bad: true }); if (err.status === 401) setSignedOut(true); }
    await load();
  }, [load]);

  if (signedOut) return <Login onDone={load} />;
  if (!data) return <div className="login"><p>{toast?.text || 'Loading…'}</p></div>;

  const unread = data.messages.filter((m) => !m.is_read).length;
  const tabs = [['', 'Menu items', Items], ['categories', 'Categories', Categories], ['gallery', 'Gallery', GalleryAdmin],
    ['content', 'Page content', Content], ['messages', unread ? `Messages (${unread})` : 'Messages', Messages], ['qr', 'QR code', QrCode], ['account', 'Account', Account]];

  return (
    <div className="admin">
      <aside className="no-print">
        <div className="a-brand"><span><img src="/brand/pot.png" alt="" /></span>{data.site.shopName}</div>
        <nav>{tabs.map(([path, label]) => <NavLink key={path} to={path ? `/admin/${path}` : '/admin'} end>{label}</NavLink>)}</nav>
        <div className="a-side-foot">
          <a href="/menu" target="_blank" rel="noreferrer">View menu</a>
          <button onClick={async () => { await api('POST', '/api/logout').catch(() => {}); setData(null); setSignedOut(true); }}>Sign out</button>
        </div>
      </aside>
      <div className="a-main">
        <Routes>
          {tabs.map(([path, , Page]) => <Route key={path} path={path || '/'} element={<Page data={data} run={run} />} />)}
          <Route path="*" element={<Items data={data} run={run} />} />
        </Routes>
      </div>
      {toast && <div className={toast.bad ? 'toast bad' : 'toast'} role="status">{toast.text}</div>}
    </div>
  );
}
