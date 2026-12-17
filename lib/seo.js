import { SITE_URL, site } from '../data/site';
import { href } from './i18n';

const abs = (p) => SITE_URL + p;

/**
 * Builds the Next.js metadata object for a page.
 * path: page path without language prefix, e.g. '/services/seo'
 * hasAlt: whether the page exists in the other language (adds hreflang)
 */
export function buildMeta({ lang, path = '/', title, description, keywords, hasAlt = true, image = '/og-image.jpg', type = 'website', published }) {
  const url = abs(href(lang, path));
  const languages = hasAlt
    ? { 'bn-BD': abs(href('bn', path)), 'en': abs(href('en', path)), 'x-default': abs(href('bn', path)) }
    : undefined;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    alternates: { canonical: url, languages },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: 'MOAS BD',
      locale: lang === 'en' ? 'en_US' : 'bn_BD',
      images: [{ url: image, width: 1200, height: 630, alt: 'MOAS BD — Digital Marketing Agency' }],
      ...(published ? { publishedTime: published } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
  };
}

// ---------- JSON-LD schema helpers ----------

export function orgSchema(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': SITE_URL + '/#organization',
    name: 'MOAS BD',
    alternateName: ['MOASBD', 'Moas BD', 'মোয়াস বিডি', 'মোয়াস', 'MOAS Bangladesh', 'MOAS BD Digital Marketing Agency', 'moasbd.com'],
    slogan: 'Grow your business online — with proof',
    description:
      lang === 'en'
        ? 'Digital marketing & branding agency with its office in Mymensingh, serving Dhaka and all of Bangladesh: Facebook ads, branding, web development, SEO and content.'
        : 'ময়মনসিংহে অফিস, কাজ ঢাকা ও সারা বাংলাদেশে — ডিজিটাল মার্কেটিং ও ব্র্যান্ডিং এজেন্সি: ফেসবুক অ্যাড, ব্র্যান্ডিং, ওয়েব ডেভেলপমেন্ট, SEO ও কনটেন্ট।',
    url: SITE_URL,
    logo: abs('/icon-512.png'),
    image: abs('/og-image.jpg'),
    telephone: site.phoneOffice,
    email: site.email,
    foundingDate: site.founded,
    priceRange: '৳৳',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: [
      { '@type': 'City', name: 'Mymensingh' },
      { '@type': 'City', name: 'Dhaka' },
      { '@type': 'City', name: 'Chattogram' },
      { '@type': 'Country', name: 'Bangladesh' },
    ],
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: site.hours.opens, closes: site.hours.closes },
    ],
    contactPoint: [
      { '@type': 'ContactPoint', telephone: site.phoneOffice, contactType: 'customer service', availableLanguage: ['Bengali', 'English'] },
    ],
    sameAs: [site.social.facebook, site.social.instagram, site.social.googleBusiness, 'https://moasbd.site'],
    knowsAbout: ['Facebook Ads', 'Meta Ads', 'Digital Marketing', 'SEO', 'Branding', 'Web Development', 'Content Marketing'],
  };
}

export function websiteSchema(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_URL + '/#website',
    url: SITE_URL,
    name: 'MOAS BD',
    alternateName: ['MOASBD', 'মোয়াস বিডি', 'moasbd.com'],
    inLanguage: lang === 'en' ? 'en' : 'bn',
    publisher: { '@id': SITE_URL + '/#organization' },
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.url) })),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceSchema({ name, description, url, area }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: abs(url),
    serviceType: name,
    provider: { '@id': SITE_URL + '/#organization' },
    areaServed: area || { '@type': 'Country', name: 'Bangladesh' },
  };
}

export function articleSchema({ post, url, lang }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDesc,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: lang === 'en' ? 'en' : 'bn',
    mainEntityOfPage: abs(url),
    image: abs('/og-image.jpg'),
    author: { '@type': 'Organization', name: 'MOAS BD', url: SITE_URL },
    publisher: { '@id': SITE_URL + '/#organization' },
  };
}
