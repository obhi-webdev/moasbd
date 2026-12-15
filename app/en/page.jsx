import HomeView from '../../views/HomeView';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/',
  keywords: ['digital marketing agency in bangladesh', 'digital marketing agency dhaka', 'facebook ads agency bangladesh', 'meta ads agency', 'social media marketing agency bangladesh', 'seo agency bangladesh', 'MOAS BD'],
  title: { absolute: 'MOAS BD | Digital Marketing Agency in Bangladesh — Facebook Ads, Branding & SEO' },
  description: 'MOAS BD is a digital marketing agency in Dhaka & all of Bangladesh: Facebook & Instagram ads, branding, web development, SEO and content. 9+ years, 3500+ clients.',
});

export default function Page() {
  return <div lang="en"><HomeView lang="en" /></div>;
}
