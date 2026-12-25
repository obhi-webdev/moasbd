// Admin for free-resource claims. Password is chosen on first visit to /tools/admin and stored only as a SHA-256 hash in Redis.
export const dynamic = 'force-dynamic';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PW_KEY = 'claims:admin:pwhash';

async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd), cache: 'no-store' });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).result;
}
async function sha(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`moasbd-claims:${s}`));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

export async function POST(req) {
  if (!URL_ || !TOKEN) return Response.json({ ok: false, error: 'Database not connected' }, { status: 503 });
  try {
    const { action, password, id, page = 0 } = await req.json();
    const pw = String(password || '');
    const stored = await redis(['GET', PW_KEY]);
    if (action === 'status') return Response.json({ ok: true, setup: !stored });
    if (action === 'setup') {
      if (stored) return Response.json({ ok: false, error: 'Password already set' }, { status: 403 });
      if (pw.length < 8) return Response.json({ ok: false, error: 'Use at least 8 characters' }, { status: 400 });
      await redis(['SET', PW_KEY, await sha(pw)]);
      return Response.json({ ok: true });
    }
    if (!stored || (await sha(pw)) !== stored) return Response.json({ ok: false, error: 'Wrong password' }, { status: 401 });
    if (action === 'image') {
      const img = await redis(['GET', `claim:img:${String(id).replace(/[^a-z0-9]/g, '')}`]);
      return Response.json({ ok: true, img });
    }
    // list
    const per = 50;
    const total = await redis(['LLEN', 'claims:list']);
    const ids = await redis(['LRANGE', 'claims:list', page * per, page * per + per - 1]);
    const rows = ids.length ? await redis(['MGET', ...ids.map((x) => `claim:${x}`)]) : [];
    return Response.json({ ok: true, total, items: rows.filter(Boolean).map((r) => JSON.parse(r)) });
  } catch {
    return Response.json({ ok: false, error: 'server' }, { status: 500 });
  }
}
