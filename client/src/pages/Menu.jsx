import { useState } from 'react';
import CategoryBar from '../components/CategoryBar.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import MenuItem from '../components/MenuItem.jsx';
import { useSite } from '../components/Layout.jsx';

export default function Menu() {
  const { categories, items, t, tr } = useSite();
  const [cat, setCat] = useState(0);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const matches = (i) => !q || [i.name, i.description].some((f) => Object.values(f).join(' ').toLowerCase().includes(q));
  const sections = categories
    .filter((c) => !cat || c.id === cat)
    .map((c) => ({ ...c, items: items.filter((i) => i.category_id === c.id && matches(i)) }))
    .filter((c) => c.items.length);

  return (
    <>
      <PageHeader title={t('ourMenu')}>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('search')} aria-label={t('search')} />
      </PageHeader>
      <CategoryBar
        value={cat}
        options={[{ id: 0, label: t('all') }, ...categories.filter((c) => items.some((i) => i.category_id === c.id)).map((c) => ({ id: c.id, label: tr(c.name) }))]}
        onChange={(id) => { setCat(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      />
      <div className="wrap menu-body">
        {sections.map((c) => (
          // The key includes the selected category, so the entrance replays when it changes.
          <section key={`${cat}-${c.id}`}>
            <Reveal as="h2">{tr(c.name)}</Reveal>
            <div className="items">
              {c.items.map((i, n) => <Reveal key={i.id} delay={(n % 4) * 90}><MenuItem item={i} /></Reveal>)}
            </div>
          </section>
        ))}
        {!sections.length && <p className="state">{t(items.length ? 'noResults' : 'emptyMenu')}</p>}
      </div>
    </>
  );
}
