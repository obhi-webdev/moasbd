import { site, waLink, stats, brands } from '../data/site';
import { services } from '../data/services';
import { testimonials, team, members, work, results, clientName, process, homeFaqs } from '../data/content';
import { postsBn } from '../data/blog-bn';
import { postsEn } from '../data/blog-en';
import { href, ui } from '../lib/i18n';
import { faqSchema } from '../lib/seo';
import Shell, { JsonLd } from '../components/Shell';
import { SecHead, ServiceCard, ReviewCard, PostCard, Faq, CtaBand, FaqCta, ClientChip, Stats, OrbitStats, ResultCard, TeamSection } from '../components/ui';
import PriceChart from '../components/PriceChart';
import { Icon, WhatsAppIcon, FacebookIcon, InstagramIcon, GoogleIcon } from '../components/Icons';

const copy = {
  bn: {
    h1a: 'ব্যবসা বাড়ানোর',
    h1b: 'ডিজিটাল মার্কেটিং',
    h1c: 'এজেন্সি',
    since: ['২০১৭ থেকে', 'ময়মনসিংহ, বাংলাদেশ'],
    chip: '৩৫০০+ ক্লায়েন্টের আস্থা',
    lead: 'ফেসবুক অ্যাড, ব্র্যান্ডিং, ওয়েবসাইট, SEO আর কনটেন্ট — এক টিমে, এক জায়গায়। MOAS BD আপনার ব্যবসাকে অনলাইনে বড় করে, প্রমাণসহ।',
    panelBig: '৩৫০০+',
    panelBigTxt: 'ব্যবসা আমাদের সাথে অনলাইনে বড় হয়েছে',
    panelPill: 'রেজাল্ট-ড্রিভেন',
    panelRight: 'ফেসবুক, ইনস্টাগ্রাম আর গুগল — যেখানে আপনার কাস্টমার',
    panelRightPill: 'মাল্টি-প্ল্যাটফর্ম মার্কেটিং',
    ok: 'আমাদের অফিস',
    moreTeam: 'বাকি টিম',
    moreTeamSub: '১৭ জনের টিম দেখুন',
    fpTitle: 'প্রতিটি ব্যবসার জন্য আলাদা প্ল্যান',
    fpSub: 'ফ্যাশন, কলেজ, ফুড, বিউটি, গিফট শপ — যেসব ব্যবসার পেজ আমরা সামলেছি তার কয়েকটি।',
    marquee: 'যেসব ব্র্যান্ড MOAS BD-র সাথে কাজ করছে',
    svcEyebrow: 'সার্ভিস',
    svcTitle: <>ফেসবুক অ্যাড থেকে ওয়েবসাইট, <span className="muted">পুরো মার্কেটিং এক টিমে</span></>,
    svcLead: 'পেজ সাজানো, কনটেন্ট, অ্যাড, ওয়েবসাইট আর গুগল র‍্যাংকিং — আলাদা আলাদা লোকের কাছে যেতে হয় না। একই টিম কাজ করে, তাই প্ল্যান আর রিপোর্টও থাকে এক জায়গায়।',
    resEyebrow: 'আসল রেজাল্ট',
    resTitle: <>যা বলি, <span className="muted">তার প্রমাণ দেখাই</span></>,
    resLead: 'নভেম্বর–ডিসেম্বর ২০২৬-এ আমাদের Meta Ads Manager থেকে নেওয়া ডেটা। যেকোনো কার্ডে ক্লিক করলে আসল স্ক্রিনশট খুলবে।',
    resNote: 'ফলাফল প্রোডাক্ট, অফার, বাজেট ও সময়ের ওপর নির্ভর করে; প্রতিটি ব্যবসার রেজাল্ট আলাদা হতে পারে।',
    pkgEyebrow: 'প্যাকেজ ও দাম',
    pkgTitle: 'আপনার বাজেটে কোন প্যাকেজ',
    pkgLead: 'ক্যাটাগরি বেছে নিন, দাম দেখুন, এক ক্লিকে WhatsApp-এ অর্ডার করুন।',
    officeEyebrow: 'আমাদের অফিস',
    officeTitle: <>অনলাইনে কাজ, <span className="muted">কিন্তু অফিসটা আসল</span></>,
    officeLead: 'নিজস্ব অফিস, স্টুডিও আর ফুল-টাইম টিম। যেকোনো দিন এসে চা খেতে খেতে আপনার ব্যবসা নিয়ে কথা বলতে পারেন।',
    whyEyebrow: 'কেন MOAS BD',
    whyTitle: <>শুধু অ্যাড চালাই না, <span className="muted">ব্যবসা বুঝে কাজ করি</span></>,
    why: [
      { ic: 'building', t: 'নিজস্ব অফিস ও টিম', d: 'নিজস্ব অফিস আর ১৭ জনের ফুল-টাইম টিম। ফ্রিল্যান্সারের ওপর নির্ভর করি না।' },
      { ic: 'chart', t: 'প্রতি মাসে ২০০–৩০০ অ্যাড', d: 'অনেক ইন্ডাস্ট্রির ডেটা দেখে জানি কোন অফার, অডিয়েন্স আর ক্রিয়েটিভ কাজ করে।' },
      { ic: 'camera', t: 'ইন-হাউস প্রোডাকশন', d: 'MOAS Creative স্টুডিওতে কনটেন্ট, রিলস আর ভিডিও — সময়মতো, নিজেদের হাতে।' },
      { ic: 'shield', t: 'স্বচ্ছ হিসাব', d: 'ডলার রেট, খরচ আর রেজাল্ট পরিষ্কার রিপোর্টে। পেজ আর অ্যাকাউন্টের মালিক আপনিই।' },
    ],
    procEyebrow: 'প্রসেস',
    procTitle: 'চার ধাপে কাজ শুরু',
    revEyebrow: 'ক্লায়েন্টদের কথা',
    revTitle: <>যাদের সাথে কাজ করেছি, <span className="muted">তারাই বলছেন</span></>,
    revBadge: 'ফেসবুকে ১০০% রেকমেন্ড · ৪২+ রিভিউ',
    teamEyebrow: 'লিডারশিপ টিম',
    teamTitle: 'MOAS BD-র নেতৃত্বে',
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
    since: ['Since 2017', 'Mymensingh, Bangladesh'],
    chip: 'Trusted by 3500+ clients',
    lead: 'Facebook ads, branding, websites, SEO and content — one team, one place. MOAS BD grows your business online, with proof.',
    panelBig: '3500+',
    panelBigTxt: 'businesses have grown online with us',
    panelPill: 'Results driven',
    panelRight: 'Facebook, Instagram and Google — wherever your customers are',
    panelRightPill: 'Multi-platform marketing',
    ok: 'Our office',
    moreTeam: 'Full team',
    moreTeamSub: 'Meet all 17 people',
    fpTitle: 'A different plan for every business',
    fpSub: 'Fashion, colleges, food, beauty, gift shops — a few of the pages we have handled.',
    marquee: 'Brands working with MOAS BD',
    svcEyebrow: 'Services',
    svcTitle: <>From Facebook ads to websites, <span className="muted">all your marketing in one team</span></>,
    svcLead: 'Page setup, content, ads, websites and Google rankings — no juggling freelancers. One team does the work, so the plan and the reporting stay in one place.',
    resEyebrow: 'Real results',
    resTitle: <>We don’t just claim it, <span className="muted">we show the proof</span></>,
    resLead: 'Data from our Meta Ads Manager, Nov–Dec 2026. Click any card to see the original screenshot.',
    resNote: 'Results depend on product, offer, budget and timing; every business is different.',
    pkgEyebrow: 'Packages & pricing',
    pkgTitle: 'Which package fits your budget',
    pkgLead: 'Pick a category, see the price, order on WhatsApp in one click.',
    officeEyebrow: 'Our office',
    officeTitle: <>We work online, <span className="muted">but the office is real</span></>,
    officeLead: 'Our own office, studio and full-time team. Drop by any day and talk business over tea.',
    whyEyebrow: 'Why MOAS BD',
    whyTitle: <>We don’t just run ads, <span className="muted">we understand businesses</span></>,
    why: [
      { ic: 'building', t: 'Real office & team', d: 'Our own office and a 17-person full-time team — no outsourcing to freelancers.' },
      { ic: 'chart', t: '200–300 ads every month', d: 'Cross-industry data tells us which offers, audiences and creatives work.' },
      { ic: 'camera', t: 'In-house production', d: 'Content, reels and video from our own studio, MOAS Creative.' },
      { ic: 'shield', t: 'Transparent reporting', d: 'Clear dollar rate, spend and results. Your page and accounts stay yours.' },
    ],
    procEyebrow: 'Process',
    procTitle: 'Get started in four steps',
    revEyebrow: 'Client voices',
    revTitle: <>Don’t take our word for it, <span className="muted">take theirs</span></>,
    revBadge: '100% recommend on Facebook · 42+ reviews',
    teamEyebrow: 'Team',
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

// Desktop positions + scroll speed for the floating client cards
const floatPos = [
  { slug: 'hodo', left: '5%', top: '6%', r: '-6deg', tag: 0, sp: 1.2 },
  { slug: 'cbst', left: '3%', top: '52%', r: '5deg', tag: 1, sp: 0.6 },
  { slug: 'gofood-mymensingh', left: '22%', top: '64%', r: '-3deg', tag: 2, sp: 1.5 },
  { slug: 'glow-wellness', left: '79%', top: '7%', r: '6deg', tag: 3, sp: 0.9 },
  { slug: 'signature-lifestyle', left: '81%', top: '50%', r: '-5deg', tag: 4, sp: 1.3 },
  { slug: 'gift-city', left: '61%', top: '64%', r: '4deg', tag: 5, sp: 0.7 },
];

export default function HomeView({ lang }) {
  const c = copy[lang];
  const t = ui[lang];
  const posts = (lang === 'en' ? postsEn : postsBn).slice(0, 3);
  const clients = [];
  const seen = new Set();
  [...results.filter((r) => typeof r.client === 'string').map((r) => ({ name: r.client, logo: r.logo })), ...work.map((w) => ({ name: w.name, logo: w.logo }))].forEach((x) => {
    if (!seen.has(x.name)) { seen.add(x.name); clients.push(x); }
  });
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
          <h1 className="hero-title">
            <span className="row w1">{c.h1a} <span className="since" data-l1={c.since[0]} data-l2={c.since[1]} aria-hidden="true" /></span>{' '}
            <span className="row w2">{c.h1b}</span>{' '}
            <span className="row w3"><span className="pill-word">{c.h1c}</span><span className="tagchip" data-t={c.chip} aria-hidden="true" /></span>
          </h1>
          <p className="lead hero-lead">{c.lead}</p>
          <div className="hero-ctas hero-lead">
            <a className="btn btn-primary" href={waLink(t.waText)} target="_blank" rel="noopener">{t.cta}<span className="bubble"><WhatsAppIcon size={16} /></span></a>
            <a className="btn btn-ghost" href={href(lang, '/services')}>{t.viewServices}<span className="bubble"><Icon name="arrow" size={16} /></span></a>
          </div>

          {/* showcase panel */}
          <div className="showcase">
            <div className="portrait">
              <span className="ring" aria-hidden="true" />
              <img src="/office/signboard.webp" alt={lang === 'en' ? 'MOAS BD office signboard' : 'MOAS BD অফিসের সাইনবোর্ড'} width="260" height="260" style={{ objectPosition: '28% 30%' }} />
              <span className="ok"><span className="live" />{c.ok}</span>
              <span className="orb o1" aria-hidden="true"><FacebookIcon size={16} /></span>
              <span className="orb o2" aria-hidden="true"><InstagramIcon size={16} /></span>
              <span className="orb o3" aria-hidden="true"><GoogleIcon size={16} /></span>
            </div>
            <div className="panel reveal">
              <div className="panel-top">
                <div>
                  <div className="big"><span className="b" data-count="3500" data-suffix="+" data-bn={lang === 'bn' ? '1' : '0'}>{c.panelBig}</span><span>{c.panelBigTxt}</span></div>
                  <span className="soft-pill">{c.panelPill}</span>
                </div>
                <div aria-hidden="true" />
                <div className="right">
                  <div className="socials-row">
                    <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook" style={{ background: '#1877f2' }}><FacebookIcon /></a>
                    <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" style={{ background: 'linear-gradient(45deg,#f9a825,#e1306c,#833ab4)' }}><InstagramIcon /></a>
                    <a href={site.social.googleBusiness} target="_blank" rel="noopener" aria-label="Google" style={{ background: '#fff', color: '#4285f4', border: '1px solid var(--line)' }}><GoogleIcon /></a>
                  </div>
                  <span style={{ fontSize: 13.5, color: 'var(--ink-2)', maxWidth: 230 }}>{c.panelRight}</span>
                  <span className="soft-pill" style={{ marginTop: 0 }}>{c.panelRightPill}</span>
                </div>
              </div>
              <div className="mini-row">
                {team.map((m) => (
                  <a key={m.name} className="mini" href="#team-section">
                    <img src={m.img} alt={m.name} width="44" height="44" loading="lazy" />
                    <span><span className="b">{m.name}</span><small>{m.role[lang]}</small></span>
                    <span className="go"><Icon name="arrow" size={16} /></span>
                  </a>
                ))}
                <a className="mini mini-more" href="#team">
                  <span className="plus"><Icon name="users" size={18} /></span>
                  <span><span className="b">{c.moreTeam}</span><small>{c.moreTeamSub}</small></span>
                  <span className="go"><Icon name="plus" size={16} /></span>
                </a>
              </div>
            </div>

            {/* floating client work */}
            <div className="float-panel">
              <i className="ghost" style={{ width: 120, height: 120, left: '38%', top: 30 }} aria-hidden="true" />
              <i className="ghost" style={{ width: 180, height: 90, right: '30%', bottom: 40 }} aria-hidden="true" />
              <i className="ghost" style={{ width: 90, height: 90, left: '30%', bottom: 90 }} aria-hidden="true" />
              <div className="fp-copy reveal">
                <h2>{c.fpTitle}</h2>
                <p className="sub">{c.fpSub}</p>
                <a className="btn btn-ghost btn-sm" style={{ marginTop: 20, position: 'relative', zIndex: 2 }} href={href(lang, '/portfolio')}>{c.allWork} <Icon name="arrow" size={16} /></a>
              </div>
              <div className="fc-scroll">
                {floatPos.map((f, i) => {
                  const w = workBySlug[f.slug];
                  return (
                    <figure key={f.slug} className="fcard pop" data-parallax={f.sp} style={{ left: f.left, top: f.top, '--r': f.r, '--i': i, margin: 0 }}>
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
          {[...clients, ...clients].map((x, i) => <span key={i} aria-hidden={i >= clients.length}><ClientChip name={x.name} logo={x.logo} /></span>)}
        </div>
      </div>

      {/* ---------------- STATS ---------------- */}
      <section className="section tight">
        <div className="container">
          <OrbitStats items={stats} lang={lang} />
          <div className="ob-under reveal">
            <h2>{lang === 'en' ? <>Growing Bangladeshi businesses online <em>for 9 years</em></> : <>৯ বছর ধরে বাংলাদেশের ব্যবসাকে <em>অনলাইনে বড় করছি</em></>}</h2>
            <div className="ob-links">
              <a href={href(lang, '/services/facebook-ads')}><Icon name="target" size={18} />{lang === 'en' ? 'Facebook ads' : 'ফেসবুক অ্যাড'}</a>
              <a href={href(lang, '/services/page-makeover')}><Icon name="sparkle" size={18} />{lang === 'en' ? 'Page makeover' : 'পেজ মেকওভার'}</a>
              <a href={href(lang, '/pricing')}><Icon name="chart" size={18} />{lang === 'en' ? 'Packages & prices' : 'প্যাকেজ ও দাম'}</a>
              <a href={href(lang, '/contact')}><Icon name="phone" size={18} />{lang === 'en' ? 'Contact' : 'যোগাযোগ'}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="section" id="services">
        <div className="container">
          <SecHead eyebrow={c.svcEyebrow} title={c.svcTitle} lead={c.svcLead} />
          <div className="svc-grid" data-stagger>{services.map((s) => <ServiceCard key={s.slug} s={s} lang={lang} />)}</div>
        </div>
      </section>

      {/* ---------------- RESULTS ---------------- */}
      <section className="section res-sec">
        <div className="container">
          <div className="res-head">
            <SecHead eyebrow={c.resEyebrow} title={c.resTitle} lead={c.resLead} left />
            <div className="res-sum reveal">
              <div><span className="b">{lang === 'en' ? '13,391' : '১৩,৩৯১'}</span><span>{lang === 'en' ? 'messages' : 'মেসেজ'}</span></div>
              <div><span className="b">{lang === 'en' ? '422' : '৪২২'}</span><span>{lang === 'en' ? 'website orders' : 'ওয়েবসাইট অর্ডার'}</span></div>
              <div><span className="b">$0.03</span><span>{lang === 'en' ? 'lowest per message' : 'সর্বনিম্ন প্রতি মেসেজ'}</span></div>
            </div>
          </div>
          <div className="res-grid" data-stagger>
            {results.map((r, i) => <ResultCard key={i} r={r} lang={lang} name={clientName(r, lang)} />)}
          </div>
          <p className="res-note">{c.resNote}</p>
        </div>
      </section>

      {/* ---------------- PACKAGES ---------------- */}
      <section className="section" id="packages">
        <div className="container">
          <SecHead eyebrow={c.pkgEyebrow} title={c.pkgTitle} lead={c.pkgLead} />
          <div className="reveal"><PriceChart lang={lang} /></div>
        </div>
      </section>

      {/* ---------------- WHY US + OFFICE ---------------- */}
      <section className="section section-soft">
        <div className="container split">
          <div className="photo-stack reveal">
            <img className="tall" src="/office/signboard.webp" alt={lang === 'en' ? 'MOAS BD office signboard' : 'MOAS BD অফিসের সাইনবোর্ড'} width="600" height="800" loading="lazy" />
            <img className="short" src="/office/team-moment.webp" alt={lang === 'en' ? 'MOAS BD team' : 'MOAS BD টিম'} width="400" height="400" loading="lazy" />
            <div className="badge-card"><span className="b" data-count="17" data-suffix="+" data-bn={lang === 'bn' ? '1' : '0'}>{lang === 'en' ? '17+' : '১৭+'}</span><span>{lang === 'en' ? 'full-time team members' : 'জনের ফুল-টাইম টিম'}</span></div>
          </div>
          <div>
            <SecHead left eyebrow={c.whyEyebrow} title={c.whyTitle} />
            <div className="feat-list" data-stagger>
              {c.why.map((w) => (
                <div className="feat reveal" key={w.t}><span className="ic"><Icon name={w.ic} /></span><div><h3>{w.t}</h3><p>{w.d}</p></div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow={c.procEyebrow} title={c.procTitle} />
          <div className="steps" data-stagger>{process[lang].map((s) => <div className="step reveal" key={s.t}><h3>{s.t}</h3><p>{s.d}</p></div>)}</div>
        </div>
      </section>

      {/* ---------------- REVIEWS ---------------- */}
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={c.revEyebrow} title={c.revTitle} />
          <div className="badge-row reveal">
            <a className="review-badge" href={href(lang, '/testimonials')}><span className="stars">★★★★★</span>{c.revBadge}</a>
          </div>
          <div className="reviews">{testimonials.slice(0, 6).map((r) => <ReviewCard key={r.name} r={r} lang={lang} />)}</div>
          <div style={{ textAlign: 'center', marginTop: 8 }}><a className="btn btn-ghost" href={href(lang, '/testimonials')}>{c.allReviews} <Icon name="arrow" size={16} /></a></div>
        </div>
      </section>

      {/* ---------------- TEAM ---------------- */}
      <section className="section" id="team-section">
        <div className="container">
          <SecHead eyebrow={c.teamEyebrow} title={c.teamTitle} />
          <TeamSection team={team} members={members} lang={lang} />
        </div>
      </section>

      {/* ---------------- OFFICE GALLERY ---------------- */}
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={c.officeEyebrow} title={c.officeTitle} lead={c.officeLead} />
          <div className="gallery" data-stagger>
            <img className="reveal g1" src="/office/office-front.webp" alt={lang === 'en' ? 'MOAS BD office from the street' : 'রাস্তা থেকে MOAS BD অফিস'} width="600" height="800" loading="lazy" />
            <img className="reveal g2" src="/office/team-moment.webp" alt={lang === 'en' ? 'Team discussion at MOAS BD' : 'MOAS BD টিমের আলোচনা'} width="800" height="600" loading="lazy" />
            <img className="reveal g3" src="/office/at-work.webp" alt={lang === 'en' ? 'Planning a client campaign' : 'ক্লায়েন্টের ক্যাম্পেইন প্ল্যান'} width="600" height="800" loading="lazy" />
            <div className="reveal g4 office-card">
              <Icon name="pin" size={22} />
              <span className="b">{lang === 'en' ? `${site.address.street}, ${site.address.city}` : `${site.address.streetBn}, ${site.address.cityBn}`}</span>
              <span>{site.hours[lang]}</span>
              <a className="btn btn-primary btn-sm" href={site.social.googleBusiness} target="_blank" rel="noopener">{lang === 'en' ? 'Get directions' : 'ম্যাপে দেখুন'} <Icon name="arrow" size={14} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- GROUP BRANDS ---------------- */}
      <section className="section">
        <div className="container">
          <SecHead eyebrow={c.brandsEyebrow} title={c.brandsTitle} />
          <div className="brands" data-stagger>
            {brands.map((b) => (
              <div className="brand reveal" key={b.name}>
                <div className="bimg">{b.img ? <img src={b.img} alt={`${b.name} logo`} loading="lazy" /> : <span className="btxt">{b.name}</span>}</div>
                <span className="b">{b.name}</span><span>{b.desc[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BLOG ---------------- */}
      <section className="section section-soft">
        <div className="container">
          <SecHead eyebrow={c.blogEyebrow} title={c.blogTitle} />
          <div className="post-grid" data-stagger>{posts.map((p) => <PostCard key={p.slug} p={p} lang={lang} />)}</div>
          <div style={{ textAlign: 'center', marginTop: 24 }}><a className="btn btn-ghost" href={href(lang, '/blog')}>{t.allPosts} <Icon name="arrow" size={16} /></a></div>
        </div>
      </section>

      {/* ---------------- About MOAS BD (plain text for readers and search engines) ---------------- */}
      <section className="section about-txt">
        <div className="container at-grid">
          <h2 className="h-section reveal">{lang === 'en' ? 'MOAS BD — a digital marketing agency in Bangladesh' : 'MOAS BD — বাংলাদেশের ডিজিটাল মার্কেটিং এজেন্সি'}</h2>
          <div className="at-copy reveal">
            {lang === 'en' ? (
              <>
                <p>MOAS BD is a digital marketing and branding agency that has been helping Bangladeshi businesses grow online since 2017. Our office is on R.K Mission Road in Mymensingh, and we work with clients in Dhaka and every part of the country.</p>
                <p>Our main work is Facebook and Instagram advertising, Facebook page makeovers, branding, websites and SEO. Before running any ad, we study the product, the customer and the competitors, then plan the campaign and report the results with Ads Manager screenshots.</p>
              </>
            ) : (
              <>
                <p>MOAS BD (মোয়াস বিডি) ২০১৭ সাল থেকে বাংলাদেশের ব্যবসাকে অনলাইনে বড় করতে কাজ করছে। আমাদের অফিস ময়মনসিংহের আর.কে মিশন রোডে, আর ঢাকা সহ দেশের প্রায় সব জেলার ক্লায়েন্টের সাথে আমরা অনলাইনে কাজ করি। এ পর্যন্ত ৩৫০০-এর বেশি ক্লায়েন্ট আর ২০০-এর বেশি ব্র্যান্ডের সাথে কাজ করার অভিজ্ঞতা হয়েছে।</p>
                <p>আমাদের মূল কাজ ফেসবুক ও ইনস্টাগ্রাম অ্যাড, ফেসবুক পেজ মেকওভার, ব্র্যান্ডিং, ওয়েবসাইট তৈরি আর SEO। কোনো অ্যাড চালানোর আগে আমরা প্রোডাক্ট, কাস্টমার আর প্রতিযোগীদের বুঝে নিই, তারপর পরিকল্পনা করে ক্যাম্পেইন চালাই। কাজ শেষে প্রতিটা রেজাল্ট Ads Manager-এর স্ক্রিনশটসহ রিপোর্ট করি, যাতে আপনি নিজের চোখে দেখতে পারেন টাকা কোথায় খরচ হলো আর কী ফল এলো।</p>
                <p>নতুন উদ্যোক্তা হোক বা প্রতিষ্ঠিত ব্র্যান্ড, ছোট বাজেট দিয়েও আমাদের সাথে শুরু করা যায়। ফেসবুক অ্যাডের প্যাকেজ ৩,২০০ টাকা থেকে শুরু, আর পেজ মেকওভার ৩,৫০০ টাকা থেকে। কোন প্যাকেজ আপনার জন্য ঠিক, তা জানতে WhatsApp-এ পেজের লিংক পাঠালেই আমাদের টিম ফ্রি পরামর্শ দেবে।</p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ---------------- FAQ + next step ---------------- */}
      <FaqCta lang={lang} items={homeFaqs[lang]} title={t.faqTitle} eyebrow={c.faqEyebrow} />
    </Shell>
  );
}
