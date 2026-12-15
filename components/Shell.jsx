import { site, waLink } from '../data/site';
import { services } from '../data/services';
import { locations } from '../data/content';
import { href, ui, altLang } from '../lib/i18n';
import { orgSchema, websiteSchema } from '../lib/seo';
import { Icon, WhatsAppIcon, FacebookIcon, InstagramIcon, GoogleIcon } from './Icons';
import Motion from './Motion';

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

const navItems = (lang) => {
  const t = ui[lang].nav;
  return [
    { path: '/services', label: t.services },
    { path: '/pricing', label: t.pricing },
    { path: '/portfolio', label: t.work },
    { path: '/testimonials', label: t.reviews },
    { path: '/blog', label: t.blog },
    { path: '/about', label: t.about },
    { path: '/contact', label: t.contact },
  ];
};

function Header({ lang, path, hasAlt }) {
  const t = ui[lang];
  const other = altLang(lang);
  const logo = lang === 'en' ? '/logo/moas-bd-en.webp' : '/logo/moas-bd-bn.webp';
  const isActive = (p) => path === p || path.startsWith(p + '/');
  return (
    <header className="header">
      <div className="container" style={{ position: 'relative' }}>
        <div className="header-bar">
          <a href={href(lang, '/')} className="logo" aria-label="MOAS BD home">
            <img src={logo} alt={lang === 'en' ? 'MOAS BD logo' : 'মোয়াস বিডি লোগো'} width="145" height="34" />
          </a>
          <nav className="nav" aria-label="Main">
            {navItems(lang).map((n) => (
              <a key={n.path} href={href(lang, n.path)} aria-current={isActive(n.path) ? 'page' : undefined}>{n.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <a className="lang-btn" href={href(other, hasAlt ? path : '/')} hrefLang={other === 'en' ? 'en' : 'bn'} aria-label={t.langSwitchLabel}>{t.langSwitch}</a>
            <a className="btn btn-primary btn-sm btn-cta" href={waLink(t.waText)} target="_blank" rel="noopener">
              <WhatsAppIcon size={18} /> {t.ctaShort}
            </a>
            <details className="mnav">
              <summary aria-label={t.menu}><Icon name="menu" /></summary>
              <div className="mnav-panel">
                <a href={href(lang, '/')}>{t.nav.home}</a>
                {navItems(lang).map((n) => <a key={n.path} href={href(lang, n.path)}>{n.label}</a>)}
                <a className="btn btn-brand" href={waLink(t.waText)} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {t.cta}</a>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer({ lang }) {
  const t = ui[lang];
  const en = lang === 'en';
  const mainServices = services.slice(0, 6);
  return (
    <footer className="footer">
      <div className="container">
        <div className="f-cta">
          <div>
            <b>{en ? 'Have a project in mind?' : 'আপনার ব্যবসা নিয়ে কথা বলবেন?'}</b>
            <span>{en ? 'We usually reply on WhatsApp within minutes.' : 'WhatsApp-এ সাধারণত কয়েক মিনিটেই উত্তর দিই।'}</span>
          </div>
          <a className="btn btn-brand" href={waLink(t.waText)} target="_blank" rel="noopener"><WhatsAppIcon size={18} /> {site.phoneOfficeDisplay}</a>
        </div>
        <div className="f-grid">
          <div className="f-brand">
            <a href={href(lang, '/')} className="flogo"><img src="/logo/moas-bd-bn-white.webp" alt="MOAS BD" width="154" height="36" loading="lazy" /></a>
            <p className="about">{t.footerAbout}</p>
            <div className="socials">
              <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook"><FacebookIcon /></a>
              <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><InstagramIcon /></a>
              <a href={site.social.googleBusiness} target="_blank" rel="noopener" aria-label="Google Business Profile"><GoogleIcon /></a>
              <a href={waLink(t.waText)} target="_blank" rel="noopener" aria-label="WhatsApp"><WhatsAppIcon size={18} /></a>
            </div>
          </div>
          <nav aria-label={t.footerServices}>
            <h4>{t.footerServices}</h4>
            <ul>
              {mainServices.map((s) => <li key={s.slug}><a href={href(lang, `/services/${s.slug}`)}>{s[lang].name}</a></li>)}
              <li><a className="f-all" href={href(lang, '/services')}>{en ? 'All services →' : 'সব সার্ভিস →'}</a></li>
            </ul>
          </nav>
          <nav aria-label={t.footerCompany}>
            <h4>{t.footerCompany}</h4>
            <ul>
              <li><a href={href(lang, '/about')}>{t.nav.about}</a></li>
              <li><a href={href(lang, '/pricing')}>{t.nav.pricing}</a></li>
              <li><a href={href(lang, '/portfolio')}>{t.nav.work}</a></li>
              <li><a href={href(lang, '/testimonials')}>{t.nav.reviews}</a></li>
              <li><a href={href(lang, '/blog')}>{t.nav.blog}</a></li>
              <li><a href={href(lang, '/contact')}>{t.nav.contact}</a></li>
            </ul>
          </nav>
          <div>
            <h4>{t.footerContact}</h4>
            <ul className="fcontact">
              <li><span className="fi"><WhatsAppIcon size={15} /></span><span><small>{t.officeWa}</small><a href={waLink(t.waText)}>{site.phoneOfficeDisplay}</a></span></li>
              <li><span className="fi"><WhatsAppIcon size={15} /></span><span><small>{t.ceo}</small><a href={waLink(t.waText, site.phoneCeo)}>{site.phoneCeoDisplay}</a></span></li>
              <li><span className="fi"><Icon name="mail" size={15} /></span><span><small>{t.email}</small><a href={`mailto:${site.email}`}>{site.email}</a></span></li>
              <li><span className="fi"><Icon name="pin" size={15} /></span><span><small>{t.office}</small><span>{en ? `${site.address.street}, ${site.address.city} ${site.address.postalCode}` : `${site.address.streetBn}, ${site.address.cityBn} ২২০০`}</span></span></li>
              <li><span className="fi"><Icon name="clock" size={15} /></span><span><small>{t.hours}</small><span>{site.hours[lang]}</span></span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MOAS BD — {en ? 'Digital Marketing Agency in Bangladesh' : 'বাংলাদেশের ডিজিটাল মার্কেটিং এজেন্সি'}</span>
          <span className="f-links">
            {locations.map((l) => <a key={l.slug} href={href(lang, `/locations/${l.slug}`)}>{en ? `Digital marketing ${l.en.name}` : `ডিজিটাল মার্কেটিং ${l.bn.name}`}</a>)}
          </span>
        </div>
      </div>
    </footer>
  );
}

/** Wraps every page: header, footer, floating WhatsApp, organisation schema. */
export default function Shell({ lang, path = '/', hasAlt = true, topbar = false, children }) {
  const t = ui[lang];
  return (
    <>
      <JsonLd data={orgSchema(lang)} />
      <div className="loader" aria-hidden="true">
        <div className="lw">
          <span className="lring" />
          <img className="licon" src="/logo/moas-icon.webp" alt="" width="58" height="58" />
          <svg className="rocket" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c3 2.3 4.5 5.6 4.5 9.6l1.9 2.3c.4.5.3 1.2-.2 1.6l-2.4 1.6-1-2.6h-5.6l-1 2.6-2.4-1.6c-.5-.4-.6-1.1-.2-1.6l1.9-2.3C7.5 7.6 9 4.3 12 2zm0 6.2a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM10.4 18h3.2L12 22z" /></svg>
        </div>
      </div>

      <JsonLd data={websiteSchema(lang)} />
      {topbar && (
        <div className="topbar">
          {lang === 'en'
            ? <><b>126K+</b> people follow MOAS BD · Ready for your next campaign? <a href={waLink(t.waText)} target="_blank" rel="noopener">Let’s talk</a></>
            : <><b>১২৬K+</b> মানুষ MOAS BD-কে ফলো করেন · আপনার পরের ক্যাম্পেইন শুরু করতে <a href={waLink(t.waText)} target="_blank" rel="noopener">কথা বলুন</a></>}
        </div>
      )}
      <Header lang={lang} path={path} hasAlt={hasAlt} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <Motion />
      <a className="wa-float" href={waLink(t.waText)} target="_blank" rel="noopener" aria-label={t.cta}><WhatsAppIcon size={28} /></a>
    </>
  );
}
