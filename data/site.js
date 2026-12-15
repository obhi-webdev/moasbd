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
export const stats = [
  { value: { bn: '৯+', en: '9+' }, label: { bn: 'বছরের অভিজ্ঞতা', en: 'Years of experience' } },
  { value: { bn: '৩৫০০+', en: '3500+' }, label: { bn: 'ক্লায়েন্ট সার্ভিস', en: 'Clients served' } },
  { value: { bn: '২০০+', en: '200+' }, label: { bn: 'ব্র্যান্ড গড়ে তুলেছি', en: 'Brands built' } },
  { value: { bn: '১২৬K', en: '126K' }, label: { bn: 'ফেসবুক ফলোয়ার', en: 'Facebook followers' } },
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
  { name: 'North 11', img: null, desc: { bn: 'MOAS গ্রুপের ব্র্যান্ড', en: 'A MOAS group brand' } },
];
