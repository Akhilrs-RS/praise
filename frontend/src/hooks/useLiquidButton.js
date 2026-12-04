import { useCallback } from 'react';

export function useLiquidButton() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const set = useCallback(
    (e) => {
      if (reducedMotion) return;
      const b = e.currentTarget;
      const r = b.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      b.style.setProperty('--near', '1');
      b.style.setProperty('--mx', `${e.clientX - r.left}px`);
      b.style.setProperty('--my', `${e.clientY - r.top}px`);
      b.style.setProperty('--tx', `${((e.clientX - cx) * 0.05).toFixed(1)}px`);
      b.style.setProperty('--ty', `${((e.clientY - cy) * 0.08).toFixed(1)}px`);
      b.style.setProperty('--sc', '1.14');
    },
    [reducedMotion]
  );

  const reset = useCallback(
    (e) => {
      if (reducedMotion) return;
      const b = e.currentTarget;
      b.style.setProperty('--near', '0');
      b.style.setProperty('--tx', '0px');
      b.style.setProperty('--ty', '0px');
      b.style.setProperty('--sc', '1');
    },
    [reducedMotion]
  );

  return {
    onPointerEnter: set,
    onPointerMove: set,
    onPointerLeave: reset,
    onPointerCancel: reset,
  };
}
