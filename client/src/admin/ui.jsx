import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { LANGS } from '../i18n.js';

// Shrink phone photos in the browser so the menu loads fast on mobile data.
async function shrink(file) {
  if (file.type === 'image/gif') return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(bmp.width * scale), height: Math.round(bmp.height * scale) });
    canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const encode = (type) => new Promise((r) => canvas.toBlob(r, type, 0.85));
    let blob = await encode('image/webp');
    if (blob?.type !== 'image/webp') blob = await encode('image/png');
    return blob && blob.size < file.size ? blob : file;
  } catch { return file; }
}

export function Photo({ value, onChange, onBusy, label = 'Photo' }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function choose(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true); onBusy?.(true); setError('');
    try {
      const form = new FormData();
      form.append('file', await shrink(file), 'photo');
      onChange((await api('POST', '/api/admin/upload', form)).url);
    } catch (err) { setError(err.message); }
    setBusy(false); onBusy?.(false);
  }
  const externalValue = value && !/^\/(uploads|samples)\//.test(value) ? value : '';
  return (
    <div className="photo">
      {value ? <img src={value} alt="Selected" /> : <div className="photo-none">No photo</div>}
      <div className="photo-controls">
        <span className="photo-label">{label}</span>
        <label className="a-btn">
          {busy ? 'Uploading…' : value ? 'Replace by upload' : 'Upload image'}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={choose} disabled={busy} hidden />
        </label>
        <label className="photo-url">Or use image URL
          <input
            type="url"
            inputMode="url"
            placeholder="https://example.com/image.jpg"
            value={externalValue}
            onChange={(e) => onChange(e.target.value.trim())}
          />
        </label>
        {value && <button type="button" className="a-btn plain" onClick={() => onChange('')}>Remove</button>}
        {error && <p className="error" role="alert">{error}</p>}
      </div>
    </div>
  );
}

export function Translated({ label, value, onChange, multiline, required, rows = 3 }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <fieldset className="translated">
      <legend>{label}</legend>
      {LANGS.map((l) => (
        <label key={l.code}>
          <span>{l.name}{l.code !== 'en' && <small> (optional)</small>}</span>
          <Tag lang={l.code} rows={multiline ? rows : undefined} required={required && l.code === 'en'}
            value={value?.[l.code] || ''} onChange={(e) => onChange({ ...value, [l.code]: e.target.value })} />
        </label>
      ))}
    </fieldset>
  );
}

export function Modal({ title, onClose, onSubmit, children }) {
  const ref = useRef(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError('');
    try { await onSubmit(); } catch (err) { setError(err.message); setBusy(false); }
  }
  return (
    <dialog ref={ref} className="modal" onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <form onSubmit={submit}>
        <header><h2>{title}</h2><button type="button" className="a-btn plain" onClick={onClose}>Cancel</button></header>
        <div className="modal-body">{children}</div>
        <footer>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="a-btn primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        </footer>
      </form>
    </dialog>
  );
}

export const Check = ({ label, checked, onChange }) => (
  <label className="check"><input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />{label}</label>
);

export function RowActions({ table, row, name, run, onEdit, first, last }) {
  const url = `/api/admin/${table}/${row.id}`;
  return (
    <div className="row-actions">
      <button className="a-btn icon" disabled={first} aria-label={`Move ${name} up`} onClick={() => run(() => api('POST', `${url}/move`, { direction: 'up' }))}>↑</button>
      <button className="a-btn icon" disabled={last} aria-label={`Move ${name} down`} onClick={() => run(() => api('POST', `${url}/move`, { direction: 'down' }))}>↓</button>
      <button className="a-btn" onClick={onEdit}>Edit</button>
      <button className="a-btn" onClick={() => run(() => api('PUT', url, { enabled: !row.enabled }), row.enabled ? 'Disabled. Customers no longer see it.' : 'Enabled. Customers can see it.')}>
        {row.enabled ? 'Disable' : 'Enable'}
      </button>
      <button className="a-btn danger" onClick={() => window.confirm(`Delete "${name}"? This cannot be undone.`) && run(() => api('DELETE', url), 'Deleted.')}>Delete</button>
    </div>
  );
}

export const saveRow = (table, row) => (row.id ? api('PUT', `/api/admin/${table}/${row.id}`, row) : api('POST', `/api/admin/${table}`, row));
