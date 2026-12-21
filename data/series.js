// Blog series: ordered lists of post slugs (Bangla blog). Shown as a shelf on /blog and a box inside each post.
export const series = [
  {
    id: 'new-entrepreneur',
    icon: 'sparkle',
    tone: 'warm',
    title: { bn: 'নতুন উদ্যোক্তাদের সিরিজ', en: 'Series for new entrepreneurs' },
    desc: { bn: 'পেজ খোলা থেকে প্রথম অর্ডার পর্যন্ত, ৬ পর্বে ধাপে ধাপে।', en: 'From opening a Page to your first order, in 6 parts.' },
    short: (n) => `পর্ব ${n}`,
    slugs: [
      'notun-uddokta-part-1-facebook-page-khola',
      'notun-uddokta-part-2-page-sajano',
      'notun-uddokta-part-3-content-plan',
      'notun-uddokta-part-4-prothom-ad',
      'notun-uddokta-part-5-order-delivery',
      'notun-uddokta-part-6-moas-bd-er-sathe',
    ],
    labels: ['ফেসবুক পেজ খোলা', 'পেজ সাজানো ও বিশ্বাস', 'প্রথম ৩০ দিনের কনটেন্ট', 'প্রথম অ্যাড চালানো', 'অর্ডার ও ডেলিভারি', 'কখন এজেন্সি, কীভাবে শুরু'],
  },
  {
    id: 'account-fix',
    icon: 'shield',
    tone: 'dark',
    title: { bn: 'অ্যাকাউন্ট সমস্যা সমাধান সিরিজ', en: 'Account problem fixes' },
    desc: { bn: 'আইডি, পেজ, অ্যাড অ্যাকাউন্ট, Business Manager আর পেমেন্ট: কোনটা আটকালে কী করবেন।', en: 'ID, Page, ad account, Business Manager and payment problems.' },
    short: (n) => `গাইড ${n}`,
    slugs: [
      'facebook-id-disable-hole-ki-korben',
      'facebook-page-restricted-unpublished-somadhan',
      'facebook-page-advertising-restricted',
      'facebook-ad-account-disabled-ki-korben',
      'business-manager-restricted-hole-ki-korben',
      'ad-account-payment-problem-somadhan',
      'facebook-page-hack-hole-ki-korben',
      'facebook-ad-reject-hoyar-karon',
    ],
    labels: ['আইডি ডিসেবল বা সাসপেন্ড', 'পেজ রেস্ট্রিক্টেড বা আনপাবলিশড', 'অ্যাড চালানো থেকে রেস্ট্রিক্টেড', 'অ্যাড অ্যাকাউন্ট ডিজেবল', 'Business Manager রেস্ট্রিক্টেড', 'অ্যাড পেমেন্ট সমস্যা', 'পেজ বা আইডি হ্যাক', 'অ্যাড রিজেক্ট'],
  },
];

export const seriesOf = (slug) => {
  for (const s of series) {
    const i = s.slugs.indexOf(slug);
    if (i >= 0) return { s, i };
  }
  return null;
};
