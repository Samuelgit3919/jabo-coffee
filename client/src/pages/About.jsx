import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import { useSite } from '../components/Layout.jsx';

export default function About() {
  const { site, t, tr } = useSite();
  return (
    <>
      <PageHeader title={tr(site.aboutTitle)} />
      <section className="band">
        <div className={site.aboutImage ? 'wrap split top-align' : 'wrap'}>
          <div className="prose">
            {tr(site.aboutText).split(/\n+/).filter(Boolean).map((p, i) => <Reveal as="p" key={i} fx="left" delay={(i % 4) * 120}>{p}</Reveal>)}
            <Reveal fx="pop" delay={240}><Link className="btn dark" to="/menu">{t('openMenu')}</Link></Reveal>
          </div>
          {site.aboutImage && <Reveal fx="right" delay={150}><img className="frame" src={site.aboutImage} alt="" /></Reveal>}
        </div>
      </section>
      <section className="band leaf">
        <div className="wrap">
          <Reveal as="h2">{t('story')}</Reveal>
          <ol className="process">
            {[1, 2, 3, 4, 5].map((n) => <Reveal as="li" key={n} delay={(n - 1) * 130}><span>{n}</span><h3>{t(`s${n}`)}</h3><p>{t(`d${n}`)}</p></Reveal>)}
          </ol>
        </div>
      </section>
    </>
  );
}
