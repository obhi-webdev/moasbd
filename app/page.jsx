import HomeView from '../views/HomeView';
import { buildMeta } from '../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/',
  keywords: ['ডিজিটাল মার্কেটিং এজেন্সি', 'ডিজিটাল মার্কেটিং এজেন্সি ঢাকা', 'ফেসবুক মার্কেটিং এজেন্সি', 'ফেসবুক অ্যাড সার্ভিস', 'ফেসবুক বুস্টিং সার্ভিস', 'digital marketing agency in bangladesh', 'digital marketing agency dhaka', 'facebook ads agency bangladesh', 'best digital marketing agency in bangladesh', 'MOAS BD', 'MOASBD', 'মোয়াস বিডি', 'moasbd', 'ফেসবুক অ্যাড প্যাকেজ', 'পেজ মেকওভার'],
  title: { absolute: 'MOAS BD (মোয়াস বিডি) | ডিজিটাল মার্কেটিং ও ফেসবুক অ্যাড এজেন্সি — বাংলাদেশ' },
  description: 'MOAS BD: ফেসবুক অ্যাড ৳৩,২০০ থেকে, পেজ মেকওভার ৳৩,৫০০ থেকে, ব্র্যান্ডিং, ওয়েবসাইট ও SEO। ৯+ বছর, ৩৫০০+ ক্লায়েন্ট, ২০০+ ব্র্যান্ড — ময়মনসিংহ, ঢাকা সহ সারা বাংলাদেশে। WhatsApp 01792-226558',
});

export default function Page() {
  return <><HomeView lang="bn" /></>;
}
