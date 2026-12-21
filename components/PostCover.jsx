// Animated SVG cover for blog posts (card thumbnail + post hero). No image files: drawn from the category,
// with small variations from the slug so every post looks a little different.

const THEMES = {
  ads: { a: '#ff8a3d', b: '#e8361c', ink: '#3b1306' },
  problem: { a: '#ff7a59', b: '#c2185b', ink: '#3a0a1a' },
  guide: { a: '#f5a524', b: '#d9480f', ink: '#3a1c04' },
  software: { a: '#6d7cff', b: '#3a2bd1', ink: '#11124a' },
  local: { a: '#2fbf71', b: '#0f7a55', ink: '#052b1d' },
  design: { a: '#ff6fae', b: '#b5179e', ink: '#3b0731' },
  website: { a: '#22c3c3', b: '#0b6fa4', ink: '#04263a' },
  seo: { a: '#9b7bff', b: '#5b2bd6', ink: '#1d0d4a' },
  content: { a: '#ff5d5d', b: '#c81e4a', ink: '#3d0712' },
  tracking: { a: '#36c2ff', b: '#1f5fd1', ink: '#071d45' },
  sales: { a: '#ffb020', b: '#e46a00', ink: '#3a2200' },
};

const CAT = {
  'ফেসবুক অ্যাডস': 'ads', 'Facebook Ads': 'ads',
  'ফেসবুক সমস্যা': 'problem',
  'গাইড': 'guide', 'Guide': 'guide',
  'সফটওয়্যার': 'software', 'Software': 'software',
  'ময়মনসিংহ': 'local', 'Mymensingh': 'local',
  'ডিজাইন': 'design',
  'ওয়েবসাইট': 'website', 'Website': 'website',
  'SEO': 'seo',
  'কনটেন্ট': 'content',
  'ট্র্যাকিং': 'tracking',
  'সেলস': 'sales',
  'নতুন উদ্যোক্তা': 'guide',
};

export const coverKind = (cat) => CAT[cat] || 'ads';

const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

// ---- the main illustration for each kind (drawn in a 1200x675 box, right half) ----
function Art({ kind, t, v }) {
  const W = '#ffffff';
  const card = { fill: W, rx: 26 };
  switch (kind) {
    case 'software':
      return (
        <g transform="translate(640 120)">
          <rect className="cv-float" x="0" y="0" width="420" height="300" {...card} />
          <rect x="24" y="24" width="372" height="44" rx="12" fill={t.a} opacity=".18" />
          <rect x="40" y="38" width="120" height="16" rx="8" fill={t.b} />
          {[0, 1, 2, 3].map((i) => <g key={i}><rect x="40" y={92 + i * 40} width="200" height="14" rx="7" fill={t.ink} opacity=".18" /><rect x="300" y={92 + i * 40} width="80" height="14" rx="7" fill={t.b} opacity={0.35 + i * 0.15} /></g>)}
          <rect x="40" y="252" width="340" height="2" fill={t.ink} opacity=".15" />
          <g className="cv-float d2"><rect x="300" y="200" width="190" height="190" rx="28" fill={t.b} /><path d="M352 292l30 30 60-66" stroke={W} strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round" className="cv-dash" /></g>
          <g className="cv-float d3"><rect x="-60" y="210" width="150" height="190" rx="18" fill={W} /><path d="M-60 380l18-14 18 14 18-14 18 14 18-14 18 14 18-14 24 14" fill="none" stroke={t.ink} strokeOpacity=".2" strokeWidth="4" />{[0, 1, 2, 3].map((i) => <rect key={i} x="-40" y={236 + i * 30} width={i === 3 ? 60 : 110} height="10" rx="5" fill={i === 3 ? t.b : t.ink} opacity={i === 3 ? 1 : 0.2} />)}</g>
        </g>
      );
    case 'local':
      return (
        <g transform="translate(620 90)">
          <rect x="0" y="0" width="470" height="420" rx="34" fill={W} />
          <path d="M-10 300 C 90 240, 140 330, 240 270 S 400 180, 480 230" stroke="#7cc7f2" strokeWidth="34" fill="none" strokeLinecap="round" opacity=".85" />
          {[60, 140, 220, 300, 380].map((x, i) => <rect key={x} x={x} y={60 + (i % 2) * 30} width="56" height="56" rx="12" fill={t.a} opacity={0.12 + (i % 3) * 0.06} />)}
          <path d="M40 200 H440 M200 30 V400" stroke={t.ink} strokeOpacity=".1" strokeWidth="10" />
          <g className="cv-bounce"><path d="M240 230c0-46 36-80 80-80s80 34 80 80c0 60-80 130-80 130s-80-70-80-130z" fill={t.b} transform="translate(-80 -120)" /><circle cx="240" cy="110" r="26" fill={W} /></g>
          <circle className="cv-ping" cx="240" cy="238" r="18" fill={t.b} opacity=".35" />
        </g>
      );
    case 'design':
      return (
        <g transform="translate(640 110)">
          {[0, 1, 2, 3].map((i) => <rect key={i} className={`cv-float d${i}`} x={i * 92} y={60 + (i % 2) * 40} width="150" height="230" rx="22" fill={[t.a, W, t.b, '#ffd6e8'][i]} transform={`rotate(${-10 + i * 7} ${i * 92 + 75} 175)`} />)}
          <g className="cv-float d2" transform="translate(300 250) rotate(-35)"><rect x="0" y="0" width="240" height="40" rx="20" fill={t.ink} /><path d="M240 0l46 20-46 20z" fill={t.ink} /><rect x="20" y="10" width="60" height="20" rx="10" fill={t.a} /></g>
        </g>
      );
    case 'website':
      return (
        <g transform="translate(610 110)">
          <rect className="cv-float" x="0" y="0" width="480" height="330" {...card} />
          <circle cx="30" cy="28" r="8" fill="#ff5f57" /><circle cx="56" cy="28" r="8" fill="#febc2e" /><circle cx="82" cy="28" r="8" fill="#28c840" />
          <rect x="24" y="60" width="432" height="120" rx="16" fill={t.a} opacity=".2" />
          <rect x="48" y="86" width="200" height="22" rx="11" fill={t.b} /><rect x="48" y="122" width="140" height="14" rx="7" fill={t.ink} opacity=".25" />
          {[0, 1, 2].map((i) => <rect key={i} x={24 + i * 148} y="200" width="136" height="100" rx="14" fill={t.ink} opacity={0.08 + i * 0.04} />)}
          <g className="cv-float d3"><rect x="390" y="150" width="140" height="240" rx="22" fill={t.ink} /><rect x="402" y="174" width="116" height="190" rx="12" fill={W} /><rect x="414" y="190" width="92" height="40" rx="8" fill={t.a} opacity=".5" /></g>
        </g>
      );
    case 'seo':
      return (
        <g transform="translate(620 110)">
          <rect x="0" y="0" width="470" height="80" rx="40" fill={W} />
          <circle cx="50" cy="40" r="16" fill="none" stroke={t.b} strokeWidth="6" /><path d="M62 52l14 14" stroke={t.b} strokeWidth="6" strokeLinecap="round" />
          <rect x="96" y="32" width="230" height="16" rx="8" fill={t.ink} opacity=".25" />
          {[0, 1, 2].map((i) => (
            <g key={i} className={`cv-float d${i}`}>
              <rect x={i === 0 ? 0 : 30} y={110 + i * 96} width={i === 0 ? 470 : 410} height="80" rx="18" fill={W} opacity={i === 0 ? 1 : 0.75} />
              <text x={i === 0 ? 26 : 56} y={162 + i * 96} fontSize="34" fontWeight="800" fill={i === 0 ? t.b : t.ink} opacity={i === 0 ? 1 : 0.4}>#{i + 1}</text>
              <rect x={i === 0 ? 96 : 126} y={136 + i * 96} width="220" height="14" rx="7" fill={t.ink} opacity=".25" />
              <rect x={i === 0 ? 96 : 126} y={160 + i * 96} width="150" height="10" rx="5" fill={t.ink} opacity=".12" />
            </g>
          ))}
        </g>
      );
    case 'content':
      return (
        <g transform="translate(660 80)">
          <rect className="cv-float" x="0" y="0" width="260" height="460" rx="36" fill={t.ink} />
          <rect x="14" y="14" width="232" height="432" rx="26" fill={t.a} opacity=".35" />
          <circle className="cv-pulse" cx="130" cy="220" r="52" fill={W} /><path d="M116 192l44 28-44 28z" fill={t.b} />
          {[0, 1, 2].map((i) => <circle key={i} cx="216" cy={300 + i * 50} r="16" fill={W} opacity=".85" />)}
          <g className="cv-float d2"><rect x="230" y="60" width="190" height="120" rx="20" fill={W} /><rect x="252" y="86" width="120" height="14" rx="7" fill={t.b} /><rect x="252" y="114" width="90" height="12" rx="6" fill={t.ink} opacity=".25" /><rect x="252" y="138" width="130" height="12" rx="6" fill={t.ink} opacity=".15" /></g>
        </g>
      );
    case 'tracking':
      return (
        <g transform="translate(700 100)">
          {[180, 130, 80, 32].map((r, i) => <circle key={r} cx="200" cy="230" r={r} fill={i % 2 ? t.a : W} opacity={i % 2 ? 0.55 : 1} />)}
          <g className="cv-spin" style={{ transformOrigin: '200px 230px' }}><path d="M200 230 L360 120" stroke={t.ink} strokeWidth="10" strokeLinecap="round" /><path d="M360 120l-8 30 30-8z" fill={t.ink} /></g>
          <circle className="cv-ping" cx="200" cy="230" r="20" fill={t.b} opacity=".5" />
        </g>
      );
    case 'sales':
    case 'guide':
    case 'problem':
    case 'ads':
    default: {
      const bars = [0.38, 0.55, 0.46, 0.7, 0.62, 0.85, 1].map((h) => h * (0.8 + (v % 5) * 0.04));
      return (
        <g transform="translate(610 100)">
          <rect className="cv-float" x="0" y="0" width="460" height="330" {...card} />
          <rect x="28" y="28" width="46" height="46" rx="14" fill={t.b} />
          <rect x="90" y="34" width="160" height="14" rx="7" fill={t.ink} opacity=".35" /><rect x="90" y="56" width="100" height="10" rx="5" fill={t.ink} opacity=".18" />
          {bars.map((h, i) => <rect key={i} className="cv-bar" style={{ animationDelay: `${i * 90}ms` }} x={34 + i * 58} y={300 - 190 * h} width="40" height={190 * h} rx="10" fill={i === bars.length - 1 ? t.b : t.a} opacity={i === bars.length - 1 ? 1 : 0.35 + i * 0.07} />)}
          {kind === 'guide' ? (
            <g className="cv-float d2"><rect x="300" y="180" width="230" height="200" rx="24" fill={t.ink} />{[0, 1, 2].map((i) => <g key={i}><rect x="324" y={210 + i * 52} width="30" height="30" rx="9" fill={i < 2 ? t.a : 'none'} stroke={t.a} strokeWidth="4" />{i < 2 && <path d={`M331 ${225 + i * 52}l7 7 12-14`} stroke={t.ink} strokeWidth="5" fill="none" strokeLinecap="round" />}<rect x="368" y={218 + i * 52} width="130" height="12" rx="6" fill={W} opacity={i < 2 ? 0.85 : 0.4} /></g>)}</g>
          ) : kind === 'problem' ? (
            <g className="cv-float d2"><path d="M420 170 l90 30 v70 c0 60 -50 96 -90 112 c-40 -16 -90 -52 -90 -112 v-70z" fill={t.ink} /><path d="M385 280l26 26 48-54" stroke={t.a} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" className="cv-dash" /></g>
          ) : kind === 'sales' ? (
            <g className="cv-float d2"><rect x="330" y="190" width="200" height="170" rx="24" fill={t.ink} /><path d="M370 240h20l20 70h80l16-50h-104" stroke={W} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx="420" cy="330" r="9" fill={W} /><circle cx="480" cy="330" r="9" fill={W} /></g>
          ) : (
            <>
              <g className="cv-float d2"><rect x="330" y="200" width="200" height="74" rx="37" fill={t.ink} /><circle cx="368" cy="237" r="20" fill={t.a} /><rect x="400" y="222" width="100" height="12" rx="6" fill={W} opacity=".85" /><rect x="400" y="242" width="70" height="10" rx="5" fill={W} opacity=".45" /></g>
              <g className="cv-float d3"><rect x="380" y="296" width="170" height="64" rx="32" fill={W} /><circle cx="412" cy="328" r="16" fill={t.b} /><rect x="438" y="320" width="90" height="14" rx="7" fill={t.ink} opacity=".3" /></g>
            </>
          )}
        </g>
      );
    }
  }
}

export default function PostCover({ p, lang = 'bn', size = 'card' }) {
  const kind = coverKind(p.cat);
  const t = THEMES[kind];
  const v = hash(p.slug);
  const id = `cv${v.toString(36)}`;
  const flip = v % 2;
  const pattern = v % 3;
  return (
    <svg className={`post-cover cover-${size}`} viewBox="0 0 1200 675" role="img" aria-label={p.title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}g`} x1={flip ? 1 : 0} y1="0" x2={flip ? 0 : 1} y2="1">
          <stop offset="0" stopColor={t.a} /><stop offset="1" stopColor={t.b} />
        </linearGradient>
        <pattern id={`${id}p`} width="40" height="40" patternUnits="userSpaceOnUse">
          {pattern === 0 ? <circle cx="4" cy="4" r="2.4" fill="#fff" opacity=".22" /> : pattern === 1 ? <path d="M40 0H0V40" fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="1.5" /> : <path d="M0 20 Q10 10 20 20 T40 20" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="2" />}
        </pattern>
      </defs>
      <rect width="1200" height="675" fill={`url(#${id}g)`} />
      <rect width="1200" height="675" fill={`url(#${id}p)`} />
      <circle className="cv-drift" cx={180 + (v % 200)} cy={540 - (v % 120)} r={170 + (v % 60)} fill="#fff" opacity=".1" />
      <circle className="cv-drift d2" cx={1080 - (v % 160)} cy={60 + (v % 90)} r={110 + (v % 40)} fill="#fff" opacity=".12" />
      <g transform="translate(70 92)">
        <rect x="0" y="0" width={Math.max(150, [...p.cat].length * 26 + 70)} height="56" rx="28" fill="#fff" opacity=".95" />
        <circle cx="30" cy="28" r="9" fill={t.b} />
        <text x="52" y="38" fontSize="27" fontWeight="700" fill={t.ink}>{p.cat}</text>
      </g>
      <g transform="translate(70 420)" fill="#fff">
        <rect x="0" y="0" width="64" height="64" rx="18" fill="#fff" opacity=".2" />
        <path d="M18 46V18l14 14 14-14v28" stroke="#fff" strokeWidth="7" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <text x="86" y="30" fontSize="26" fontWeight="800" letterSpacing="1">MOAS BD</text>
        <text x="86" y="58" fontSize="20" opacity=".85">{lang === 'en' ? 'Marketing guide' : 'মার্কেটিং গাইড'}</text>
      </g>
      <Art kind={kind} t={t} v={v} />
    </svg>
  );
}
