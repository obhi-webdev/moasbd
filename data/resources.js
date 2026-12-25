// ============================================================
// MOAS Tools (/tools): skills, plugins and software. Free for now, paid items later. Add a new object to share another skill, plugin or file.
//  - driveUrl:  the Google Drive link. It is NEVER put in the page; the server sends it only after the form is submitted.
//  - followUrl: the Facebook profile people must follow.
//  - questions: extra questions after the follow + screenshot steps (type 'choice' or 'text').
// ============================================================
export const FOLLOW_URL = 'https://www.facebook.com/share/1JQ8o3dX4c/'; // Utsho's Facebook profile

export const resources = [
  {
    slug: 'claude-video-editing-skill',
    status: 'live',
    badge: 'নতুন',
    kind: 'ভিডিও এডিটিং স্কিল',
    title: 'Claude দিয়ে পুরো ভিডিও এডিট করার স্কিল',
    seo: 'ফ্রি Claude ভিডিও এডিটিং স্কিল | MOAS BD',
    short: 'যে স্কিল দিয়ে আমাদের রিলস AI নিজেই এডিট করে: কাট, ক্যাপশন, টেক্সট, মোশন আর সাউন্ড।',
    desc: 'আমাদের রিলসগুলো এখন Claude দিয়ে এডিট হয়। কাঁচা ফুটেজ দিলে কাট, বাংলা ক্যাপশন, বড় টেক্সট, প্রোডাক্ট আর ইনফো কার্ড, মোশন আর সাউন্ড সবকিছু AI নিজেই করে। যে স্কিল ফাইল দিয়ে এটা হয়, সেটা ফ্রি দিচ্ছি।',
    cover: '/tools/claude-video-editing-skill-cover.webp',
    video: '/tools/claude-video-editing-skill.mp4',
    includes: ['Claude-এর জন্য রেডি স্কিল ফাইল', 'কীভাবে Claude-এ যোগ করবেন তার নির্দেশনা', 'আমাদের ব্যবহার করা এডিটিং স্টাইল ও প্রম্পট', 'Before/After উদাহরণ'],
    driveUrl: 'https://drive.google.com/file/d/1caBjUpuXsxm98-ngg4VmA9IZ58c9j4XX/view?usp=drivesdk', // shared as "Anyone with the link"
    questions: [
      { id: 'role', type: 'choice', label: 'আপনি কি উদ্যোক্তা, নাকি অন্য কিছু করেন?', options: ['উদ্যোক্তা / ব্যবসা', 'ভিডিও এডিটর', 'কনটেন্ট ক্রিয়েটর', 'মার্কেটার / এজেন্সি', 'স্টুডেন্ট', 'অন্য কিছু'] },
      { id: 'use', type: 'text', label: 'স্কিলটা কোন কাজে ব্যবহার করবেন?' },
    ],
  },
  {
    slug: 'billing-software-plugin',
    status: 'soon',
    kind: 'সফটওয়্যার প্লাগইন',
    title: 'বিলিং সফটওয়্যার প্লাগইন',
    short: 'ছোট দোকানের জন্য ফ্রি বিলিং টুল। শিগগিরই আসছে।',
  },
];

export const getResource = (slug) => resources.find((r) => r.slug === slug);
