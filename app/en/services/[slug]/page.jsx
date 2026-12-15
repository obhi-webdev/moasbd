import { ServiceView } from '../../../../views/Pages';
import { services, getService } from '../../../../data/services';
import { buildMeta } from '../../../../lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const d = getService(slug)['en'];
  return buildMeta({ lang: 'en', path: `/services/${slug}`, title: { absolute: d.metaTitle }, description: d.metaDesc, keywords: d.keywords });
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <div lang="en"><ServiceView lang="en" slug={slug} /></div>;
}
