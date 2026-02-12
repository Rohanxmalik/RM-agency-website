import { useEffect, useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export function HeroNew() {
  const [isLoaded, setIsLoaded] = useState(false);
  const stickyRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const topContentRef = useRef<HTMLDivElement>(null);
  const bottomContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Rotating words
  const words = ['Smarter', 'Faster', 'Better'];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Magnetic cursor effect for CTA buttons
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const buttons = document.querySelectorAll('.magnetic-btn');
      buttons.forEach((btn) => {
        const rect = (btn as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const distance = Math.sqrt(x * x + y * y);
        if (distance < 150) {
          const pull = (1 - distance / 150) * 8;
          (btn as HTMLElement).style.transform = `translate(${x * pull / 50}px, ${y * pull / 50}px)`;
        } else {
          (btn as HTMLElement).style.transform = '';
        }
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll-driven text fade and flash overlay
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const progress = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);

          // Fade out text content during 0.15-0.35
          if (topContentRef.current) {
            const textOpacity = progress < 0.15 ? 1 : progress > 0.35 ? 0 : 1 - (progress - 0.15) / 0.2;
            const textScale = 1 + progress * 0.1;
            topContentRef.current.style.opacity = String(textOpacity);
            topContentRef.current.style.transform = `scale(${textScale})`;
          }
          if (bottomContentRef.current) {
            const bottomOpacity = progress < 0.10 ? 1 : progress > 0.30 ? 0 : 1 - (progress - 0.10) / 0.2;
            bottomContentRef.current.style.opacity = String(bottomOpacity);
          }

          // Flash overlay during bang peak (0.48-0.62)
          if (flashRef.current) {
            let flashOpacity = 0;
            if (progress > 0.48 && progress < 0.62) {
              const flashT = (progress - 0.48) / 0.14;
              flashOpacity = Math.sin(flashT * Math.PI) * 0.7;
            }
            flashRef.current.style.opacity = String(flashOpacity);
          }

          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative" style={{ height: '200vh' }}>
      {/* Sticky container — stays pinned while scrolling through 200vh */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen flex flex-col items-center justify-between overflow-hidden"
      >
        {/* Mesh gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 30% 50%, rgba(99,102,241,0.06) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(139,92,246,0.04) 0%, transparent 60%)',
          }}
        />

        {/* Top content — badge, headline, subheadline */}
        <div
          ref={topContentRef}
          className="relative z-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 text-center"
        >
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full mb-10 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.15)',
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ai-indigo opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ai-indigo" />
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-ai-bright font-medium">
              Agentic AI Automation Agency
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] mb-6 transition-all duration-1000 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <span className="block">Build</span>
            <span className="block mt-2">
              <span className="gradient-text inline-block" key={wordIndex}>
                {words[wordIndex]}
              </span>
            </span>
            <span className="block mt-2 text-ai-text-secondary font-light text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
              with AI Automation
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl text-ai-text-secondary max-w-xl mx-auto leading-relaxed transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            We engineer autonomous AI agents and intelligent workflows that help
            businesses operate with unprecedented speed and precision.
          </p>
        </div>

        {/* Center space — the 3D scene shows through here */}
        <div className="flex-1" />

        {/* Bottom content — CTAs + scroll indicator */}
        <div
          ref={bottomContentRef}
          className="relative z-20 px-4 sm:px-6 lg:px-8 pb-12 text-center"
        >
          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center mb-8 transition-all duration-700 delay-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <button
              onClick={() => scrollToSection('#contact')}
              className="magnetic-btn glass-button px-8 py-4 rounded-full text-base font-semibold text-white uppercase tracking-wider flex items-center justify-center gap-2 group transition-transform duration-200"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection('#products')}
              className="magnetic-btn px-8 py-4 rounded-full text-base font-medium text-white transition-all duration-300 uppercase tracking-wider group"
              style={{
                border: '1px solid rgba(99, 102, 241, 0.3)',
                background: 'rgba(99, 102, 241, 0.05)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.6)';
                e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)';
                e.currentTarget.style.background = 'rgba(99, 102, 241, 0.05)';
              }}
            >
              View Our Work
            </button>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`flex flex-col items-center gap-2 transition-all duration-700 delay-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="text-[10px] text-ai-text-muted uppercase tracking-[0.3em]">
              Scroll
            </span>
            <div className="w-px h-8 bg-gradient-to-b from-ai-indigo/50 to-transparent" />
          </div>
        </div>

        {/* Flash overlay — white radial burst during bang */}
        <div
          ref={flashRef}
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0,
            background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.9) 0%, rgba(99,102,241,0.4) 40%, rgba(5,5,16,0.8) 100%)',
            zIndex: 30,
          }}
        />
      </div>
    </section>
  );
}
