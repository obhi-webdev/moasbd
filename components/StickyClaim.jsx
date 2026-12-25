'use client';
import { useEffect, useState } from 'react';

// Mobile-only bottom bar that jumps to the form; hides once the form is on screen.
export default function StickyClaim({ label = 'ফ্রি ফাইল নিন' }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = document.getElementById('claim');
    const onScroll = () => setShow(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    let io;
    if (el && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setShow(false); else onScroll(); }, { threshold: 0.15 });
      io.observe(el);
    }
    return () => { window.removeEventListener('scroll', onScroll); if (io) io.disconnect(); };
  }, []);
  return (
    <a href="#claim" className={`sticky-claim${show ? ' on' : ''}`} aria-hidden={!show}>
      <span>{label}</span><span className="sc-arrow">↓</span>
    </a>
  );
}
