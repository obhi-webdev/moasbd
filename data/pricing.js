// ============================================================
// Package price chart (same numbers as pricing.moasbd.site).
// Price = ad budget in dollars × DOLLAR_RATE. Ad budget is included in the price.
// Row: [dollar budget, days, reach, estimated result, best for (bn), best for (en)]
// ============================================================

export const DOLLAR_RATE = 160;

export const TIERS = [
  ['Silver', 'সিলভার'], ['Gold', 'গোল্ড'], ['Platinum', 'প্লাটিনাম'], ['Diamond', 'ডায়মন্ড'],
  ['Royal', 'রয়্যাল'], ['Business', 'বিজনেস'], ['Corporate', 'কর্পোরেট'], ['Enterprise', 'এন্টারপ্রাইজ'],
];

export const priceGroups = [
  {
    id: 'message',
    title: { bn: 'মেসেজ ক্যাম্পেইন', en: 'Message campaign' },
    desc: { bn: 'ইনবক্সে সম্ভাব্য কাস্টমারের মেসেজ আনার জন্য। Facebook Authorized Ad Account ব্যবহার করা হয়।', en: 'Bring likely buyers into your inbox. Run from a Facebook-authorised ad account.' },
    result: { bn: 'আনুমানিক মেসেজ', en: 'Est. messages' },
    hot: 0,
    rows: [
      [20, 5, '15,000+', '20–100+', 'নতুন পেজ, ছোট ব্যবসা', 'New page, small business'],
      [30, 7, '25,000+', '40–150+', 'বাড়ন্ত ব্যবসা', 'Growing business'],
      [50, 15, '40,000+', '70–300+', 'প্রতিষ্ঠিত ব্যবসা', 'Established business'],
      [80, 20, '70,000+', '100–400+', 'নিয়মিত লিড', 'Steady leads'],
      [100, 30, '1,00,000+', '200–500+', 'সর্বোচ্চ রিচ', 'Maximum reach'],
      [200, 30, '2,00,000+', '400–1,000+', 'মাসিক নিয়মিত ইনকোয়ারি', 'Monthly inquiries'],
      [500, 30, '5,00,000+', '1,000–2,500+', 'বড় ব্র্যান্ড', 'Large brand'],
      [1000, 30, '10,00,000+', '2,000–5,000+', 'কর্পোরেট / দেশজুড়ে', 'Corporate / nationwide'],
    ],
  },
  {
    id: 'sales',
    title: { bn: 'সেলস ক্যাম্পেইন', en: 'Sales campaign' },
    desc: { bn: 'ওয়েবসাইট বা ল্যান্ডিং পেজ থেকে সরাসরি অর্ডার বাড়ানোর জন্য।', en: 'Drive direct orders from your website or landing page.' },
    result: null,
    hot: 0,
    rows: [
      [20, 5, '8,000+', '', 'প্রথম সেলস টেস্ট', 'First sales test'],
      [30, 7, '12,000+', '', 'ছোট প্রোডাক্ট', 'Small product'],
      [50, 15, '15,000+', '', 'প্রোডাক্ট লঞ্চ', 'Product launch'],
      [80, 20, '25,000+', '', 'বাড়ন্ত ই-কমার্স', 'Growing e-commerce'],
      [100, 30, '40,000+', '', 'নিয়মিত সেল', 'Regular sales'],
      [200, 30, '70,000+', '', 'মাসিক সেলস ক্যাম্পেইন', 'Monthly sales'],
      [500, 30, '1,50,000+', '', 'বড় ই-কমার্স', 'Large e-commerce'],
      [1000, 30, '3,00,000+', '', 'কর্পোরেট ব্র্যান্ড', 'Corporate brand'],
    ],
  },
  {
    id: 'engagement',
    title: { bn: 'এনগেজমেন্ট ক্যাম্পেইন', en: 'Engagement campaign' },
    desc: { bn: 'পোস্ট ভাইরাল করতে আর পেজ অ্যাক্টিভ রাখতে।', en: 'Push posts further and keep your page active.' },
    result: { bn: 'আনুমানিক এনগেজমেন্ট', en: 'Est. engagement' },
    hot: 0,
    rows: [
      [20, 5, '50,000+', '20,000+', 'পোস্ট ভাইরাল করতে', 'Boost a post'],
      [30, 7, '60,000+', '30,000+', 'নিয়মিত এনগেজমেন্ট', 'Regular engagement'],
      [50, 15, '80,000+', '50,000+', 'ব্র্যান্ড অ্যাওয়ারনেস', 'Brand awareness'],
      [80, 20, '1,00,000+', '90,000+', 'হাই এনগেজমেন্ট', 'High engagement'],
      [100, 30, '2,00,000+', '1,50,000+', 'সর্বোচ্চ ভাইরাল', 'Maximum reach'],
      [200, 30, '4,00,000+', '3,00,000+', 'মাসিক অ্যাক্টিভ পেজ', 'Monthly active page'],
      [500, 30, '10,00,000+', '7,00,000+', 'বড় ব্র্যান্ড ক্যাম্পেইন', 'Large brand campaign'],
      [1000, 30, '20,00,000+', '15,00,000+', 'দেশজুড়ে অ্যাওয়ারনেস', 'Nationwide awareness'],
    ],
  },
];

export const priceNote = {
  bn: 'সব ক্যাম্পেইন প্যাকেজে অ্যাড বাজেট অন্তর্ভুক্ত — ডলার রেট $1 = ৳160। রিচ ও মেসেজ সংখ্যা আনুমানিক। সেলস গ্যারান্টি শুধু উদ্যোক্তা Pro প্যাকেজে — অন্য প্যাকেজে নির্দিষ্ট ফলাফলের নিশ্চয়তা নেই।',
  en: 'Ad budget is included in every campaign package ($1 = ৳160). Reach and message numbers are estimates. Only the Entrepreneur Pro package carries a sales guarantee.',
};

// ---------- Other packages (fixed price in Taka) ----------
// type 'cards': each item = { name, price, sub, features[], hot? }
export const otherGroups = [
  {
    id: 'uddokta',
    title: { bn: 'উদ্যোক্তা প্যাকেজ', en: 'Entrepreneur package' },
    desc: { bn: 'পেজ ঠিক করা, প্রোডাক্ট কনটেন্ট আর পরিকল্পিত ক্যাম্পেইন — নতুন ব্যবসার জন্য সব এক প্যাকেজে। অ্যাড বাজেট দামের মধ্যে।', en: 'Page fixes, product content and a planned campaign in one package. Ad budget included.' },
    items: [
      { name: { bn: 'উদ্যোক্তা Starter', en: 'Entrepreneur Starter' }, price: 20000, sub: { bn: '১৫ দিন · প্রায় $75 অ্যাড বাজেট', en: '15 days · ~$75 ad budget' }, features: { bn: ['পেজ ক্লিনআপ', '১টি প্রোডাক্ট ভিডিও', '৩টি পোস্টার', '১৫ দিনের ক্যাম্পেইন'], en: ['Page cleanup', '1 product video', '3 posters', '15-day campaign'] } },
      { name: { bn: 'উদ্যোক্তা Growth', en: 'Entrepreneur Growth' }, price: 30000, sub: { bn: '৩০ দিন · প্রায় $120 অ্যাড বাজেট', en: '30 days · ~$120 ad budget' }, features: { bn: ['পেজ মেকওভার', '২টি প্রোডাক্ট ভিডিও', '৫টি পোস্টার', '৩০ দিনের ক্যাম্পেইন', 'সাপ্তাহিক রিপোর্ট'], en: ['Page makeover', '2 product videos', '5 posters', '30-day campaign', 'Weekly report'] } },
      { name: { bn: 'উদ্যোক্তা Pro', en: 'Entrepreneur Pro' }, price: 100000, hot: true, badge: { bn: 'সেলস গ্যারান্টি*', en: 'Sales guarantee*' }, sub: { bn: '৩০ দিন · প্রায় $500 অ্যাড বাজেট', en: '30 days · ~$500 ad budget' }, features: { bn: ['পেজ মেকওভার ও ক্লিনআপ', '২–৩টি প্রোডাক্ট ভিডিও', '৩০ দিনের সেলস ক্যাম্পেইন', 'মেসেজ, লাইক, অ্যাওয়ারনেস ও ট্রাফিক', 'ডেডিকেটেড ম্যানেজার, সাপ্তাহিক রিপোর্ট'], en: ['Page makeover & cleanup', '2–3 product videos', '30-day sales campaign', 'Message, like, awareness & traffic', 'Dedicated manager, weekly report'] } },
    ],
    note: { bn: '* গ্যারান্টি শুধু উদ্যোক্তা Pro-তে। শুরুর আগে প্রোডাক্ট, দাম ও সেলস টার্গেট আলোচনা করে লিখিতভাবে ঠিক করা হয়।', en: '* Guarantee applies to Entrepreneur Pro only; product, price and sales target are agreed in writing first.' },
  },
  {
    id: 'makeover',
    title: { bn: 'পেজ মেকওভার', en: 'Page makeover' },
    desc: { bn: 'প্রথম দেখাতেই বিশ্বাসযোগ্য পেজ — লোগো, কভার, পোস্টার, SEO আর অটো-রিপ্লাই।', en: 'A page that earns trust at first glance — logo, cover, posters, SEO and auto-replies.' },
    items: [
      { name: { bn: 'বেসিক', en: 'Basic' }, price: 3500, sub: { bn: 'নতুন পেজ সেটআপ', en: 'New page setup' }, features: { bn: ['লোগো ডিজাইন', 'কভার ফটো ডিজাইন', '২টি পোস্টার', 'পেজ SEO', 'অটো মেসেজ সেটআপ', 'অ্যাবাউট সেকশন'], en: ['Logo design', 'Cover photo', '2 posters', 'Page SEO', 'Auto-message setup', 'About section'] } },
      { name: { bn: 'স্ট্যান্ডার্ড', en: 'Standard' }, price: 4500, hot: true, badge: { bn: 'সবচেয়ে জনপ্রিয়', en: 'Most popular' }, sub: { bn: 'বাড়ন্ত পেজের জন্য', en: 'For growing pages' }, features: { bn: ['লোগো ও কভার ডিজাইন', '৪টি পোস্টার', 'পেজ SEO ও অটো মেসেজ', 'বোনাস: ১,০০০ পেজ লাইক', 'Instagram অ্যাকাউন্ট সেটআপ', 'হাইলাইট কভার ডিজাইন'], en: ['Logo & cover', '4 posters', 'Page SEO & auto-messages', 'Bonus: 1,000 page likes', 'Instagram setup', 'Highlight covers'] } },
      { name: { bn: 'প্রিমিয়াম', en: 'Premium' }, price: 6000, sub: { bn: 'প্রতিষ্ঠিত ব্র্যান্ডের জন্য', en: 'For established brands' }, features: { bn: ['লোগো ও কভার ডিজাইন', '১০টি পোস্টার', 'পেজ SEO ও অটো মেসেজ', 'বোনাস: ২,০০০ পেজ লাইক', 'Instagram + ফেসবুক গ্রুপ', 'স্টোরি টেমপ্লেট', 'প্রায়োরিটি সাপোর্ট'], en: ['Logo & cover', '10 posters', 'Page SEO & auto-messages', 'Bonus: 2,000 page likes', 'Instagram + FB group', 'Story templates', 'Priority support'] } },
    ],
  },
  {
    id: 'followers',
    title: { bn: 'ফলোয়ার ক্যাম্পেইন', en: 'Follower campaign' },
    desc: { bn: 'পেইড প্রমোশনের মাধ্যমে বাংলাদেশি অডিয়েন্স থেকে পেজ ফলোয়ার। লিংক দিয়ে লাইক দেওয়ানো হয় না; Business Manager পার্টনার অ্যাক্সেস লাগে, পাসওয়ার্ড লাগে না।', en: 'Followers from a Bangladeshi audience through paid promotion. No link-based likes; partner access only, never your password.' },
    items: [
      [2000, 1500, '১–২ দিন', '1–2 days'], [3000, 2250, '২–৪ দিন', '2–4 days'], [5000, 3500, '৫–৭ দিন', '5–7 days'], [10000, 6000, '৭–১০ দিন', '7–10 days'],
      [20000, 12000, '১৫–২০ দিন', '15–20 days'], [30000, 15000, '৩০ দিন', '30 days'], [50000, 22500, '৩০ দিন', '30 days'],
    ].map(([f, p, tb, te], i) => ({
      name: { bn: `${f.toLocaleString('en-IN')} ফলোয়ার`, en: `${f.toLocaleString('en-IN')} followers` },
      price: p,
      hot: i === 3,
      badge: { bn: 'বেস্ট ভ্যালু', en: 'Best value' },
      sub: { bn: `ডেলিভারি ${tb}`, en: `Delivery ${te}` },
      features: { bn: ['বাংলাদেশি অডিয়েন্স', 'প্রমোশন বাজেট অন্তর্ভুক্ত'], en: ['Bangladeshi audience', 'Promotion budget included'] },
    })),
  },
  {
    id: 'contract',
    title: { bn: 'মাসিক কন্ট্রাক্ট', en: 'Monthly contract' },
    desc: { bn: 'দীর্ঘমেয়াদি ক্যাম্পেইনের জন্য চুক্তিভিত্তিক প্ল্যান — ডেডিকেটেড ম্যানেজমেন্ট আর শেষে পূর্ণ রিপোর্ট।', en: 'Retainer plans for long-running campaigns with dedicated management and a full report.' },
    items: [
      ['Launch', 'লঞ্চ', 10000, '১০ দিন', '10 days', '১ লক্ষ+', '100,000+'],
      ['Growth', 'গ্রোথ', 20000, '২০ দিন', '20 days', '২–৩ লক্ষ+', '200–300K+'],
      ['Scale', 'স্কেল', 30000, '৩০ দিন', '30 days', '৪–৫ লক্ষ+', '400–500K+'],
      ['Pro', 'প্রো', 50000, '৩০ দিন', '30 days', '৬–৭ লক্ষ+', '600–700K+'],
      ['Enterprise', 'এন্টারপ্রাইজ', 70000, '৩০ দিন', '30 days', '৮–৯ লক্ষ+', '800–900K+'],
    ].map(([en, bn, p, db, de, rb, re], i) => ({
      name: { bn: `${en} · ${bn}`, en }, price: p, hot: i === 2, badge: { bn: 'সবচেয়ে জনপ্রিয়', en: 'Most popular' },
      sub: { bn: db, en: de },
      features: { bn: [`রিচ: ${rb}`, 'ডেডিকেটেড ক্যাম্পেইন ম্যানেজমেন্ট', 'শেষে পূর্ণ রিপোর্ট'], en: [`Reach: ${re}`, 'Dedicated campaign management', 'Full report at the end'] },
    })),
  },
  {
    id: 'consultancy',
    title: { bn: 'কনসালটেন্সি', en: 'Consultancy' },
    desc: { bn: 'অ্যাড চলছে কিন্তু সেল নেই? মেসেজ আসে, অর্ডার হয় না? এক্সপার্টের সাথে বসে সমস্যা খুঁজে বের করুন।', en: 'Ads running but no sales? Sit with an expert and find the real problem.' },
    items: [
      { name: { bn: 'বিজনেস কনসালটেন্সি', en: 'Business Consultancy' }, price: 3000, sub: { bn: '২টি কল · ১–২ ঘণ্টা', en: '2 calls · 1–2 hours' }, features: { bn: ['মূল সমস্যা চিহ্নিত করা', 'পেজ ও অ্যাডের দ্রুত রিভিউ', 'পরামর্শ ও অ্যাকশন প্ল্যান'], en: ['Find the core problem', 'Quick page & ad review', 'Recommendations & action plan'] } },
      { name: { bn: 'গ্রোথ স্ট্র্যাটেজি', en: 'Growth Strategy' }, price: 5000, hot: true, badge: { bn: 'রেকমেন্ডেড', en: 'Recommended' }, sub: { bn: '৩টি কল · ২–৩ ঘণ্টা', en: '3 calls · 2–3 hours' }, features: { bn: ['পেজ, অ্যাড অ্যাকাউন্ট ও ফানেল অডিট', 'গ্রোথ রোডম্যাপ ও বাজেট প্ল্যান', 'লিখিত অ্যাকশন প্ল্যান (PDF)', '৭ দিন WhatsApp ফলো-আপ'], en: ['Page, ad account & funnel audit', 'Growth roadmap & budget plan', 'Written action plan (PDF)', '7 days of WhatsApp follow-up'] } },
    ],
  },
];
