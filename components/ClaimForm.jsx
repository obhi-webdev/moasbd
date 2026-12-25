'use client';
import { useEffect, useRef, useState } from 'react';
import { readNameFromImage } from '../lib/readName';

const bn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

// Shrinks the screenshot in the browser so uploads stay small (max 1080px wide, JPEG).
function compress(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 1080 / img.width, 1920 / img.height);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      let q = 0.75;
      let out = c.toDataURL('image/jpeg', q);
      while (out.length > 850000 && q > 0.3) { q -= 0.1; out = c.toDataURL('image/jpeg', q); }
      resolve(out);
    };
    img.onerror = () => reject(new Error('bad image'));
    img.src = url;
  });
}

export default function ClaimForm({ slug, title, followUrl, questions = [], waPhone = '8801792226558' }) {
  const [step, setStep] = useState(1);
  const [followed, setFollowed] = useState(null);
  const [shot, setShot] = useState('');
  const [fbName, setFbName] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [answers, setAnswers] = useState({});
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [drag, setDrag] = useState(false);
  const [ocr, setOcr] = useState(''); // '', 'reading', 'found', 'none'
  const touched = useRef(false);
  const fileRef = useRef(null);
  const storeKey = `moas-claim:${slug}`;

  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(storeKey) || 'null'); if (s) { setDone(s); setStep(4); } } catch {}
  }, [storeKey]);

  const pick = async (file) => {
    setErr('');
    if (!file || !/^image\//.test(file.type)) { setErr('শুধু ছবি (স্ক্রিনশট) আপলোড করুন।'); return; }
    if (file.size > 15 * 1024 * 1024) { setErr('ছবিটা অনেক বড়, ১৫ MB-এর কম দিন।'); return; }
    let img;
    try { img = await compress(file); setShot(img); } catch { setErr('ছবিটা খোলা যাচ্ছে না, অন্য স্ক্রিনশট দিন।'); return; }
    touched.current = false;
    setOcr('reading');
    try {
      const found = await readNameFromImage(img);
      if (found && !touched.current) { setFbName(found); setName((n) => n || found); setOcr('found'); }
      else setOcr(found ? 'found' : 'none');
    } catch { setOcr('none'); }
  };

  const submit = async () => {
    setErr('');
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) { setErr('নাম আর সঠিক WhatsApp নম্বর দিন।'); return; }
    for (const q of questions) if (!q.optional && !String(answers[q.id] || '').trim()) { setErr(`"${q.label}" উত্তর দিন।`); return; }
    setBusy(true);
    try {
      const r = await fetch('/api/claim/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug, followed: 'yes', screenshot: shot, fbName, name, phone, answers }) });
      const d = await r.json();
      if (!d.ok) throw new Error(d.error || 'error');
      const res = { driveUrl: d.driveUrl || '', name };
      try { localStorage.setItem(storeKey, JSON.stringify(res)); } catch {}
      setDone(res);
      setStep(4);
    } catch {
      setErr('জমা দেওয়া যায়নি। ইন্টারনেট চেক করে আবার চেষ্টা করুন, না হলে WhatsApp-এ যোগাযোগ করুন।');
    } finally { setBusy(false); }
  };

  const wa = (t) => `https://wa.me/${waPhone}?text=${encodeURIComponent(t)}`;
  const steps = ['ফলো', 'স্ক্রিনশট', 'আপনার তথ্য', 'ডাউনলোড'];

  return (
    <div className="claim" id="claim">
      <ol className="cl-steps" aria-label="ধাপ">
        {steps.map((s, i) => (
          <li key={s} className={step === i + 1 ? 'on' : step > i + 1 ? 'done' : ''}><i>{step > i + 1 ? '✓' : bn(i + 1)}</i><span>{s}</span></li>
        ))}
      </ol>

      {step === 1 && (
        <div className="cl-pane" key="s1">
          <p className="cl-q">আপনি কি আমার ফেসবুক আইডি (Utsho) ফলো করেছেন?</p>
          <div className="cl-choice">
            <button type="button" className={followed === 'yes' ? 'on' : ''} onClick={() => { setFollowed('yes'); setStep(2); }}>হ্যাঁ, ফলো করেছি</button>
            <button type="button" className={followed === 'no' ? 'on' : ''} onClick={() => setFollowed('no')}>না, এখনো করিনি</button>
          </div>
          {followed === 'no' && (
            <div className="cl-follow">
              <p>ফাইলটা পেতে আগে ফলো করতে হবে। নিচের বাটনে চাপুন, ফলো করে এই পেজে ফিরে আসুন।</p>
              <a className="btn cl-fb" href={followUrl} target="_blank" rel="noopener">ফেসবুকে ফলো করুন ↗</a>
              <button type="button" className="cl-link" onClick={() => { setFollowed('yes'); setStep(2); }}>ফলো করেছি, পরের ধাপে যান →</button>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="cl-pane" key="s2">
          <p className="cl-q">ফলো করার স্ক্রিনশট দিন</p>
          <a className="cl-profile" href={followUrl} target="_blank" rel="noopener">
            <span className="cp-av" aria-hidden="true">U</span>
            <span className="cp-t"><span className="b">Utsho</span><small>ফেসবুক আইডি · MOAS BD</small></span>
            <span className="cp-go">আইডি খুলুন ↗</span>
          </a>
          <p className="cl-help">আইডিটা খুলে ফলো করুন। তারপর যেখানে "Following" লেখা দেখা যায়, সেই অংশের স্ক্রিনশট নিয়ে এখানে দিন। আগে থেকে ফলো করা থাকলে সরাসরি স্ক্রিনশট দিন।</p>
          <div
            className={`cl-drop${drag ? ' drag' : ''}${shot ? ' has' : ''}`}
            onClick={() => fileRef.current && fileRef.current.click()}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}
            role="button" tabIndex={0}
          >
            {shot ? <img src={shot} alt="আপনার স্ক্রিনশট" /> : (
              <span className="cl-drop-in"><span className="cl-up">↑</span><span className="b">স্ক্রিনশট বেছে নিন</span><small>অথবা এখানে টেনে আনুন</small></span>
            )}
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files[0])} />
          </div>
          <label className="cl-field">
            <span>আপনার ফেসবুক আইডির নাম</span>
            <span className={`cl-ocr-wrap${ocr === 'reading' ? ' busy' : ''}`}>
              <input value={fbName} onChange={(e) => { touched.current = true; setFbName(e.target.value); }} placeholder={ocr === 'reading' ? 'স্ক্রিনশট থেকে নাম পড়া হচ্ছে…' : 'যে নামে ফলো করেছেন'} />
              {ocr === 'reading' && <i className="cl-spin" aria-hidden="true" />}
            </span>
            {ocr === 'found' && <small className="cl-ocr ok">✓ স্ক্রিনশট থেকে নাম বসানো হয়েছে, ভুল হলে ঠিক করে দিন</small>}
            {ocr === 'none' && <small className="cl-ocr">স্ক্রিনশটে নাম পাওয়া যায়নি, নিজে লিখে দিন</small>}
          </label>
          <div className="cl-nav">
            <button type="button" className="cl-back" onClick={() => setStep(1)}>← পেছনে</button>
            <button type="button" className="btn cl-next" disabled={!shot} onClick={() => { if (!shot) { setErr('স্ক্রিনশট দিন।'); return; } setErr(''); if (!name && fbName) setName(fbName); setStep(3); }}>পরের ধাপ →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="cl-pane" key="s3">
          <p className="cl-q">শেষ ধাপ: আপনার তথ্য</p>
          <div className="cl-grid">
            <label className="cl-field"><span>আপনার নাম</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label className="cl-field"><span>WhatsApp নম্বর</span><input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" /></label>
          </div>
          {questions.map((q) => (
            <div className="cl-field" key={q.id}>
              <span>{q.label}</span>
              {q.type === 'choice' ? (
                <div className="cl-chips">{q.options.map((o) => <button type="button" key={o} className={answers[q.id] === o ? 'on' : ''} onClick={() => setAnswers({ ...answers, [q.id]: o })}>{o}</button>)}</div>
              ) : (
                <textarea rows="2" placeholder="যেমন: নিজের পেজের রিল এডিট, ক্লায়েন্টের ভিডিও…" value={answers[q.id] || ''} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} />
              )}
            </div>
          ))}
          <div className="cl-nav">
            <button type="button" className="cl-back" onClick={() => setStep(2)}>← পেছনে</button>
            <button type="button" className="btn cl-next" disabled={busy} onClick={submit}>{busy ? 'জমা হচ্ছে…' : 'জমা দিন ও ডাউনলোড করুন →'}</button>
          </div>
        </div>
      )}

      {step === 4 && done && (
        <div className="cl-pane cl-done" key="s4">
          <span className="cl-tick">✓</span>
          <p className="cl-q">ধন্যবাদ{done.name ? `, ${done.name}` : ''}!</p>
          {done.driveUrl ? (
            <>
              <p className="cl-help">নিচের বাটনে চাপলে Google Drive খুলবে, সেখান থেকে ফাইলটা ডাউনলোড করুন।</p>
              <a className="btn cl-dl" href={done.driveUrl} target="_blank" rel="noopener">⬇ ফাইল ডাউনলোড করুন</a>
            </>
          ) : (
            <>
              <p className="cl-help">আপনার তথ্য জমা হয়েছে। ডাউনলোড লিংক WhatsApp-এ পাঠানো হবে।</p>
              <a className="btn cl-dl" href={wa(`আসসালামু আলাইকুম, আমি "${title}" ফাইলটার জন্য ফর্ম জমা দিয়েছি।`)} target="_blank" rel="noopener">WhatsApp-এ লিংক নিন</a>
            </>
          )}
          <a className="cl-link" href={wa(`আসসালামু আলাইকুম, "${title}" ব্যবহার করতে গিয়ে সাহায্য লাগবে।`)} target="_blank" rel="noopener">ব্যবহার করতে সমস্যা হলে WhatsApp করুন</a>
        </div>
      )}

      {err && <p className="cl-err" role="alert">{err}</p>}
    </div>
  );
}
