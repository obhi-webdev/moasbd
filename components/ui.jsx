import { waLink, site } from '../data/site';
import { href, ui } from '../lib/i18n';
import { Icon, WhatsAppIcon } from './Icons';
import PostCover from './PostCover';

// 7 -> ৭ on Bangla pages
export const num = (n, lang) => (lang === 'en' ? String(n) : String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]));

export function Crumbs({ lang, items }) {
  // items: [{ name, path }] — last item is current page
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href={href(lang, '/')}>{ui[lang].breadcrumbHome}</a>
      {items.map((it, i) => (
        <span key={i} style={{ display: 'contents' }}>
          <span aria-hidden="true">/</span>
          {i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <a href={href(lang, it.path)}>{it.name}</a>}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({ lang, crumbs, eyebrow, title, lead, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="inner">
          {crumbs && <Crumbs lang={lang} items={crumbs} />}
          {eyebrow && <span className="eyebrow"><span className="dot" />{eyebrow}</span>}
          <h1 className="h-display" style={{ fontSize: 'clamp(32px,5vw,56px)' }}>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function SecHead({ eyebrow, title, lead, left, dark }) {
  return (
    <div className={`sec-head reveal${left ? ' left' : ''}`}>
      {eyebrow && <span className="eyebrow"><span className="dot" />{eyebrow}</span>}
      <h2 className="h-section">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function ServiceCard({ s, lang }) {
  const d = s[lang];
  return (
    <article className={`svc tone-${s.tone} reveal`}>
      <span className="ico"><Icon name={s.icon} size={26} /></span>
      <h3><a className="stretch" href={href(lang, `/services/${s.slug}`)}>{d.name}</a></h3>
      <p>{d.short}</p>
      <span className="more" aria-hidden="true"><i><Icon name="arrow" size={14} stroke={2.2} /></i>{ui[lang].learnMore}</span>
      <Icon name={s.icon} className="glyph" stroke={1.2} />
    </article>
  );
}

export function ReviewCard({ r, lang }) {
  return (
    <figure className="review" style={{ margin: '0 0 16px' }}>
      <div className="review-head">
        <span className="avatar-init" aria-hidden="true">{[...r.name][0]}</span>
        <div>
          <span className="b">{r.name}</span>
          <small><span className="rec">●</span>{lang === 'en' ? 'recommends MOAS BD' : 'MOAS BD-কে রেকমেন্ড করেছেন'} · {r.role[lang]}</small>
        </div>
      </div>
      <blockquote style={{ margin: 0 }}><p>{r.text}</p></blockquote>
    </figure>
  );
}

export function PostCard({ p, lang, views = null }) {
  return (
    <article className="post-card reveal">
      <div className="pc-cover"><PostCover p={p} lang={lang} /></div>
      <div className="post-meta"><span className="tag">{p.cat}</span><span>{num(p.readMin, lang)} {ui[lang].minRead}</span>{views > 0 && <span className="pc-views">· {num(Number(views).toLocaleString('en-IN'), lang)} {lang === 'en' ? 'reads' : 'বার পড়া'}</span>}</div>
      <p className="pc-title"><a className="stretch" href={href(lang, `/blog/${p.slug}`)}>{p.title}</a></p>
      <p>{p.excerpt}</p>
      <span className="link-arrow" aria-hidden="true">{ui[lang].readMore} <Icon name="arrow" size={16} /></span>
    </article>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={i} open={i === 0}>
          <summary>{f.q}<span className="pm"><Icon name="plus" size={16} /></span></summary>
          <div className="ans">{f.a}</div>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ lang }) {
  const t = ui[lang].ctaBand;
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="cta-band reveal">
          <h2>{t.title}</h2>
          <p>{t.sub}</p>
          <button type="button" className="btn btn-white" data-wa={ui[lang].waText}><WhatsAppIcon size={20} /> {t.btn}</button>
          <span className="call">{t.call} <a href={`tel:${site.phoneOffice}`}>{site.phoneOfficeDisplay}</a></span>
        </div>
      </div>
    </section>
  );
}

// ---------- Client chip: logo if available, otherwise a coloured monogram ----------
const hues = [18, 200, 145, 280, 340, 45, 230, 170];
export function ClientChip({ name, logo }) {
  const h = hues[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % hues.length];
  return (
    <span className="cchip">
      {logo ? (
        <img src={logo} alt="" width="34" height="34" loading="lazy" />
      ) : (
        <span className="mono" style={{ background: `hsl(${h} 85% 94%)`, color: `hsl(${h} 70% 38%)` }}>{[...name][0]}</span>
      )}
      <span className="cname">{name}</span>
    </span>
  );
}

// ---------- Stats: bento cards with count-up, progress bar and a drawn sparkline ----------
const sparks = [
  'M2 40 C 20 38, 30 30, 46 30 S 70 18, 86 14 S 108 6, 118 4',
  'M2 42 L 18 36 L 32 38 L 48 26 L 64 28 L 80 16 L 96 18 L 118 4',
  'M2 38 C 16 40, 24 26, 40 28 S 60 34, 74 20 S 100 12, 118 6',
  'M2 44 C 24 42, 40 36, 58 30 S 92 10, 118 6',
];
export function Stats({ items, lang }) {
  const fill = [90, 100, 75, 85];
  return (
    <div className="stat-grid" data-stagger>
      {items.map((s, i) => {
        const Tag = s.proof ? 'a' : 'div';
        const props = s.proof ? { href: s.proof, target: '_blank', rel: 'noopener' } : {};
        return (
          <Tag key={i} className={`stat2 reveal${i === 0 ? ' s-hero' : ''}`} {...props} style={{ '--fill': `${fill[i % 4]}%` }}>
            <svg className="spark" viewBox="0 0 120 48" aria-hidden="true"><path d={sparks[i % 4]} /></svg>
            <span className="si"><Icon name={s.icon} size={20} /></span>
            <span className="b" data-count={s.count} data-suffix={s.suffix} data-bn={lang === 'bn' ? '1' : '0'}>{s.value[lang]}</span>
            <span className="sl">{s.label[lang]}</span>
            <span className="sbar" aria-hidden="true"><i /></span>
            <span className="sn">{s.note[lang]}</span>
          </Tag>
        );
      })}
    </div>
  );
}

// ---------- Home numbers: two arcs with floating client/achievement chips ----------
const OW = 1200, OH = 560, OCX = 600, OCY = 560, OR1 = 470, OR2 = 370;
const opos = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return { left: `${(((OCX + r * Math.cos(a)) / OW) * 100).toFixed(2)}%`, top: `${(((OCY - r * Math.sin(a)) / OH) * 100).toFixed(2)}%` };
};
const OIcon = {
  fb: <svg viewBox="0 0 24 24" width="17" height="17" fill="#1877f2" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" /></svg>,
  ig: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#e1306c" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#e1306c" /></svg>,
  gg: <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285f4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.5z" /><path fill="#34a853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7A10 10 0 0 0 12 22z" /><path fill="#fbbc05" d="M6.2 13.6a6 6 0 0 1 0-3.8V7.1H2.7a10 10 0 0 0 0 9.2z" /><path fill="#ea4335" d="M12 5.9c1.5 0 2.9.5 4 1.5l3-3A10 10 0 0 0 2.7 7.1l3.5 2.7C7 7.7 9.3 5.9 12 5.9z" /></svg>,
  ck: <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>,
  msg: <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg>,
};
const Mono = ({ ch, h, big }) => <span className={`ob-mono${big ? ' big' : ''}`} style={{ background: `hsl(${h} 85% 93%)`, color: `hsl(${h} 70% 36%)` }}>{ch}</span>;

export function OrbitStats({ items, lang }) {
  const en = lang === 'en';
  const L = (bn, e) => (en ? e : bn);
  // [radius, angle, content, hideOnMobile]
  const chips = [
    [OR1, 144, <span className="ob-chip ok"><i className="ob-ck">{OIcon.ck}</i>{L('ক্যাম্পেইন লাইভ', 'Campaigns live')}</span>, true],
    [OR1, 125, <span className="ob-tile">{OIcon.fb}<em>↑ {L('৪.৮K', '4.8K')}</em></span>, false],
    [OR1, 108, <span className="ob-tile sm">{OIcon.gg}</span>, true],
    [OR1, 90, <span className="ob-chip"><img src="/office/signboard.webp" alt={L('MOAS BD অফিস', 'MOAS BD office')} width="26" height="26" />MOAS BD {L('অফিস', 'office')}</span>, false],
    [OR1, 70, <span className="ob-chip">🏆 {L('২০০+ ব্র্যান্ড তৈরি', '200+ brands built')}</span>, true],
    [OR1, 52, <span className="ob-chip"><Mono ch="U" h={145} />Uunick</span>, false],
    [OR1, 35, <span className="ob-chip">{OIcon.msg}{L('৪,৮১২ মেসেজ', '4,812 messages')}</span>, true],
    [OR2, 126, <Mono ch="K" h={18} big />, false],
    [OR2, 107, <span className="ob-chip">💰 {L('$০.০৩ / মেসেজ', '$0.03 / message')}</span>, true],
    [OR2, 88, <span className="ob-chip"><Mono ch="A" h={280} />ARU</span>, true],
    [OR2, 70, <span className="ob-tile">{OIcon.ig}</span>, false],
    [OR2, 53, <span className="ob-dot">{OIcon.ck}</span>, false],
  ];
  return (
    <div className="orbit-wrap reveal">
      <div className="orbit">
        <svg className="ob-arcs" viewBox={`0 0 ${OW} ${OH}`} preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="obg" x1="0" x2="1"><stop offset="0" stopColor="#ff5c00" stopOpacity="0" /><stop offset="1" stopColor="#ff5c00" /></linearGradient></defs>
          <path className="ob-arc" d={`M ${OCX - OR1} ${OCY} A ${OR1} ${OR1} 0 0 1 ${OCX + OR1} ${OCY}`} />
          <path className="ob-arc a2" d={`M ${OCX - OR2} ${OCY} A ${OR2} ${OR2} 0 0 1 ${OCX + OR2} ${OCY}`} />
          <path className="ob-run" d={`M ${OCX - OR1} ${OCY} A ${OR1} ${OR1} 0 0 1 ${OCX + OR1} ${OCY}`} />
        </svg>
        {chips.map(([r, d, el, hide], i) => (
          <div key={i} className={`ob-o${hide ? ' m-hide' : ''}`} style={{ ...opos(r, d), '--od': `${(i * 0.09).toFixed(2)}s`, '--of': `${4 + (i % 4)}s` }} aria-hidden="true">{el}</div>
        ))}
      </div>
      <div className="ob-nums">
        {items.map((s, i) => {
          const Tag = s.proof ? 'a' : 'div';
          const props = s.proof ? { href: s.proof, target: '_blank', rel: 'noopener' } : {};
          const shown = s.value[lang].replace(/[+K]$/, '');
          return (
            <Tag key={i} className="ob-num" {...props}>
              <span className="b"><span data-count={s.count} data-bn={en ? '0' : '1'}>{shown}</span><i>{s.suffix}</i></span>
              <small>{s.label[lang]}</small>
            </Tag>
          );
        })}
      </div>
    </div>
  );
}

// ---------- FAQ on one side, "next step" call-to-action card on the other ----------
export function FaqCta({ lang, items, title, eyebrow = 'FAQ' }) {
  const t = ui[lang].ctaBand;
  const en = lang === 'en';
  const points = en
    ? ['Free first consultation', 'Clear plan & price before we start', 'Reports with Ads Manager proof']
    : ['প্রথম পরামর্শ ফ্রি', 'কাজের আগেই পরিষ্কার প্ল্যান ও দাম', 'Ads Manager-এর প্রমাণসহ রিপোর্ট'];
  return (
    <section className="section">
      <div className="container">
        <SecHead eyebrow={eyebrow} title={title} left />
        <div className="faq-cta">
        <div>
          <Faq items={items} />
        </div>
        <aside className="next-card reveal">
          <span className="nc-tag">{en ? 'Next step' : 'পরের ধাপ'}</span>
          <h2>{t.title}</h2>
          <p>{t.sub}</p>
          <ul>{points.map((x) => <li key={x}><Icon name="check" size={16} stroke={2.6} />{x}</li>)}</ul>
          <button type="button" className="btn btn-white" data-wa={ui[lang].waText}><WhatsAppIcon size={20} /> {t.btn}</button>
          <span className="call">{t.call} <a href={`tel:${site.phoneOffice}`}>{site.phoneOfficeDisplay}</a></span>
        </aside>
        </div>
      </div>
    </section>
  );
}

// ---------- Result card: client, big number, two figures and the real Ads Manager row (click = full screenshot) ----------
const resHue = (name) => [18, 200, 145, 280, 340, 45, 230, 170][[...name].reduce((x, c) => x + c.charCodeAt(0), 0) % 8];
export function ResultCard({ r, lang, name }) {
  const en = lang === 'en';
  const title = `${name} — ${r.value[lang]} ${r.metric[lang]} (${r.cost[lang]})`;
  const h = resHue(name);
  return (
    <button type="button" className="res2 reveal" data-proof={r.proof} data-proof-title={title}>
      <span className="r2-top">
        <span className="r2-mono" style={{ background: `hsl(${h} 85% 93%)`, color: `hsl(${h} 70% 36%)` }}>{[...name][0]}</span>
        <span className="r2-who"><span className="b">{name}</span><small>{r.ind[lang]}</small></span>
      </span>
      <span className="r2-val">{r.value[lang]}</span>
      <span className="r2-metric">{r.metric[lang]}</span>
      <span className="r2-foot">
        <span className="r2-cost">{r.cost[lang]}</span>
        <span className="r2-cta"><Icon name="camera" size={15} />{en ? 'Screenshot' : 'স্ক্রিনশট'}</span>
      </span>
    </button>
  );
}

// ---------- Leaders + rest of the team ----------
export function TeamSection({ team, members, lang }) {
  const en = lang === 'en';
  return (
    <>
      <div className="team-grid" data-stagger>
        {team.map((m, i) => (
          <figure className={`member reveal${i === 1 ? ' mid' : ''}`} key={m.name} style={{ margin: 0 }}>
            <img src={m.img} alt={`${m.name} — ${m.role[lang]}, MOAS BD`} width="600" height="800" loading="lazy" />
            <figcaption className="member-info"><span className="role">{m.role[lang]}</span><span className="b">{m.name}</span><q>{m.quote}</q></figcaption>
          </figure>
        ))}
      </div>
      <div className="crew reveal" id="team">
        <div className="crew-head">
          <p className="crew-t">{en ? 'The rest of the team' : 'আমাদের বাকি টিম'}</p>
          <span>{en ? '17 full-time people across ads, design, video, web and support' : 'অ্যাড, ডিজাইন, ভিডিও, ওয়েব আর সাপোর্টে ১৭ জনের ফুল-টাইম টিম'}</span>
        </div>
        {members.length === 0 ? (
          <div className="crew-banner">
            <img src="/office/team-moment.webp" alt={en ? 'MOAS BD team at the office' : 'অফিসে MOAS BD টিম'} width="1400" height="1050" loading="lazy" />
            <div>
              <span className="b">{en ? 'Team MOAS BD' : 'টিম MOAS BD'}</span>
              <p>{en ? 'Strategists, designers, video editors, developers and support — the people who run your campaigns every day.' : 'স্ট্র্যাটেজিস্ট, ডিজাইনার, ভিডিও এডিটর, ডেভেলপার আর সাপোর্ট টিম — যারা প্রতিদিন আপনার ক্যাম্পেইন সামলান।'}</p>
            </div>
          </div>
        ) : (
          <div className="crew-row">
            {members.map((m) => (
              <div className="crew-card" key={m.name}>
                {m.img ? <img src={m.img} alt={m.name} width="88" height="88" loading="lazy" /> : <span className="crew-mono">{[...m.name][0]}</span>}
                <span className="b">{m.name}</span>
                <small>{m.role[lang]}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

// ---------- Home results: one featured result + compact list (replaces the 6-card grid on home) ----------
export function ResultsBoard({ items, lang, nameOf, moreHref }) {
  const en = lang === 'en';
  const [top, ...rest] = items;
  const topName = nameOf(top);
  const t = (r, n) => `${n} — ${r.value[lang]} ${r.metric[lang]} (${r.cost[lang]})`;
  return (
    <div className="rb reveal">
      <button type="button" className="rb-hero" data-proof={top.proof} data-proof-title={t(top, topName)}>
        <span className="rb-live"><i />{en ? 'Meta Ads Manager data' : 'Meta Ads Manager-এর ডেটা'}</span>
        <span className="rb-client"><span className="b">{topName}</span><small>{top.ind[lang]}</small></span>
        <span className="rb-big">{top.value[lang]}</span>
        <span className="rb-metric">{top.metric[lang]}</span>
        <span className="rb-bars" aria-hidden="true">{[38, 52, 46, 64, 58, 72, 80, 76, 92, 100].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />)}</span>
        <span className="rb-chips"><span>{top.cost[lang]}</span><span>{top.extra[lang]}</span></span>
        <span className="rb-see"><Icon name="camera" size={16} />{en ? 'View screenshot' : 'স্ক্রিনশট দেখুন'}<Icon name="arrow" size={14} stroke={2.2} /></span>
      </button>
      <div className="rb-list">
        {rest.map((r, i) => {
          const n = nameOf(r);
          const h = resHue(n);
          return (
            <button type="button" key={i} className={`rb-row${i > 2 ? ' m-hide' : ''}`} data-proof={r.proof} data-proof-title={t(r, n)}>
              <span className="rb-mono" style={{ background: `hsl(${h} 85% 93%)`, color: `hsl(${h} 70% 34%)` }}>{[...n][0]}</span>
              <span className="rb-who"><span className="b">{n}</span><small>{r.metric[lang]}</small></span>
              <span className="rb-num"><span className="b">{r.value[lang]}</span><small>{r.cost[lang]}</small></span>
              <span className="rb-go" aria-hidden="true"><Icon name="arrow" size={14} stroke={2.2} /></span>
            </button>
          );
        })}
        <a className="rb-more" href={moreHref}>{en ? 'See all results in our portfolio' : 'পোর্টফোলিওতে সব ফলাফল দেখুন'}<Icon name="arrow" size={14} stroke={2.2} /></a>
      </div>
    </div>
  );
}

// ---------- Home process: dark timeline ----------
const procIcons = ['chat', 'target', 'sparkle', 'chart'];
export function ProcessFlow({ steps, lang, tags }) {
  const en = lang === 'en';
  return (
    <div className="pf">
      <ol className="pf-list" data-stagger>
        {steps.map((s, i) => (
          <li className="pf-step reveal" key={s.t}>
            <span className="pf-node"><Icon name={procIcons[i % 4]} size={20} /></span>
            <span className="pf-no">{en ? `Step 0${i + 1}` : `ধাপ ০${'১২৩৪'[i]}`}</span>
            <p className="pf-t">{s.t}</p>
            <p>{s.d}</p>
            {tags && tags[i] && <span className="pf-tag">{tags[i]}</span>}
          </li>
        ))}
      </ol>
      <div className="pf-cta reveal">
        <p>{en ? 'The first step is free. Tell us about your business on WhatsApp.' : 'প্রথম ধাপটা ফ্রি। WhatsApp-এ আপনার ব্যবসার কথা জানান।'}</p>
        <button type="button" className="btn pf-btn" data-wa={en ? 'Hi MOAS BD, I would like a free consultation.' : 'আসসালামু আলাইকুম, আমি ফ্রি আলোচনা করতে চাই।'}><WhatsAppIcon size={18} />{en ? 'Start on WhatsApp' : 'WhatsApp-এ শুরু করুন'}</button>
      </div>
    </div>
  );
}

// ---------- Client logo strip (two rows scrolling in opposite directions) ----------
export function LogoWall({ logos, lang }) {
  if (!logos || logos.length === 0) return null;
  const half = Math.ceil(logos.length / 2);
  const rows = logos.length >= 10 ? [logos.slice(0, half), logos.slice(half)] : [logos];
  return (
    <div className="lw reveal">
      <div className="lw-head">
        <span className="lw-label">{lang === 'en' ? 'Brands we have worked with' : 'যেসব ব্র্যান্ডের সাথে কাজ করেছি'}</span>
        <span className="lw-count">{lang === 'en' ? '200+ brands built' : '২০০+ ব্র্যান্ড তৈরি'}</span>
      </div>
      {rows.map((row, r) => (
        <div className={`lw-track${r === 1 ? ' rev' : ''}`} key={r}>
          <div className="lw-move">
            {[...row, ...row].map((l, i) => (
              <figure className="lw-logo" key={i} aria-hidden={i >= row.length ? 'true' : undefined}>
                <img src={l.src} alt={`${l.name} logo`} loading="lazy" decoding="async" width="240" height="240" />
                <figcaption>{l.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
