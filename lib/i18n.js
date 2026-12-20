// Interface text for both languages + URL helper.

// href('bn', '/services') -> '/services/'   href('en', '/services') -> '/en/services/'
export function href(lang, path = '/') {
  const [p, hash] = path.split('#');
  const clean = p === '/' || p === '' ? '' : p.replace(/\/$/, '');
  const full = (lang === 'en' ? '/en' : '') + clean + '/';
  return (full === '//' ? '/' : full) + (hash ? `#${hash}` : '');
}

// The same page in the other language
export const altLang = (lang) => (lang === 'en' ? 'bn' : 'en');

export const ui = {
  bn: {
    nav: { home: 'হোম', services: 'সার্ভিস', pricing: 'প্যাকেজ', work: 'পোর্টফোলিও', reviews: 'রিভিউ', blog: 'ব্লগ', about: 'আমাদের সম্পর্কে', contact: 'যোগাযোগ' },
    cta: 'WhatsApp-এ কথা বলুন',
    ctaShort: 'WhatsApp',
    viewServices: 'সার্ভিসগুলো দেখুন',
    learnMore: 'বিস্তারিত',
    readMore: 'পুরোটা পড়ুন',
    allPosts: 'সব আর্টিকেল',
    langSwitch: 'EN',
    langSwitchLabel: 'Switch to English',
    menu: 'মেনু',
    minRead: 'মিনিট পড়া',
    faqTitle: 'সাধারণ প্রশ্ন',
    related: 'সম্পর্কিত সার্ভিস',
    deliverables: 'প্যাকেজে যা থাকছে',
    process: 'কাজের ধাপ',
    breadcrumbHome: 'হোম',
    footerAbout: 'ঢাকা ও সারা বাংলাদেশের ব্যবসার জন্য ডিজিটাল মার্কেটিং ও ব্র্যান্ডিং এজেন্সি। ৯ বছরে ৩৫০০+ ক্লায়েন্ট, ২০০+ ব্র্যান্ড।',
    footerServices: 'সার্ভিস',
    footerCompany: 'কোম্পানি',
    footerAreas: 'যেখানে কাজ করি',
    footerContact: 'যোগাযোগ',
    rights: 'সর্বস্বত্ব সংরক্ষিত',
    office: 'অফিস',
    hours: 'অফিস সময়',
    ceo: 'CEO WhatsApp',
    officeWa: 'অফিস WhatsApp',
    email: 'ইমেইল',
    seePrices: 'দাম দেখুন',
    talkPrice: 'দাম জানতে মেসেজ দিন',
    ctaBand: { title: 'আপনার ব্যবসার জন্য সঠিক প্ল্যান জেনে নিন', sub: 'পেজ বা ওয়েবসাইটের লিংক পাঠান। ফ্রি পরামর্শে জানাবো কোথায় উন্নতি দরকার এবং কোন প্যাকেজ আপনার জন্য উপযুক্ত।', btn: 'WhatsApp-এ কথা বলুন', call: 'অথবা সরাসরি কল করুন' },
    waText: 'আসসালামু আলাইকুম, আমি MOAS BD-র সার্ভিস সম্পর্কে জানতে চাই।',
  },
  en: {
    nav: { home: 'Home', services: 'Services', pricing: 'Packages', work: 'Portfolio', reviews: 'Reviews', blog: 'Blog', about: 'About', contact: 'Contact' },
    cta: 'Chat on WhatsApp',
    ctaShort: 'WhatsApp',
    viewServices: 'Explore services',
    learnMore: 'Learn more',
    readMore: 'Read article',
    allPosts: 'All articles',
    langSwitch: 'বাংলা',
    langSwitchLabel: 'বাংলায় দেখুন',
    menu: 'Menu',
    minRead: 'min read',
    faqTitle: 'Frequently asked questions',
    related: 'Related service',
    deliverables: 'What you get',
    process: 'How we work',
    breadcrumbHome: 'Home',
    footerAbout: 'A digital marketing & branding agency for businesses in Dhaka and across Bangladesh. 3500+ clients and 200+ brands in 9 years.',
    footerServices: 'Services',
    footerCompany: 'Company',
    footerAreas: 'Where we work',
    footerContact: 'Contact',
    rights: 'All rights reserved',
    office: 'Office',
    hours: 'Office hours',
    ceo: 'CEO WhatsApp',
    officeWa: 'Office WhatsApp',
    email: 'Email',
    seePrices: 'See prices',
    talkPrice: 'Message us for pricing',
    ctaBand: { title: 'Let’s plan your next step together', sub: 'Send us your page or website link. In a free call we’ll show you what’s holding it back and which package fits.', btn: 'Chat on WhatsApp', call: 'or call us directly' },
    waText: 'Hi MOAS BD, I would like to know more about your services.',
  },
};
