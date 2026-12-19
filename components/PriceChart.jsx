'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { priceGroups, otherGroups, buildGroups, TIERS, DOLLAR_RATE, priceNote } from '../data/pricing';
import { site } from '../data/site';

const bnDigits = (s) => String(s).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const money = (n) => n.toLocaleString('en-IN');

// One chart for every package. Campaign tabs show 8 dollar tiers; the rest show fixed-price cards.
export default function PriceChart({ lang = 'bn', initial = 'message' }) {
  const en = lang === 'en';
  const tabs = [...priceGroups.map((g) => ({ ...g, kind: 'campaign' })), ...otherGroups.map((g) => ({ ...g, kind: 'cards' })), ...buildGroups.map((g) => ({ ...g, kind: 'cards' }))];
  const [tab, setTab] = useState(initial);
  const rowRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false, p: 0 });
  const sync = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4, p: max > 0 ? el.scrollLeft / max : 1 });
  }, []);
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => { el.removeEventListener('scroll', sync); window.removeEventListener('resize', sync); };
  }, [tab, sync]);
  const nudge = (dir) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.8), behavior: 'smooth' });
  };
  const g = tabs.find((x) => x.id === tab) || tabs[0];
  const wa = (text) => `https://wa.me/${site.phoneOffice.replace('+', '')}?text=${encodeURIComponent(text)}`;
  const ask = (name, price, label) =>
    en ? `Hi MOAS BD, I'd like the ${name} (${label || '৳' + money(price)}).` : `আসসালামু আলাইকুম, আমি ${name} (${label || '৳' + money(price)}) প্যাকেজটি নিতে চাই।`;

  return (
    <div className="pc-wrap pc-shell">
      <div className="pc-tabs" role="tablist" aria-label={en ? 'Package type' : 'প্যাকেজের ধরন'}>
        {tabs.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === g.id} className={x.id === g.id ? 'on' : ''} onClick={() => setTab(x.id)}>
            {x.title[lang]}
          </button>
        ))}
      </div>
      <div className="pc-head">
        <div>
          <h3>{g.title[lang]}</h3>
          <p>{g.desc[lang]}</p>
        </div>
        <div className="pc-arrows">
          <button type="button" aria-label={en ? 'Previous packages' : 'আগের প্যাকেজ'} disabled={edge.start} onClick={() => nudge(-1)}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg></button>
          <button type="button" aria-label={en ? 'More packages' : 'আরও প্যাকেজ'} disabled={edge.end} onClick={() => nudge(1)}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg></button>
        </div>
      </div>

      <div className={`pc-viewport${edge.start ? '' : ' fade-l'}${edge.end ? '' : ' fade-r'}`}>
      <div className="pc-row" role="tabpanel" key={g.id} ref={rowRef}>
        {g.kind === 'campaign'
          ? g.rows.map((r, i) => {
              const [usd, days, reach, res, bfBn, bfEn] = r;
              const price = usd * DOLLAR_RATE;
              const hot = i === g.hot;
              const tier = TIERS[i];
              return (
                <article key={i} className={`pc-card${hot ? ' hot' : ''}`} style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="pc-top">
                    <div><span className="b">{tier[0]}</span><small>{tier[1]}</small></div>
                    {hot ? <span className="pc-badge">Main Package</span> : usd >= 200 ? <span className="pc-mon">{en ? '1 month' : '১ মাস'}</span> : null}
                  </div>
                  <div className="pc-dots" aria-hidden="true">{[0, 1, 2, 3, 4].map((d) => <i key={d} className={d <= Math.min(i, 4) ? 'f' : ''} />)}</div>
                  <div className="pc-price">৳{money(price)}</div>
                  <p className="pc-bud"><span>${usd}</span> ad budget · {en ? `${days} days` : `${bnDigits(days)} দিন`}</p>
                  <ul>
                    <li><span>Reach</span><span className="b">{reach}</span></li>
                    {g.result && <li><span>{g.result[lang]}</span><span className="b">{res}</span></li>}
                    <li><span>{en ? 'Best for' : 'যাদের জন্য'}</span><span className="b">{en ? bfEn : bfBn}</span></li>
                  </ul>
                  <a className="pc-btn" href={wa(ask(`${g.title[lang]} — ${tier[0]} ($${usd})`, price))} target="_blank" rel="noopener"><span className="dot" />Get Started</a>
                </article>
              );
            })
          : g.items.map((it, i) => (
              <article key={i} className={`pc-card${it.hot ? ' hot' : ''}`} style={{ animationDelay: `${i * 50}ms` }}>
                <div className="pc-top">
                  <div><span className="b">{it.name[lang]}</span><small>{it.sub[lang]}</small></div>
                  {it.hot && it.badge ? <span className="pc-badge">{it.badge[lang]}</span> : null}
                </div>
                <div className="pc-price">{it.priceLabel ? it.priceLabel[lang] : `৳${money(it.price)}`}</div>
                <ul className="pc-feats">{it.features[lang].map((f) => <li key={f}><i aria-hidden="true">✓</i>{f}</li>)}</ul>
                <a className="pc-btn" href={wa(ask(`${g.title[lang]} — ${it.name[lang]}`, it.price, it.priceLabel && it.priceLabel[lang]))} target="_blank" rel="noopener"><span className="dot" />Get Started</a>
              </article>
            ))}
      </div>
      </div>
      <div className="pc-progress" aria-hidden="true"><i style={{ width: `${Math.max(14, edge.p * 100)}%` }} /></div>
      <p className="pc-note">
        {g.kind === 'campaign' ? priceNote[lang] : g.note ? g.note[lang] : en ? 'All prices in Bangladeshi Taka. Work starts after advance payment.' : 'সব দাম টাকায়। অগ্রিম পেমেন্টের পর কাজ শুরু হয়।'}
      </p>
    </div>
  );
}
