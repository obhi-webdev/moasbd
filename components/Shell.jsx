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
    { path: '/tools', label: lang === 'en' ? 'Tools' : 'টুলস', abs: true },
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
              <a key={n.path} href={n.abs ? `${n.path}/` : href(lang, n.path)} aria-current={isActive(n.path) ? 'page' : undefined}>{n.label}{n.abs && <span className="nav-new">নতুন</span>}</a>
            ))}
            <button type="button" className="btn btn-brand nav-wa" data-wa={t.waText}><WhatsAppIcon size={18} /> {t.cta}</button>
          </nav>
          <div className="header-actions">
            <a className="lang-btn" href={href(other, hasAlt ? path : '/')} hrefLang={other === 'en' ? 'en' : 'bn'} aria-label={t.langSwitchLabel}>{t.langSwitch}</a>
            <a className="btn btn-primary btn-sm btn-cta" href={waLink(t.waText)} target="_blank" rel="noopener">
              <WhatsAppIcon size={18} /> {t.ctaShort}
            </a>
            <details className="mnav">
              <summary aria-label={t.menu}><Icon name="menu" /></summary>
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
            <span className="b">{en ? 'Have a project in mind?' : 'আপনার ব্যবসা নিয়ে কথা বলবেন?'}</span>
            <span>{en ? 'We usually reply on WhatsApp within minutes.' : 'WhatsApp-এ সাধারণত কয়েক মিনিটেই উত্তর দিই।'}</span>
          </div>
          <button type="button" className="btn btn-brand" data-wa={t.waText}><WhatsAppIcon size={18} /> {site.phoneOfficeDisplay}</button>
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
            <p className="f-h">{t.footerServices}</p>
            <ul>
              {mainServices.map((s) => <li key={s.slug}><a href={href(lang, `/services/${s.slug}`)}>{s[lang].name}</a></li>)}
              <li><a className="f-all" href={href(lang, '/services')}>{en ? 'All services →' : 'সব সার্ভিস →'}</a></li>
            </ul>
          </nav>
          <nav aria-label={t.footerCompany}>
            <p className="f-h">{t.footerCompany}</p>
            <ul>
              <li><a href={href(lang, '/about')}>{en ? 'About MOAS BD' : 'MOAS BD সম্পর্কে'}</a></li>
              <li><a href={href(lang, '/pricing')}>{en ? 'Packages & prices' : 'প্যাকেজ ও দাম'}</a></li>
              <li><a href={href(lang, '/portfolio')}>{en ? 'Our work' : 'আমাদের কাজ'}</a></li>
              <li><a href={href(lang, '/testimonials')}>{en ? 'Client reviews' : 'ক্লায়েন্ট রিভিউ'}</a></li>
              <li><a href={href(lang, '/blog')}>{en ? 'Marketing guides' : 'মার্কেটিং গাইড'}</a></li>
              <li><a href="/tools/">{en ? 'Tools & skills' : 'টুলস ও স্কিল'}</a></li>
              <li><a href={href(lang, '/contact')}>{en ? 'Office & contact' : 'অফিস ও যোগাযোগ'}</a></li>
            </ul>
          </nav>
          <div>
            <p className="f-h">{t.footerContact}</p>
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
        <img className="llogo" src={lang === 'en' ? '/logo/moas-bd-en.webp' : '/logo/moas-bd-bn.webp'} alt="MOAS BD" width="220" height="52" />
      </div>

      <JsonLd data={websiteSchema(lang)} />
      {topbar && (
        <div className="topbar">
          {lang === 'en'
            ? <><span className="b">126K+</span> people follow MOAS BD · Ready for your next campaign? <button type="button" className="linklike" data-wa={t.waText}>Let’s talk</button></>
            : <><span className="b">১২৬K+</span> মানুষ MOAS BD-কে ফলো করেন · আপনার পরের ক্যাম্পেইন শুরু করতে <button type="button" className="linklike" data-wa={t.waText}>কথা বলুন</button></>}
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
