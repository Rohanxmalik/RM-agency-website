import { useEffect, useRef } from 'react';

export function ScrollGradientBackground() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!bgRef.current) { ticking = false; return; }
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const t = maxScroll > 0 ? window.scrollY / maxScroll : 0;

          // Color journey: dark teal → neutral dark → deep purple
          const r = Math.round(5 + t * 8);
          const g = Math.round(13 - t * 8);
          const b = Math.round(16 + t * 16);

          // Radial gradient overlays drift vertically with scroll
          const grad1Y = 20 + t * 60;
          const grad2Y = 80 - t * 60;
          const alpha1 = (0.03 + t * 0.04).toFixed(3);
          const alpha2 = (0.02 + t * 0.05).toFixed(3);

          bgRef.current.style.background = `
            radial-gradient(ellipse at 25% ${grad1Y}%, rgba(99,102,241,${alpha1}) 0%, transparent 55%),
            radial-gradient(ellipse at 75% ${grad2Y}%, rgba(139,92,246,${alpha2}) 0%, transparent 55%),
            radial-gradient(ellipse at 50% 50%, rgba(34,211,238,0.015) 0%, transparent 40%),
            rgb(${r}, ${g}, ${b})
          `;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={bgRef}
      className="fixed inset-0"
      style={{ zIndex: -1, background: 'rgb(5, 13, 16)' }}
    />
  );
}
