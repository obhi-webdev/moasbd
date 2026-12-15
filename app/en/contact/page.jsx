import { ContactView } from '../../../views/Pages';
import { buildMeta } from '../../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/contact',
  title: { absolute: 'Contact MOAS BD — Digital Marketing Agency, Bangladesh | WhatsApp +880 1792-226558' },
  description: 'Reach MOAS BD on WhatsApp +880 1792-226558, email moasbdofficial@gmail.com, or visit 38/A R.K Mission Road, Mymensingh.',
});

export default function Page() {
  return <div lang="en"><ContactView lang="en" /></div>;
}
