import { useEffect } from 'react';

export function useScrollAnimations(
  activeView,
  itemCount = 0,
  { onActiveHrefChange, onBackToTopChange } = {}
) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const allowMotion = motionQuery.matches;

    const root = document.documentElement;
    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

    const header = document.querySelector('header.top');
    const bar = document.getElementById('scroll-progress');
    let lastBackToTop = null;
    let lastScrolled = null;

    const handleScroll = () => {
      const y = window.scrollY;

      const showTop = y > 480;
      if (showTop !== lastBackToTop) {
        lastBackToTop = showTop;
        onBackToTopChange?.(showTop);
      }

      if (header && !supportsScrollTimeline) {
        const isScrolled = y > 24;
        if (isScrolled !== lastScrolled) {
          lastScrolled = isScrolled;
          header.classList.toggle('is-scrolled', isScrolled);
        }
      }

      if (bar && allowMotion && !supportsScrollTimeline) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        bar.style.transform = `scaleX(${ratio})`;
      }

      if (activeView === 'home' && y < 220) {
        onActiveHrefChange?.('#top');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Scroll-reveal fallback when CSS view() timelines aren't supported
    let revealObserver = null;
    if (allowMotion && !supportsViewTimeline) {
      root.classList.add('scroll-fallback');
      const targets = Array.from(document.querySelectorAll('[data-animate]'));

      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
      );

      for (const el of targets) {
        if (el.closest('[hidden]')) continue;
        el.classList.remove('is-visible');
        revealObserver.observe(el);
      }
    } else {
      root.classList.remove('scroll-fallback');
    }

    // Active section nav scroll-spy
    let spyObserver = null;
    if (activeView === 'machines') {
      onActiveHrefChange?.('#machines');
    } else {
      const sectionIds = ['about', 'services', 'gallery', 'contact'];
      spyObserver = new IntersectionObserver(
        (entries) => {
          if (window.scrollY < 220) {
            onActiveHrefChange?.('#top');
            return;
          }
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));

          if (visible.length > 0) {
            onActiveHrefChange?.(`#${visible[0].target.id}`);
          }
        },
        { rootMargin: '-22% 0px -58% 0px', threshold: 0 }
      );

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) spyObserver.observe(el);
      }
    }

    // Mobile nav horizontal scroll-fade fallback when CSS scroll(self inline) isn't supported
    let navObserver = null;
    const navEl = document.querySelector('header.top nav');
    if (navEl && !supportsScrollTimeline) {
      const first = navEl.firstElementChild;
      const last = navEl.lastElementChild;
      if (first && last) {
        navObserver = new IntersectionObserver(
          (entries) => {
            for (const { target, intersectionRatio } of entries) {
              navEl.classList.toggle(
                target === first ? 'more-start' : 'more-end',
                intersectionRatio < 1
              );
            }
          },
          { root: navEl, threshold: 1, rootMargin: '1px' }
        );
        navObserver.observe(first);
        navObserver.observe(last);
      }
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (revealObserver) revealObserver.disconnect();
      if (spyObserver) spyObserver.disconnect();
      if (navObserver) navObserver.disconnect();
    };
  }, [activeView, itemCount, onActiveHrefChange, onBackToTopChange]);
}
