'use client';
import { useState } from 'react';
import { site } from '../data/site';

// Lead form for blog posts. No backend: the details go to the office WhatsApp as a ready-made message.
const SERVICES = {
  bn: ['ফেসবুক অ্যাড / বুস্ট', 'পেজ মেকওভার', 'ওয়েবসাইট', 'বিলিং / POS সফটওয়্যার', 'কাস্টম সফটওয়্যার', 'গ্রাফিক ডিজাইন', 'ভিডিও কনটেন্ট', 'SEO', 'অন্য কিছু'],
  en: ['Facebook ads / boost', 'Page makeover', 'Website', 'Billing / POS software', 'Custom software', 'Graphic design', 'Video content', 'SEO', 'Something else'],
};

export default function LeadBox({ lang = 'bn', service, topic }) {
  const en = lang === 'en';
  const list = SERVICES[en ? 'en' : 'bn'];
  const [f, setF] = useState({ name: '', phone: '', need: service && list.includes(service) ? service : list[0], area: '', note: '' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const digits = f.phone.replace(/[^\d]/g, '');
    if (!f.name.trim() || digits.length < 10) {
      setErr(en ? 'Please add your name and a valid phone number.' : 'নাম আর সঠিক ফোন নম্বর দিন।');
      return;
    }
    setErr('');
    const lines = en
      ? ['Hi MOAS BD, I would like a free consultation.', `Name: ${f.name}`, `Phone: ${f.phone}`, `Need: ${f.need}`, f.area && `Location: ${f.area}`, f.note && `Details: ${f.note}`, topic && `(From blog: ${topic})`]
      : ['আসসালামু আলাইকুম, আমি ফ্রি পরামর্শ চাই।', `নাম: ${f.name}`, `ফোন: ${f.phone}`, `সার্ভিস: ${f.need}`, f.area && `এলাকা: ${f.area}`, f.note && `বিস্তারিত: ${f.note}`, topic && `(ব্লগ থেকে: ${topic})`];
    const url = `https://wa.me/${site.phoneOffice.replace('+', '')}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  };

  return (
    <form className="lead-box" onSubmit={submit} noValidate>
      <div className="lb-head">
        <span className="lb-kicker">{en ? 'Free consultation' : 'ফ্রি পরামর্শ'}</span>
        <h2>{en ? 'Want us to do this for you?' : 'কাজটা আমাদের দিয়ে করাতে চান?'}</h2>
        <p>{en ? 'Leave your details. They open in WhatsApp, and our team replies within working hours.' : 'তথ্য দিন, সরাসরি আমাদের WhatsApp-এ চলে যাবে। অফিস সময়ের মধ্যে টিম উত্তর দেবে।'}</p>
      </div>
      <div className="lb-grid">
        <label><span>{en ? 'Your name' : 'আপনার নাম'}</span><input value={f.name} onChange={set('name')} autoComplete="name" required /></label>
        <label><span>{en ? 'Phone / WhatsApp' : 'ফোন / WhatsApp নম্বর'}</span><input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" required /></label>
        <label><span>{en ? 'What do you need?' : 'কী সার্ভিস লাগবে?'}</span>
          <select value={f.need} onChange={set('need')}>{list.map((x) => <option key={x}>{x}</option>)}</select>
        </label>
        <label><span>{en ? 'City / area (optional)' : 'জেলা / এলাকা (ঐচ্ছিক)'}</span><input value={f.area} onChange={set('area')} placeholder={en ? 'e.g. Mymensingh' : 'যেমন: ময়মনসিংহ'} /></label>
        <label className="lb-wide"><span>{en ? 'Short note (optional)' : 'ব্যবসা সম্পর্কে ছোট করে (ঐচ্ছিক)'}</span><textarea rows="3" value={f.note} onChange={set('note')} /></label>
      </div>
      {err && <p className="lb-err" role="alert">{err}</p>}
      <div className="lb-foot">
        <button className="btn lb-btn" type="submit">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .3-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z" /></svg>
          {en ? 'Send on WhatsApp' : 'WhatsApp-এ পাঠান'}
        </button>
        <span className="lb-or">{en ? 'or call' : 'অথবা কল করুন'} <a href={`tel:${site.phoneOffice}`}>{site.phoneOfficeDisplay}</a></span>
      </div>
    </form>
  );
}
