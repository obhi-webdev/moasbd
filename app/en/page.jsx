import HomeView from '../../views/HomeView';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/',
  title: { absolute: 'MOAS BD | Digital Marketing Agency in Bangladesh — Facebook Ads, Branding & SEO' },
  description: 'MOAS BD is a digital marketing agency in Mymensingh, Bangladesh: Facebook & Instagram ads, branding, web development, SEO and content. 9+ years, 3500+ clients.',
});

export default function Page() {
  return <div lang="en"><HomeView lang="en" /></div>;
}
