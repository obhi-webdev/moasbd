import { waLink, site } from '../data/site';
import { href, ui } from '../lib/i18n';
import { Icon, WhatsAppIcon } from './Icons';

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
    <a href={href(lang, `/services/${s.slug}`)} className={`svc tone-${s.tone} reveal`}>
      <span className="ico"><Icon name={s.icon} size={26} /></span>
      <h3>{d.name}</h3>
      <p>{d.short}</p>
      <span className="more"><i><Icon name="arrow" size={14} stroke={2.2} /></i>{ui[lang].learnMore}</span>
      <Icon name={s.icon} className="glyph" stroke={1.2} />
    </a>
  );
}

export function ReviewCard({ r, lang }) {
  return (
    <figure className="review" style={{ margin: '0 0 16px' }}>
      <div className="review-head">
        <span className="avatar-init" aria-hidden="true">{[...r.name][0]}</span>
        <div>
          <b>{r.name}</b>
          <small><span className="rec">●</span>{lang === 'en' ? 'recommends MOAS BD' : 'MOAS BD-কে রেকমেন্ড করেছেন'} · {r.role[lang]}</small>
        </div>
      </div>
      <blockquote style={{ margin: 0 }}><p>{r.text}</p></blockquote>
    </figure>
  );
}

export function PostCard({ p, lang }) {
  return (
    <a href={href(lang, `/blog/${p.slug}`)} className="post-card reveal">
      <div className="post-meta"><span className="tag">{p.cat}</span><span>{num(p.readMin, lang)} {ui[lang].minRead}</span></div>
      <h3>{p.title}</h3>
      <p>{p.excerpt}</p>
      <span className="link-arrow">{ui[lang].readMore} <Icon name="arrow" size={16} /></span>
    </a>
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
          <a className="btn btn-white" href={waLink(ui[lang].waText)} target="_blank" rel="noopener"><WhatsAppIcon size={20} /> {t.btn}</a>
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
            <b data-count={s.count} data-suffix={s.suffix} data-bn={lang === 'bn' ? '1' : '0'}>{s.value[lang]}</b>
            <span className="sl">{s.label[lang]}</span>
            <span className="sbar" aria-hidden="true"><i /></span>
            <span className="sn">{s.note[lang]}</span>
          </Tag>
        );
      })}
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
      <div className="container faq-cta">
        <div>
          <SecHead eyebrow={eyebrow} title={title} left />
          <Faq items={items} />
        </div>
        <aside className="next-card reveal">
          <span className="nc-tag">{en ? 'Next step' : 'পরের ধাপ'}</span>
          <h2>{t.title}</h2>
          <p>{t.sub}</p>
          <ul>{points.map((x) => <li key={x}><Icon name="check" size={16} stroke={2.6} />{x}</li>)}</ul>
          <a className="btn btn-white" href={waLink(ui[lang].waText)} target="_blank" rel="noopener"><WhatsAppIcon size={20} /> {t.btn}</a>
          <span className="call">{t.call} <a href={`tel:${site.phoneOffice}`}>{site.phoneOfficeDisplay}</a></span>
        </aside>
      </div>
    </section>
  );
}

// ---------- Result card (click = Ads Manager screenshot) ----------
export function ResultCard({ r, lang, name }) {
  const title = `${name} — ${r.value[lang]} ${r.metric[lang]} (${r.cost[lang]})`;
  return (
    <button type="button" className="res reveal" data-proof={r.proof} data-proof-title={title}>
      <div className="res-top">
        <div><div className="res-client">{name}</div><div className="res-ind">{r.ind[lang]}</div></div>
        <span className="chip chip-hp">High performing</span>
      </div>
      <div><div className="res-val">{r.value[lang]}</div><div className="res-metric">{r.metric[lang]}</div></div>
      <div className="res-foot"><span className="chip chip-green">{r.cost[lang]}</span><span className="chip chip-soft">{r.extra[lang]}</span></div>
      <span className="res-proof"><Icon name="camera" size={15} />{lang === 'en' ? 'View Ads Manager proof' : 'Ads Manager-এর প্রমাণ দেখুন'}</span>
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
            <figcaption className="member-info"><span className="role">{m.role[lang]}</span><b>{m.name}</b><q>{m.quote}</q></figcaption>
          </figure>
        ))}
      </div>
      <div className="crew reveal" id="team">
        <div className="crew-head">
          <h3>{en ? 'The rest of the team' : 'আমাদের বাকি টিম'}</h3>
          <span>{en ? '17 full-time people across ads, design, video, web and support' : 'অ্যাড, ডিজাইন, ভিডিও, ওয়েব আর সাপোর্টে ১৭ জনের ফুল-টাইম টিম'}</span>
        </div>
        {members.length === 0 ? (
          <div className="crew-banner">
            <img src="/office/team-moment.webp" alt={en ? 'MOAS BD team at the office' : 'অফিসে MOAS BD টিম'} width="1400" height="1050" loading="lazy" />
            <div>
              <b>{en ? 'Team MOAS BD' : 'টিম MOAS BD'}</b>
              <p>{en ? 'Strategists, designers, video editors, developers and support — the people who run your campaigns every day.' : 'স্ট্র্যাটেজিস্ট, ডিজাইনার, ভিডিও এডিটর, ডেভেলপার আর সাপোর্ট টিম — যারা প্রতিদিন আপনার ক্যাম্পেইন সামলান।'}</p>
            </div>
          </div>
        ) : (
          <div className="crew-row">
            {members.map((m) => (
              <div className="crew-card" key={m.name}>
                {m.img ? <img src={m.img} alt={m.name} width="88" height="88" loading="lazy" /> : <span className="crew-mono">{[...m.name][0]}</span>}
                <b>{m.name}</b>
                <small>{m.role[lang]}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
