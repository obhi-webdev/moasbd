// Public counts for /tools: visits (tools:visits:<slug>) and downloads (claims:count:<slug>).
// GET → { enabled, stats: { slug: { visits, downloads } } }   POST { slug } → counts one visit.
import { resources } from '../../../data/resources';

export const dynamic = 'force-dynamic';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse/i;

async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd), cache: 'no-store' });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).result;
}
const live = () => resources.filter((r) => r.status === 'live').map((r) => r.slug);

export async function GET() {
  if (!URL_ || !TOKEN) return Response.json({ enabled: false, stats: {} });
  try {
    const slugs = live();
    const keys = slugs.flatMap((s) => [`tools:visits:${s}`, `claims:count:${s}`]);
    const vals = keys.length ? await redis(['MGET', ...keys]) : [];
    const stats = {};
    slugs.forEach((s, i) => { stats[s] = { visits: Number(vals[i * 2]) || 0, downloads: Number(vals[i * 2 + 1]) || 0 }; });
    return Response.json({ enabled: true, stats }, { headers: { 'Cache-Control': 'no-store' } });
  } catch { return Response.json({ enabled: false, stats: {} }); }
}

export async function POST(req) {
  if (!URL_ || !TOKEN) return Response.json({ ok: false });
  try {
    if (BOT.test(req.headers.get('user-agent') || '')) return Response.json({ ok: false });
    const { slug } = await req.json();
    if (!live().includes(slug)) return Response.json({ ok: false }, { status: 404 });
    const visits = await redis(['INCR', `tools:visits:${slug}`]);
    return Response.json({ ok: true, visits });
  } catch { return Response.json({ ok: false }); }
}
