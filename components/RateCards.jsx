import { buildGroups } from '../data/pricing';
import { site } from '../data/site';
import { Icon, WhatsAppIcon } from './Icons';

// Apple-style rate cards for website, software and video packages (used on /services and service pages).
const wa = (text) => `https://wa.me/${site.phoneOffice.replace('+', '')}?text=${encodeURIComponent(text)}`;
const perkIcons = ['sparkle', 'shield', 'chart'];

export function RateGroup({ id, lang, compact = false }) {
  const g = buildGroups.find((x) => x.id === id);
  if (!g) return null;
  const en = lang === 'en';
  return (
    <section className={`rate-sec${compact ? ' compact' : ''}`} id={`rate-${g.id}`}>
      <div className="container">
        <div className="rate-head reveal">
          <span className="rate-kicker"><Icon name={g.icon} size={15} />{g.title[lang]}</span>
          <h2>{g.headline[lang][0]}<br /><span className="rate-grad">{g.headline[lang][1]}</span></h2>
          <p>{g.desc[lang]}</p>
          <ul className="rate-perks">
            {g.perks[lang].map((x, i) => <li key={x}><Icon name={perkIcons[i % 3]} size={16} />{x}</li>)}
          </ul>
          {g.tech.length > 0 && <div className="rate-tech">{g.tech.map((t) => <span key={t}>{t}</span>)}</div>}
        </div>
        <div className={`rate-grid n${g.items.length}`} data-stagger>
          {g.items.map((it) => {
            const msg = en
              ? `Hi MOAS BD, I'd like to know about: ${g.title.en} — ${it.name.en} (${it.priceLabel.en}).`
              : `আসসালামু আলাইকুম, আমি ${g.title.bn} — ${it.name.bn} (${it.priceLabel.bn}) সম্পর্কে জানতে চাই।`;
            return (
              <article key={it.name.en} className={`rate-card reveal${it.hot ? ' hot' : ''}`}>
                {it.hot && <span className="rate-badge">{it.badge[lang]}</span>}
                <span className="rate-ic"><Icon name={g.icon} size={20} /></span>
                <h3>{it.name[lang]}</h3>
                <p className="rate-sub">{it.sub[lang]}</p>
                <div className="rate-price">{it.priceLabel[lang]}</div>
                <a className="rate-btn" href={wa(msg)} target="_blank" rel="noopener">{en ? 'Get a quote' : 'কোটেশন নিন'}</a>
                <div className="rate-key"><Icon name="check" size={16} stroke={2.4} />{it.key[lang]}</div>
                <ul className="rate-feats">
                  {it.features[lang].map((x) => <li key={x}><Icon name="check" size={15} stroke={2.2} />{x}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="rate-note">{g.note[lang]}</p>
      </div>
    </section>
  );
}

export function RateNav({ lang }) {
  return (
    <div className="rate-nav reveal">
      {buildGroups.map((g) => (
        <a key={g.id} href={`#rate-${g.id}`}><Icon name={g.icon} size={16} />{g.title[lang]}</a>
      ))}
    </div>
  );
}

// Orange "let's talk" banner with floating cards (second reference).
export function CallBanner({ lang }) {
  const en = lang === 'en';
  const msg = en ? 'Hi MOAS BD, I would like a 30-minute call about my project.' : 'আসসালামু আলাইকুম, আমার প্রজেক্ট নিয়ে ৩০ মিনিট কথা বলতে চাই।';
  return (
    <section className="section">
      <div className="container">
        <div className="call-banner reveal">
          <span className="cb-card c1">{en ? 'Website' : 'ওয়েবসাইট'}</span>
          <span className="cb-card c2">{en ? 'Software' : 'সফটওয়্যার'}</span>
          <span className="cb-card c3">{en ? 'Video content' : 'ভিডিও কনটেন্ট'}</span>
          <span className="cb-card c4">{en ? 'Facebook ads' : 'ফেসবুক অ্যাড'}</span>
          <span className="cb-pin p1" /><span className="cb-pin p2" />
          <span className="cb-who"><img src="/logo/moas-icon.webp" alt="" width="28" height="28" />MOAS BD</span>
          <h2>{en ? <>Let’s have a<br />30-minute call</> : <>চলুন ৩০ মিনিট<br />কথা বলি</>}</h2>
          <p>{en ? 'Tell us what you want to build. We will suggest the right plan and price.' : 'কী বানাতে চান বলুন। আমরা সঠিক প্ল্যান আর দাম জানিয়ে দেবো।'}</p>
          <a className="cb-btn" href={wa(msg)} target="_blank" rel="noopener"><WhatsAppIcon size={20} />{en ? 'Book a call on WhatsApp' : 'WhatsApp-এ সময় ঠিক করুন'}</a>
        </div>
      </div>
    </section>
  );
}
