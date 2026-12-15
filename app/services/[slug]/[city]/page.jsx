import { LocalServiceView } from '../../../../views/Pages';
import { localPages, getLocalPage } from '../../../../data/local-pages';
import { buildMeta } from '../../../../lib/seo';

// Bangla-only service × city pages, e.g. /services/facebook-ads/mymensingh/
export const dynamicParams = false;
export function generateStaticParams() {
  return localPages.map((p) => ({ slug: p.service, city: p.city }));
}

export async function generateMetadata({ params }) {
  const { slug, city } = await params;
  const p = getLocalPage(slug, city);
  return buildMeta({ lang: 'bn', path: `/services/${slug}/${city}`, title: { absolute: p.metaTitle }, description: p.metaDesc, keywords: p.keywords, hasAlt: false });
}

export default async function Page({ params }) {
  const { slug, city } = await params;
  return <LocalServiceView service={slug} city={city} />;
}
