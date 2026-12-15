import { PricingView } from '../../views/Pages';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/pricing',
  title: { absolute: 'ফেসবুক মার্কেটিং প্যাকেজ ও দাম | উদ্যোক্তা প্যাকেজ — MOAS BD' },
  description: 'উদ্যোক্তা প্যাকেজ, মেসেজ ও সেলস ক্যাম্পেইন, এনগেজমেন্ট, ফলোয়ার, পেজ মেকওভার ও কনসালটেন্সি প্যাকেজ। ডলার রেট $১ = ৳১৬০।',
});

export default function Page() {
  return <><PricingView lang="bn" /></>;
}
