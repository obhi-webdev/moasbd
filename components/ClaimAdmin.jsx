'use client';
import { useEffect, useState } from 'react';

const API = '/api/claim/admin/';
const post = (body) => fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json());

export default function ClaimAdmin() {
  const [pw, setPw] = useState('');
  const [setup, setSetup] = useState(null);
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');
  const [imgs, setImgs] = useState({});
  const [page, setPage] = useState(0);

  useEffect(() => {
    post({ action: 'status' }).then((d) => { if (d.ok) setSetup(d.setup); else setErr(d.error || 'Error'); }).catch(() => setErr('Server error'));
    try { const s = sessionStorage.getItem('moas-admin'); if (s) setPw(s); } catch {}
  }, []);

  const load = async (p = page, key = pw) => {
    setErr('');
    const d = await post({ action: 'list', password: key, page: p });
    if (!d.ok) { setErr(d.error || 'Error'); setData(null); return; }
    try { sessionStorage.setItem('moas-admin', key); } catch {}
    setData(d); setPage(p);
  };
  const doSetup = async () => {
    const d = await post({ action: 'setup', password: pw });
    if (!d.ok) { setErr(d.error); return; }
    setSetup(false); load(0);
  };
  const showImg = async (id) => {
    const d = await post({ action: 'image', password: pw, id });
    if (d.ok) setImgs({ ...imgs, [id]: d.img });
  };
  const csv = () => {
    const rows = [['সময়', 'রিসোর্স', 'নাম', 'WhatsApp', 'ফেসবুক নাম', 'উত্তর']].concat(
      data.items.map((x) => [new Date(x.at).toLocaleString('en-GB'), x.title, x.name, x.phone, x.fbName, Object.values(x.answers || {}).join(' | ')]));
    const blob = new Blob(['\ufeff' + rows.map((r) => r.map((c) => `"${String(c || '').replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'free-resource-leads.csv'; a.click();
  };

  if (!data) {
    return (
      <div className="ca-login">
        <h1>ফ্রি রিসোর্স: জমা পড়া ফর্ম</h1>
        <p>{setup ? 'প্রথমবার: একটা পাসওয়ার্ড ঠিক করুন (কমপক্ষে ৮ অক্ষর)। এটা শুধু আপনি জানবেন।' : 'পাসওয়ার্ড দিয়ে ঢুকুন।'}</p>
        <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="পাসওয়ার্ড" onKeyDown={(e) => e.key === 'Enter' && (setup ? doSetup() : load(0))} />
        <button type="button" className="btn btn-brand" onClick={() => (setup ? doSetup() : load(0))}>{setup ? 'পাসওয়ার্ড সেট করুন' : 'দেখুন'}</button>
        {err && <p className="cl-err">{err}</p>}
      </div>
    );
  }
  const pages = Math.ceil(data.total / 50);
  return (
    <div className="ca">
      <div className="ca-head">
        <div><h1>জমা পড়া ফর্ম</h1><p>মোট {data.total} জন</p></div>
        <div className="ca-actions"><button type="button" className="btn btn-sm" onClick={() => load(page)}>রিফ্রেশ</button><button type="button" className="btn btn-sm btn-brand" onClick={csv}>CSV ডাউনলোড</button></div>
      </div>
      <div className="ca-list">
        {data.items.map((x) => (
          <div className="ca-row" key={x.id}>
            <div className="ca-shot">{imgs[x.id] ? <a href={imgs[x.id]} target="_blank" rel="noopener"><img src={imgs[x.id]} alt="screenshot" /></a> : <button type="button" onClick={() => showImg(x.id)}>স্ক্রিনশট দেখুন</button>}</div>
            <div className="ca-info">
              <p className="ca-name">{x.name} <small>{new Date(x.at).toLocaleString('en-GB')}</small></p>
              <p>{x.title}</p>
              <p>ফেসবুক নাম: <span className="b">{x.fbName || '—'}</span></p>
              {Object.entries(x.answers || {}).filter(([, v]) => v).map(([k, v]) => <p key={k} className="ca-ans">{v}</p>)}
            </div>
            <a className="btn btn-sm ca-wa" href={`https://wa.me/${x.phone.replace(/\D/g, '').replace(/^0/, '880')}`} target="_blank" rel="noopener">WhatsApp {x.phone}</a>
          </div>
        ))}
        {data.items.length === 0 && <p>এখনো কেউ জমা দেয়নি।</p>}
      </div>
      {pages > 1 && <div className="ca-pages">{Array.from({ length: pages }, (_, i) => <button type="button" key={i} className={i === page ? 'on' : ''} onClick={() => load(i)}>{i + 1}</button>)}</div>}
    </div>
  );
}
