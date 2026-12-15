'use client';
import { useState } from 'react';
import { services } from '../data/services';
import { site } from '../data/site';

// No backend needed: the form opens WhatsApp with the message pre-filled.
export default function ContactForm({ lang }) {
  const en = lang === 'en';
  const [f, setF] = useState({ name: '', phone: '', page: '', service: '', msg: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const lines = en
      ? [`Hi MOAS BD,`, `Name: ${f.name}`, `Phone: ${f.phone}`, f.page && `Page/Website: ${f.page}`, f.service && `Service: ${f.service}`, f.msg && `Message: ${f.msg}`]
      : [`আসসালামু আলাইকুম MOAS BD,`, `নাম: ${f.name}`, `ফোন: ${f.phone}`, f.page && `পেজ/ওয়েবসাইট: ${f.page}`, f.service && `সার্ভিস: ${f.service}`, f.msg && `মেসেজ: ${f.msg}`];
    const text = lines.filter(Boolean).join('\n');
    window.open(`https://wa.me/${site.phoneOffice.replace('+', '')}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <form className="form" onSubmit={submit}>
      <div>
        <h2 style={{ fontSize: 24 }}>{en ? 'Send us a message' : 'মেসেজ পাঠান'}</h2>
        <p style={{ color: 'var(--ink-2)', fontSize: 15, marginTop: 4 }}>{en ? 'Submitting opens WhatsApp with your details filled in.' : 'সাবমিট করলে আপনার তথ্যসহ WhatsApp খুলে যাবে।'}</p>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="cf-name">{en ? 'Your name' : 'আপনার নাম'}</label><input id="cf-name" required value={f.name} onChange={set('name')} autoComplete="name" /></div>
        <div className="field"><label htmlFor="cf-phone">{en ? 'Phone / WhatsApp' : 'ফোন / WhatsApp'}</label><input id="cf-phone" required type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></div>
      </div>
      <div className="field"><label htmlFor="cf-page">{en ? 'Facebook page or website link' : 'ফেসবুক পেজ বা ওয়েবসাইট লিংক'}</label><input id="cf-page" value={f.page} onChange={set('page')} placeholder="facebook.com/..." /></div>
      <div className="field">
        <label htmlFor="cf-service">{en ? 'Service you need' : 'কোন সার্ভিস দরকার'}</label>
        <select id="cf-service" value={f.service} onChange={set('service')}>
          <option value="">{en ? 'Choose a service' : 'সার্ভিস বেছে নিন'}</option>
          {services.map((s) => <option key={s.slug} value={s[lang].name}>{s[lang].name}</option>)}
        </select>
      </div>
      <div className="field"><label htmlFor="cf-msg">{en ? 'Tell us about your business' : 'আপনার ব্যবসা সম্পর্কে লিখুন'}</label><textarea id="cf-msg" value={f.msg} onChange={set('msg')} /></div>
      <button className="btn btn-brand" type="submit">{en ? 'Send on WhatsApp' : 'WhatsApp-এ পাঠান'}</button>
    </form>
  );
}
