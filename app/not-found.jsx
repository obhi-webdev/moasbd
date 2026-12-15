import Shell from '../components/Shell';

export const metadata = { title: 'পেজটি পাওয়া যায়নি | MOAS BD', robots: { index: false } };

export default function NotFound() {
  return (
    <Shell lang="bn" path="/">
      <section className="page-hero" style={{ textAlign: 'center' }}>
        <div className="container" style={{ display: 'grid', gap: 18, justifyItems: 'center', padding: '80px 20px' }}>
          <span className="eyebrow"><span className="dot" />404</span>
          <h1 className="h-display" style={{ fontSize: 'clamp(32px,5vw,56px)' }}>পেজটি খুঁজে পাওয়া যায়নি</h1>
          <p className="lead">Page not found. হোমপেজে ফিরে যান অথবা WhatsApp-এ আমাদের জিজ্ঞেস করুন।</p>
          <a className="btn btn-primary" href="/">হোমপেজে যান</a>
        </div>
      </section>
    </Shell>
  );
}
