import { useEffect, useRef, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import { useSite } from '../components/Layout.jsx';

export default function Gallery() {
  const { gallery, t, tr } = useSite();
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const photo = index === null ? null : gallery[index];
  const go = (d) => setIndex((i) => (i + d + gallery.length) % gallery.length);

  useEffect(() => {
    if (photo && !dialog.current.open) dialog.current.showModal();
    if (!photo && dialog.current.open) dialog.current.close();
  }, [photo]);

  return (
    <>
      <PageHeader title={t('gallery')} />
      <section className="band">
        <div className="wrap">
          <div className="grid">
            {gallery.map((g, i) => (
              <Reveal as="figure" key={g.id} fx="pop" delay={(i % 4) * 100}>
                <button type="button" onClick={() => setIndex(i)}><img src={g.image} alt={tr(g.caption)} loading="lazy" /></button>
                {tr(g.caption) && <figcaption>{tr(g.caption)}</figcaption>}
              </Reveal>
            ))}
          </div>
          {!gallery.length && <p className="state">{t('emptyGallery')}</p>}
        </div>
      </section>
      <dialog ref={dialog} className="viewer" onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && setIndex(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }}>
        {photo && (
          <>
            <img key={photo.id} src={photo.image} alt={tr(photo.caption)} />
            <p>{tr(photo.caption)}</p>
            <div className="viewer-bar">
              <button type="button" onClick={() => go(-1)}>{t('prev')}</button>
              <button type="button" onClick={() => setIndex(null)}>{t('close')}</button>
              <button type="button" onClick={() => go(1)}>{t('next')}</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
