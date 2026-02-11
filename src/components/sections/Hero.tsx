import { useEffect, useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer1 = setTimeout(() => setIsLoaded(true), 100);
    return () => {
      clearTimeout(timer1);
    };
  }, []);

  // Magnetic cursor effect for CTA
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

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const words = ['Smarter', 'Faster', 'Better'];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Mesh gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(99,102,241,0.06) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(139,92,246,0.04) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl mx-auto lg:mx-0">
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
            className={`font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] mb-8 transition-all duration-1000 delay-200 ${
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
            className={`text-lg sm:text-xl text-ai-text-secondary max-w-xl leading-relaxed mb-12 transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            We engineer autonomous AI agents and intelligent workflows that help
            businesses operate with unprecedented speed and precision.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 mb-20 transition-all duration-700 delay-700 ${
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

          {/* Trust Bar */}
          <div
            className={`transition-all duration-700 delay-900 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-xs text-ai-text-muted uppercase tracking-[0.2em] mb-5">
              Trusted by industry leaders
            </p>
            <div className="flex items-center gap-8 opacity-40">
              {['TechCorp', 'GlobalBank', 'MegaRetail', 'AeroSpace', 'HealthPlus'].map(
                (name) => (
                  <span
                    key={name}
                    className="text-sm font-medium text-ai-text-muted hover:text-white/60 transition-colors duration-500 cursor-default"
                  >
                    {name}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 delay-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <span className="text-[10px] text-ai-text-muted uppercase tracking-[0.3em]">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-ai-indigo/50 to-transparent" />
      </div>

      {/* Cursor glow */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-50 w-[300px] h-[300px] rounded-full opacity-0 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
        }}
      />
    </section>
  );
}
