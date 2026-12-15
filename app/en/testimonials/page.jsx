import { TestimonialsView } from '../../../views/Pages';
import { buildMeta } from '../../../lib/seo';

export const metadata = buildMeta({
  lang: 'en',
  path: '/testimonials',
  title: { absolute: 'Client Reviews — 100% Recommend | MOAS BD' },
  description: '42+ Facebook reviews and 100% recommend. Read what clients say about MOAS BD.',
});

export default function Page() {
  return <div lang="en"><TestimonialsView lang="en" /></div>;
}
