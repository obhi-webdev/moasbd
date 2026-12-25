import { SITE_URL } from '../data/site';
import { services } from '../data/services';
import { locations } from '../data/content';
import { postsBn } from '../data/blog-bn';
import { postsEn } from '../data/blog-en';
import { href } from '../lib/i18n';
import { localPages } from '../data/local-pages';
import { resources } from '../data/resources';

export const dynamic = 'force-static';

// Generates /sitemap.xml with every page in both languages (and hreflang alternates).
export default function sitemap() {
  const now = new Date().toISOString();
  const pair = (path, priority, changeFrequency = 'monthly') =>
    ['bn', 'en'].map((lang) => ({
      url: SITE_URL + href(lang, path),
      lastModified: now,
      changeFrequency,
      priority: lang === 'bn' ? priority : Math.max(priority - 0.1, 0.3),
      alternates: { languages: { bn: SITE_URL + href('bn', path), en: SITE_URL + href('en', path) } },
    }));
  return [
    ...pair('/', 1, 'weekly'),
    ...pair('/services', 0.9),
    ...services.flatMap((s) => pair(`/services/${s.slug}`, 0.9)),
    ...locations.flatMap((l) => pair(`/locations/${l.slug}`, 0.8)),
    ...localPages.map((p) => ({ url: SITE_URL + href('bn', `/services/${p.service}/${p.city}`), lastModified: now, changeFrequency: 'monthly', priority: 0.8 })),
    ...pair('/pricing', 0.8),
    ...pair('/portfolio', 0.7),
    ...pair('/testimonials', 0.6),
    ...pair('/about', 0.7),
    ...pair('/contact', 0.8),
    ...pair('/blog', 0.7, 'weekly'),
    { url: SITE_URL + href('bn', '/tools'), lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    ...resources.filter((r) => r.status === 'live').map((r) => ({ url: SITE_URL + href('bn', `/tools/${r.slug}`), lastModified: now, changeFrequency: 'monthly', priority: 0.7 })),
    ...postsBn.map((p) => ({ url: SITE_URL + href('bn', `/blog/${p.slug}`), lastModified: p.date, changeFrequency: 'yearly', priority: 0.6 })),
    ...postsEn.map((p) => ({ url: SITE_URL + href('en', `/blog/${p.slug}`), lastModified: p.date, changeFrequency: 'yearly', priority: 0.5 })),
  ];
}
