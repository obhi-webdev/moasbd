// ============================================================
// MOAS BD — central site settings. Edit numbers, links and contact info here.
// Every page reads from this file, so one change updates the whole site.
// ============================================================

export const SITE_URL = 'https://moasbd.com';

export const site = {
  name: 'MOAS BD',
  nameBn: 'মোয়াস বিডি',
  legalName: 'MOAS BD',
  founded: '2017',
  phoneOffice: '+8801792226558', // WhatsApp (office / leads)
  phoneCeo: '+8801711704484', // CEO WhatsApp
  phoneOfficeDisplay: '01792-226558',
  phoneCeoDisplay: '01711-704484',
  email: 'moasbdofficial@gmail.com',
  address: {
    street: '38/A R.K Mission Road',
    streetBn: '৩৮/এ আর.কে মিশন রোড',
    city: 'Mymensingh',
    cityBn: 'ময়মনসিংহ',
    region: 'Mymensingh Division',
    postalCode: '2200',
    country: 'BD',
  },
  hours: {
    bn: 'শনি – বৃহস্পতিবার, সকাল ১০টা – রাত ৮টা',
    en: 'Sat – Thu, 10:00 AM – 8:00 PM',
    schema: ['Sa', 'Su', 'Mo', 'Tu', 'We', 'Th'],
    opens: '10:00',
    closes: '20:00',
  },
  // ⚠️ Verify these links before going live
  social: {
    facebook: 'https://www.facebook.com/moasbd',
    instagram: 'https://www.instagram.com/moas.bd',
    googleBusiness: 'https://share.google/j4TEf4bKzaSJY4aVn',
    pricing: 'https://pricing.moasbd.site/',
  },
  mapEmbed:
    'https://www.google.com/maps?q=MOAS+BD,+R.K+Mission+Road,+Mymensingh&output=embed',
};

export const waLink = (text = '', phone = site.phoneOffice) =>
  `https://wa.me/${phone.replace('+', '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Headline numbers (shown on Home / About). Keep them honest and up to date.
// "proof" makes the number clickable: an image opens in a pop-up, a link opens in a new tab.
export const stats = [
  { icon: 'clock', value: { bn: '৯+', en: '9+' }, count: 9, suffix: '+', label: { bn: 'বছর ধরে ব্যবসাকে বড় করছি', en: 'Years growing businesses' }, note: { bn: '২০১৭ থেকে', en: 'Since 2017' } },
  { icon: 'users', value: { bn: '৩৫০০+', en: '3500+' }, count: 3500, suffix: '+', label: { bn: 'ক্লায়েন্টকে সার্ভিস দিয়েছি', en: 'Clients served' }, note: { bn: 'ঢাকা সহ সারা দেশে', en: 'Across Bangladesh' } },
  { icon: 'sparkle', value: { bn: '২০০+', en: '200+' }, count: 200, suffix: '+', label: { bn: 'ব্র্যান্ড গড়ে তুলেছি', en: 'Brands built' }, note: { bn: 'লোগো থেকে লঞ্চ', en: 'Logo to launch' } },
  { icon: 'chart', value: { bn: '১২৬K', en: '126K' }, count: 126, suffix: 'K', label: { bn: 'মানুষ ফেসবুকে ফলো করেন', en: 'Facebook followers' }, note: { bn: 'পেজ দেখুন ↗', en: 'See the page ↗' }, proof: 'https://www.facebook.com/moasbd' },
];

export const trust = {
  recommend: { bn: '১০০% রেকমেন্ড', en: '100% recommend' },
  reviews: { bn: '৪২+ ফেসবুক রিভিউ', en: '42+ Facebook reviews' },
};

// Sister brands of the MOAS group
export const brands = [
  { name: 'MOAS Academy', img: '/brands/moas-academy.webp', desc: { bn: 'AI-ইন্টিগ্রেটেড ডিজিটাল মার্কেটিং কোর্স', en: 'AI-integrated digital marketing course' } },
  { name: 'MOAS Creative', img: '/brands/moas-creative-icon.webp', desc: { bn: 'কনটেন্ট ও ভিডিও প্রোডাকশন স্টুডিও', en: 'Content & video production studio' } },
  { name: 'DOCLink', img: '/brands/doclink.webp', desc: { bn: 'ডিজিটাল সলিউশন', en: 'Digital solutions' } },
  { name: 'North Eleven', img: '/brands/north-eleven.webp', desc: { bn: 'MOAS গ্রুপের কফি ব্র্যান্ড', en: 'A MOAS group coffee brand' } },
];
