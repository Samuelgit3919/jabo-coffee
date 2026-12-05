import { useSite } from './Layout.jsx';

export default function MenuItem({ item }) {
  const { site, t, tr } = useSite();
  return (
    <article className={item.sold_out ? 'item sold' : 'item'}>
      <div className={item.image ? 'thumb' : 'thumb empty'}>
        <img src={item.image || '/brand/pot.png'} alt="" loading="lazy" />
      </div>
      <div className="item-text">
        <h3>{tr(item.name)}</h3>
        {tr(item.description) && <p>{tr(item.description)}</p>}
        <div className="item-meta">
          <strong className="price">{item.price.toLocaleString('en-US')} {site.currency}</strong>
          {item.sold_out ? <span className="tag out">{t('soldOut')}</span> : item.featured ? <span className="tag">{t('favorite')}</span> : null}
        </div>
      </div>
    </article>
  );
}
