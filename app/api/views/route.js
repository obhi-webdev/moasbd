// Blog read counter. Stores counts in Upstash Redis (sorted set "blog:views", member "<lang>:<slug>").
// Env vars (added automatically when Upstash Redis is connected to the Vercel project):
//   KV_REST_API_URL + KV_REST_API_TOKEN   or   UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
import { postsBn } from '../../../data/blog-bn';
import { postsEn } from '../../../data/blog-en';

export const dynamic = 'force-dynamic';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'blog:views';
const VALID = new Set([...postsBn.map((p) => `bn:${p.slug}`), ...postsEn.map((p) => `en:${p.slug}`)]);
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|preview|lighthouse|headless|curl|wget|python|axios/i;

async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd), cache: 'no-store' });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).result;
}
const json = (data, init = {}) => Response.json(data, init);

export async function GET(req) {
  if (!URL_ || !TOKEN) return json({ enabled: false });
  try {
    const id = new URL(req.url).searchParams.get('id');
    if (id) {
      if (!VALID.has(id)) return json({ enabled: true, views: 0 });
      const v = await redis(['ZSCORE', KEY, id]);
      return json({ enabled: true, views: Number(v || 0) }, { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=300' } });
    }
    const flat = await redis(['ZRANGE', KEY, 0, -1, 'REV', 'WITHSCORES']);
    const counts = {};
    for (let i = 0; i < flat.length; i += 2) counts[flat[i]] = Number(flat[i + 1]);
    return json({ enabled: true, counts }, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600' } });
  } catch {
    return json({ enabled: false }, { status: 200 });
  }
}

export async function POST(req) {
  if (!URL_ || !TOKEN) return json({ enabled: false });
  try {
    const ua = req.headers.get('user-agent') || '';
    const { id } = await req.json();
    if (!VALID.has(id)) return json({ error: 'unknown post' }, { status: 400 });
    if (BOT.test(ua)) {
      const v = await redis(['ZSCORE', KEY, id]);
      return json({ enabled: true, views: Number(v || 0) });
    }
    const v = await redis(['ZINCRBY', KEY, 1, id]);
    return json({ enabled: true, views: Number(v) });
  } catch {
    return json({ enabled: false });
  }
}
