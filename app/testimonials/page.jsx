import { TestimonialsView } from '../../views/Pages';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/testimonials',
  title: { absolute: 'ক্লায়েন্ট রিভিউ — ১০০% রেকমেন্ড | MOAS BD' },
  description: 'ফেসবুকে ৪২+ রিভিউ, ১০০% রেকমেন্ড। MOAS BD সম্পর্কে ক্লায়েন্টরা কী বলছেন পড়ুন।',
});

export default function Page() {
  return <><TestimonialsView lang="bn" /></>;
}
