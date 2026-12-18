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

// ---------- Website, software and video packages (also shown as rate cards on /services) ----------
// priceLabel overrides the plain "৳price" text when a range or "from" price is needed.
const f = (bn, en) => ({ bn, en });
export const buildGroups = [
  {
    id: 'website',
    icon: 'code',
    title: f('ওয়েবসাইট ডেভেলপমেন্ট', 'Website development'),
    headline: f(['আপনার ব্যবসার জন্য', 'প্রফেশনাল ওয়েবসাইট'], ['A professional website', 'for your business']),
    desc: f('ল্যান্ডিং পেজ থেকে বড় ই-কমার্স ও গ্যাজেট শপ। React, Next.js, Node.js ও Laravel-এর লেটেস্ট ভার্সনে, প্রফেশনাল UI আর মোবাইল-ফ্রেন্ডলি ডিজাইনে।', 'From landing pages to large e-commerce and gadget shops, built on the latest React, Next.js, Node.js and Laravel with a professional, mobile-first UI.'),
    perks: f(['প্রফেশনাল UI ডিজাইন', 'মোবাইল-ফ্রেন্ডলি ও দ্রুত', 'SEO ও Meta Pixel সেটআপ'], ['Professional UI design', 'Fast & mobile-friendly', 'SEO & Meta Pixel setup']),
    tech: ['React', 'Next.js', 'Node.js', 'Laravel', 'Tailwind CSS', 'MongoDB', 'MySQL'],
    items: [
      { name: f('ল্যান্ডিং পেজ', 'Landing page'), sub: f('প্রোডাক্ট বা অফারের সেলস পেজ', 'Sales page for a product or offer'), price: 20000, priceLabel: f('৳২০,০০০ থেকে', 'From ৳20,000'), key: f('১টি সেলস পেজ', '1 sales page'), features: f(['ক্যাশ-অন-ডেলিভারি অর্ডার ফর্ম', 'Meta Pixel ও কনভারসন ট্র্যাকিং', 'মোবাইলে দ্রুত লোড', 'ফেসবুক অ্যাডের জন্য তৈরি'], ['Cash-on-delivery order form', 'Meta Pixel & conversion tracking', 'Fast on mobile', 'Built for Facebook ads']) },
      { name: f('বিজনেস ওয়েবসাইট', 'Business website'), sub: f('কোম্পানি, সার্ভিস ও এজেন্সির জন্য', 'For companies, services & agencies'), price: 25000, priceLabel: f('৳২৫,০০০ থেকে', 'From ৳25,000'), key: f('৫–৮টি পেজ', '5–8 pages'), features: f(['সার্ভিস, পোর্টফোলিও ও যোগাযোগ পেজ', 'WhatsApp ও কন্টাক্ট ফর্ম', 'SEO ও Google Search Console', 'বাংলা-ইংরেজি দুই ভাষা (ঐচ্ছিক)'], ['Services, portfolio & contact pages', 'WhatsApp & contact form', 'SEO & Google Search Console', 'Bangla + English (optional)']) },
      { name: f('প্রতিষ্ঠানের ওয়েবসাইট', 'Institution website'), sub: f('স্কুল, কলেজ, কোচিং ও ক্লিনিক', 'Schools, colleges, coaching & clinics'), price: 30000, priceLabel: f('৳৩০,০০০ থেকে', 'From ৳30,000'), key: f('অ্যাডমিন প্যানেলসহ', 'With admin panel'), features: f(['নোটিশ বোর্ড ও ইভেন্ট', 'গ্যালারি ও শিক্ষক/ডাক্তারের প্রোফাইল', 'ভর্তি বা অ্যাপয়েন্টমেন্ট ফর্ম', 'নিজে আপডেট করার অ্যাডমিন'], ['Notice board & events', 'Gallery & staff profiles', 'Admission or appointment form', 'Self-service admin']) },
      { name: f('ই-কমার্স ওয়েবসাইট', 'E-commerce website'), sub: f('অনলাইন শপ ও ব্র্যান্ড স্টোর', 'Online shops & brand stores'), price: 40000, priceLabel: f('৳৪০,০০০ থেকে', 'From ৳40,000'), hot: true, badge: f('সবচেয়ে জনপ্রিয়', 'Most popular'), key: f('সম্পূর্ণ অনলাইন শপ', 'Complete online shop'), features: f(['প্রোডাক্ট, কার্ট ও চেকআউট', 'অর্ডার ম্যানেজমেন্ট অ্যাডমিন', 'ক্যাশ-অন-ডেলিভারি ও অনলাইন পেমেন্ট', 'কুপন ও ডিসকাউন্ট', 'Meta Pixel ও Conversions API'], ['Products, cart & checkout', 'Order management admin', 'Cash on delivery & online payment', 'Coupons & discounts', 'Meta Pixel & Conversions API']) },
      { name: f('গ্যাজেট ও ইলেকট্রনিক্স শপ', 'Gadget & electronics shop'), sub: f('বড় ক্যাটালগের দোকানের জন্য', 'For large catalogues'), price: 55000, priceLabel: f('৳৫৫,০০০ থেকে', 'From ৳55,000'), key: f('বড় ক্যাটালগ ও ভ্যারিয়েন্ট', 'Large catalogue & variants'), features: f(['রং, স্টোরেজ ও মডেল ভ্যারিয়েন্ট', 'স্পেসিফিকেশন ও তুলনা', 'ব্র্যান্ড ও দামের ফিল্টার', 'স্টক ম্যানেজমেন্ট'], ['Colour, storage & model variants', 'Specs & comparison', 'Brand & price filters', 'Stock management']) },
      { name: f('কাস্টম ওয়েব অ্যাপ', 'Custom web app'), sub: f('মাল্টি-ভেন্ডর, বুকিং বা নিজস্ব প্ল্যাটফর্ম', 'Multi-vendor, booking or your own platform'), price: 80000, priceLabel: f('৳৮০,০০০ – ১,০০,০০০+', '৳80,000 – 1,00,000+'), key: f('সম্পূর্ণ কাস্টম', 'Fully custom'), features: f(['ইউজার ও ভেন্ডর প্যানেল', 'API ও পেমেন্ট ইন্টিগ্রেশন', 'রিপোর্ট ও ড্যাশবোর্ড', 'স্কেলেবল আর্কিটেকচার'], ['User & vendor panels', 'API & payment integrations', 'Reports & dashboards', 'Scalable architecture']) },
    ],
    note: f('চূড়ান্ত দাম ফিচার আর পেজের সংখ্যা অনুযায়ী ঠিক হয়। ডোমেইন, হোস্টিং ও মাসিক মেইনটেন্যান্স আলোচনা সাপেক্ষে।', 'Final price depends on features and pages. Domain, hosting and maintenance are discussed separately.'),
  },
  {
    id: 'software',
    icon: 'chart',
    title: f('সফটওয়্যার ডেভেলপমেন্ট', 'Software development'),
    headline: f(['ব্যবসার কাজ সহজ করার', 'নিজস্ব সফটওয়্যার'], ['Software that makes', 'your business run easier']),
    desc: f('বিলিং, POS, অ্যাটেনডেন্স, স্কুল ম্যানেজমেন্ট থেকে আপনার নির্দিষ্ট সমস্যার সমাধানের সফটওয়্যার। আমাদের তৈরি রেডি সফটওয়্যার কিনতে পারেন, অথবা প্রয়োজন অনুযায়ী বানিয়ে নিতে পারেন।', 'Billing, POS, attendance, school management or software for your specific problem. Buy one of our ready-made products or get one built for you.'),
    perks: f(['রেডি অথবা কাস্টম', 'ট্রেনিং ও সাপোর্ট', 'আপনার ডেটা আপনার নিয়ন্ত্রণে'], ['Ready-made or custom', 'Training & support', 'Your data stays yours']),
    tech: ['React', 'Node.js', 'Laravel', 'MySQL', 'MongoDB', 'REST API'],
    items: [
      { name: f('বিলিং ও ইনভয়েস সফটওয়্যার', 'Billing & invoice software'), sub: f('দোকান, এজেন্সি ও সার্ভিস ব্যবসা', 'Shops, agencies & services'), price: 30000, priceLabel: f('৳৩০,০০০ থেকে', 'From ৳30,000'), key: f('ইনভয়েস ও হিসাব', 'Invoices & accounts'), features: f(['ইনভয়েস তৈরি ও প্রিন্ট', 'কাস্টমার ও বকেয়া হিসাব', 'দৈনিক ও মাসিক রিপোর্ট'], ['Create & print invoices', 'Customers & dues', 'Daily & monthly reports']) },
      { name: f('POS সফটওয়্যার', 'POS software'), sub: f('দোকান, রেস্টুরেন্ট ও ফার্মেসি', 'Shops, restaurants & pharmacies'), price: 40000, priceLabel: f('৳৪০,০০০ থেকে', 'From ৳40,000'), hot: true, badge: f('সবচেয়ে জনপ্রিয়', 'Most popular'), key: f('বিক্রি, স্টক ও রিপোর্ট', 'Sales, stock & reports'), features: f(['দ্রুত বিক্রি ও রসিদ প্রিন্ট', 'বারকোড ও স্টক ম্যানেজমেন্ট', 'একাধিক ব্রাঞ্চ ও কর্মী', 'লাভ-ক্ষতির রিপোর্ট'], ['Fast checkout & receipts', 'Barcode & stock management', 'Multiple branches & staff', 'Profit & loss reports']) },
      { name: f('অ্যাটেনডেন্স ও পে-রোল', 'Attendance & payroll'), sub: f('অফিস, কারখানা ও প্রতিষ্ঠান', 'Offices, factories & institutions'), price: 40000, priceLabel: f('৳৪০,০০০ থেকে', 'From ৳40,000'), key: f('হাজিরা থেকে বেতন', 'Attendance to salary'), features: f(['দৈনিক হাজিরা ও ছুটি', 'বেতন হিসাব ও স্লিপ', 'কর্মীভিত্তিক রিপোর্ট'], ['Daily attendance & leave', 'Salary calculation & slips', 'Per-employee reports']) },
      { name: f('ইনভেন্টরি ও অ্যাকাউন্টস', 'Inventory & accounts'), sub: f('পাইকারি, ডিস্ট্রিবিউটর ও গুদাম', 'Wholesale, distributors & warehouses'), price: 50000, priceLabel: f('৳৫০,০০০ থেকে', 'From ৳50,000'), key: f('মাল ও টাকার হিসাব', 'Stock & money'), features: f(['ক্রয়, বিক্রয় ও স্টক', 'সাপ্লায়ার ও কাস্টমার লেজার', 'খরচ ও লাভের হিসাব'], ['Purchases, sales & stock', 'Supplier & customer ledgers', 'Expenses & profit']) },
      { name: f('স্কুল ম্যানেজমেন্ট সফটওয়্যার', 'School management software'), sub: f('স্কুল, কলেজ, মাদ্রাসা ও কোচিং', 'Schools, colleges, madrasas & coaching'), price: 60000, priceLabel: f('৳৬০,০০০ থেকে', 'From ৳60,000'), key: f('পুরো প্রতিষ্ঠান এক জায়গায়', 'Whole institution in one place'), features: f(['শিক্ষার্থী ভর্তি ও তথ্য', 'হাজিরা, ফি ও রেজাল্ট', 'অভিভাবকদের SMS (ঐচ্ছিক)', 'শিক্ষক ও কর্মীর তথ্য'], ['Admissions & student records', 'Attendance, fees & results', 'SMS to parents (optional)', 'Teacher & staff records']) },
      { name: f('কাস্টম বিজনেস সফটওয়্যার', 'Custom business software'), sub: f('আপনার নির্দিষ্ট সমস্যার সমাধান', 'Built around your specific problem'), price: 100000, priceLabel: f('৳১,০০,০০০ – ২,০০,০০০', '৳1,00,000 – 2,00,000'), key: f('সম্পূর্ণ কাস্টম', 'Fully custom'), features: f(['প্রয়োজন বিশ্লেষণ ও পরিকল্পনা', 'নিজস্ব ফিচার ও রিপোর্ট', 'একাধিক ইউজার ও রোল', 'ডেটা ব্যাকআপ'], ['Requirement analysis & planning', 'Custom features & reports', 'Multiple users & roles', 'Data backups']) },
    ],
    note: f('সফটওয়্যারের দাম ৳৩০,০০০ থেকে ২,০০,০০০ টাকার মধ্যে, ফিচার অনুযায়ী। ইনস্টলেশন, ট্রেনিং আর সাপোর্টের শর্ত চুক্তিতে লেখা থাকে।', 'Software ranges from ৳30,000 to ৳2,00,000 depending on features. Installation, training and support terms are written into the agreement.'),
  },
  {
    id: 'video',
    icon: 'video',
    title: f('ভিডিও কনটেন্ট ও স্টুডিও', 'Video content & studio'),
    headline: f(['প্রফেশনাল ভিডিও,', 'নিজস্ব স্টুডিওতে'], ['Professional video,', 'in our own studio']),
    desc: f('ময়মনসিংহে MOAS Creative স্টুডিও। শুধু স্টুডিও ভাড়া নিতে পারেন, অথবা ক্যামেরা, মডেল, শুট আর এডিট সব আমাদের হাতে দিতে পারেন।', 'MOAS Creative studio in Mymensingh. Rent the studio, or hand us everything: camera, model, shoot and edit.'),
    perks: f(['নিজস্ব স্টুডিও', 'ক্যামেরা, মডেল ও এডিটর', 'অ্যাডের জন্য তৈরি কনটেন্ট'], ['Our own studio', 'Camera, model & editor', 'Content made for ads']),
    tech: [],
    items: [
      { name: f('স্টুডিও ভাড়া', 'Studio rent'), sub: f('নিজের টিম নিয়ে শুট করতে', 'Shoot with your own team'), price: 1000, priceLabel: f('৳১,০০০ – ৩,০০০ / দিন', '৳1,000 – 3,000 / day'), key: f('সারাদিনের জন্য', 'Full day'), features: f(['সারাদিন স্টুডিও ব্যবহার', 'নিজের ক্যামেরা ও টিম আনতে পারবেন', 'আগে থেকে বুকিং'], ['Studio for the full day', 'Bring your own camera & crew', 'Advance booking']) },
      { name: f('প্রফেশনাল কনটেন্ট', 'Professional content'), sub: f('ক্যামেরা, মডেল, শুট ও এডিট আমাদের', 'Camera, model, shoot & edit by us'), price: 5000, priceLabel: f('৳৫,০০০ / মিনিট', '৳5,000 / minute'), hot: true, badge: f('সবচেয়ে জনপ্রিয়', 'Most popular'), key: f('প্রতি ১ মিনিটের কনটেন্ট', 'Per 1-minute content'), features: f(['আমাদের ক্যামেরা ও গ্যাজেট', 'আমাদের মডেল', 'শুট, এডিট ও ক্যাপশন', 'রিলস ও অ্যাডের মাপে ফাইল'], ['Our camera & gear', 'Our model', 'Shoot, edit & captions', 'Files sized for Reels & ads']) },
      { name: f('প্রোগ্রাম ও ইভেন্ট কভারেজ', 'Program & event coverage'), sub: f('অনুষ্ঠান, সেমিনার ও কর্পোরেট ইভেন্ট', 'Events, seminars & corporate programs'), price: 10000, priceLabel: f('৳১০,০০০ – ২০,০০০', '৳10,000 – 20,000'), key: f('পুরো অনুষ্ঠান', 'Full program'), features: f(['ভিডিও ও ছবি কভারেজ', 'হাইলাইট ভিডিও এডিট', 'সোশ্যাল মিডিয়ার জন্য ছোট ক্লিপ'], ['Video & photo coverage', 'Edited highlight video', 'Short clips for social media']) },
      { name: f('TVC বিজ্ঞাপন', 'TVC advertisement'), sub: f('টিভি ও অনলাইনের বিজ্ঞাপনচিত্র', 'TV & online commercials'), price: 20000, priceLabel: f('৳২০,০০০ থেকে', 'From ৳20,000'), key: f('স্ক্রিপ্ট থেকে ফাইনাল', 'Script to final cut'), features: f(['কনসেপ্ট ও স্ক্রিপ্ট', 'শুট ও প্রোডাকশন', 'এডিট, মিউজিক ও কালার', 'বিভিন্ন মাপে এক্সপোর্ট'], ['Concept & script', 'Shoot & production', 'Edit, music & colour', 'Exported in all sizes']) },
    ],
    note: f('স্টুডিও ভাড়ার দাম সময় ও প্রয়োজন অনুযায়ী ৳১,০০০ থেকে ৳৩,০০০। বড় প্রজেক্টের দাম আলোচনা করে ঠিক হয়।', 'Studio rent is ৳1,000–3,000 depending on time and needs. Larger projects are quoted after a discussion.'),
  },
];
