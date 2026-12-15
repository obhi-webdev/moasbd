import { ServicesView } from '../../views/Pages';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/services',
  title: { absolute: 'ডিজিটাল মার্কেটিং সার্ভিস — ফেসবুক অ্যাড, SEO, ব্র্যান্ডিং, ওয়েবসাইট | MOAS BD' },
  description: 'ফেসবুক ও ইনস্টাগ্রাম অ্যাড, SEO, ব্র্যান্ডিং, কনটেন্ট, ক্রিয়েটিভ ডিজাইন, ওয়েব ডেভেলপমেন্ট, পেজ মেকওভার ও কনসালটেন্সি — MOAS BD-র সব সার্ভিস।',
});

export default function Page() {
  return <><ServicesView lang="bn" /></>;
}
