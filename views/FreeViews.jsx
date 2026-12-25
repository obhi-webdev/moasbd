import { resources, getResource, FOLLOW_URL } from '../data/resources';
import { href } from '../lib/i18n';
import { breadcrumbSchema } from '../lib/seo';
import { SITE_URL } from '../data/site';
import Shell, { JsonLd } from '../components/Shell';
import { Crumbs, Faq, SecHead } from '../components/ui';
import { Icon } from '../components/Icons';
import ClaimForm from '../components/ClaimForm';
import ClaimAdmin from '../components/ClaimAdmin';
import StickyClaim from '../components/StickyClaim';
import ToolStats from '../components/ToolStats';

const crumbLd = (items) => breadcrumbSchema(items.map((c) => ({ name: c.name, url: SITE_URL + href('bn', c.path) })));
const bn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

const freeFaqs = [
  { q: 'এগুলো কি সত্যিই ফ্রি?', a: 'হ্যাঁ। শুধু ফেসবুকে ফলো করে স্ক্রিনশট আর কয়েকটা তথ্য দিলেই ফাইল পাবেন, কোনো টাকা লাগবে না।' },
  { q: 'স্ক্রিনশট কেন লাগবে?', a: 'আমরা নিয়মিত এমন ফ্রি স্কিল আর টুল শেয়ার করি। যারা ফলো করেন, তারা নতুনগুলো সবার আগে পান। স্ক্রিনশট দিয়ে শুধু নিশ্চিত হই যে আপনি ফলো করেছেন।' },
  { q: 'আমার তথ্য কি কাউকে দেওয়া হবে?', a: 'না। নাম আর নম্বর শুধু MOAS BD টিম দেখে, প্রয়োজনে আপনাকে সাহায্য করতে।' },
  { q: 'ফাইল ব্যবহার করতে সমস্যা হলে?', a: 'ডাউনলোডের পর WhatsApp-এ জানালে টিম সাহায্য করবে।' },
];

export function FreeHubView() {
  const crumbs = [{ name: 'টুলস', path: '/tools' }];
  return (
    <Shell lang="bn" path="/tools" hasAlt={false}>
      <JsonLd data={crumbLd(crumbs)} />
      <section className="free-hero">
        <div className="container">
          <Crumbs lang="bn" items={crumbs} />
          <span className="fh-kicker"><Icon name="sparkle" size={15} />MOAS টুলস</span>
          <h1>আমাদের নিজের ব্যবহার করা<br /><span className="fh-grad">স্কিল, প্লাগইন ও টুল</span></h1>
          <p>AI দিয়ে ভিডিও এডিটিং স্কিল, সফটওয়্যার প্লাগইন আর মার্কেটিং টুল এক জায়গায়। এখন সবগুলো ফ্রি।</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="container">
          <div className="fr-grid">
            {resources.map((r) => (
              r.status === 'live' ? (
                <article className="fr-card reveal" key={r.slug}>
                  <div className="fr-cover"><img src={r.cover} alt={r.title} loading="lazy" width="720" height="1280" />{r.badge && <span className="fr-badge">{r.badge}</span>}</div>
                  <div className="fr-body">
                    <span className="fr-kind">{r.kind}</span>
                    <p className="fr-title"><a className="stretch" href={href('bn', `/tools/${r.slug}`)}>{r.title}</a></p>
                    <ToolStats slug={r.slug} tone="sm" />
                    <p>{r.short}</p>
                    <span className="fr-go" aria-hidden="true"><span className="fr-free">ফ্রি</span> ডাউনলোড করুন <Icon name="arrow" size={14} /></span>
                  </div>
                </article>
              ) : (
                <article className="fr-card soon reveal" key={r.slug}>
                  <div className="fr-cover fr-soon"><Icon name="code" size={40} /><span className="fr-badge">শিগগিরই</span></div>
                  <div className="fr-body"><span className="fr-kind">{r.kind}</span><p className="fr-title">{r.title}</p><p>{r.short}</p></div>
                </article>
              )
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function FreeResourceView({ slug }) {
  const r = getResource(slug);
  const crumbs = [{ name: 'টুলস', path: '/tools' }, { name: r.title, path: `/tools/${slug}` }];
  const steps = [
    { t: 'ফেসবুকে ফলো করুন', d: 'Utsho De (MOAS BD)-এর প্রোফাইল ফলো করুন।' },
    { t: 'স্ক্রিনশট দিন', d: 'ফলো করার স্ক্রিনশট আপলোড করুন।' },
    { t: 'ফাইল নিন', d: 'নাম আর নম্বর দিলেই ডাউনলোড লিংক।' },
  ];
  return (
    <Shell lang="bn" path={`/tools/${slug}`} hasAlt={false}>
      <JsonLd data={crumbLd(crumbs)} />
      <section className="free-hero res">
        <div className="container rh-grid">
          <div className="rh-text">
            <Crumbs lang="bn" items={crumbs} />
            <span className="fh-kicker"><Icon name="sparkle" size={15} />ফ্রি {r.kind}</span>
            <ToolStats slug={r.slug} count />
            <h1>{r.title}</h1>
            <p className="rh-lead">{r.desc}</p>
            <ul className="rh-inc">{r.includes.map((x) => <li key={x}><Icon name="check" size={15} stroke={2.6} />{x}</li>)}</ul>
            <a className="btn btn-brand rh-cta" href="#claim">ফ্রি ফাইল নিন ↓</a>
          </div>
          <div className="rh-media">
            <div className="rh-phone">
              <video src={r.video} poster={r.cover} autoPlay muted loop playsInline controls preload="metadata" aria-label={`${r.title} — Before/After ভিডিও`} />
            </div>
          </div>
        </div>
      </section>
      <section className="section claim-sec">
        <div className="container claim-wrap">
          <div className="claim-side">
            <SecHead eyebrow="কীভাবে পাবেন" title="৩ ধাপে ফ্রি ফাইল" />
            <ol className="claim-how">{steps.map((s, i) => <li key={s.t}><i>{bn(i + 1)}</i><div><span className="b">{s.t}</span><p>{s.d}</p></div></li>)}</ol>
          </div>
          <ClaimForm slug={r.slug} title={r.title} followUrl={FOLLOW_URL} questions={r.questions} />
        </div>
      </section>
      <StickyClaim />
      <section className="section section-soft">
        <div className="container" style={{ maxWidth: 860 }}>
          <SecHead title="সাধারণ প্রশ্ন" />
          <Faq items={freeFaqs} />
        </div>
      </section>
    </Shell>
  );
}

export function FreeAdminView() {
  return (
    <Shell lang="bn" path="/tools/admin" hasAlt={false}>
      <section className="section" style={{ paddingTop: 120 }}>
        <div className="container"><ClaimAdmin /></div>
      </section>
    </Shell>
  );
}
