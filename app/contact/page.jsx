import { ContactView } from '../../views/Pages';
import { buildMeta } from '../../lib/seo';

export const metadata = buildMeta({
  lang: 'bn',
  path: '/contact',
  title: { absolute: 'যোগাযোগ — MOAS BD, আর.কে মিশন রোড, ময়মনসিংহ | WhatsApp 01792-226558' },
  description: 'MOAS BD-র সাথে যোগাযোগ করুন: WhatsApp 01792-226558, ইমেইল moasbdofficial@gmail.com, অফিস ৩৮/এ আর.কে মিশন রোড, ময়মনসিংহ।',
});

export default function Page() {
  return <><ContactView lang="bn" /></>;
}
