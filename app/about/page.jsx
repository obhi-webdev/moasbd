import { AboutView } from '../../views/Pages';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/about',
  title: { absolute: 'আমাদের সম্পর্কে — MOAS BD ডিজিটাল মার্কেটিং এজেন্সি, ময়মনসিংহ' },
  description: '২০১৭ থেকে ময়মনসিংহে MOAS BD: ১৭ জনের টিম, ৩৫০০+ ক্লায়েন্ট, ২০০+ ব্র্যান্ড। আমাদের গল্প, লিডারশিপ টিম ও মূল্যবোধ জানুন।',
});

export default function Page() {
  return <><AboutView lang="bn" /></>;
}
