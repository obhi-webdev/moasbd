// Plain-JS motion engine (used by components/Motion.jsx). Returns a cleanup function.
export function initMotion() {
    const root = document.documentElement;

    // WhatsApp buttons: <button data-wa="message"> opens WhatsApp (keeps external links on each page low for SEO)
    const onWa = (e) => {
      const b = e.target.closest('[data-wa]');
      if (!b) return;
      const phone = (b.dataset.waPhone || '8801792226558').replace(/[^\d]/g, '');
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(b.dataset.wa)}`, '_blank', 'noopener');
    };
    document.addEventListener('click', onWa);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // stagger delays
    document.querySelectorAll('[data-stagger]').forEach((g) => {
      [...g.children].forEach((c, i) => c.style.setProperty('--d', `${Math.min(i, 8) * 70}ms`));
    });

    // count up
    const fmt = (n, bn) => {
      const s = n.toLocaleString('en-US');
      return bn ? s.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : s;
    };
    const runCount = (el) => {
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      const bn = el.dataset.bn === '1';
      if (reduce) return;
      const t0 = performance.now();
      const dur = 1400;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = fmt(v, bn) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          e.target.querySelectorAll?.('[data-count]').forEach(runCount);
          if (e.target.dataset.count) runCount(e.target);
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    document.querySelectorAll('.reveal, [data-count]').forEach((el) => io.observe(el));
    root.classList.add('motion-ready');

    // parallax
    const par = [...document.querySelectorAll('[data-parallax]')];
    let ticking = false;
    const onScroll = () => {
      if (ticking || reduce) return;
      ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight;
        par.forEach((el) => {
          const r = el.parentElement.getBoundingClientRect();
          const progress = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around centre
          el.style.setProperty('--py', `${(progress * -60 * +el.dataset.parallax).toFixed(1)}px`);
        });
        // header shadow
        root.classList.toggle('scrolled', window.scrollY > 10);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // proof lightbox
    let box;
    const close = () => { box?.remove(); box = null; document.body.style.overflow = ''; };
    const onClick = (e) => {
      const t = e.target.closest('[data-proof]');
      if (!t) return;
      e.preventDefault();
      close();
      box = document.createElement('div');
      box.className = 'proof-box';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      const inner = document.createElement('div');
      inner.className = 'proof-inner';
      const img = document.createElement('img');
      img.src = t.dataset.proof;
      img.alt = t.dataset.proofTitle || 'Proof screenshot';
      const cap = document.createElement('p');
      cap.textContent = t.dataset.proofTitle || '';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'proof-close';
      btn.setAttribute('aria-label', 'Close');
      btn.textContent = '×';
      btn.onclick = close;
      inner.append(btn, img, cap);
      box.append(inner);
      box.addEventListener('click', (ev) => { if (ev.target === box) close(); });
      document.body.append(box);
      document.body.style.overflow = 'hidden';
      btn.focus();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('click', onWa);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
}
