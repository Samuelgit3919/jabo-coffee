import { useState } from 'react';
import { api } from '../api.js';
import { Check, Modal, Photo, RowActions, saveRow, Translated } from './ui.jsx';

export function Items({ data, run }) {
  const [edit, setEdit] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [filter, setFilter] = useState('');
  const set = (k) => (v) => setEdit((e) => ({ ...e, [k]: v }));
  const add = () => setEdit({ category_id: data.categories[0]?.id, name: {}, description: {}, price: '', image: '', enabled: true });
  const q = filter.trim().toLowerCase();

  return (
    <>
      <div className="a-head">
        <h1>Menu items <span className="badge">{data.items.filter((i) => i.featured).length} favorites</span></h1>
        <button className="a-btn primary" onClick={add} disabled={!data.categories.length}>Add menu item</button>
      </div>
      {!data.categories.length && <p className="empty">Create a category first, then add items to it.</p>}
      <input className="a-search" type="search" placeholder="Search items" aria-label="Search items" value={filter} onChange={(e) => setFilter(e.target.value)} />
      {data.categories.map((c) => {
        const all = data.items.filter((i) => i.category_id === c.id);
        const rows = all.filter((i) => !q || Object.values(i.name).join(' ').toLowerCase().includes(q));
        if (q && !rows.length) return null;
        return (
          <section key={c.id} className="group">
            <h2>{c.name.en}{!c.enabled && <span className="badge off">Category disabled</span>}</h2>
            {!rows.length && <p className="empty">No items in this category yet.</p>}
            {rows.map((i) => (
              <div key={i.id} className={i.enabled ? 'row' : 'row off'}>
                <img src={i.image || '/brand/pot.png'} alt="" />
                <div className="row-text">
                  <strong>{i.name.en}</strong>
                  <span>{i.price.toLocaleString('en-US')} {data.site.currency}</span>
                  {!i.enabled && <span className="badge off">Disabled</span>}
                  {!!i.sold_out && <span className="badge warn">Sold out</span>}
                  {!!i.featured && <span className="badge">Favorite</span>}
                </div>
                <button className="a-btn" onClick={() => run(() => api('PUT', `/api/admin/items/${i.id}`, { featured: !i.featured }), i.featured ? 'Removed from house favorites.' : 'Added to house favorites.')}>
                  {i.featured ? 'Remove favorite' : 'Add favorite'}
                </button>
                <button className="a-btn" onClick={() => run(() => api('PUT', `/api/admin/items/${i.id}`, { sold_out: !i.sold_out }), 'Updated.')}>
                  {i.sold_out ? 'Back in stock' : 'Mark sold out'}
                </button>
                <RowActions table="items" row={i} name={i.name.en} run={run} onEdit={() => setEdit(i)} first={!!q || all[0].id === i.id} last={!!q || all.at(-1).id === i.id} />
              </div>
            ))}
          </section>
        );
      })}
      {edit && (
        <Modal title={edit.id ? 'Edit menu item' : 'Add menu item'} onClose={() => setEdit(null)}
          onSubmit={async () => {
            if (uploading) throw new Error('Wait for the photo to finish uploading.');
            await saveRow('items', edit);
            setEdit(null); run(null, 'Saved.');
          }}>
          <div className="two">
            <label>Category
              <select value={edit.category_id} onChange={(e) => set('category_id')(Number(e.target.value))}>
                {data.categories.map((c) => <option key={c.id} value={c.id}>{c.name.en}</option>)}
              </select>
            </label>
            <label>Price ({data.site.currency})<input type="number" min="0" step="0.01" inputMode="decimal" required value={edit.price} onChange={(e) => set('price')(e.target.value)} /></label>
          </div>
          <Translated label="Name" value={edit.name} onChange={set('name')} required />
          <Translated label="Description" value={edit.description} onChange={set('description')} multiline rows={2} />
          <Photo value={edit.image} onChange={set('image')} onBusy={setUploading} />
          <Check label="Show to customers" checked={edit.enabled} onChange={set('enabled')} />
          <Check label="Sold out today" checked={edit.sold_out} onChange={set('sold_out')} />
          <Check label="Feature on the home page" checked={edit.featured} onChange={set('featured')} />
        </Modal>
      )}
    </>
  );
}

export function Categories({ data, run }) {
  const [edit, setEdit] = useState(null);
  return (
    <>
      <div className="a-head">
        <h1>Categories</h1>
        <button className="a-btn primary" onClick={() => setEdit({ name: {}, enabled: true })}>Add category</button>
      </div>
      {!data.categories.length && <p className="empty">No categories yet. Add one, for example “Hot coffee”.</p>}
      {data.categories.map((c, k) => (
        <div key={c.id} className={c.enabled ? 'row' : 'row off'}>
          <div className="row-text">
            <strong>{c.name.en}</strong>
            <span>{data.items.filter((i) => i.category_id === c.id).length} items</span>
            {!c.enabled && <span className="badge off">Disabled</span>}
          </div>
          <RowActions table="categories" row={c} name={c.name.en} run={run} onEdit={() => setEdit(c)} first={k === 0} last={k === data.categories.length - 1} />
        </div>
      ))}
      {edit && (
        <Modal title={edit.id ? 'Edit category' : 'Add category'} onClose={() => setEdit(null)}
          onSubmit={async () => { await saveRow('categories', edit); setEdit(null); run(null, 'Saved.'); }}>
          <Translated label="Category name" value={edit.name} onChange={(name) => setEdit({ ...edit, name })} required />
          <Check label="Show to customers" checked={edit.enabled} onChange={(enabled) => setEdit({ ...edit, enabled })} />
        </Modal>
      )}
    </>
  );
}
