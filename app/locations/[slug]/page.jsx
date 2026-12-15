import { LocationView } from '../../../views/Pages';
import { locations, getLocation } from '../../../data/content';
import { buildMeta } from '../../../lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const d = getLocation(slug)['bn'];
  return buildMeta({ lang: 'bn', path: `/locations/${slug}`, title: { absolute: d.metaTitle }, description: d.metaDesc, keywords: d.keywords });
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <><LocationView lang="bn" slug={slug} /></>;
}
