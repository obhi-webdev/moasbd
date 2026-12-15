import HomeView from '../views/HomeView';
import { buildMeta } from '../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/',
  keywords: ['ডিজিটাল মার্কেটিং এজেন্সি', 'ডিজিটাল মার্কেটিং এজেন্সি ঢাকা', 'ফেসবুক মার্কেটিং এজেন্সি', 'ফেসবুক অ্যাড সার্ভিস', 'ফেসবুক বুস্টিং সার্ভিস', 'digital marketing agency in bangladesh', 'digital marketing agency dhaka', 'facebook ads agency bangladesh', 'best digital marketing agency in bangladesh', 'MOAS BD'],
  title: { absolute: 'MOAS BD | ঢাকা ও বাংলাদেশের সেরা ডিজিটাল মার্কেটিং এজেন্সি — ফেসবুক অ্যাড এক্সপার্ট' },
  description: 'ফেসবুক অ্যাড, ব্র্যান্ডিং, ওয়েবসাইট, SEO ও কনটেন্ট — বাংলাদেশের ডিজিটাল মার্কেটিং এজেন্সি MOAS BD, ঢাকা সহ সারা দেশে। ৯+ বছর, ৩৫০০+ ক্লায়েন্ট, ২০০+ ব্র্যান্ড। WhatsApp: 01792-226558',
});

export default function Page() {
  return <><HomeView lang="bn" /></>;
}
