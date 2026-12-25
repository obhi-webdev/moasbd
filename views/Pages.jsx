import { site, waLink, stats, brands } from '../data/site';
import { services } from '../data/services';
import { testimonials, team, members, work, results, clientName, packages, process, locations, gallery, journey, aboutFaqs } from '../data/content';
import { postsBn } from '../data/blog-bn';
import { postsEn } from '../data/blog-en';
import { href, ui } from '../lib/i18n';
import { breadcrumbSchema, faqSchema, serviceSchema, articleSchema } from '../lib/seo';
import Shell, { JsonLd } from '../components/Shell';
import { Crumbs, PageHero, SecHead, ServiceCard, ReviewCard, PostCard, Faq, CtaBand, FaqCta, num, ResultCard, TeamSection, Stats, LogoWall } from '../components/ui';
import PriceSections, { PriceNav, allGroups } from '../components/PriceSections';
import { RateGroup, RateNav, CallBanner } from '../components/RateCards';
import LeadBox from '../components/LeadBox';
import PostCover from '../components/PostCover';
import { ViewCounter, BlogGrid } from '../components/BlogViews';
import { clientLogos } from '../data/clients';
import { series, seriesOf } from '../data/series';
import PriceChart from '../components/PriceChart';
import { DOLLAR_RATE, priceGroups } from '../data/pricing';
import { Icon, WhatsAppIcon } from '../components/Icons';
import ContactForm from '../components/ContactForm';
import { cities, localPages, getLocalPage, localPagesFor } from '../data/local-pages';

const L = (lang, bn, en) => (lang === 'en' ? en : bn);
const posts = (lang) => (lang === 'en' ? postsEn : postsBn);
const crumbLd = (lang, items) =>
  breadcrumbSchema([{ name: ui[lang].breadcrumbHome, url: href(lang, '/') }, ...items.map((i) => ({ name: i.name, url: href(lang, i.path) }))]);

/* =========================== SERVICES (index) =========================== */
export function ServicesView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.services, path: '/services' }];
  return (
    <Shell lang={lang} path="/services">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, 'সার্ভিসসমূহ', 'Services')}
        title={L(lang, 'ডিজিটাল মার্কেটিং সার্ভিস — অ্যাড, ব্র্যান্ডিং, ওয়েবসাইট ও SEO', 'Digital marketing services — ads, branding, websites and SEO')}
        lead={L(lang, 'নতুন পেজ চালু করা, সেল বাড়ানো, ব্র্যান্ড দাঁড় করানো কিংবা গুগলে র‍্যাংক — ব্যবসার যে ধাপেই থাকুন, প্রতিটি কাজের জন্য আমাদের আলাদা বিশেষজ্ঞ আছেন।', 'Wherever your business is — a new page, scaling sales, building a brand or ranking on Google — we have a specialist team for it.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container"><div className="svc-grid">{services.map((s) => <ServiceCard key={s.slug} s={s} lang={lang} />)}</div></div>
      </section>
      <section className="section rate-intro">
        <div className="container">
          <SecHead eyebrow={L(lang, 'ওয়েবসাইট · সফটওয়্যার · ভিডিও', 'Websites · Software · Video')} title={L(lang, 'বানানোর কাজের প্যাকেজ ও দাম', 'Build packages & prices')} lead={L(lang, 'ওয়েবসাইট ৳২০,০০০ থেকে, সফটওয়্যার ৳৩০,০০০ থেকে, ভিডিও কনটেন্ট ৳৫,০০০ থেকে। যেকোনো প্যাকেজে ক্লিক করে WhatsApp-এ কোটেশন নিন।', 'Websites from ৳20,000, software from ৳30,000, video content from ৳5,000. Tap any package to get a quote on WhatsApp.')} />
          <RateNav lang={lang} />
        </div>
      </section>
      <RateGroup id="website" lang={lang} />
      <RateGroup id="software" lang={lang} />
      <RateGroup id="video" lang={lang} />
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={ui[lang].process} title={L(lang, 'চার ধাপে কাজ শুরু', 'Get started in four steps')} />
          <div className="steps">{process[lang].map((s) => <div className="step" key={s.t}><h3>{s.t}</h3><p>{s.d}</p></div>)}</div>
        </div>
      </section>
      <CallBanner lang={lang} />
    </Shell>
  );
}

/* =========================== SERVICE (detail) =========================== */
export function ServiceView({ lang, slug }) {
  const s = services.find((x) => x.slug === slug);
  const d = s[lang];
  const path = `/services/${slug}`;
  const crumbs = [{ name: ui[lang].nav.services, path: '/services' }, { name: d.name, path }];
  const related = services.filter((x) => x.slug !== slug).slice(0, 4);
  const relPosts = posts(lang).filter((p) => p.service === slug).slice(0, 3);
  const waText = L(lang, `আসসালামু আলাইকুম, আমি "${d.name}" সার্ভিস সম্পর্কে জানতে চাই।`, `Hi MOAS BD, I'd like to know about your ${d.name} service.`);
  return (
    <Shell lang={lang} path={path}>
      <JsonLd data={crumbLd(lang, crumbs)} />
      <JsonLd data={serviceSchema({ name: d.name, description: d.metaDesc, url: href(lang, path) })} />
      <JsonLd data={faqSchema(d.faqs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={d.name} title={d.h1} lead={d.short}>
        <div className="hero-ctas" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a className="btn btn-primary" href={waLink(waText)} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {ui[lang].cta}</a>
          <a className="btn btn-ghost" href={href(lang, '/pricing')}>{ui[lang].nav.pricing} <Icon name="arrow" size={16} /></a>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container two-col">
          <div style={{ display: 'grid', gap: 56 }}>
            <div className="prose-intro">{d.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
            <div>
              <h2 className="h-section" style={{ fontSize: 'clamp(24px,3vw,34px)', marginBottom: 24 }}>{L(lang, `${d.name} — যা যা করি`, `What our ${d.name} service includes`)}</h2>
              <div className="benefit-grid">
                {d.benefits.map((b) => <div className="benefit" key={b.t}><span className="ic"><Icon name="check" size={18} stroke={2.4} /></span><h3>{b.t}</h3><p>{b.d}</p></div>)}
              </div>
            </div>
            <div>
              <h2 className="h-section" style={{ fontSize: 'clamp(24px,3vw,34px)', marginBottom: 24 }}>{ui[lang].deliverables}</h2>
              <ul className="deliv">{d.deliverables.map((x) => <li key={x}><Icon name="check" size={18} stroke={2.4} />{x}</li>)}</ul>
            </div>
            <div>
              <h2 className="h-section" style={{ fontSize: 'clamp(24px,3vw,34px)', marginBottom: 24 }}>{ui[lang].process}</h2>
              <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>{process[lang].map((p) => <div className="step" key={p.t}><h3>{p.t}</h3><p>{p.d}</p></div>)}</div>
            </div>
          </div>
          <aside className="aside-card">
            <img src="/logo/moas-bd-bn-white.webp" alt="MOAS BD" width="150" height="35" style={{ height: 32, width: 'auto' }} />
            <h3 style={{ fontSize: 22 }}>{L(lang, 'ফ্রি পরামর্শ নিন', 'Get a free consultation')}</h3>
            <p>{L(lang, 'আপনার পেজ আর লক্ষ্য জানালে আমরা সঠিক প্ল্যান ও খরচ জানাবো।', 'Tell us about your page and goals — we will suggest a plan and price.')}</p>
            <a className="btn btn-brand" href={waLink(waText)} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {site.phoneOfficeDisplay}</a>
            <a className="btn" style={{ background: 'rgba(255,255,255,.08)', color: '#fff' }} href={`tel:${site.phoneOffice}`}><Icon name="phone" size={18} /> {L(lang, 'কল করুন', 'Call us')}</a>
            <p style={{ fontSize: 13 }}>{site.hours[lang]}</p>
          </aside>
        </div>
      </section>

      {lang === 'bn' && localPagesFor({ service: slug }).length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <SecHead eyebrow="এলাকা অনুযায়ী" title={`${d.name} — আপনার এলাকায়`} />
            <LocalLinks pages={localPagesFor({ service: slug })} label="city" />
          </div>
        </section>
      )}
      {slug === 'web-development' && <RateGroup id="website" lang={lang} compact />}
      {slug === 'web-development' && <RateGroup id="software" lang={lang} compact />}
      {slug === 'content-creation' && <RateGroup id="video" lang={lang} compact />}
      <FaqCta lang={lang} items={d.faqs} title={L(lang, `${d.name} নিয়ে সাধারণ প্রশ্ন`, `${d.name} — FAQs`)} />

      {relPosts.length > 0 && (
        <section className="section">
          <div className="container">
            <SecHead eyebrow={ui[lang].nav.blog} title={L(lang, 'এই বিষয়ে পড়ুন', 'Read more on this')} />
            <div className="post-grid">{relPosts.map((p) => <PostCard key={p.slug} p={p} lang={lang} />)}</div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: relPosts.length ? 0 : undefined }}>
        <div className="container">
          <SecHead eyebrow={ui[lang].nav.services} title={L(lang, 'আরও সার্ভিস', 'More services')} />
          <div className="svc-grid">{related.map((x) => <ServiceCard key={x.slug} s={x} lang={lang} />)}</div>
        </div>
      </section>
      
    </Shell>
  );
}

/* =========================== ABOUT =========================== */
export function AboutView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.about, path: '/about' }];
  const story = L(lang,
    [
      'MOAS BD-র শুরু ২০১৭ সালে, একটি ছোট রুম আর একটা বড় স্বপ্ন নিয়ে: বাংলাদেশের ছোট ও মাঝারি ব্যবসাগুলো যেন ঢাকার বড় ব্র্যান্ডের মতোই প্রফেশনাল মার্কেটিং পায়।',
      'আজ আমাদের আছে নিজস্ব অফিস, ১৭ জনের ফুল-টাইম টিম আর ৩৫০০+ ক্লায়েন্টের সাথে কাজের অভিজ্ঞতা। আমরা ২০০+ ব্র্যান্ড গড়ে তুলতে সাহায্য করেছি এবং প্রতি মাসে ২০০–৩০০টি ফেসবুক অ্যাড চালাই।',
      'আমাদের কাজের নিয়ম একটাই: আগে ব্যবসাটা বুঝি, তারপর বিজ্ঞাপন। তাই প্রতিটি প্রজেক্ট শুরু হয় আপনার প্রোডাক্ট, কাস্টমার আর প্রতিযোগীদের নিয়ে আলোচনা দিয়ে — তারপর প্ল্যান, তারপর ক্যাম্পেইন। আর প্রতিটা ফলাফল আমরা স্ক্রিনশটসহ দেখাই।',
    ],
    [
      'MOAS BD started in 2017 with one small room and a big idea: small and mid-sized Bangladeshi businesses deserve the same professional marketing as big Dhaka brands.',
      'Today we have our own office on R.K Mission Road, a 17-person full-time team and 3500+ clients. We have helped build 200+ brands and run 200–300 Facebook ads every month.',
      'Our belief is simple: understand the business first, then do the work. Every engagement starts with your product, customers and competitors — then the plan.',
    ]);
  const values = L(lang,
    [{ t: 'ব্যবসা আগে, বিজ্ঞাপন পরে', d: 'অ্যাড চালানোর আগে অফার, পেজ আর কাস্টমার ঠিক করি।' }, { t: 'প্রমাণসহ স্বচ্ছতা', d: 'খরচ, ডলার রেট আর রেজাল্ট — সব Ads Manager-এর স্ক্রিনশটসহ।' }, { t: 'দীর্ঘমেয়াদি পার্টনারশিপ', d: 'একটা ক্যাম্পেইন নয়, আপনার ব্যবসার সাথে একসাথে বড় হওয়া।' }, { t: 'শেখা ও শেখানো', d: 'MOAS Academy-তে নতুন মার্কেটার তৈরি করি, টিমকে নিয়মিত আপডেট রাখি।' }],
    [{ t: 'Business first', d: 'Fix the offer, page and customer before ads.' }, { t: 'Transparency', d: 'Costs, dollar rate and results — all clear.' }, { t: 'Long-term partnership', d: 'Not one campaign — growing with your business.' }, { t: 'Learn & teach', d: 'We train new marketers at MOAS Academy.' }]);
  return (
    <Shell lang={lang} path="/about">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, '২০১৭ থেকে', 'Since 2017')}
        title={L(lang, 'ঢাকা থেকে সারা বাংলাদেশে — MOAS BD-র গল্প', 'Serving Dhaka and all of Bangladesh — the MOAS BD story')}
        lead={L(lang, '৯ বছর, ৩৫০০+ ক্লায়েন্ট, ২০০+ ব্র্যান্ড। আমরা বিজ্ঞাপন চালানোর আগে ব্যবসাটা বুঝি — এটাই আমাদের পার্থক্য।', '9 years, 3500+ clients, 200+ brands. A digital marketing and branding agency that understands business.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container split">
          <div className="prose-intro">{story.map((p, i) => <p key={i}>{p}</p>)}</div>
          <div className="photo-stack">
            <img className="tall" src="/office/signboard.webp" alt={L(lang, 'MOAS BD অফিসের সাইনবোর্ড, ময়মনসিংহ', 'MOAS BD office signboard, Mymensingh')} width="600" height="800" loading="lazy" />
            <img className="short" src="/office/at-work.webp" alt={L(lang, 'কাজে ব্যস্ত MOAS BD টিম', 'MOAS BD team at work')} width="400" height="400" loading="lazy" />
            <div className="badge-card"><span className="b">{L(lang, '৯+', '9+')}</span><span>{L(lang, 'বছরের অভিজ্ঞতা', 'years of experience')}</span></div>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container"><Stats items={stats} lang={lang} /></div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={L(lang, 'লিডারশিপ টিম', 'Leadership')} title={L(lang, 'MOAS BD-র নেতৃত্বে', 'Leading MOAS BD')} />
          <TeamSection team={team} members={members} lang={lang} />
          <img src="/office/team-moment.webp" alt={L(lang, 'MOAS BD টিম অফিসে', 'The MOAS BD team at the office')} width="1400" height="1050" loading="lazy" style={{ marginTop: 16, borderRadius: 28, width: '100%', aspectRatio: '21/9', objectFit: 'cover' }} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SecHead eyebrow={L(lang, 'আমাদের পথচলা', 'Our journey')} title={L(lang, '২০১৭ থেকে আজ পর্যন্ত — ৯ বছরের পথচলা', 'From 2017 to today — nine years')} lead={L(lang, 'এক রুমের এজেন্সি থেকে ১৭ জনের টিম আর পাঁচ ব্র্যান্ডের গ্রুপ।', 'From a one-room agency to a 17-person team and a five-brand group.')} />
          <ol className="journey" data-stagger>
            {journey[lang].map((j) => (
              <li key={j.t} className="reveal"><span className="jy">{j.y}</span><h3>{j.t}</h3><p>{j.d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={L(lang, 'আমাদের মূল্যবোধ', 'Our values')} title={L(lang, 'যে মূল্যবোধে আমরা কাজ করি', 'What we stand for')} />
          <div className="benefit-grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>
            {values.map((v) => <div className="benefit" key={v.t}><span className="ic"><Icon name="star" size={18} /></span><h3>{v.t}</h3><p>{v.d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SecHead eyebrow="MOAS Group" title={L(lang, 'একটি এজেন্সি, পাঁচটি ব্র্যান্ড', 'One agency, five brands')} />
          <div className="brands">
            {brands.map((b) => (
              <div className="brand" key={b.name}>
                <div className="bimg">{b.img ? <img src={b.img} alt={`${b.name} logo`} loading="lazy" /> : <span className="btxt">{b.name}</span>}</div>
                <span className="b">{b.name}</span><span>{b.desc[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <JsonLd data={faqSchema(aboutFaqs[lang])} />
      <FaqCta lang={lang} items={aboutFaqs[lang]} title={L(lang, 'MOAS BD সম্পর্কে প্রশ্ন', 'About MOAS BD — FAQs')} />
    </Shell>
  );
}

/* =========================== PRICING =========================== */
export function PricingView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.pricing, path: '/pricing' }];
  const faqs = L(lang,
    [
      { q: 'কোন প্যাকেজ আমার জন্য ঠিক?', a: 'নতুন বা ছোট ব্যবসার জন্য উদ্যোক্তা প্যাকেজ, ইনবক্সে বিক্রি করলে মেসেজ ক্যাম্পেইন, ওয়েবসাইট থাকলে সেলস ক্যাম্পেইন। পেজ নতুন বা অগোছালো হলে আগে পেজ মেকওভার। নিশ্চিত না হলে WhatsApp-এ পেজের লিংক পাঠান।' },
      { q: 'ফেসবুক অ্যাডের দামে কি অ্যাড বাজেট ধরা আছে?', a: 'হ্যাঁ। ক্যাম্পেইন প্যাকেজের দাম = ডলার বাজেট × ১৬০ টাকা। এর মধ্যেই অ্যাড বাজেট, ভ্যাট-ট্যাক্স আর ক্যাম্পেইন ম্যানেজমেন্ট ধরা আছে।' },
      { q: 'ডলার রেট ১৬০ টাকা কেন?', a: 'Meta বিল ডলারে কাটে। বাংলাদেশি কার্ডে পেমেন্টে ভ্যাট, ট্যাক্স আর ব্যাংক চার্জ যোগ হয়। সেগুলো আর ক্যাম্পেইন সেটআপ-মনিটরিং মিলিয়ে $১ = ৳১৬০ রেট ধরা হয়।' },
      { q: 'সবচেয়ে কম কত টাকায় ফেসবুক অ্যাড চালানো যায়?', a: 'মেসেজ বা সেলস ক্যাম্পেইন $২০ (৳৩,২০০) থেকে শুরু, ৫ দিনের জন্য। পেজ মেকওভার ৳৩,৫০০ থেকে, কনসালটেন্সি ৳৩,০০০ থেকে।' },
      { q: 'রেজাল্টের গ্যারান্টি দেন?', a: 'রিচ আর মেসেজের সংখ্যা আনুমানিক, কারণ প্রোডাক্ট, অফার আর কনটেন্টের ওপর রেজাল্ট নির্ভর করে। শুধু উদ্যোক্তা Pro প্যাকেজে লিখিতভাবে ঠিক করা সেলস টার্গেটের গ্যারান্টি থাকে।' },
      { q: 'পেমেন্ট কিভাবে করবো?', a: 'বিকাশ, নগদ বা ব্যাংক ট্রান্সফারে অগ্রিম পেমেন্ট। পেমেন্টের পর সাধারণত একই দিনে ক্যাম্পেইন সেটআপ শুরু হয়।' },
      { q: 'মাঝপথে প্যাকেজ বদলানো যায়?', a: 'হ্যাঁ, পরের ক্যাম্পেইন বা পরের মাস থেকে আপনার প্রয়োজন অনুযায়ী প্যাকেজ বদলানো যায়।' },
    ],
    [
      { q: 'Which package is right for me?', a: 'Entrepreneur for new businesses, Message campaigns if you sell in the inbox, Sales campaigns if you have a website. Ask us on WhatsApp if unsure.' },
      { q: 'Does the price include the ad budget?', a: 'Yes. Campaign price = dollar budget × ৳160, including ad spend, VAT/tax and campaign management.' },
      { q: 'How do I pay?', a: 'Advance payment by bKash, Nagad or bank transfer; international clients by bank transfer.' },
    ]);
  return (
    <Shell lang={lang} path="/pricing">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: L(lang, 'MOAS BD ফেসবুক মার্কেটিং প্যাকেজ ও দাম', 'MOAS BD Facebook marketing packages'),
        url: 'https://moasbd.com' + href(lang, '/pricing'),
        itemListElement: allGroups().map((g) => ({
          '@type': 'OfferCatalog',
          name: g.title[lang],
          itemListElement: (g.kind === 'campaign'
            ? g.rows.map((r, i) => ({ name: `${g.title[lang]} — ${['Silver', 'Gold', 'Platinum', 'Diamond', 'Royal', 'Business', 'Corporate', 'Enterprise'][i]} ($${r[0]}, ${r[1]} ${L(lang, 'দিন', 'days')})`, price: r[0] * DOLLAR_RATE }))
            : g.items.map((it) => ({ name: `${g.title[lang]} — ${it.name[lang]}`, price: it.price }))
          ).map((o) => ({ '@type': 'Offer', name: o.name, price: o.price, priceCurrency: 'BDT', availability: 'https://schema.org/InStock', seller: { '@id': 'https://moasbd.com/#organization' } })),
        })),
      }} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, 'প্যাকেজ ও দাম', 'Packages & pricing')}
        title={L(lang, 'ফেসবুক মার্কেটিং প্যাকেজ ও দাম', 'Facebook marketing packages & prices')}
        lead={L(lang, 'মেসেজ, সেলস, এনগেজমেন্ট, উদ্যোক্তা, পেজ মেকওভার, ফলোয়ার, মাসিক কন্ট্রাক্ট আর কনসালটেন্সি — ৮ ধরনের প্যাকেজ, সব দাম এক পেজে। ক্যাম্পেইনের দামে অ্যাড বাজেট ধরা আছে, $১ = ৳১৬০।', 'Message, sales, engagement, entrepreneur, page makeover, followers, monthly contract and consultancy — 8 package types on one page. Campaign prices include the ad budget.')}>
        <PriceNav lang={lang} />
      </PageHero>
      <PriceSections lang={lang} />
      <FaqCta lang={lang} items={faqs} title={L(lang, 'প্যাকেজ নিয়ে প্রশ্ন', 'Package questions')} />
    </Shell>
  );
}

/* =========================== CONTACT =========================== */
export function ContactView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.contact, path: '/contact' }];
  const t = ui[lang];
  return (
    <Shell lang={lang} path="/contact">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, 'যোগাযোগ', 'Contact')}
        title={L(lang, 'আপনার ব্যবসা নিয়ে কথা বলা যাক', 'Let’s talk about your business')}
        lead={L(lang, 'সবচেয়ে দ্রুত উত্তর পেতে WhatsApp-এ মেসেজ দিন, অথবা আমাদের অফিসে চলে আসুন।', 'WhatsApp is the fastest way to reach us — or visit our office.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container contact-grid">
          <div className="c-cards">
            <a className="c-card" href={waLink(t.waText)} target="_blank" rel="noopener"><span className="ic wa"><WhatsAppIcon /></span><span><small>{t.officeWa}</small><span className="b">{site.phoneOfficeDisplay}</span></span></a>
            <a className="c-card" href={waLink(t.waText, site.phoneCeo)} target="_blank" rel="noopener"><span className="ic wa"><WhatsAppIcon /></span><span><small>{t.ceo}</small><span className="b">{site.phoneCeoDisplay}</span></span></a>
            <a className="c-card" href={`mailto:${site.email}`}><span className="ic"><Icon name="mail" /></span><span><small>{t.email}</small><span className="b">{site.email}</span></span></a>
            <a className="c-card" href={site.social.googleBusiness} target="_blank" rel="noopener"><span className="ic"><Icon name="pin" /></span><span><small>{t.office}</small><span className="b">{L(lang, `${site.address.streetBn}, ${site.address.cityBn}`, `${site.address.street}, ${site.address.city}`)}</span></span></a>
            <div className="c-card"><span className="ic"><Icon name="clock" /></span><span><small>{t.hours}</small><span className="b">{site.hours[lang]}</span></span></div>
          </div>
          <ContactForm lang={lang} />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="map-row">
            <iframe className="map" src={site.mapEmbed} title={L(lang, 'MOAS BD অফিসের ম্যাপ', 'Map to MOAS BD office')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <img className="reveal" src="/office/office-front.webp" alt={L(lang, 'MOAS BD অফিস — সাইনবোর্ড দেখে চিনে নিন', 'MOAS BD office — look for this signboard')} width="600" height="800" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={L(lang, 'গ্যালারি', 'Gallery')} title={L(lang, 'আমাদের অফিস, টিম আর কাজের ছবি', 'Our office, team and work')} lead={L(lang, 'ছবিতে ক্লিক করলে বড় করে দেখবেন।', 'Click a photo to enlarge it.')} />
          <div className="gal" data-stagger>
            {gallery.map((g) => (
              <button type="button" key={g.src} className={`gal-item reveal${g.wide ? ' wide' : ''}`} data-proof={g.src} data-proof-title={g[lang]}>
                <img src={g.src} alt={g[lang]} width="800" height="800" loading="lazy" />
                <span>{g[lang]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

/* =========================== PORTFOLIO =========================== */
export function PortfolioView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.work, path: '/portfolio' }];
  const cats = [...new Set(work.map((w) => w.cat[lang]))];
  return (
    <Shell lang={lang} path="/portfolio">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, 'পোর্টফোলিও', 'Portfolio')}
        title={L(lang, 'ক্লায়েন্ট পোর্টফোলিও ও ক্যাম্পেইন রেজাল্ট', 'Client portfolio & campaign results')}
        lead={L(lang, 'ফ্যাশন, শিক্ষা, ফুড, বিউটি আর ই-কমার্স — যেসব ব্র্যান্ডের সাথে কাজ করেছি, আর সাম্প্রতিক ক্যাম্পেইনের আসল সংখ্যা। প্রতিটি সংখ্যায় ক্লিক করলে Ads Manager-এর স্ক্রিনশট খুলবে।', 'Fashion, education, food, beauty, e-commerce — pages we have managed and real numbers from recent campaigns.')} />

      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="case-hero reveal">
            <div className="ch-copy">
              <span className="nc-tag">{L(lang, 'কেস হাইলাইট', 'Case highlight')}</span>
              <h2>KING Store BD</h2>
              <p>{L(lang, 'ই-কমার্স পেজের জন্য টানা তিনটি মেসেজ ক্যাম্পেইন। প্রতিটা ক্যাম্পেইনে খরচ কমিয়ে মেসেজ বাড়ানো হয়েছে।', 'Three back-to-back message campaigns for an e-commerce page, lowering the cost each round.')}</p>
              <button type="button" className="btn btn-white" data-proof="/proof/king-store-225-287.webp" data-proof-title="KING Store BD — Ads Manager">{L(lang, 'Ads Manager-এর প্রমাণ দেখুন', 'View Ads Manager proof')} <Icon name="arrow" size={16} /></button>
            </div>
            <div className="ch-nums">
              <div><span className="b">{L(lang, '১২,৬৮০', '12,680')}</span><span>{L(lang, 'মোট মেসেজ (৩ ক্যাম্পেইন)', 'messages over 3 campaigns')}</span></div>
              <div><span className="b">$0.03</span><span>{L(lang, 'সর্বনিম্ন খরচ প্রতি মেসেজ', 'lowest cost per message')}</span></div>
              <div><span className="b">{L(lang, '২ লক্ষ+', '200K+')}</span><span>{L(lang, 'এক ক্যাম্পেইনে রিচ', 'reach in one campaign')}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section res-sec">
        <div className="container" style={{ position: 'relative' }}>
          <SecHead eyebrow={L(lang, 'প্রমাণসহ রেজাল্ট', 'Verified results')} title={L(lang, 'Meta Ads থেকে সরাসরি', 'Straight from Meta Ads')} lead={L(lang, 'কার্ডে ক্লিক করুন — আসল স্ক্রিনশট দেখুন।', 'Click a card to see the original screenshot.')} />
          <div className="res-grid" data-stagger>
            {results.map((r, i) => <ResultCard key={i} r={r} lang={lang} name={clientName(r, lang)} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SecHead eyebrow={L(lang, 'ক্লায়েন্ট', 'Clients')} title={L(lang, 'যেসব ব্র্যান্ডের সাথে কাজ করেছি', 'Brands we have worked with')} lead={cats.join(' · ')} />
          <div className="bento" data-stagger>
            {work.map((w, i) => (
              <figure className={`bento-item reveal b${i % 6}`} key={w.slug}>
                <img src={`/work/${w.slug}.webp`} alt={`${w.name} — ${L(lang, 'MOAS BD-র ক্লায়েন্টের ফেসবুক পেজের কাজ', 'MOAS BD client work')}`} width="800" height="800" loading="lazy" />
                <figcaption><span className="bc">{w.cat[lang]}</span><span className="b">{w.name}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CtaBand lang={lang} />
    </Shell>
  );
}

/* =========================== TESTIMONIALS =========================== */
export function TestimonialsView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.reviews, path: '/testimonials' }];
  return (
    <Shell lang={lang} path="/testimonials">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, '১০০% রেকমেন্ড · ৪২+ রিভিউ', '100% recommend · 42+ reviews')}
        title={L(lang, 'ক্লায়েন্টদের রিভিউ, তাদের নিজের ভাষায়', 'Client reviews, in their own words')}
        lead={L(lang, 'নিচের সবগুলো রিভিউ আমাদের ফেসবুক পেজের Reviews অংশ থেকে নেওয়া, কোনো পরিবর্তন ছাড়া।', 'Every review below comes from the Reviews tab of our Facebook page, unedited.')}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <a className="btn btn-ghost btn-sm" href={site.social.facebook} target="_blank" rel="noopener">{L(lang, 'ফেসবুকে সব রিভিউ', 'All reviews on Facebook')} <Icon name="arrow" size={14} /></a>
          <a className="btn btn-ghost btn-sm" href={site.social.googleBusiness} target="_blank" rel="noopener">{L(lang, 'গুগলে রিভিউ দিন', 'Review us on Google')} <Icon name="arrow" size={14} /></a>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="reviews">{testimonials.map((r) => <ReviewCard key={r.name} r={r} lang={lang} />)}</div>
          <LogoWall logos={clientLogos} lang={lang} />
        </div>
      </section>
      <CtaBand lang={lang} />
    </Shell>
  );
}

/* =========================== BLOG =========================== */

const toBn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

function SeriesShelf({ lang }) {
  if (lang !== 'bn') return null;
  return (
    <div className="series-shelf">
      {series.map((s) => (
        <div key={s.id} className={`ss-card tone-${s.tone} reveal`}>
          <div className="ss-head">
            <span className="ss-ic"><Icon name={s.icon} size={22} /></span>
            <div>
              <span className="ss-kicker">{toBn(s.slugs.length)} পর্বের সিরিজ</span>
              <h2>{s.title.bn}</h2>
              <p>{s.desc.bn}</p>
            </div>
          </div>
          <ol className="ss-list">
            {s.slugs.map((slug, i) => (
              <li key={slug}><a href={href(lang, `/blog/${slug}`)}><i>{toBn(i + 1)}</i><span>{s.labels[i]}</span><Icon name="arrow" size={13} /></a></li>
            ))}
          </ol>
          <a className="btn btn-sm ss-start" href={href(lang, `/blog/${s.slugs[0]}`)}>শুরু থেকে পড়ুন <Icon name="arrow" size={14} /></a>
        </div>
      ))}
    </div>
  );
}

function SeriesBox({ lang, slug }) {
  const hit = seriesOf(slug);
  if (!hit || lang !== 'bn') return null;
  const { s, i } = hit;
  return (
    <div className={`series-box tone-${s.tone}`}>
      <div className="sb-top">
        <span className="sb-ic"><Icon name={s.icon} size={18} /></span>
        <span><span className="b">{s.title.bn}</span><small>{s.short(toBn(i + 1))} / {toBn(s.slugs.length)}</small></span>
      </div>
      <div className="sb-bar"><i style={{ width: `${((i + 1) / s.slugs.length) * 100}%` }} /></div>
      <ol className="sb-list">
        {s.slugs.map((x, k) => (
          <li key={x} className={k === i ? 'on' : k < i ? 'done' : ''}>
            {k === i ? <span className="sb-cur"><i>{toBn(k + 1)}</i>{s.labels[k]}</span> : <a href={href(lang, `/blog/${x}`)}><i>{k < i ? '✓' : toBn(k + 1)}</i>{s.labels[k]}</a>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function SeriesNav({ lang, slug }) {
  const hit = seriesOf(slug);
  if (!hit || lang !== 'bn') return null;
  const { s, i } = hit;
  const prev = s.slugs[i - 1];
  const next = s.slugs[i + 1];
  return (
    <div className="series-nav">
      {prev ? <a className="sn-card" href={href(lang, `/blog/${prev}`)}><small>← আগের {s.short('')}</small><span>{s.labels[i - 1]}</span></a> : <span />}
      {next ? <a className="sn-card next" href={href(lang, `/blog/${next}`)}><small>পরের {s.short('')} →</small><span>{s.labels[i + 1]}</span></a> : <a className="sn-card next" href={href(lang, '/blog')}><small>সিরিজ শেষ 🎉</small><span>সব ব্লগ দেখুন</span></a>}
    </div>
  );
}

export function BlogListView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.blog, path: '/blog' }];
  return (
    <Shell lang={lang} path="/blog">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, 'MOAS BD ব্লগ', 'MOAS BD Blog')}
        title={L(lang, 'ফেসবুক অ্যাড ও ডিজিটাল মার্কেটিংয়ের সমস্যা ও সমাধান', 'Facebook ads & digital marketing — problems solved')}
        lead={L(lang, 'ফেসবুক অ্যাড, পেজ, ওয়েবসাইট আর SEO নিয়ে ক্লায়েন্টদের রোজকার প্রশ্নের উত্তর — আমাদের অভিজ্ঞতা থেকে, সহজ বাংলায়।', 'Answers to the questions our clients ask us every day.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          {lang === 'bn' && (
            <a className="free-banner reveal" href="/free/">
              <span className="fb-ic"><Icon name="sparkle" size={20} /></span>
              <span className="fb-t"><span className="b">ফ্রি রিসোর্স: Claude দিয়ে ভিডিও এডিট করার স্কিল</span><small>আমাদের ব্যবহার করা স্কিল আর টুল, ফ্রি ডাউনলোড</small></span>
              <span className="fb-go">ফ্রি নিন <Icon name="arrow" size={14} /></span>
            </a>
          )}
          <SeriesShelf lang={lang} /><BlogGrid posts={posts(lang)} lang={lang} /></div>
      </section>
      <CtaBand lang={lang} />
    </Shell>
  );
}

const H2_ICONS = ['target', 'chart', 'sparkle', 'check', 'shield', 'chat', 'users', 'clock'];
const bnNum = (n, lang) => (lang === 'en' ? String(n).padStart(2, '0') : String(n).padStart(2, '0').replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]));
const isLocal = (p) => p.cat === 'ময়মনসিংহ' || p.cat === 'Mymensingh' || /mymensingh/.test(p.slug);

function LocalBlock({ lang }) {
  const loc = locations.find((l) => l.slug === 'mymensingh');
  const areas = (loc && loc[lang] && loc[lang].areas) || [];
  const en = lang === 'en';
  return (
    <div className="art-local reveal">
      <div className="al-map">
        <iframe src={site.mapEmbed} title={en ? 'MOAS BD office map, Mymensingh' : 'MOAS BD অফিসের ম্যাপ, ময়মনসিংহ'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <div className="al-info">
        <span className="al-kicker"><Icon name="pin" size={15} />{en ? 'Visit us in Mymensingh' : 'ময়মনসিংহে আমাদের অফিস'}</span>
        <p className="al-addr">{en ? '38/A R.K Mission Road, Mymensingh 2200' : '৩৮/এ আর.কে মিশন রোড, ময়মনসিংহ ২২০০'}</p>
        <p className="al-hours"><Icon name="clock" size={15} />{site.hours[lang]}</p>
        <div className="al-btns">
          <button type="button" className="btn btn-brand btn-sm" data-wa={en ? 'Hi MOAS BD, I would like to visit your Mymensingh office.' : 'আসসালামু আলাইকুম, ময়মনসিংহ অফিসে আসতে চাই।'}><WhatsAppIcon size={16} />{en ? 'Book a visit' : 'অফিসে আসার সময় নিন'}</button>
          <a className="btn btn-ghost btn-sm" href={href(lang, '/locations/mymensingh')}>{en ? 'Office page' : 'অফিসের পেজ'}</a>
        </div>
        {areas.length > 0 && (
          <>
            <p className="al-sub">{en ? 'Areas we serve' : 'যেসব এলাকায় কাজ করি'}</p>
            <ul className="al-areas">{areas.map((a) => <li key={a}><Icon name="pin" size={13} />{a}</li>)}</ul>
          </>
        )}
      </div>
    </div>
  );
}

export function BlogPostView({ lang, slug }) {
  const p = posts(lang).find((x) => x.slug === slug);
  const path = `/blog/${slug}`;
  const crumbs = [{ name: ui[lang].nav.blog, path: '/blog' }, { name: p.title, path }];
  const svc = services.find((s) => s.slug === p.service);
  const more = posts(lang).filter((x) => x.slug !== slug && x.cat === p.cat).concat(posts(lang).filter((x) => x.slug !== slug && x.cat !== p.cat)).slice(0, 3);
  const date = new Date(p.date).toLocaleDateString(lang === 'en' ? 'en-GB' : 'bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
  const en = lang === 'en';
  let hN = 0;
  const toc = p.body.filter((b) => b.h).map((b, i) => ({ id: `s${i + 1}`, t: b.h }));
  const firstP = p.body.findIndex((b) => b.p);
  return (
    <Shell lang={lang} path={path} hasAlt={false}>
      <JsonLd data={crumbLd(lang, crumbs)} />
      <JsonLd data={articleSchema({ post: p, url: href(lang, path), lang })} />
      {p.faqs && <JsonLd data={faqSchema(p.faqs)} />}
      <div className="read-progress" aria-hidden="true" />
      <section className="post-hero">
        <div className="container ph-grid">
          <div className="ph-text">
            <Crumbs lang={lang} items={crumbs} />
            <div className="post-meta"><span className="tag">{p.cat}</span><time dateTime={p.date}>{date}</time><span>· {num(p.readMin, lang)} {ui[lang].minRead}</span><ViewCounter lang={lang} slug={slug} /></div>
            <h1>{p.title}</h1>
            <p className="ph-lead">{p.excerpt}</p>
            <div className="ph-author"><img src="/logo/moas-icon.webp" alt="MOAS BD" width="40" height="40" /><span><span className="b">MOAS BD {en ? 'Team' : 'টিম'}</span><small>{en ? '9+ years running Facebook ads' : '৯+ বছর ধরে ফেসবুক অ্যাড চালানোর অভিজ্ঞতা'}</small></span></div>
          </div>
          <div className="ph-cover"><PostCover p={p} lang={lang} size="hero" /></div>
        </div>
      </section>
      <section className="section post-body-sec">
        <div className="container post-layout">
          <article className="article">
            {toc.length > 2 && (
              <details className="toc-m">
                <summary><Icon name="menu" size={16} />{en ? 'In this article' : 'এই লেখায় যা আছে'}</summary>
                <ol>{toc.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.t}</a></li>)}</ol>
              </details>
            )}
            <SeriesBox lang={lang} slug={slug} />
            {p.body.map((b, i) => {
              if (b.h) { hN += 1; return <h2 key={i} id={`s${hN}`} className="art-h2 reveal"><span className="h2-n"><Icon name={H2_ICONS[(hN - 1) % H2_ICONS.length]} size={18} /><i>{bnNum(hN, lang)}</i></span><span>{b.h}</span></h2>; }
              if (b.h3) return <h3 key={i} className="reveal">{b.h3}</h3>;
              if (b.ul) return <ul key={i} className="art-ul reveal" data-stagger>{b.ul.map((x) => <li key={x}><Icon name="check" size={15} stroke={2.6} /><span>{x}</span></li>)}</ul>;
              if (b.ol) return <ol key={i} className="art-steps reveal">{b.ol.map((x, k) => <li key={x}><span className="st-n">{num(k + 1, lang)}</span><span>{x}</span></li>)}</ol>;
              if (b.tip) return <div className="tip reveal" key={i}><span className="tip-ic"><Icon name="sparkle" size={18} /></span><div><span className="tip-k">{en ? 'Key point' : 'মনে রাখুন'}</span><p>{b.tip}</p></div></div>;
              if (b.stats) return <div className="art-stats reveal" key={i} data-stagger>{b.stats.map((x) => <div className="as-card reveal" key={x.l}><span className="as-v">{x.v}</span><span className="as-l">{x.l}</span></div>)}</div>;
              if (b.map) return <LocalBlock key={i} lang={lang} />;
              if (b.cta) return <button type="button" key={i} className="art-wa reveal" data-wa={b.cta}><WhatsAppIcon size={18} /><span>{b.t || L(lang, 'এই বিষয়ে কথা বলতে WhatsApp করুন', 'Talk to us about this on WhatsApp')}</span><Icon name="arrow" size={14} /></button>;
              if (b.links) return (
                <div className="art-links-box reveal" key={i}>
                  <p className="alb-h">{en ? 'Read next' : 'আরও দেখুন'}</p>
                  <ul className="art-links">{b.links.map((x) => <li key={x.href}><a href={href(lang, x.href)}>{x.t}</a></li>)}</ul>
                </div>
              );
              return <p key={i} className={i === firstP ? 'lead-p' : 'reveal'}>{b.p}</p>;
            })}
            {isLocal(p) && !p.body.some((b) => b.map) && <LocalBlock lang={lang} />}
            <SeriesNav lang={lang} slug={slug} />
            {p.faqs && (
              <div className="article-faq reveal">
                <h2>{L(lang, 'সাধারণ প্রশ্ন', 'FAQs')}</h2>
                <Faq items={p.faqs} />
              </div>
            )}
            <LeadBox lang={lang} service={p.lead} topic={p.title} />
            {svc && (
              <div className="article-cta reveal">
                <span className="tag" style={{ width: 'max-content', background: 'rgba(255,92,0,.2)', color: '#ffb183' }}>{ui[lang].related}</span>
                <p className="ac-h">{svc[lang].name}</p>
                <p>{svc[lang].short}</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-brand btn-sm" data-wa={ui[lang].waText}><WhatsAppIcon size={16} /> {ui[lang].cta}</button>
                  <a className="btn btn-sm" style={{ background: 'rgba(255,255,255,.1)', color: '#fff' }} href={href(lang, `/services/${svc.slug}`)}>{svc[lang].name} <Icon name="arrow" size={14} /></a>
                </div>
              </div>
            )}
          </article>
          <aside className="post-side">
            <div className="ps-sticky">
              {toc.length > 2 && (
                <nav className="toc" aria-label={en ? 'Contents' : 'সূচিপত্র'}>
                  <p className="toc-h">{en ? 'In this article' : 'এই লেখায় যা আছে'}</p>
                  <ol>{toc.map((x, k) => <li key={x.id}><a href={`#${x.id}`}><i>{bnNum(k + 1, lang)}</i>{x.t}</a></li>)}</ol>
                </nav>
              )}
              <div className="side-cta">
                <span className="sc-ic"><WhatsAppIcon size={22} /></span>
                <p className="sc-h">{en ? 'Need help with this?' : 'এই কাজে সাহায্য লাগবে?'}</p>
                <p>{en ? 'Free advice on WhatsApp. We usually reply within minutes.' : 'WhatsApp-এ ফ্রি পরামর্শ। সাধারণত কয়েক মিনিটেই উত্তর দিই।'}</p>
                <button type="button" className="btn btn-brand btn-sm" data-wa={`${ui[lang].waText} (${p.title})`}>{en ? 'Message us' : 'মেসেজ দিন'}</button>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SecHead title={L(lang, 'আরও পড়ুন', 'Keep reading')} />
          <div className="post-grid">{more.map((x) => <PostCard key={x.slug} p={x} lang={lang} />)}</div>
        </div>
      </section>
    </Shell>
  );
}

/* =========================== LOCATION =========================== */
export function LocationView({ lang, slug }) {
  const loc = locations.find((l) => l.slug === slug);
  const d = loc[lang];
  const path = `/locations/${slug}`;
  const crumbs = [{ name: d.name, path }];
  return (
    <Shell lang={lang} path={path}>
      <JsonLd data={crumbLd(lang, crumbs)} />
      <JsonLd data={faqSchema(d.faqs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, `${d.name} · লোকেশন`, `${d.name} · Location`)} title={d.h1} lead={d.metaDesc}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a className="btn btn-primary" href={waLink(ui[lang].waText)} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {ui[lang].cta}</a>
          <a className="btn btn-ghost" href={href(lang, '/services')}>{ui[lang].viewServices} <Icon name="arrow" size={16} /></a>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container split">
          <div style={{ display: 'grid', gap: 28 }}>
            <div className="prose-intro">{d.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
            <div><h2 style={{ fontSize: 20, marginBottom: 14 }}>{L(lang, 'যেসব এলাকায় সার্ভিস দিই', 'Areas we serve')}</h2><div className="chips">{d.areas.map((a) => <span key={a}>{a}</span>)}</div></div>
          </div>
          <img src={slug === 'mymensingh' ? '/office/office-front.webp' : '/office/team-moment.webp'} alt={L(lang, `MOAS BD — ${d.name}`, `MOAS BD — ${d.name}`)} width="800" height="800" loading="lazy" style={{ borderRadius: 28, aspectRatio: '1', objectFit: 'cover', width: '100%' }} />
        </div>
      </section>
      {lang === 'bn' && localPagesFor({ city: slug }).length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <SecHead eyebrow={d.name} title={`${cities[slug].inName} আমাদের সার্ভিস`} lead="প্রতিটা সার্ভিসের বিস্তারিত, দাম আর প্রশ্নোত্তর আলাদা পেজে।" />
            <LocalLinks pages={localPagesFor({ city: slug })} label="service" />
          </div>
        </section>
      )}
      {slug === 'mymensingh' && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <SecHead eyebrow={L(lang, 'অফিস', 'Office')} title={L(lang, 'ময়মনসিংহে আমাদের অফিস', 'Our office in Mymensingh')} lead={L(lang, `${site.address.streetBn}, ${site.address.cityBn} ২২০০ — Google Maps-এ "MOAS BD" লিখে খুঁজলেই পাবেন।`, `${site.address.street}, ${site.address.city} 2200 — search "MOAS BD" on Google Maps.`)} />
            <div className="loc-office">
              <iframe className="loc-map" src={site.mapEmbed} title={L(lang, 'MOAS BD অফিসের ম্যাপ', 'MOAS BD office map')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="loc-photos">
                {['office-front', 'signboard', 'at-work', 'team-moment'].map((f) => (
                  <img key={f} src={`/office/${f}.webp`} alt={L(lang, 'MOAS BD অফিস, ময়মনসিংহ', 'MOAS BD office, Mymensingh')} width="600" height="600" loading="lazy" />
                ))}
              </div>
            </div>
            <div className="loc-visit">
              <a className="btn btn-primary" href={site.social.googleBusiness} target="_blank" rel="noopener"><Icon name="pin" size={18} /> {L(lang, 'Google Maps-এ দেখুন', 'Open in Google Maps')}</a>
              <a className="btn btn-ghost" href={waLink(L(lang, 'আসসালামু আলাইকুম, আমি অফিসে এসে কথা বলতে চাই।', 'Hi, I would like to visit your office.'))} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {L(lang, 'আসার আগে WhatsApp করুন', 'WhatsApp before visiting')}</a>
              <span className="loc-hours">{site.hours[lang]}</span>
            </div>
          </div>
        </section>
      )}
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={ui[lang].nav.services} title={L(lang, `${d.name} — ব্যবসার জন্য আমাদের সার্ভিস`, `Our services for businesses in ${d.name}`)} />
          <div className="svc-grid">{services.map((s) => <ServiceCard key={s.slug} s={s} lang={lang} />)}</div>
        </div>
      </section>
      {lang === 'bn' && slug === 'mymensingh' && (
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="container">
            <SecHead eyebrow="ব্লগ" title="ময়মনসিংহের ব্যবসার জন্য গাইড" />
            <div className="post-grid">{postsBn.filter((p) => p.cat === 'ময়মনসিংহ').slice(0, 3).map((p) => <PostCard key={p.slug} p={p} lang={lang} />)}</div>
          </div>
        </section>
      )}
      <FaqCta lang={lang} items={d.faqs} title={ui[lang].faqTitle} />
    </Shell>
  );
}

/* =========================== SERVICE × CITY (Bangla only) =========================== */
function LocalLinks({ pages, label }) {
  return (
    <div className="local-links">
      {pages.map((p) => {
        const sv = services.find((x) => x.slug === p.service);
        const text = label === 'city' ? `${cities[p.city].inName} ${sv.bn.name}` : sv.bn.name;
        return (
          <a key={p.service + p.city} href={href('bn', `/services/${p.service}/${p.city}`)}>
            <span>{text}</span><Icon name="arrow" size={16} />
          </a>
        );
      })}
    </div>
  );
}

export function LocalServiceView({ service, city }) {
  const lang = 'bn';
  const pg = getLocalPage(service, city);
  const sv = services.find((x) => x.slug === service);
  const d = sv.bn;
  const c = cities[city];
  const path = `/services/${service}/${city}`;
  const crumbs = [
    { name: ui.bn.nav.services, path: '/services' },
    { name: d.name, path: `/services/${service}` },
    { name: c.name, path },
  ];
  const waText = `আসসালামু আলাইকুম, আমি ${c.inName} "${d.name}" সার্ভিস সম্পর্কে জানতে চাই।`;
  const otherCities = localPagesFor({ service }).filter((p) => p.city !== city);
  const otherServices = localPagesFor({ city }).filter((p) => p.service !== service);
  const area = city === 'bangladesh' ? { '@type': 'Country', name: 'Bangladesh' } : { '@type': 'City', name: city === 'dhaka' ? 'Dhaka' : 'Mymensingh' };
  const reviews = city === 'mymensingh' ? [testimonials[6], testimonials[1]] : [testimonials[1], testimonials[0]];
  return (
    <Shell lang={lang} path={path} hasAlt={false}>
      <JsonLd data={crumbLd(lang, crumbs)} />
      <JsonLd data={serviceSchema({ name: `${d.name} — ${c.name}`, description: pg.metaDesc, url: href(lang, path), area })} />
      <JsonLd data={faqSchema(pg.faqs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={`${d.name} · ${c.name}`} title={pg.h1} lead={pg.metaDesc}>
        <div className="hero-ctas" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a className="btn btn-primary" href={waLink(waText)} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {ui.bn.cta}</a>
          <a className="btn btn-ghost" href={href(lang, '/pricing')}>{ui.bn.nav.pricing} <Icon name="arrow" size={16} /></a>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container two-col">
          <div style={{ display: 'grid', gap: 48 }}>
            <div className="prose-intro">{pg.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
            <div>
              <h2 className="h-section" style={{ fontSize: 'clamp(24px,3vw,34px)', marginBottom: 24 }}>{`${c.inName} কেন MOAS BD`}</h2>
              <div className="benefit-grid">
                {c.why.map((b) => <div className="benefit" key={b.t}><span className="ic"><Icon name="check" size={18} stroke={2.4} /></span><h3>{b.t}</h3><p>{b.d}</p></div>)}
              </div>
            </div>
            <div>
              <h2 className="h-section" style={{ fontSize: 'clamp(24px,3vw,34px)', marginBottom: 24 }}>{ui.bn.deliverables}</h2>
              <ul className="deliv">{d.deliverables.map((x) => <li key={x}><Icon name="check" size={18} stroke={2.4} />{x}</li>)}</ul>
            </div>
            <div>
              <h2 style={{ fontSize: 20, marginBottom: 14 }}>যেসব এলাকায় সার্ভিস দিই</h2>
              <div className="chips">{c.nearby.map((a) => <span key={a}>{a}</span>)}</div>
            </div>
          </div>
          <aside className="aside-card">
            <img src="/logo/moas-bd-bn-white.webp" alt="MOAS BD" width="150" height="35" style={{ height: 32, width: 'auto' }} />
            <h3 style={{ fontSize: 22 }}>ফ্রি পরামর্শ নিন</h3>
            <p>আপনার পেজ বা ব্যবসার কথা জানালে সঠিক প্ল্যান আর খরচ জানাবো।</p>
            <a className="btn btn-brand" href={waLink(waText)} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {site.phoneOfficeDisplay}</a>
            <a className="btn" style={{ background: 'rgba(255,255,255,.08)', color: '#fff' }} href={`tel:${site.phoneOffice}`}><Icon name="phone" size={18} /> কল করুন</a>
            <p style={{ fontSize: 13 }}>{site.hours.bn}</p>
          </aside>
        </div>
      </section>

      {pg.showResults && (
        <section className="section res-sec">
          <div className="container">
            <SecHead eyebrow="প্রমাণসহ ফলাফল" title="মেটা অ্যাডস থেকে সরাসরি" lead="কার্ডে ক্লিক করলে Ads Manager-এর আসল স্ক্রিনশট দেখবেন।" />
            <div className="res-grid">{results.slice(2, 5).map((r, i) => <ResultCard key={i} r={r} lang={lang} name={clientName(r, lang)} />)}</div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <SecHead eyebrow={ui.bn.nav.reviews} title="ক্লায়েন্টরা যা বলছেন" />
          <div className="reviews">{reviews.map((r) => <ReviewCard key={r.name} r={r} lang={lang} />)}</div>
        </div>
      </section>

      <FaqCta lang={lang} items={pg.faqs} title={`${c.inName} ${d.name} — সাধারণ প্রশ্ন`} />

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 40 }}>
          {otherServices.length > 0 && (
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 16 }}>{`${c.inName} আরও সার্ভিস`}</h2>
              <LocalLinks pages={otherServices} label="service" />
            </div>
          )}
          {otherCities.length > 0 && (
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 16 }}>{`${d.name} — অন্য এলাকায়`}</h2>
              <LocalLinks pages={otherCities} label="city" />
            </div>
          )}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a className="btn btn-ghost" href={href(lang, `/services/${service}`)}>{`${d.name} — পূর্ণ বিবরণ`} <Icon name="arrow" size={16} /></a>
            <a className="btn btn-ghost" href={href(lang, `/locations/${city}`)}>{`${c.name} — লোকেশন পেজ`} <Icon name="arrow" size={16} /></a>
          </div>
        </div>
      </section>
      
    </Shell>
  );
}
