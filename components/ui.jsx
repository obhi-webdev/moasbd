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
