import { FreeHubView } from '../../views/FreeViews';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn', path: '/tools', hasAlt: false,
  title: { absolute: 'MOAS টুলস: AI ভিডিও এডিটিং স্কিল, প্লাগইন ও সফটওয়্যার | MOAS BD' },
  description: 'MOAS BD-এর টুলস: Claude দিয়ে ভিডিও এডিট করার স্কিল, সফটওয়্যার প্লাগইন আর মার্কেটিং টুল। এখন ফ্রি ডাউনলোড।',
});

export default function Page() { return <FreeHubView />; }
