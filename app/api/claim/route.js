// Free resource claim: saves the person's answers + follow screenshot in Upstash Redis, then returns the download link.
//   claims:list          → list of claim ids (newest first)
//   claim:<id>           → JSON with answers
//   claim:img:<id>       → screenshot as a data URL (compressed in the browser, ~100–300 KB)
import { getResource } from '../../../data/resources';

export const dynamic = 'force-dynamic';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd), cache: 'no-store' });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).result;
}
const clean = (v, n = 120) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);

export async function POST(req) {
  try {
    const b = await req.json();
    const res = getResource(b.slug);
    if (!res || res.status !== 'live') return Response.json({ ok: false, error: 'not found' }, { status: 404 });
    const phone = clean(b.phone, 20).replace(/[^\d+]/g, '');
    const name = clean(b.name, 60);
    const img = typeof b.screenshot === 'string' ? b.screenshot : '';
    if (!name || phone.replace(/\D/g, '').length < 10) return Response.json({ ok: false, error: 'name/phone' }, { status: 400 });
    if (b.followed !== 'yes' || !/^data:image\/(jpeg|png|webp);base64,/.test(img) || img.length > 900000) {
      return Response.json({ ok: false, error: 'screenshot' }, { status: 400 });
    }
    const answers = {};
    for (const q of res.questions || []) answers[q.id] = clean(b.answers && b.answers[q.id], 300);
    const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const rec = { id, slug: res.slug, title: res.title, name, phone, followed: 'yes', fbName: clean(b.fbName, 80), answers, at: new Date().toISOString() };
    if (URL_ && TOKEN) {
      await redis(['SET', `claim:${id}`, JSON.stringify(rec)]);
      await redis(['SET', `claim:img:${id}`, img]);
      await redis(['LPUSH', 'claims:list', id]);
      await redis(['INCR', `claims:count:${res.slug}`]);
    }
    return Response.json({ ok: true, driveUrl: res.driveUrl || '' });
  } catch {
    return Response.json({ ok: false, error: 'server' }, { status: 500 });
  }
}
