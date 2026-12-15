// Interface text for both languages + URL helper.

// href('bn', '/services') -> '/services/'   href('en', '/services') -> '/en/services/'
export function href(lang, path = '/') {
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  const full = (lang === 'en' ? '/en' : '') + clean + '/';
  return full === '//' ? '/' : full;
}

// The same page in the other language
export const altLang = (lang) => (lang === 'en' ? 'bn' : 'en');

export const ui = {
  bn: {
    nav: { home: 'হোম', services: 'সার্ভিস', pricing: 'প্যাকেজ', work: 'আমাদের কাজ', reviews: 'রিভিউ', blog: 'ব্লগ', about: 'আমাদের সম্পর্কে', contact: 'যোগাযোগ' },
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
    deliverables: 'আপনি যা পাবেন',
    process: 'কিভাবে কাজ করি',
    breadcrumbHome: 'হোম',
    footerAbout: 'ময়মনসিংহ ভিত্তিক ডিজিটাল মার্কেটিং ও ব্র্যান্ডিং এজেন্সি। ৯ বছরে ৩৫০০+ ক্লায়েন্ট, ২০০+ ব্র্যান্ড।',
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
    ctaBand: { title: 'আপনার ব্যবসার পরের ধাপ নিয়ে কথা বলি?', sub: 'ফ্রি আলোচনায় আপনার পেজ, প্রোডাক্ট আর লক্ষ্য শুনে আমরা সঠিক প্ল্যান সাজেস্ট করবো।', btn: 'এখনই WhatsApp করুন', call: 'অথবা কল করুন' },
    waText: 'আসসালামু আলাইকুম, আমি MOAS BD-র সার্ভিস সম্পর্কে জানতে চাই।',
  },
  en: {
    nav: { home: 'Home', services: 'Services', pricing: 'Packages', work: 'Our work', reviews: 'Reviews', blog: 'Blog', about: 'About', contact: 'Contact' },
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
    footerAbout: 'A Mymensingh-based digital marketing & branding agency. 3500+ clients and 200+ brands in 9 years.',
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
    ctaBand: { title: 'Ready to talk about your next step?', sub: 'Tell us about your page, product and goals — we’ll suggest the right plan in a free chat.', btn: 'WhatsApp us now', call: 'or call' },
    waText: 'Hi MOAS BD, I would like to know more about your services.',
  },
};
