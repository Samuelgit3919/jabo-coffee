import { useState } from 'react';
import { api } from '../api.js';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import { Socials, useSite } from '../components/Layout.jsx';

const blank = { name: '', contact: '', body: '' };

export default function Contact() {
  const { site, t, tr } = useSite();
  const [form, setForm] = useState(blank);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const field = (k) => ({ value: form[k], required: true, onChange: (e) => { setForm({ ...form, [k]: e.target.value }); setStatus(''); } });

  async function send(e) {
    e.preventDefault();
    setStatus('sending'); setError('');
    try {
      await api('POST', '/api/messages', form);
      setForm(blank); setStatus('sent');
    } catch (err) { setError(err.message); setStatus(''); }
  }

  return (
    <>
      <PageHeader title={t('contact')} />
      <section className="band">
        <div className="wrap split top-align">
          <div>
            <dl className="facts">
              {[
                ['address', tr(site.address)],
                ['hours', tr(site.hours)],
                ['phone', site.phone, `tel:${site.phone.replace(/\s/g, '')}`],
                ['email', site.email, `mailto:${site.email}`],
              ].filter(([, value]) => value).map(([key, value, href], n) => (
                <Reveal key={key} fx="left" delay={n * 110}>
                  <dt>{t(key)}</dt>
                  <dd>{href ? <a href={href}>{value}</a> : value}</dd>
                </Reveal>
              ))}
            </dl>
            <Socials site={site} />
          </div>
          <Reveal fx="right" delay={150}>
            <form className="card-form" onSubmit={send}>
              <h2>{t('sendTitle')}</h2>
              <label>{t('yourName')}<input {...field('name')} maxLength={80} autoComplete="name" /></label>
              <label>{t('yourContact')}<input {...field('contact')} maxLength={120} /></label>
              <label>{t('yourMessage')}<textarea {...field('body')} maxLength={1500} rows={5} /></label>
              <button className="btn dark" disabled={status === 'sending'}>{t(status === 'sending' ? 'sending' : 'send')}</button>
              <p role="status" className={error ? 'error' : 'ok'}>{error || (status === 'sent' ? t('sent') : '')}</p>
            </form>
          </Reveal>
        </div>
        <Reveal className="wrap">
          <iframe
            className="map"
            title={t('address')}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.300504704548!2d38.94527021085036!3d8.75777109313854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b73a4454d2289%3A0x6c9768362e999c1e!2sJabo%20Coffee!5e0!3m2!1sen!2set!4v1796388522830!5m2!1sen!2set"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </Reveal>
      </section>
    </>
  );
}
