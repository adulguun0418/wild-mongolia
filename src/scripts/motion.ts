/**
 * Scroll reveals ([data-reveal]) and gentle parallax ([data-parallax]).
 * Both are disabled when the user prefers reduced motion.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduce.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

function initParallax() {
  if (reduce.matches) return;
  const imgs = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  if (!imgs.length) return;
  // Observe each image's frame; move the image inside it.
  const frameOf = new Map<Element, HTMLElement>(imgs.map((img) => [img.closest('figure') ?? img, img]));
  const active = new Set<HTMLElement>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const img = frameOf.get(e.target);
      if (!img) continue;
      if (e.isIntersecting) active.add(img);
      else active.delete(img);
    }
    onScroll();
  });
  frameOf.forEach((_img, frame) => io.observe(frame));

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    // Batch reads, then writes
    const moves = [...active].map((img) => {
      const r = (img.closest('figure') ?? img).getBoundingClientRect();
      // -1 when the frame enters at the bottom … 1 when it leaves at the top
      const progress = (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2);
      const strength = Number(img.dataset.parallaxStrength ?? 0.045);
      return [img, `${(progress * r.height * strength).toFixed(1)}px`] as const;
    });
    for (const [img, y] of moves) img.style.setProperty('--py', y);
  };
  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

initReveal();
initParallax();
