import HomeView from '../views/HomeView';
import { buildMeta } from '../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/',
  keywords: ['ডিজিটাল মার্কেটিং এজেন্সি', 'ডিজিটাল মার্কেটিং এজেন্সি ঢাকা', 'ফেসবুক মার্কেটিং এজেন্সি', 'ফেসবুক অ্যাড সার্ভিস', 'ফেসবুক বুস্টিং সার্ভিস', 'digital marketing agency in bangladesh', 'digital marketing agency dhaka', 'facebook ads agency bangladesh', 'best digital marketing agency in bangladesh', 'MOAS BD', 'MOASBD', 'মোয়াস বিডি', 'moasbd', 'ফেসবুক অ্যাড প্যাকেজ', 'পেজ মেকওভার'],
  title: { absolute: 'MOAS BD | ডিজিটাল মার্কেটিং এজেন্সি বাংলাদেশ' },
  description: 'MOAS BD বাংলাদেশের ডিজিটাল মার্কেটিং এজেন্সি: ফেসবুক অ্যাড ৳৩,২০০ থেকে, পেজ মেকওভার, ওয়েবসাইট ও SEO। ৯+ বছর, ৩৫০০+ ক্লায়েন্ট।',
});

export default function Page() {
  return <><HomeView lang="bn" /></>;
}
