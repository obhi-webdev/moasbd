import { PortfolioView } from '../../../views/Pages';
import { buildMeta } from '../../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/portfolio',
  title: { absolute: 'Portfolio & Facebook Ads Case Results | MOAS BD' },
  description: 'Clients and real Meta ads results: messages from $0.03 each, 4,800+ conversations, website purchase campaigns.',
});

export default function Page() {
  return <div lang="en"><PortfolioView lang="en" /></div>;
}
