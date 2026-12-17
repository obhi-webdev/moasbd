import { PricingView } from '../../views/Pages';
import { buildMeta } from '../../lib/seo';

// Shareable link: moasbd.com/price-package/ — shows the same packages as /pricing/.
// Canonical points to /pricing so Google doesn't treat it as a duplicate page.
export const metadata = buildMeta({
  lang: 'bn',
  path: '/pricing',
  title: { absolute: 'MOAS BD প্যাকেজ ও দাম | ফেসবুক মার্কেটিং প্যাকেজ' },
  description: 'MOAS BD-র সব প্যাকেজ: উদ্যোক্তা প্যাকেজ, মেসেজ ও সেলস ক্যাম্পেইন, এনগেজমেন্ট, ফলোয়ার, পেজ মেকওভার, মাসিক কন্ট্রাক্ট ও কনসালটেন্সি। ডলার রেট $১ = ৳১৬০।',
});

export default function Page() {
  return <PricingView lang="bn" />;
}
