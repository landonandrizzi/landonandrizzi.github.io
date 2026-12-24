// Scroll effects: the photo dims slightly, the name blurs away, WORK comes into focus, covers slide up, contact details fade in.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('motion');

  // Blur tied to scroll position. "seen" runs from 0 (just entering at the bottom) to 1 (just gone at the top).
  const outs = document.querySelectorAll('.blur-out'), ins = document.querySelectorAll('.blur-in');
  const seen = el => {
    const r = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
  };
  const blur = (el, px) => { el.style.filter = px > .02 ? `blur(${px.toFixed(2)}px)` : 'none'; };
  // The photo goes from 92% to 67% strength over the length of the opening section. Raise .67 for a subtler fade.
  const photo = document.querySelector('.backdrop'), hero = document.querySelector('.hero');
  const dim = () => {
    const p = Math.min(1, Math.max(0, scrollY / hero.offsetHeight));
    photo.style.setProperty('--photo', (.92 - p * (.92 - .67)).toFixed(3));
  };
  let queued = false;
  const update = () => {
    queued = false;
    if (photo && hero) dim();
    outs.forEach(el => blur(el, Math.max(0, seen(el) - .5) * 12));
    ins.forEach(el => blur(el, Math.max(0, .5 - seen(el)) * 50));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();

  // Covers slide up as they enter, and back down when you scroll up past them.
  const slide = new IntersectionObserver(list => list.forEach(e =>
    e.target.classList.toggle('in', e.isIntersecting || e.boundingClientRect.top < 0)), { threshold: .15 });
  document.querySelectorAll('.item').forEach(el => slide.observe(el));

  // Contact details fade in once.
  const fade = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); fade.unobserve(e.target); }
  }), { threshold: .15 });
  document.querySelectorAll('.fade').forEach(el => fade.observe(el));
})();
