import { site, waLink, stats, brands } from '../data/site';
import { services } from '../data/services';
import { testimonials, team, work, results, packages, process, locations } from '../data/content';
import { postsBn } from '../data/blog-bn';
import { postsEn } from '../data/blog-en';
import { href, ui } from '../lib/i18n';
import { breadcrumbSchema, faqSchema, serviceSchema, articleSchema } from '../lib/seo';
import Shell, { JsonLd } from '../components/Shell';
import { PageHero, SecHead, ServiceCard, ReviewCard, PostCard, Faq, CtaBand, num } from '../components/ui';
import { Icon, WhatsAppIcon } from '../components/Icons';
import ContactForm from '../components/ContactForm';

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
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, '৮টি সার্ভিস, এক টিম', '8 services, one team')}
        title={L(lang, 'ডিজিটাল মার্কেটিং সার্ভিস — ফেসবুক অ্যাড থেকে ওয়েবসাইট', 'Digital marketing services — from Facebook ads to websites')}
        lead={L(lang, 'আপনার ব্যবসার যে ধাপেই থাকুন — নতুন পেজ, সেল বাড়ানো, ব্র্যান্ড তৈরি বা গুগলে র‍্যাংক — প্রতিটির জন্য আলাদা বিশেষজ্ঞ টিম আছে।', 'Wherever your business is — a new page, scaling sales, building a brand or ranking on Google — we have a specialist team for it.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container"><div className="svc-grid">{services.map((s) => <ServiceCard key={s.slug} s={s} lang={lang} />)}</div></div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={ui[lang].process} title={L(lang, 'চার ধাপে কাজ শুরু', 'Get started in four steps')} />
          <div className="steps">{process[lang].map((s) => <div className="step" key={s.t}><h3>{s.t}</h3><p>{s.d}</p></div>)}</div>
        </div>
      </section>
      <CtaBand lang={lang} />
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
            <img src="/logo/moas-bd-bn-white.webp" alt="" width="150" height="35" style={{ height: 32, width: 'auto' }} />
            <h3 style={{ fontSize: 22 }}>{L(lang, 'ফ্রি পরামর্শ নিন', 'Get a free consultation')}</h3>
            <p>{L(lang, 'আপনার পেজ আর লক্ষ্য জানালে আমরা সঠিক প্ল্যান ও খরচ জানাবো।', 'Tell us about your page and goals — we will suggest a plan and price.')}</p>
            <a className="btn btn-brand" href={waLink(waText)} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {site.phoneOfficeDisplay}</a>
            <a className="btn" style={{ background: 'rgba(255,255,255,.08)', color: '#fff' }} href={`tel:${site.phoneOffice}`}><Icon name="phone" size={18} /> {L(lang, 'কল করুন', 'Call us')}</a>
            <p style={{ fontSize: 13 }}>{site.hours[lang]}</p>
          </aside>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow="FAQ" title={L(lang, `${d.name} নিয়ে সাধারণ প্রশ্ন`, `${d.name} — FAQs`)} />
          <Faq items={d.faqs} />
        </div>
      </section>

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
      <CtaBand lang={lang} />
    </Shell>
  );
}

/* =========================== ABOUT =========================== */
export function AboutView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.about, path: '/about' }];
  const story = L(lang,
    [
      'MOAS BD-র শুরু ২০১৭ সালে, ময়মনসিংহে একটি ছোট রুম আর একটা বড় স্বপ্ন নিয়ে: বাংলাদেশের ছোট ও মাঝারি ব্যবসাগুলো যেন ঢাকার বড় ব্র্যান্ডের মতোই প্রফেশনাল মার্কেটিং পায়।',
      'আজ আমাদের নিজস্ব অফিস আর.কে মিশন রোডে, ১৭ জনের ফুল-টাইম টিম, আর ৩৫০০+ ক্লায়েন্টের অভিজ্ঞতা। আমরা ২০০+ ব্র্যান্ড গড়ে তুলতে সাহায্য করেছি এবং প্রতি মাসে ২০০–৩০০টি ফেসবুক অ্যাড চালাই।',
      'আমাদের বিশ্বাস সহজ: আগে ব্যবসা বুঝবো, তারপর কাজ করবো। তাই প্রতিটি ক্লায়েন্টের সাথে আমরা প্রথমে তার প্রোডাক্ট, কাস্টমার আর প্রতিযোগী নিয়ে কথা বলি, তারপর প্ল্যান করি।',
    ],
    [
      'MOAS BD started in 2017 in Mymensingh with one small room and a big idea: small and mid-sized Bangladeshi businesses deserve the same professional marketing as big Dhaka brands.',
      'Today we have our own office on R.K Mission Road, a 17-person full-time team and 3500+ clients. We have helped build 200+ brands and run 200–300 Facebook ads every month.',
      'Our belief is simple: understand the business first, then do the work. Every engagement starts with your product, customers and competitors — then the plan.',
    ]);
  const values = L(lang,
    [{ t: 'ব্যবসা আগে', d: 'অ্যাডের আগে অফার, পেজ আর কাস্টমার ঠিক করি।' }, { t: 'স্বচ্ছতা', d: 'খরচ, ডলার রেট আর রেজাল্ট — সব পরিষ্কার।' }, { t: 'দীর্ঘমেয়াদি সম্পর্ক', d: 'এক ক্যাম্পেইন না, ব্যবসার সাথে বড় হওয়া।' }, { t: 'শেখা ও শেখানো', d: 'MOAS Academy-তে নতুন মার্কেটার তৈরি করি।' }],
    [{ t: 'Business first', d: 'Fix the offer, page and customer before ads.' }, { t: 'Transparency', d: 'Costs, dollar rate and results — all clear.' }, { t: 'Long-term partnership', d: 'Not one campaign — growing with your business.' }, { t: 'Learn & teach', d: 'We train new marketers at MOAS Academy.' }]);
  return (
    <Shell lang={lang} path="/about">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, '২০১৭ থেকে', 'Since 2017')}
        title={L(lang, 'ময়মনসিংহ থেকে সারা বাংলাদেশে — MOAS BD-র গল্প', 'From Mymensingh to all of Bangladesh — the MOAS BD story')}
        lead={L(lang, '৯ বছর, ৩৫০০+ ক্লায়েন্ট, ২০০+ ব্র্যান্ড। আমরা একটি ডিজিটাল মার্কেটিং ও ব্র্যান্ডিং এজেন্সি যারা ব্যবসা বোঝে।', '9 years, 3500+ clients, 200+ brands. A digital marketing and branding agency that understands business.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container split">
          <div className="prose-intro">{story.map((p, i) => <p key={i}>{p}</p>)}</div>
          <div className="photo-stack">
            <img className="tall" src="/office/signboard.webp" alt={L(lang, 'MOAS BD অফিসের সাইনবোর্ড, ময়মনসিংহ', 'MOAS BD office signboard, Mymensingh')} width="600" height="800" loading="lazy" />
            <img className="short" src="/office/at-work.webp" alt={L(lang, 'কাজে ব্যস্ত MOAS BD টিম', 'MOAS BD team at work')} width="400" height="400" loading="lazy" />
            <div className="badge-card"><b>{L(lang, '৯+', '9+')}</b><span>{L(lang, 'বছরের অভিজ্ঞতা', 'years of experience')}</span></div>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container"><div className="stats">{stats.map((s, i) => <div className="stat" key={i}><b>{s.value[lang]}</b><span>{s.label[lang]}</span></div>)}</div></div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={L(lang, 'লিডারশিপ', 'Leadership')} title={L(lang, 'যারা MOAS BD চালান', 'The people who lead MOAS BD')} />
          <div className="team-grid">
            {team.map((m) => (
              <figure className="member" key={m.name} style={{ margin: 0 }}>
                <img src={m.img} alt={`${m.name} — ${m.role[lang]}`} width="600" height="800" loading="lazy" />
                <figcaption className="member-info"><span className="role">{m.role[lang]}</span><b>{m.name}</b><q>{m.quote}</q></figcaption>
              </figure>
            ))}
          </div>
          <img src="/office/team-moment.webp" alt={L(lang, 'MOAS BD টিম অফিসে', 'The MOAS BD team at the office')} width="1400" height="1050" loading="lazy" style={{ marginTop: 16, borderRadius: 28, width: '100%', aspectRatio: '21/9', objectFit: 'cover' }} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SecHead eyebrow={L(lang, 'আমাদের মূল্যবোধ', 'Our values')} title={L(lang, 'যেভাবে আমরা কাজ করি', 'How we work')} />
          <div className="benefit-grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>
            {values.map((v) => <div className="benefit" key={v.t}><span className="ic"><Icon name="star" size={18} /></span><h3>{v.t}</h3><p>{v.d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow="MOAS Group" title={L(lang, 'একটি এজেন্সি, পাঁচটি ব্র্যান্ড', 'One agency, five brands')} />
          <div className="brands">
            {brands.map((b) => (
              <div className="brand" key={b.name}>
                <div className="bimg">{b.img ? <img src={b.img} alt={`${b.name} logo`} loading="lazy" /> : <span className="btxt">{b.name}</span>}</div>
                <b>{b.name}</b><span>{b.desc[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand lang={lang} />
    </Shell>
  );
}

/* =========================== PRICING =========================== */
export function PricingView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.pricing, path: '/pricing' }];
  return (
    <Shell lang={lang} path="/pricing">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, 'প্যাকেজ ও দাম', 'Packages & pricing')}
        title={L(lang, 'আপনার লক্ষ্য অনুযায়ী প্যাকেজ বেছে নিন', 'Pick the package that fits your goal')}
        lead={L(lang, 'নতুন পেজ থেকে সেল স্কেল করা পর্যন্ত — প্রতিটি ধাপের জন্য প্যাকেজ। বিস্তারিত দাম আমাদের প্রাইসিং পেজে আপডেট থাকে।', 'From a new page to scaling sales — a package for every stage. Detailed, up-to-date prices are on our pricing page.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="pkg-grid">
            {packages.map((p) => {
              const d = p[lang];
              return (
                <article className={`pkg${p.featured ? ' featured' : ''}`} key={p.key}>
                  <span className="tag">{d.tag}</span>
                  <h3>{d.name}</h3>
                  <p>{d.desc}</p>
                  <ul>{d.points.map((x) => <li key={x}><Icon name="check" size={16} stroke={2.4} />{x}</li>)}</ul>
                  <div className="actions">
                    <a className={`btn btn-sm ${p.featured ? 'btn-brand' : 'btn-primary'}`} href={site.social.pricing} target="_blank" rel="noopener">{ui[lang].seePrices} <Icon name="arrow" size={14} /></a>
                    <a className="btn btn-sm btn-ghost" href={waLink(L(lang, `${d.name} সম্পর্কে জানতে চাই`, `I'd like to know about the ${d.name}`))} target="_blank" rel="noopener"><WhatsAppIcon size={16} /> WhatsApp</a>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="note-box"><Icon name="chart" />{L(lang, 'ডলার-ভিত্তিক সব বাজেটে বর্তমান এজেন্সি রেট $১ = ৳১৬০ (ভ্যাট, ট্যাক্স ও অপারেশন খরচসহ)। কাজ শুরু হয় অগ্রিম পেমেন্টের পর।', 'All dollar budgets use our current agency rate of $1 = ৳160 (incl. VAT, tax and operating costs). Work starts after advance payment.')}</div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow="FAQ" title={L(lang, 'প্যাকেজ নিয়ে প্রশ্ন', 'Package questions')} />
          <Faq items={L(lang,
            [{ q: 'কোন প্যাকেজ আমার জন্য ঠিক?', a: 'নতুন বা ছোট ব্যবসার জন্য উদ্যোক্তা প্যাকেজ, ইনবক্সে বিক্রি করলে মেসেজ ক্যাম্পেইন, ওয়েবসাইট থাকলে সেলস ক্যাম্পেইন। নিশ্চিত না হলে WhatsApp-এ জিজ্ঞেস করুন।' }, { q: 'পেমেন্ট কিভাবে করবো?', a: 'বিকাশ, নগদ বা ব্যাংক ট্রান্সফারে অগ্রিম পেমেন্ট।' }, { q: 'মাঝপথে প্যাকেজ বদলানো যায়?', a: 'হ্যাঁ, পরের মাস থেকে আপনার প্রয়োজন অনুযায়ী প্যাকেজ বদলানো যায়।' }],
            [{ q: 'Which package is right for me?', a: 'Entrepreneur for new businesses, Message campaigns if you sell in the inbox, Sales campaigns if you have a website. Ask us on WhatsApp if unsure.' }, { q: 'How do I pay?', a: 'Advance payment by bKash, Nagad or bank transfer; international clients by bank transfer.' }])} />
        </div>
      </section>
      <CtaBand lang={lang} />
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
        title={L(lang, 'চলুন আপনার ব্যবসা নিয়ে কথা বলি', 'Let’s talk about your business')}
        lead={L(lang, 'সবচেয়ে দ্রুত উত্তর পেতে WhatsApp-এ মেসেজ দিন, অথবা ময়মনসিংহে আমাদের অফিসে চলে আসুন।', 'WhatsApp is the fastest way to reach us — or visit our office in Mymensingh.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container contact-grid">
          <div className="c-cards">
            <a className="c-card" href={waLink(t.waText)} target="_blank" rel="noopener"><span className="ic wa"><WhatsAppIcon /></span><span><small>{t.officeWa}</small><b>{site.phoneOfficeDisplay}</b></span></a>
            <a className="c-card" href={waLink(t.waText, site.phoneCeo)} target="_blank" rel="noopener"><span className="ic wa"><WhatsAppIcon /></span><span><small>{t.ceo}</small><b>{site.phoneCeoDisplay}</b></span></a>
            <a className="c-card" href={`mailto:${site.email}`}><span className="ic"><Icon name="mail" /></span><span><small>{t.email}</small><b>{site.email}</b></span></a>
            <a className="c-card" href={site.social.googleBusiness} target="_blank" rel="noopener"><span className="ic"><Icon name="pin" /></span><span><small>{t.office}</small><b>{L(lang, `${site.address.streetBn}, ${site.address.cityBn}`, `${site.address.street}, ${site.address.city}`)}</b></span></a>
            <div className="c-card"><span className="ic"><Icon name="clock" /></span><span><small>{t.hours}</small><b>{site.hours[lang]}</b></span></div>
          </div>
          <ContactForm lang={lang} />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <iframe className="map" src={site.mapEmbed} title={L(lang, 'MOAS BD অফিসের ম্যাপ', 'Map to MOAS BD office')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </Shell>
  );
}

/* =========================== PORTFOLIO =========================== */
export function PortfolioView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.work, path: '/portfolio' }];
  return (
    <Shell lang={lang} path="/portfolio">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, 'পোর্টফোলিও', 'Portfolio')}
        title={L(lang, 'আমাদের কাজ ও ক্যাম্পেইন রেজাল্ট', 'Our work & campaign results')}
        lead={L(lang, 'ফ্যাশন, শিক্ষা, ফুড, বিউটি, ই-কমার্স — বিভিন্ন ইন্ডাস্ট্রির যেসব পেজ আমরা ম্যানেজ করেছি এবং সাম্প্রতিক ক্যাম্পেইনের আসল সংখ্যা।', 'Fashion, education, food, beauty, e-commerce — pages we have managed and real numbers from recent campaigns.')} />
      <section className="section dark-sec">
        <div className="container" style={{ position: 'relative' }}>
          <SecHead eyebrow={L(lang, 'আসল রেজাল্ট', 'Real results')} title={L(lang, 'Meta Ads Manager থেকে সরাসরি', 'Straight from Meta Ads Manager')} />
          <div className="res-grid">
            {results.map((r, i) => (
              <article className="res" key={i}>
                <div className="res-top"><div><div className="res-client">{r.client}</div><div className="res-ind">{r.ind[lang]}</div></div><span className="chip chip-hp">High performing</span></div>
                <div><div className="res-val">{r.value[lang]}</div><div className="res-metric">{r.metric[lang]}</div></div>
                <div className="res-foot"><span className="chip chip-green">{r.cost[lang]}</span><span className="chip chip-soft">{r.extra[lang]}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SecHead eyebrow={L(lang, 'ক্লায়েন্ট', 'Clients')} title={L(lang, 'যেসব পেজের সাথে কাজ করেছি', 'Pages we have worked with')} />
          <div className="post-grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))' }}>
            {work.map((w) => (
              <figure className="arc-card" key={w.slug} style={{ margin: 0 }}>
                <img src={`/work/${w.slug}.webp`} alt={`${w.name} — ${L(lang, 'MOAS BD-র ক্লায়েন্ট', 'MOAS BD client')}`} width="800" height="800" loading="lazy" />
                <figcaption><b>{w.name}</b><span>{w.cat[lang]}</span></figcaption>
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
        title={L(lang, 'ক্লায়েন্ট রিভিউ — তাদের নিজের ভাষায়', 'Client reviews — in their own words')}
        lead={L(lang, 'নিচের সবগুলো রিভিউ আমাদের ফেসবুক পেজের Reviews অংশ থেকে নেওয়া, কোনো পরিবর্তন ছাড়া।', 'Every review below comes from the Reviews tab of our Facebook page, unedited.')}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <a className="btn btn-ghost btn-sm" href={site.social.facebook} target="_blank" rel="noopener">{L(lang, 'ফেসবুকে সব রিভিউ', 'All reviews on Facebook')} <Icon name="arrow" size={14} /></a>
          <a className="btn btn-ghost btn-sm" href={site.social.googleBusiness} target="_blank" rel="noopener">{L(lang, 'গুগলে রিভিউ দিন', 'Review us on Google')} <Icon name="arrow" size={14} /></a>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container"><div className="reviews">{testimonials.map((r) => <ReviewCard key={r.name} r={r} lang={lang} />)}</div></div>
      </section>
      <CtaBand lang={lang} />
    </Shell>
  );
}

/* =========================== BLOG =========================== */
export function BlogListView({ lang }) {
  const crumbs = [{ name: ui[lang].nav.blog, path: '/blog' }];
  return (
    <Shell lang={lang} path="/blog">
      <JsonLd data={crumbLd(lang, crumbs)} />
      <PageHero lang={lang} crumbs={crumbs} eyebrow={L(lang, 'MOAS BD ব্লগ', 'MOAS BD Blog')}
        title={L(lang, 'ফেসবুক অ্যাড ও ডিজিটাল মার্কেটিংয়ের সমস্যা ও সমাধান', 'Facebook ads & digital marketing — problems solved')}
        lead={L(lang, 'প্রতিদিন ক্লায়েন্টদের যে প্রশ্নগুলো পাই, সেগুলোর উত্তর সহজ বাংলায়।', 'Answers to the questions our clients ask us every day.')} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container"><div className="post-grid">{posts(lang).map((p) => <PostCard key={p.slug} p={p} lang={lang} />)}</div></div>
      </section>
      <CtaBand lang={lang} />
    </Shell>
  );
}

export function BlogPostView({ lang, slug }) {
  const p = posts(lang).find((x) => x.slug === slug);
  const path = `/blog/${slug}`;
  const crumbs = [{ name: ui[lang].nav.blog, path: '/blog' }, { name: p.title, path }];
  const svc = services.find((s) => s.slug === p.service);
  const more = posts(lang).filter((x) => x.slug !== slug).slice(0, 3);
  const date = new Date(p.date).toLocaleDateString(lang === 'en' ? 'en-GB' : 'bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <Shell lang={lang} path={path} hasAlt={false}>
      <JsonLd data={crumbLd(lang, crumbs)} />
      <JsonLd data={articleSchema({ post: p, url: href(lang, path), lang })} />
      <PageHero lang={lang} crumbs={crumbs} title={p.title} lead={p.excerpt}>
        <div className="post-meta"><span className="tag">{p.cat}</span><time dateTime={p.date}>{date}</time><span>· {num(p.readMin, lang)} {ui[lang].minRead}</span><span>· MOAS BD</span></div>
      </PageHero>
      <section className="section" style={{ paddingTop: 16 }}>
        <article className="container article">
          {p.body.map((b, i) => {
            if (b.h) return <h2 key={i}>{b.h}</h2>;
            if (b.ul) return <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
            if (b.ol) return <ol key={i}>{b.ol.map((x) => <li key={x}>{x}</li>)}</ol>;
            if (b.tip) return <div className="tip" key={i}>{b.tip}</div>;
            return <p key={i}>{b.p}</p>;
          })}
          {svc && (
            <div className="article-cta">
              <span className="tag" style={{ width: 'max-content', background: 'rgba(255,92,0,.2)', color: '#ffb183' }}>{ui[lang].related}</span>
              <h3 style={{ fontSize: 22 }}>{svc[lang].name}</h3>
              <p>{svc[lang].short}</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a className="btn btn-brand btn-sm" href={waLink(ui[lang].waText)} target="_blank" rel="noopener"><WhatsAppIcon size={16} /> {ui[lang].cta}</a>
                <a className="btn btn-sm" style={{ background: 'rgba(255,255,255,.1)', color: '#fff' }} href={href(lang, `/services/${svc.slug}`)}>{ui[lang].learnMore} <Icon name="arrow" size={14} /></a>
              </div>
            </div>
          )}
        </article>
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
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={ui[lang].nav.services} title={L(lang, `${d.name} — ব্যবসার জন্য আমাদের সার্ভিস`, `Our services for businesses in ${d.name}`)} />
          <div className="svc-grid">{services.map((s) => <ServiceCard key={s.slug} s={s} lang={lang} />)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container"><SecHead eyebrow="FAQ" title={ui[lang].faqTitle} /><Faq items={d.faqs} /></div>
      </section>
      <CtaBand lang={lang} />
    </Shell>
  );
}
