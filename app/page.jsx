import HomeView from '../views/HomeView';
import { buildMeta } from '../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/',
  title: { absolute: 'MOAS BD | ময়মনসিংহ ও বাংলাদেশের সেরা ডিজিটাল মার্কেটিং এজেন্সি' },
  description: 'ফেসবুক অ্যাড, ব্র্যান্ডিং, ওয়েবসাইট, SEO ও কনটেন্ট — ময়মনসিংহ ভিত্তিক ডিজিটাল মার্কেটিং এজেন্সি MOAS BD। ৯+ বছর, ৩৫০০+ ক্লায়েন্ট, ২০০+ ব্র্যান্ড। WhatsApp: 01792-226558',
});

export default function Page() {
  return <><HomeView lang="bn" /></>;
}
