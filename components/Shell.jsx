import { site, waLink } from '../data/site';
import { services } from '../data/services';
import { locations } from '../data/content';
import { href, ui, altLang } from '../lib/i18n';
import { orgSchema, websiteSchema } from '../lib/seo';
import { Icon, WhatsAppIcon, FacebookIcon, InstagramIcon, GoogleIcon } from './Icons';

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
  const logo = '/logo/moas-bd-bn-white.webp';
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href={href(lang, '/')} className="flogo"><img src={logo} alt="MOAS BD" width="154" height="36" loading="lazy" /></a>
            <p className="about">{t.footerAbout}</p>
            <div className="socials">
              <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook"><FacebookIcon /></a>
              <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><InstagramIcon /></a>
              <a href={site.social.googleBusiness} target="_blank" rel="noopener" aria-label="Google Business Profile"><GoogleIcon /></a>
              <a href={waLink(t.waText)} target="_blank" rel="noopener" aria-label="WhatsApp"><WhatsAppIcon size={18} /></a>
            </div>
          </div>
          <div>
            <h4>{t.footerServices}</h4>
            <ul>{services.map((s) => <li key={s.slug}><a href={href(lang, `/services/${s.slug}`)}>{s[lang].name}</a></li>)}</ul>
          </div>
          <div>
            <h4>{t.footerCompany}</h4>
            <ul>
              <li><a href={href(lang, '/about')}>{t.nav.about}</a></li>
              <li><a href={href(lang, '/pricing')}>{t.nav.pricing}</a></li>
              <li><a href={href(lang, '/portfolio')}>{t.nav.work}</a></li>
              <li><a href={href(lang, '/testimonials')}>{t.nav.reviews}</a></li>
              <li><a href={href(lang, '/blog')}>{t.nav.blog}</a></li>
              <li><a href={href(lang, '/contact')}>{t.nav.contact}</a></li>
            </ul>
          </div>
          <div>
            <h4>{t.footerAreas}</h4>
            <ul>{locations.map((l) => <li key={l.slug}><a href={href(lang, `/locations/${l.slug}`)}>{lang === 'en' ? `Digital marketing in ${l.en.name}` : `ডিজিটাল মার্কেটিং — ${l.bn.name}`}</a></li>)}</ul>
          </div>
          <div>
            <h4>{t.footerContact}</h4>
            <ul className="fcontact">
              <li><Icon name="pin" size={16} /><span>{lang === 'en' ? `${site.address.street}, ${site.address.city} ${site.address.postalCode}` : `${site.address.streetBn}, ${site.address.cityBn} ২২০০`}</span></li>
              <li><WhatsAppIcon size={16} /><a href={waLink(t.waText)}>{t.officeWa}: {site.phoneOfficeDisplay}</a></li>
              <li><WhatsAppIcon size={16} /><a href={waLink(t.waText, site.phoneCeo)}>{t.ceo}: {site.phoneCeoDisplay}</a></li>
              <li><Icon name="mail" size={16} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Icon name="clock" size={16} /><span>{site.hours[lang]}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MOAS BD. {t.rights}.</span>
          <span>{lang === 'en' ? 'Digital Marketing Agency in Mymensingh, Bangladesh' : 'ময়মনসিংহ, বাংলাদেশের ডিজিটাল মার্কেটিং এজেন্সি'}</span>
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
      <a className="wa-float" href={waLink(t.waText)} target="_blank" rel="noopener" aria-label={t.cta}><WhatsAppIcon size={28} /></a>
    </>
  );
}
