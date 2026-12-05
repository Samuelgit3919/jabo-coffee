import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { api } from '../api.js';
import { Check, Modal, Photo, RowActions, saveRow, Translated } from './ui.jsx';

export function GalleryAdmin({ data, run }) {
  const [edit, setEdit] = useState(null);
  return (
    <>
      <div className="a-head">
        <h1>Gallery</h1>
        <button className="a-btn primary" onClick={() => setEdit({ image: '', caption: {}, enabled: true })}>Add photo</button>
      </div>
      {!data.gallery.length && <p className="empty">No photos yet. Add pictures of your shop and drinks.</p>}
      {data.gallery.map((g, k) => (
        <div key={g.id} className={g.enabled ? 'row' : 'row off'}>
          <img src={g.image} alt="" />
          <div className="row-text"><strong>{g.caption.en || 'No caption'}</strong>{!g.enabled && <span className="badge off">Disabled</span>}</div>
          <RowActions table="gallery" row={g} name={g.caption.en || 'this photo'} run={run} onEdit={() => setEdit(g)} first={k === 0} last={k === data.gallery.length - 1} />
        </div>
      ))}
      {edit && (
        <Modal title={edit.id ? 'Edit photo' : 'Add photo'} onClose={() => setEdit(null)}
          onSubmit={async () => { await saveRow('gallery', edit); setEdit(null); run(null, 'Saved.'); }}>
          <Photo value={edit.image} onChange={(image) => setEdit((e) => ({ ...e, image }))} />
          <Translated label="Caption" value={edit.caption} onChange={(caption) => setEdit((e) => ({ ...e, caption }))} />
          <Check label="Show to customers" checked={edit.enabled} onChange={(enabled) => setEdit((e) => ({ ...e, enabled }))} />
        </Modal>
      )}
    </>
  );
}

export function Content({ data, run }) {
  const [site, setSite] = useState(data.site);
  const set = (k) => (v) => setSite((s) => ({ ...s, [k]: v }));
  const text = (k, label, props = {}) => <label>{label}<input value={site[k]} onChange={(e) => set(k)(e.target.value)} {...props} /></label>;
  return (
    <form className="content" onSubmit={(e) => { e.preventDefault(); run(() => api('PUT', '/api/admin/site', site).then(setSite), 'Page content saved.'); }}>
      <div className="a-head"><h1>Page content</h1></div>
      <section className="panel">
        <h2>Shop</h2>
        <div className="two">{text('shopName', 'Shop name', { required: true })}{text('currency', 'Currency', { required: true })}</div>
      </section>
      <section className="panel">
        <h2>Home page</h2>
        <Translated label="Headline" value={site.heroTitle} onChange={set('heroTitle')} required />
        <Translated label="Text under the headline" value={site.heroText} onChange={set('heroText')} multiline />
        <Photo label="Hero image" value={site.heroImage} onChange={set('heroImage')} />
        <div className="two">
          <Translated label="Menu button" value={site.menuButton} onChange={set('menuButton')} />
          <Translated label="Visit button" value={site.visitButton} onChange={set('visitButton')} />
        </div>
        <Translated label="Favorites section title" value={site.favoritesTitle} onChange={set('favoritesTitle')} />
        <Translated label="Favorites button" value={site.favoritesButton} onChange={set('favoritesButton')} />
        <label>Number of house favorites (0–12)
          <input type="number" min="0" max="12" value={site.favoritesLimit ?? 4} onChange={(e) => set('favoritesLimit')(Number(e.target.value))} />
        </label>
        <Translated label="Gallery section title" value={site.galleryTitle} onChange={set('galleryTitle')} />
        <Translated label="Gallery button" value={site.galleryButton} onChange={set('galleryButton')} />
      </section>
      <section className="panel">
        <h2>About page</h2>
        <Translated label="Title" value={site.aboutTitle} onChange={set('aboutTitle')} required />
        <Translated label="Story (leave an empty line between paragraphs)" value={site.aboutText} onChange={set('aboutText')} multiline rows={7} />
        <Photo value={site.aboutImage} onChange={set('aboutImage')} />
        <Translated label="Story button" value={site.aboutButton} onChange={set('aboutButton')} />
      </section>
      <section className="panel">
        <h2>Contact page</h2>
        <Translated label="Address" value={site.address} onChange={set('address')} />
        <Translated label="Opening hours" value={site.hours} onChange={set('hours')} />
        <div className="two">{text('phone', 'Phone', { type: 'tel' })}{text('email', 'Email', { type: 'email' })}</div>
        {text('mapQuery', 'Map location (place name, address or coordinates. Leave empty to hide the map)')}
        <div className="two">{text('facebook', 'Facebook link')}{text('instagram', 'Instagram link')}{text('telegram', 'Telegram link')}{text('tiktok', 'TikTok link')}</div>
      </section>
      <div className="save-bar"><button className="a-btn primary">Save page content</button></div>
    </form>
  );
}

export function Messages({ data, run }) {
  return (
    <>
      <div className="a-head"><h1>Messages</h1></div>
      {!data.messages.length && <p className="empty">Messages sent from the Contact page appear here.</p>}
      {data.messages.map((m) => (
        <article key={m.id} className={m.is_read ? 'panel msg' : 'panel msg new'}>
          <p><strong>{m.name}</strong> · {m.contact}<br /><small>{new Date(m.created).toLocaleString()}</small></p>
          <p className="msg-body">{m.body}</p>
          <button className="a-btn" onClick={() => run(() => api('PUT', `/api/admin/messages/${m.id}`, { is_read: !m.is_read }))}>{m.is_read ? 'Mark as unread' : 'Mark as read'}</button>
          <button className="a-btn danger" onClick={() => window.confirm('Delete this message?') && run(() => api('DELETE', `/api/admin/messages/${m.id}`), 'Deleted.')}>Delete</button>
        </article>
      ))}
    </>
  );
}

export function QrCode({ data }) {
  const [url, setUrl] = useState(`${window.location.origin}/menu`);
  const [png, setPng] = useState('');
  const [svg, setSvg] = useState('');
  useEffect(() => {
    const opts = { margin: 2, errorCorrectionLevel: 'Q', color: { dark: '#2a1008', light: '#ffffff' } };
    let live = true;
    Promise.all([QRCode.toDataURL(url || ' ', { ...opts, width: 1200 }), QRCode.toString(url || ' ', { ...opts, type: 'svg' })])
      .then(([p, s]) => { if (live) { setPng(p); setSvg(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`); } })
      .catch(() => live && setPng(''));
    return () => { live = false; };
  }, [url]);
  const local = /\/\/(localhost|127\.|192\.168\.|10\.)/.test(url);
  return (
    <>
      <div className="a-head"><h1>QR code</h1></div>
      <section className="panel no-print">
        <label>Web address the QR code opens<input value={url} onChange={(e) => setUrl(e.target.value)} /></label>
        {local && <p className="notice">This is a local address, so customers cannot open it. Put your site online, then print the QR code from the live admin panel.</p>}
        <div className="qr-actions">
          <a className="a-btn primary" href={png} download="jabo-menu-qr.png">Download PNG</a>
          <a className="a-btn" href={svg} download="jabo-menu-qr.svg">Download SVG</a>
          <button className="a-btn" onClick={() => window.print()}>Print table card</button>
        </div>
      </section>
      <div className="table-card">
        <img className="card-logo" src="/brand/logo-full.png" alt={data.site.shopName} />
        {png && <img className="card-qr" src={png} alt={`QR code for ${url}`} />}
        <p className="card-big">Scan for our menu</p>
        <p lang="om">Baafata keenya ilaaluuf iskaan godhaa</p>
        <p lang="am">ምናሌያችንን ለማየት ስካን ያድርጉ</p>
      </div>
    </>
  );
}

export function Account({ data, run }) {
  const [form, setForm] = useState({ username: data.username, currentPassword: '', newPassword: '', repeat: '' });
  const field = (k, label, props) => <label>{label}<input required value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} {...props} /></label>;
  return (
    <>
      <div className="a-head"><h1>Account</h1></div>
      <form className="panel narrow" onSubmit={(e) => {
        e.preventDefault();
        run(async () => {
          if (form.newPassword !== form.repeat) throw new Error('The two new passwords do not match.');
          await api('PUT', '/api/admin/account', form);
          setForm({ ...form, currentPassword: '', newPassword: '', repeat: '' });
        }, 'Password changed.');
      }}>
        {field('username', 'Username', { autoComplete: 'username' })}
        {field('currentPassword', 'Current password', { type: 'password', autoComplete: 'current-password' })}
        {field('newPassword', 'New password (8 characters or more)', { type: 'password', minLength: 8, autoComplete: 'new-password' })}
        {field('repeat', 'Repeat new password', { type: 'password', autoComplete: 'new-password' })}
        <button className="a-btn primary">Change password</button>
      </form>
    </>
  );
}
