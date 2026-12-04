import { useEffect } from 'react';

export function useScrollReveal(activeView) {
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll('.p'));
    const els = Array.from(document.querySelectorAll('.rv'));

    function assignSides() {
      document.querySelectorAll('.products').forEach((g) => {
        const cs = Array.from(g.querySelectorAll('.p'));
        if (!cs.length) return;
        const lefts = cs.map((c) => c.offsetLeft);
        const min = Math.min(...lefts);
        const max = Math.max(...lefts);
        cs.forEach((c, i) => {
          let s;
          if (min === max) s = i % 2 ? 'r' : 'l';
          else if (c.offsetLeft === min) s = 'l';
          else if (c.offsetLeft === max) s = 'r';
          else s = 'm';
          c.setAttribute('data-side', s);
        });
      });
    }

    let lastY = window.pageYOffset;
    let dir = 'down';
    let tickingCards = false;
    let tickingRv = false;

    function updateCards() {
      tickingCards = false;
      const vh = window.innerHeight;
      cards.forEach((c) => {
        const gr = c.parentNode;
        if (!gr) return;
        const top = gr.getBoundingClientRect().top + (c.offsetTop - gr.offsetTop);
        const bottom = top + c.offsetHeight;
        if (bottom < vh * 0.14) {
          c.classList.add('out');
          return;
        }
        c.classList.remove('out');
        if (top < vh * 0.62) {
          c.classList.add('in');
        } else if (top > vh * 0.8) {
          c.classList.remove('in');
        }
      });
    }

    function updateRv() {
      tickingRv = false;
      const y = window.pageYOffset;
      if (y > lastY) dir = 'down';
      else if (y < lastY) dir = 'up';
      lastY = y;
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        const inView = r.top < vh * 0.92 && r.bottom > vh * 0.08;
        const off = r.bottom < 0 || r.top > vh;
        if (inView && !el.classList.contains('in')) {
          el.classList.toggle('d-up', dir === 'up');
          void el.offsetWidth;
          el.classList.add('in');
        } else if (off && el.classList.contains('in')) {
          el.classList.remove('in');
        }
      });
    }

    function onScroll() {
      if (!tickingCards) {
        tickingCards = true;
        requestAnimationFrame(updateCards);
      }
      if (!tickingRv) {
        tickingRv = true;
        requestAnimationFrame(updateRv);
      }
    }

    function onResize() {
      assignSides();
      onScroll();
    }

    // Reset reveal classes on view switch just like the original script
    els.forEach((el) => el.classList.remove('in', 'out'));
    cards.forEach((c) => c.classList.remove('in', 'out'));

    assignSides();
    updateCards();
    updateRv();

    const rafId = requestAnimationFrame(() => {
      assignSides();
      updateCards();
      updateRv();
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [activeView]);
}
