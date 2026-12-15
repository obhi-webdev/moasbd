import { ServicesView } from '../../../views/Pages';
import { buildMeta } from '../../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/services',
  title: { absolute: 'Digital Marketing Services in Bangladesh | MOAS BD' },
  description: 'Facebook & Instagram ads, SEO, branding, content, creative design, web development, page makeover and consultancy.',
});

export default function Page() {
  return <div lang="en"><ServicesView lang="en" /></div>;
}
