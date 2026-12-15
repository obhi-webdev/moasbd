import { site, waLink, stats, brands } from '../data/site';
import { services } from '../data/services';
import { testimonials, team, work, results, process, homeFaqs } from '../data/content';
import { postsBn } from '../data/blog-bn';
import { postsEn } from '../data/blog-en';
import { href, ui } from '../lib/i18n';
import { faqSchema } from '../lib/seo';
import Shell, { JsonLd } from '../components/Shell';
import { SecHead, ServiceCard, ReviewCard, PostCard, Faq, CtaBand } from '../components/ui';
import { Icon, WhatsAppIcon, FacebookIcon, InstagramIcon, GoogleIcon } from '../components/Icons';

const copy = {
  bn: {
    h1a: 'ব্যবসা বাড়ানোর',
    h1b: 'ডিজিটাল মার্কেটিং',
    h1c: 'এজেন্সি',
    since: <>২০১৭ থেকে<br /><b>ময়মনসিংহ, বাংলাদেশ</b></>,
    chip: '৩৫০০+ ক্লায়েন্টের আস্থা',
    lead: 'ফেসবুক অ্যাড, ব্র্যান্ডিং, ওয়েবসাইট, SEO আর কনটেন্ট — এক টিমে, এক জায়গায়। MOAS BD আপনার ব্যবসাকে অনলাইনে বড় করে, প্রমাণসহ।',
    panelBig: '৩৫০০+',
    panelBigTxt: 'ক্লায়েন্ট আমাদের সাথে অনলাইনে ব্যবসা বড় করেছেন',
    panelPill: 'রেজাল্ট-ড্রিভেন',
    panelRight: 'ফেসবুক, ইনস্টাগ্রাম ও গুগল — সব প্ল্যাটফর্মে',
    panelRightPill: 'মাল্টি-প্ল্যাটফর্ম মার্কেটিং',
    ok: '৯ বছর',
    fpTitle: 'প্রতিটি ব্যবসার জন্য সঠিক মার্কেটিং',
    fpSub: 'ফ্যাশন থেকে কলেজ, ফুড থেকে গিফট শপ — যেসব পেজের সাথে আমরা কাজ করেছি তাদের কয়েকটি।',
    marquee: 'যেসব ব্র্যান্ড MOAS BD-র ওপর আস্থা রেখেছে',
    svcEyebrow: 'আমাদের সার্ভিস',
    svcTitle: <>অনলাইনে বড় হতে যা লাগে, <span className="muted">সব এক ছাদের নিচে</span></>,
    resEyebrow: 'আসল রেজাল্ট',
    resTitle: <>সংখ্যায় কথা বলি, <span className="muted">গল্পে নয়</span></>,
    resLead: 'আমাদের Meta Ads Manager থেকে নেওয়া সাম্প্রতিক ক্যাম্পেইনের ডেটা (নভেম্বর–ডিসেম্বর ২০২৬)।',
    resNote: 'ফলাফল প্রোডাক্ট, অফার, বাজেট ও সময়ের ওপর নির্ভর করে; প্রতিটি ব্যবসার রেজাল্ট আলাদা হতে পারে।',
    live: 'Active',
    hp: 'High performing',
    whyEyebrow: 'কেন MOAS BD',
    whyTitle: <>শুধু অ্যাড চালাই না, <span className="muted">ব্যবসা বুঝে কাজ করি</span></>,
    why: [
      { ic: 'building', t: 'নিজস্ব অফিস ও টিম', d: 'ময়মনসিংহের আর.কে মিশন রোডে আমাদের অফিস, ১৭ জনের ফুল-টাইম টিম। যেকোনো সময় এসে দেখা করুন।' },
      { ic: 'chart', t: 'প্রতি মাসে ২০০–৩০০ অ্যাড', d: 'বিভিন্ন ইন্ডাস্ট্রির ডেটা থেকে জানি কোন অফার, অডিয়েন্স আর ক্রিয়েটিভ কাজ করে।' },
      { ic: 'camera', t: 'ইন-হাউস প্রোডাকশন', d: 'MOAS Creative স্টুডিওতে কনটেন্ট, রিলস আর ভিডিও — বাইরের কারো ওপর নির্ভর না করে।' },
      { ic: 'shield', t: 'স্বচ্ছ হিসাব', d: 'ডলার রেট, খরচ আর রেজাল্ট — সব পরিষ্কার রিপোর্টে। আপনার পেজ ও অ্যাকাউন্ট আপনারই থাকে।' },
    ],
    procEyebrow: 'প্রসেস',
    procTitle: 'চার ধাপে কাজ শুরু',
    revEyebrow: 'ক্লায়েন্টদের কথা',
    revTitle: <>যাদের সাথে কাজ করেছি, <span className="muted">তারাই বলছেন</span></>,
    revBadge: 'ফেসবুকে ১০০% রেকমেন্ড · ৪২+ রিভিউ',
    teamEyebrow: 'লিডারশিপ',
    teamTitle: 'যারা আপনার ব্র্যান্ড নিয়ে ভাবেন',
    brandsEyebrow: 'MOAS গ্রুপ',
    brandsTitle: 'একটি এজেন্সি, পাঁচটি ব্র্যান্ড',
    blogEyebrow: 'ব্লগ',
    blogTitle: 'অ্যাড আর মার্কেটিংয়ের সমস্যার সমাধান',
    faqEyebrow: 'FAQ',
    allReviews: 'সব রিভিউ দেখুন',
    allWork: 'সব কাজ দেখুন',
    tags: ['ফ্যাশন', 'শিক্ষা', 'ফুড', 'বিউটি', 'লাইফস্টাইল', 'গিফট'],
  },
  en: {
    h1a: 'Growth-focused',
    h1b: 'Digital Marketing',
    h1c: 'Agency',
    since: <>Since 2017<br /><b>Mymensingh, Bangladesh</b></>,
    chip: 'Trusted by 3500+ clients',
    lead: 'Facebook ads, branding, websites, SEO and content — one team, one place. MOAS BD grows your business online, with proof.',
    panelBig: '3500+',
    panelBigTxt: 'clients have grown their business online with us',
    panelPill: 'Results driven',
    panelRight: 'Facebook, Instagram and Google — every platform',
    panelRightPill: 'Multi-platform marketing',
    ok: '9 years',
    fpTitle: 'The right marketing for every business',
    fpSub: 'Fashion to colleges, food to gift shops — a few of the pages we have worked with.',
    marquee: 'Brands that trust MOAS BD',
    svcEyebrow: 'Services',
    svcTitle: <>Everything you need to grow online, <span className="muted">under one roof</span></>,
    resEyebrow: 'Real results',
    resTitle: <>We talk in numbers, <span className="muted">not stories</span></>,
    resLead: 'Recent campaign data straight from our Meta Ads Manager (Nov–Dec 2026).',
    resNote: 'Results depend on product, offer, budget and timing; every business is different.',
    live: 'Active',
    hp: 'High performing',
    whyEyebrow: 'Why MOAS BD',
    whyTitle: <>We don’t just run ads, <span className="muted">we understand businesses</span></>,
    why: [
      { ic: 'building', t: 'Real office & team', d: 'A 17-person full-time team at our office on R.K Mission Road, Mymensingh.' },
      { ic: 'chart', t: '200–300 ads every month', d: 'Cross-industry data tells us which offers, audiences and creatives work.' },
      { ic: 'camera', t: 'In-house production', d: 'Content, reels and video from our own studio, MOAS Creative.' },
      { ic: 'shield', t: 'Transparent reporting', d: 'Clear dollar rate, spend and results. Your page and accounts stay yours.' },
    ],
    procEyebrow: 'Process',
    procTitle: 'Get started in four steps',
    revEyebrow: 'Client voices',
    revTitle: <>Don’t take our word for it, <span className="muted">take theirs</span></>,
    revBadge: '100% recommend on Facebook · 42+ reviews',
    teamEyebrow: 'Leadership',
    teamTitle: 'The people behind your brand',
    brandsEyebrow: 'MOAS Group',
    brandsTitle: 'One agency, five brands',
    blogEyebrow: 'Blog',
    blogTitle: 'Fixes for real ad & marketing problems',
    faqEyebrow: 'FAQ',
    allReviews: 'Read all reviews',
    allWork: 'See all work',
    tags: ['Fashion', 'Education', 'Food', 'Beauty', 'Lifestyle', 'Gifts'],
  },
};

// Desktop positions for the floating client cards
const floatPos = [
  { slug: 'hodo', left: '5%', top: '6%', r: '-6deg', tag: 0 },
  { slug: 'cbst', left: '3%', top: '52%', r: '5deg', tag: 1 },
  { slug: 'gofood-mymensingh', left: '22%', top: '64%', r: '-3deg', tag: 2 },
  { slug: 'glow-wellness', left: '79%', top: '7%', r: '6deg', tag: 3 },
  { slug: 'signature-lifestyle', left: '81%', top: '50%', r: '-5deg', tag: 4 },
  { slug: 'gift-city', left: '61%', top: '64%', r: '4deg', tag: 5 },
];

export default function HomeView({ lang }) {
  const c = copy[lang];
  const t = ui[lang];
  const posts = (lang === 'en' ? postsEn : postsBn).slice(0, 3);
  const clientNames = [...new Set([...results.map((r) => r.client).filter((n) => !n.includes('অগ্রিম')), ...work.map((w) => w.name)])];
  const workBySlug = Object.fromEntries(work.map((w) => [w.slug, w]));

  return (
    <Shell lang={lang} path="/" topbar>
      <JsonLd data={faqSchema(homeFaqs[lang])} />

      {/* ---------------- HERO ---------------- */}
      <section className="hero2">
        <div className="shapes" aria-hidden="true">
          <i style={{ width: 90, height: 90, left: '6%', top: 40 }} /><i style={{ width: 150, height: 60, left: '3%', top: 150 }} />
          <i style={{ width: 70, height: 70, right: '9%', top: 60 }} /><i style={{ width: 120, height: 70, right: '4%', top: 150 }} />
          <i style={{ width: 60, height: 60, right: '16%', top: 240 }} />
        </div>
        <div className="container">
          <h1>
            <span className="row">{c.h1a} <span className="since">{c.since}</span></span>
            <span className="row">{c.h1b}</span>
            <span className="row"><span className="pill-word">{c.h1c}</span><span className="tagchip"><span style={{ color: '#ffb020' }}>★</span>{c.chip}</span></span>
          </h1>
          <p className="lead">{c.lead}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={waLink(t.waText)} target="_blank" rel="noopener">{t.cta}<span className="bubble"><WhatsAppIcon size={16} /></span></a>
            <a className="btn btn-ghost" href={href(lang, '/services')}>{t.viewServices}<span className="bubble"><Icon name="arrow" size={16} /></span></a>
          </div>

          {/* showcase panel */}
          <div className="showcase">
            <div className="portrait">
              <img src="/office/at-work.webp" alt={lang === 'en' ? 'MOAS BD strategist planning a client campaign' : 'ক্লায়েন্টের ক্যাম্পেইন প্ল্যান করছেন MOAS BD টিম'} width="260" height="260" style={{ objectPosition: '40% 35%' }} />
              <span className="ok"><span style={{ color: 'var(--brand)' }}>●</span>{c.ok}</span>
            </div>
            <div className="panel">
              <div className="panel-top">
                <div>
                  <div className="big"><b>{c.panelBig}</b><span>{c.panelBigTxt}</span></div>
                  <span className="soft-pill">{c.panelPill}</span>
                </div>
                <div aria-hidden="true" />
                <div className="right">
                  <div className="socials-row">
                    <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook" style={{ background: '#1877f2' }}><FacebookIcon /></a>
                    <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" style={{ background: 'linear-gradient(45deg,#f9a825,#e1306c,#833ab4)' }}><InstagramIcon /></a>
                    <a href={site.social.googleBusiness} target="_blank" rel="noopener" aria-label="Google" style={{ background: '#fff', color: '#4285f4', border: '1px solid var(--line)' }}><GoogleIcon /></a>
                  </div>
                  <span style={{ fontSize: 13.5, color: 'var(--ink-2)', maxWidth: 220 }}>{c.panelRight}</span>
                  <span className="soft-pill" style={{ marginTop: 0 }}>{c.panelRightPill}</span>
                </div>
              </div>
              <div className="mini-row">
                {team.map((m) => (
                  <a key={m.name} className="mini" href={href(lang, '/about')}>
                    <img src={m.img} alt={m.name} width="44" height="44" loading="lazy" />
                    <span><b>{m.name}</b><small>{m.role[lang]}</small></span>
                    <span className="go"><Icon name="arrow" size={16} /></span>
                  </a>
                ))}
              </div>
            </div>

            {/* floating client work */}
            <div className="float-panel">
              <i className="ghost" style={{ width: 120, height: 120, left: '38%', top: 30 }} aria-hidden="true" />
              <i className="ghost" style={{ width: 180, height: 90, right: '30%', bottom: 40 }} aria-hidden="true" />
              <i className="ghost" style={{ width: 90, height: 90, left: '30%', bottom: 90 }} aria-hidden="true" />
              <div>
                <h2>{c.fpTitle}</h2>
                <p className="sub">{c.fpSub}</p>
                <a className="btn btn-ghost btn-sm" style={{ marginTop: 20, position: 'relative', zIndex: 2 }} href={href(lang, '/portfolio')}>{c.allWork} <Icon name="arrow" size={16} /></a>
              </div>
              <div className="fc-scroll">
                {floatPos.map((f) => {
                  const w = workBySlug[f.slug];
                  return (
                    <figure key={f.slug} className="fcard" style={{ left: f.left, top: f.top, '--r': f.r, margin: 0 }}>
                      <span className="lbl">#{c.tags[f.tag]}</span>
                      <img src={`/work/${f.slug}.webp`} alt={`${w.name} — MOAS BD client`} width="170" height="170" loading="lazy" />
                      <figcaption>{w.name}</figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- CLIENT MARQUEE ---------------- */}
      <div className="marquee" aria-label={c.marquee}>
        <p className="marquee-label">{c.marquee}</p>
        <div className="marquee-track">
          {[...clientNames, ...clientNames].map((n, i) => <span className="marquee-item" key={i} aria-hidden={i >= clientNames.length}>{n}</span>)}
        </div>
      </div>

      {/* ---------------- STATS ---------------- */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="stats reveal">
            {stats.map((s, i) => <div className="stat" key={i}><b>{s.value[lang]}</b><span>{s.label[lang]}</span></div>)}
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="section" id="services">
        <div className="container">
          <SecHead eyebrow={c.svcEyebrow} title={c.svcTitle} />
          <div className="svc-grid">{services.map((s) => <ServiceCard key={s.slug} s={s} lang={lang} />)}</div>
        </div>
      </section>

      {/* ---------------- RESULTS ---------------- */}
      <section className="section dark-sec">
        <div className="container" style={{ position: 'relative' }}>
          <SecHead eyebrow={c.resEyebrow} title={c.resTitle} lead={c.resLead} />
          <div className="res-grid">
            {results.map((r, i) => (
              <article className="res reveal" key={i}>
                <div className="res-top">
                  <div><div className="res-client">{r.client}</div><div className="res-ind">{r.ind[lang]}</div></div>
                  <span className="chip chip-hp">{c.hp}</span>
                </div>
                <div><div className="res-val">{r.value[lang]}</div><div className="res-metric">{r.metric[lang]}</div></div>
                <div className="res-foot"><span className="chip chip-green">{r.cost[lang]}</span><span className="chip chip-soft">{r.extra[lang]}</span></div>
              </article>
            ))}
          </div>
          <p className="res-note">{c.resNote}</p>
        </div>
      </section>

      {/* ---------------- WHY US ---------------- */}
      <section className="section">
        <div className="container split">
          <div className="photo-stack reveal">
            <img className="tall" src="/office/office-front.webp" alt={lang === 'en' ? 'MOAS BD office, R.K Mission Road, Mymensingh' : 'MOAS BD অফিস, আর.কে মিশন রোড, ময়মনসিংহ'} width="600" height="800" loading="lazy" />
            <img className="short" src="/office/team-moment.webp" alt={lang === 'en' ? 'MOAS BD team' : 'MOAS BD টিম'} width="400" height="400" loading="lazy" />
            <div className="badge-card"><b>{lang === 'en' ? '17+' : '১৭+'}</b><span>{lang === 'en' ? 'full-time team members' : 'জনের ফুল-টাইম টিম'}</span></div>
          </div>
          <div>
            <SecHead left eyebrow={c.whyEyebrow} title={c.whyTitle} />
            <div className="feat-list">
              {c.why.map((w) => (
                <div className="feat" key={w.t}><span className="ic"><Icon name={w.ic} /></span><div><h3>{w.t}</h3><p>{w.d}</p></div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={c.procEyebrow} title={c.procTitle} />
          <div className="steps">{process[lang].map((s) => <div className="step reveal" key={s.t}><h3>{s.t}</h3><p>{s.d}</p></div>)}</div>
        </div>
      </section>

      {/* ---------------- REVIEWS ---------------- */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow={c.revEyebrow} title={c.revTitle} />
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: -24, marginBottom: 32 }}>
            <span className="review-badge"><span className="stars">★★★★★</span>{c.revBadge}</span>
          </div>
          <div className="reviews">{testimonials.slice(0, 6).map((r) => <ReviewCard key={r.name} r={r} lang={lang} />)}</div>
          <div style={{ textAlign: 'center', marginTop: 16 }}><a className="btn btn-ghost" href={href(lang, '/testimonials')}>{c.allReviews} <Icon name="arrow" size={16} /></a></div>
        </div>
      </section>

      {/* ---------------- TEAM ---------------- */}
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={c.teamEyebrow} title={c.teamTitle} />
          <div className="team-grid">
            {team.map((m) => (
              <figure className="member reveal" key={m.name} style={{ margin: 0 }}>
                <img src={m.img} alt={`${m.name} — ${m.role[lang]}, MOAS BD`} width="600" height="800" loading="lazy" />
                <figcaption className="member-info"><span className="role">{m.role[lang]}</span><b>{m.name}</b><q>{m.quote}</q></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- GROUP BRANDS ---------------- */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow={c.brandsEyebrow} title={c.brandsTitle} />
          <div className="brands">
            {brands.map((b) => (
              <div className="brand reveal" key={b.name}>
                <div className="bimg">{b.img ? <img src={b.img} alt={`${b.name} logo`} loading="lazy" /> : <span className="btxt">{b.name}</span>}</div>
                <b>{b.name}</b><span>{b.desc[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BLOG ---------------- */}
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={c.blogEyebrow} title={c.blogTitle} />
          <div className="post-grid">{posts.map((p) => <PostCard key={p.slug} p={p} lang={lang} />)}</div>
          <div style={{ textAlign: 'center', marginTop: 32 }}><a className="btn btn-ghost" href={href(lang, '/blog')}>{t.allPosts} <Icon name="arrow" size={16} /></a></div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow={c.faqEyebrow} title={t.faqTitle} />
          <Faq items={homeFaqs[lang]} />
        </div>
      </section>

      <CtaBand lang={lang} />
    </Shell>
  );
}
