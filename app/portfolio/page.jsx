import { PortfolioView } from '../../views/Pages';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/portfolio',
  title: { absolute: 'পোর্টফোলিও ও ক্যাম্পেইন রেজাল্ট | MOAS BD' },
  description: 'MOAS BD-র ক্লায়েন্ট ও আসল ফেসবুক অ্যাড রেজাল্ট: প্রতি মেসেজ $০.০৩ থেকে, ৪,৮০০+ মেসেজ, ওয়েবসাইট পারচেজ ক্যাম্পেইন।',
});

export default function Page() {
  return <><PortfolioView lang="bn" /></>;
}
