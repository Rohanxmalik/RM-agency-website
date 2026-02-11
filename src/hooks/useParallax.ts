import { useEffect, useRef } from 'react';

export function useParallax<T extends HTMLElement>(speed: number = 0.05) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!el) { ticking = false; return; }
          const rect = el.getBoundingClientRect();
          const viewportHeight = window.innerHeight;
          const center = rect.top + rect.height / 2;
          const offset = (center - viewportHeight / 2) * speed;
          el.style.transform = `translateY(${offset}px)`;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed]);

  return ref;
}
