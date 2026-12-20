'use client';
import { useEffect, useMemo, useState } from 'react';
import { PostCard } from './ui';

const API = '/api/views/';
const bn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
export const fmtViews = (n, lang) => {
  const s = Number(n).toLocaleString('en-IN');
  return lang === 'en' ? s : bn(s);
};
const EyeIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
);

// Post page: counts one read per browser every 12 hours, then shows the public total.
export function ViewCounter({ lang, slug }) {
  const [views, setViews] = useState(null);
  useEffect(() => {
    const id = `${lang}:${slug}`;
    const key = `mv:${id}`;
    let last = 0;
    try { last = Number(localStorage.getItem(key) || 0); } catch {}
    const fresh = Date.now() - last > 12 * 3600 * 1000;
    const req = fresh
      ? fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
      : fetch(`${API}?id=${encodeURIComponent(id)}`);
    req.then((r) => r.json()).then((d) => {
      if (!d || !d.enabled) return;
      if (fresh) { try { localStorage.setItem(key, String(Date.now())); } catch {} }
      setViews(d.views);
    }).catch(() => {});
  }, [lang, slug]);
  if (views === null) return null;
  return <span className="views-chip"><EyeIcon />{fmtViews(views, lang)} {lang === 'en' ? (views === 1 ? 'read' : 'reads') : 'বার পড়া হয়েছে'}</span>;
}

// Blog list: most-read posts first (after counts load), with a Popular / Newest switch and a top list.
export function BlogGrid({ posts, lang }) {
  const en = lang === 'en';
  const [counts, setCounts] = useState(null);
  const [mode, setMode] = useState('popular');
  useEffect(() => {
    fetch(API).then((r) => r.json()).then((d) => { if (d && d.enabled) setCounts(d.counts || {}); }).catch(() => {});
  }, []);
  const v = (p) => (counts ? counts[`${lang}:${p.slug}`] || 0 : 0);
  const list = useMemo(() => {
    if (!counts || mode === 'new') return posts;
    return [...posts].sort((a, b) => v(b) - v(a) || (a.date < b.date ? 1 : -1));
  }, [counts, mode, posts]);
  const ranked = counts ? [...posts].sort((a, b) => v(b) - v(a) || (a.date < b.date ? 1 : -1)) : [];
  const top = ranked.slice(0, 5);
  const low = ranked.length > 8 ? ranked.slice(-4).reverse() : [];
  const total = ranked.reduce((n, p) => n + v(p), 0);
  const Row = ({ p, rank, tone }) => (
    <li>
      <a href={`${en ? '/en' : ''}/blog/${p.slug}/`}>
        <span className={`bv-rank ${tone}`}>{en ? rank : bn(rank)}</span>
        <span className="bv-title"><span className="b">{p.title}</span><small>{p.cat}</small></span>
        <span className="bv-n"><EyeIcon />{fmtViews(v(p), lang)}</span>
      </a>
    </li>
  );

  return (
    <>
      {counts && (
        <div className="bv-top">
          <div className="bv-top-head">
            <span className="bv-flame" aria-hidden="true">🔥</span>
            <div><h2>{en ? 'Blog reading ranking' : 'ব্লগ পড়ার র‍্যাঙ্কিং'}</h2><p>{en ? `${fmtViews(total, lang)} total reads across ${ranked.length} posts` : `${ranked.length}টি ব্লগ মিলিয়ে মোট ${fmtViews(total, lang)} বার পড়া হয়েছে`.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])}</p></div>
          </div>
          <div className="bv-cols">
            <div>
              <p className="bv-col-h up">{en ? 'Most read' : 'সবচেয়ে বেশি পড়া'}</p>
              <ol className="bv-list">{top.map((p, i) => <Row key={p.slug} p={p} rank={i + 1} tone={i === 0 ? 'gold' : ''} />)}</ol>
            </div>
            {low.length > 0 && (
              <div>
                <p className="bv-col-h down">{en ? 'Least read' : 'সবচেয়ে কম পড়া'}</p>
                <ol className="bv-list">{low.map((p, i) => <Row key={p.slug} p={p} rank={ranked.length - i} tone="low" />)}</ol>
              </div>
            )}
          </div>
        </div>
      )}
      {counts && (
        <div className="bv-sort" role="tablist" aria-label={en ? 'Sort posts' : 'ব্লগ সাজান'}>
          <button type="button" className={mode === 'popular' ? 'on' : ''} onClick={() => setMode('popular')}>{en ? 'Most read' : 'সবচেয়ে বেশি পড়া'}</button>
          <button type="button" className={mode === 'new' ? 'on' : ''} onClick={() => setMode('new')}>{en ? 'Newest' : 'নতুন'}</button>
        </div>
      )}
      <div className="post-grid">{list.map((p) => <PostCard key={p.slug} p={p} lang={lang} views={counts ? v(p) : null} />)}</div>
    </>
  );
}
