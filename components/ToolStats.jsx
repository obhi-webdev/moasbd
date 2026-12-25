'use client';
import { useEffect, useState } from 'react';

const bn = (n) => Number(n || 0).toLocaleString('en-IN').replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
let cache;
const load = () => (cache ||= fetch('/api/tools-stats/', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({ enabled: false })));

// Live "X জন দেখেছেন · Y জন ডাউনলোড করেছেন" line. count=true also records this visit (once per 12h).
export default function ToolStats({ slug, count = false, tone = '' }) {
  const [s, setS] = useState(null);
  useEffect(() => {
    let off = false;
    (async () => {
      let extra = 0;
      if (count) {
        const k = `moas-tool-visit:${slug}`;
        let last = 0;
        try { last = Number(localStorage.getItem(k)) || 0; } catch {}
        if (Date.now() - last > 12 * 3600 * 1000) {
          try { localStorage.setItem(k, String(Date.now())); } catch {}
          fetch('/api/tools-stats/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug }), keepalive: true }).catch(() => {});
          extra = 1;
        }
      }
      const d = await load();
      if (!off && d && d.enabled && d.stats && d.stats[slug]) setS({ ...d.stats[slug], visits: d.stats[slug].visits + extra });
    })();
    return () => { off = true; };
  }, [slug, count]);

  if (!s || (!s.visits && !s.downloads)) return null;
  const short = tone === 'sm';
  return (
    <span className={`tool-stats ${tone}`}>
      <span className="ts-live" aria-hidden="true" />
      <span><b>{bn(s.visits)}</b> {short ? 'ভিজিট' : 'জন দেখেছেন'}</span>
      {s.downloads > 0 && <><span className="ts-dot" aria-hidden="true">·</span><span><b>{bn(s.downloads)}</b> {short ? 'ডাউনলোড' : 'জন ডাউনলোড করেছেন'}</span></>}
    </span>
  );
}
