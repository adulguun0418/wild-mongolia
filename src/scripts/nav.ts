/**
 * Navigation: transparent over the hero, solid (dark/light to match the section
 * underneath) once scrolled; scroll-spy for homepage sections; accessible mobile menu
 * with focus trap; language links keep query string and hash.
 */
const root = document.querySelector<HTMLElement>('[data-nav-root]');

if (root) {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const toneSections = [...document.querySelectorAll<HTMLElement>('[data-nav-tone]')];

  let ticking = false;
  const update = () => {
    ticking = false;
    // Read everything first, then write, to avoid layout thrashing
    const navH = root.offsetHeight;
    const overHero = hero ? hero.getBoundingClientRect().bottom > navH + 40 && window.scrollY < 40 : false;
    const probe = navH / 2;
    let tone = 'dark';
    for (const s of toneSections) {
      const r = s.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) {
        tone = s.dataset.navTone ?? 'dark';
        break;
      }
    }
    const solid = overHero ? 'false' : 'true';
    if (root.dataset.solid !== solid) root.dataset.solid = solid;
    if (root.dataset.tone !== tone) root.dataset.tone = tone;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  // First measurement after the browser's own first layout, to avoid a forced reflow
  onScroll();

  /* ---- Scroll-spy (homepage only) ---- */
  const spyLinks = [...root.querySelectorAll<HTMLAnchorElement>('.nav-links a[data-section]')];
  const sectionIds = ['top', 'wildlife', 'habitats', 'conservation'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  if (sections.length > 1 && 'IntersectionObserver' in window) {
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        // Map ids to nav sections: directory belongs to "wildlife"
        let best = '';
        let bestRatio = 0;
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        }
        spyLinks.forEach((a) => a.classList.toggle('is-active', !!best && a.dataset.section === best));
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.01, 0.5, 1] },
    );
    sections.forEach((s) => io.observe(s));
    // Directory and threats extend the previous nav section
    const extra: Record<string, string> = { directory: 'wildlife', threats: 'habitats' };
    for (const [id, target] of Object.entries(extra)) {
      const el = document.getElementById(id);
      if (!el) continue;
      new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) spyLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.section === target));
        },
        { rootMargin: '-45% 0px -50% 0px' },
      ).observe(el);
    }
  }

  /* ---- Mobile menu ---- */
  const menu = root.querySelector<HTMLElement>('[data-menu]');
  const openBtn = root.querySelector<HTMLButtonElement>('[data-menu-open]');
  const closeBtn = root.querySelector<HTMLButtonElement>('[data-menu-close]');
  let lastFocus: HTMLElement | null = null;

  const focusables = () =>
    [...(menu?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])].filter(
      (el) => el.offsetParent !== null,
    );

  const open = () => {
    if (!menu || !openBtn) return;
    lastFocus = document.activeElement as HTMLElement;
    menu.hidden = false;
    menu.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => closeBtn?.focus());
  };
  const close = (restore = true) => {
    if (!menu || !openBtn || menu.hidden) return;
    menu.hidden = true;
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    if (restore) (lastFocus ?? openBtn).focus();
  };

  openBtn?.addEventListener('click', open);
  closeBtn?.addEventListener('click', () => close());
  menu?.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (a) close(false);
  });
  document.addEventListener('keydown', (e) => {
    if (!menu || menu.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  window.matchMedia('(min-width: 1080px)').addEventListener('change', (m) => m.matches && close(false));

  /* ---- Language links keep ?query and #hash ---- */
  const syncLangLinks = () => {
    document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
      const url = new URL(a.href, location.href);
      url.search = location.search;
      url.hash = location.hash;
      a.href = url.pathname + url.search + url.hash;
    });
  };
  syncLangLinks();
  window.addEventListener('hashchange', syncLangLinks);
  window.addEventListener('wm:urlchange', syncLangLinks);
}
