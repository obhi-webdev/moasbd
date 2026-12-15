import { PricingView } from '../../../views/Pages';
import { buildMeta } from '../../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/pricing',
  title: { absolute: 'Facebook Marketing Packages & Pricing | MOAS BD' },
  description: 'Entrepreneur package, message and sales campaigns, engagement, followers, page makeover and consultancy packages.',
});

export default function Page() {
  return <div lang="en"><PricingView lang="en" /></div>;
}
