import { BlogPostView } from '../../../views/Pages';
import { postsBn, getPostBn } from '../../../data/blog-bn';
import { buildMeta } from '../../../lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return postsBn.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPostBn(slug);
  return buildMeta({ lang: 'bn', path: `/blog/${slug}`, title: { absolute: `${p.seo || p.title} | MOAS BD` }, description: p.metaDesc, hasAlt: false, type: 'article', published: p.date });
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <><BlogPostView lang="bn" slug={slug} /></>;
}
