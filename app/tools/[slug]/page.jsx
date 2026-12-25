import { notFound } from 'next/navigation';
import { FreeResourceView } from '../../../views/FreeViews';
import { buildMeta } from '../../../lib/seo';
import { resources, getResource } from '../../../data/resources';

export function generateStaticParams() {
  return resources.filter((r) => r.status === 'live').map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) return {};
  return buildMeta({ lang: 'bn', path: `/tools/${slug}`, hasAlt: false, title: { absolute: r.seo || `${r.title} | MOAS BD` }, description: r.short, image: r.cover });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r || r.status !== 'live') notFound();
  return <FreeResourceView slug={slug} />;
}
