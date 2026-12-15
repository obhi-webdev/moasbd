import { AboutView } from '../../../views/Pages';
import { buildMeta } from '../../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/about',
  title: { absolute: 'About MOAS BD — Digital Marketing Agency in Mymensingh, Bangladesh' },
  description: 'Since 2017: a 17-person team, 3500+ clients and 200+ brands. Meet the people behind MOAS BD.',
});

export default function Page() {
  return <div lang="en"><AboutView lang="en" /></div>;
}
