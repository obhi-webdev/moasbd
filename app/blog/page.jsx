import { BlogListView } from '../../views/Pages';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/blog',
  title: { absolute: 'ব্লগ — ফেসবুক অ্যাড ও ডিজিটাল মার্কেটিং টিপস বাংলায় | MOAS BD' },
  description: 'ফেসবুক অ্যাডে সেল না হওয়া, অ্যাড অ্যাকাউন্ট ডিজেবল, বাজেট, Pixel, SEO — বাংলায় সমস্যা ও সমাধান।',
});

export default function Page() {
  return <><BlogListView lang="bn" /></>;
}
