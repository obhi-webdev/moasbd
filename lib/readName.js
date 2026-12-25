// Reads the Facebook name from a follow screenshot, in the visitor's browser.
// Tesseract.js (OCR, English + Bangla) is loaded from jsDelivr only after an upload,
// so it adds nothing to page load. Returns '' when no clear name is found.

const SKIP = /(follow|following|followers|friends|message|messenger|like|comment|share|posts?|photos?|reels?|videos?|about|home|search|menu|mentions|see all|profile|edit|story|stories|notifications?|marketplace|watch|groups?|live|moas|utsho|adcore|ফলো|মেসেজ|বন্ধু|লাইক|শেয়ার|কমেন্ট|পোস্ট|ছবি|ভিডিও|সম্পর্কে|অনুসরণ)/i;
const NOISE = /[@#:/\\|=+<>{}[\]_~$%^*©®•·…]|https?|www\.|\.com|\d{2,}/i;

let loader;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.async = true;
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => { loader = null; reject(new Error('ocr load')); };
      document.head.appendChild(s);
    });
  }
  return loader;
}

function clean(t) {
  return t.replace(/[^\p{L}\p{M}\s.'-]/gu, ' ').replace(/\s+/g, ' ').trim();
}

export function pickName(lines, imgH) {
  let best = null;
  for (const l of lines || []) {
    const raw = (l.text || '').trim();
    if (!raw || NOISE.test(raw) || SKIP.test(raw)) continue;
    const t = clean(raw);
    const words = t.split(' ').filter(Boolean);
    if (t.length < 3 || t.length > 32 || words.length > 4) continue;
    if (words.some((w) => w.length === 1 && !/^[A-Z]\.?$/.test(w))) continue;
    if ((l.confidence || 0) < 55) continue;
    const h = l.bbox ? l.bbox.y1 - l.bbox.y0 : 10;
    const top = l.bbox && imgH ? 1 - Math.min(1, l.bbox.y0 / imgH) * 0.35 : 1;
    const score = h * top * (l.confidence / 100);
    if (!best || score > best.score) best = { t, score };
  }
  if (!best) return '';
  return best.t.replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

export async function readNameFromImage(dataUrl) {
  const T = await loadTesseract();
  const worker = await T.createWorker(['eng', 'ben']);
  try {
    const { data } = await worker.recognize(dataUrl);
    const img = await new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = dataUrl; });
    const lines = data.lines || (data.blocks || []).flatMap((b) => (b.paragraphs || []).flatMap((p) => p.lines || []));
    return pickName(lines, img ? img.height : 0);
  } finally {
    worker.terminate();
  }
}
