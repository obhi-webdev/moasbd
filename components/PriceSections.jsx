import { priceGroups, otherGroups, buildGroups, TIERS, DOLLAR_RATE, priceNote } from '../data/pricing';
import { site } from '../data/site';

// Every package type as its own section (no tabs), so visitors can scroll through all of them
// and Google can read every package, price and heading. Used on /pricing and /price-package.
const bnDigits = (s) => String(s).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const money = (n) => n.toLocaleString('en-IN');
const wa = (text) => `https://wa.me/${site.phoneOffice.replace('+', '')}?text=${encodeURIComponent(text)}`;

// SEO headings for each group (Bangla / English)
const heads = {
  message: ['ফেসবুক মেসেজ ক্যাম্পেইন প্যাকেজ ও দাম', 'Facebook message campaign packages'],
  sales: ['ফেসবুক সেলস ক্যাম্পেইন প্যাকেজ ও দাম', 'Facebook sales campaign packages'],
  engagement: ['ফেসবুক এনগেজমেন্ট ক্যাম্পেইন প্যাকেজ ও দাম', 'Facebook engagement campaign packages'],
  uddokta: ['উদ্যোক্তা প্যাকেজ — নতুন ব্যবসার সব এক প্যাকেজে', 'Entrepreneur packages'],
  makeover: ['ফেসবুক পেজ মেকওভার প্যাকেজ ও দাম', 'Facebook page makeover packages'],
  followers: ['ফেসবুক পেজ ফলোয়ার ক্যাম্পেইন প্যাকেজ', 'Facebook follower campaign packages'],
  contract: ['মাসিক কন্ট্রাক্ট প্যাকেজ (রিটেইনার)', 'Monthly contract packages'],
  consultancy: ['বিজনেস কনসালটেন্সি প্যাকেজ', 'Business consultancy packages'],
  website: ['ওয়েবসাইট ডেভেলপমেন্ট প্যাকেজ ও দাম', 'Website development packages'],
  software: ['সফটওয়্যার ডেভেলপমেন্ট প্যাকেজ ও দাম', 'Software development packages'],
  video: ['ভিডিও কনটেন্ট ও স্টুডিও ভাড়ার দাম', 'Video content & studio rates'],
};

export const allGroups = () => [...priceGroups.map((g) => ({ ...g, kind: 'campaign' })), ...otherGroups.map((g) => ({ ...g, kind: 'cards' })), ...buildGroups.map((g) => ({ ...g, kind: 'cards' }))];

export function PriceNav({ lang }) {
  return (
    <nav className="ps-nav" aria-label={lang === 'en' ? 'Package types' : 'প্যাকেজের ধরন'}>
      {allGroups().map((g) => <a key={g.id} href={`#${g.id}`}>{g.title[lang]}</a>)}
    </nav>
  );
}

export default function PriceSections({ lang = 'bn' }) {
  const en = lang === 'en';
  const ask = (name, price, label) =>
    en ? `Hi MOAS BD, I'd like the ${name} (${label || '৳' + money(price)}).` : `আসসালামু আলাইকুম, আমি ${name} (${label || '৳' + money(price)}) প্যাকেজটি নিতে চাই।`;
  return (
    <div className="ps">
      {allGroups().map((g, gi) => {
        const from = g.kind === 'campaign' ? g.rows[0][0] * DOLLAR_RATE : Math.min(...g.items.map((x) => x.price));
        return (
          <section key={g.id} id={g.id} className={`ps-sec${gi % 2 ? ' alt' : ''}`}>
            <div className="container">
              <div className="ps-head reveal">
                <span className="ps-num">{en ? String(gi + 1).padStart(2, '0') : bnDigits(String(gi + 1).padStart(2, '0'))}</span>
                <div>
                  <h2>{heads[g.id] ? heads[g.id][en ? 1 : 0] : g.title[lang]}</h2>
                  <p>{g.desc[lang]}</p>
                </div>
                <span className="ps-from">{en ? 'From' : 'শুরু'} <span className="b">৳{money(from)}</span></span>
              </div>
              <div className="ps-grid">
                {g.kind === 'campaign'
                  ? g.rows.map((r, i) => {
                      const [usd, days, reach, res, bfBn, bfEn] = r;
                      const price = usd * DOLLAR_RATE;
                      const hot = i === g.hot;
                      const tier = TIERS[i];
                      return (
                        <article key={i} className={`pc-card${hot ? ' hot' : ''}`}>
                          <div className="pc-top">
                            <div><span className="b">{tier[0]}</span><small>{tier[1]}</small></div>
                            {hot ? <span className="pc-badge">Main Package</span> : usd >= 200 ? <span className="pc-mon">{en ? '1 month' : '১ মাস'}</span> : null}
                          </div>
                          <div className="pc-dots" aria-hidden="true">{[0, 1, 2, 3, 4].map((d) => <i key={d} className={d <= Math.min(i, 4) ? 'f' : ''} />)}</div>
                          <div className="pc-price">৳{money(price)}</div>
                          <p className="pc-bud"><span>${usd}</span> ad budget · {en ? `${days} days` : `${bnDigits(days)} দিন`}</p>
                          <ul>
                            <li><span>Reach</span><span className="b">{reach}</span></li>
                            {g.result && <li><span>{g.result[lang]}</span><span className="b">{res}</span></li>}
                            <li><span>{en ? 'Best for' : 'যাদের জন্য'}</span><span className="b">{en ? bfEn : bfBn}</span></li>
                          </ul>
                          <button type="button" className="pc-btn" data-wa={ask(`${g.title[lang]} — ${tier[0]} ($${usd})`, price)}><span className="dot" />Get Started</button>
                        </article>
                      );
                    })
                  : g.items.map((it, i) => (
                      <article key={i} className={`pc-card${it.hot ? ' hot' : ''}`}>
                        <div className="pc-top">
                          <div><h3>{it.name[lang]}</h3><small>{it.sub[lang]}</small></div>
                          {it.hot && it.badge ? <span className="pc-badge">{it.badge[lang]}</span> : null}
                        </div>
                        <div className="pc-price">{it.priceLabel ? it.priceLabel[lang] : `৳${money(it.price)}`}</div>
                        <ul className="pc-feats">{it.features[lang].map((f) => <li key={f}><i aria-hidden="true">✓</i>{f}</li>)}</ul>
                        <button type="button" className="pc-btn" data-wa={ask(`${g.title[lang]} — ${it.name[lang]}`, it.price, it.priceLabel && it.priceLabel[lang])}><span className="dot" />Get Started</button>
                      </article>
                    ))}
              </div>
              <p className="pc-note">
                {g.kind === 'campaign' ? priceNote[lang] : g.note ? g.note[lang] : en ? 'All prices in Bangladeshi Taka. Work starts after advance payment.' : 'সব দাম টাকায়। অগ্রিম পেমেন্টের পর কাজ শুরু হয়।'}
              </p>
            </div>
          </section>
        );
      })}
    </div>
  );
}
