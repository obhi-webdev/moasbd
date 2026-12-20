import { BlogPostView } from '../../../../views/Pages';
import { postsEn, getPostEn } from '../../../../data/blog-en';
import { buildMeta } from '../../../../lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return postsEn.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPostEn(slug);
  return buildMeta({ lang: 'en', path: `/blog/${slug}`, title: { absolute: `${p.seo || p.title} | MOAS BD` }, description: p.metaDesc, hasAlt: false, type: 'article', published: p.date });
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <div lang="en"><BlogPostView lang="en" slug={slug} /></div>;
}
