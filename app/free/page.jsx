import { FreeHubView } from '../../views/FreeViews';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn', path: '/free', hasAlt: false,
  title: { absolute: 'ফ্রি রিসোর্স: ভিডিও এডিটিং স্কিল ও টুল | MOAS BD' },
  description: 'MOAS BD-এর ফ্রি রিসোর্স: Claude দিয়ে ভিডিও এডিট করার স্কিল, সফটওয়্যার প্লাগইন আর মার্কেটিং টুল। ফলো করুন, ফর্ম পূরণ করুন, ডাউনলোড করুন।',
});

export default function Page() { return <FreeHubView />; }
