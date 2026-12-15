import { BlogListView } from '../../../views/Pages';
import { buildMeta } from '../../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/blog',
  title: { absolute: 'Blog — Facebook Ads & Digital Marketing Tips | MOAS BD' },
  description: 'Fixes for common Facebook ads and digital marketing problems.',
});

export default function Page() {
  return <div lang="en"><BlogListView lang="en" /></div>;
}
