import { useEffect, useState, useRef } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useParallax } from '@/hooks/useParallax';
import { ArrowRight } from 'lucide-react';

const stats = [
  { number: 14, suffix: '+', label: 'Years of Experience' },
  { number: 50, suffix: '+', label: 'Enterprise Clients' },
  { number: 200, suffix: '+', label: 'Projects Delivered' },
  { number: 99, suffix: '%', label: 'Client Satisfaction' },
];

function AnimatedCounter({
  target,
  suffix,
  isRevealed
}: {
  target: number;
  suffix: string;
  isRevealed: boolean;
}) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRevealed) return;

    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeOut * target);

      if (current !== countRef.current) {
        countRef.current = current;
        setCount(current);
      }

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRevealed, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function WhoWeAre() {
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>({ threshold: 0.2 });
  const parallaxRef = useParallax<HTMLDivElement>(0.04);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 overflow-hidden"
    >
      <div ref={parallaxRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <div
            className={`relative transition-all duration-1000 ${
              isRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
            }`}
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Animated Rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    border: '1px solid rgba(99, 102, 241, 0.15)',
                    animation: 'spin-slow 30s linear infinite',
                  }}
                />
              </div>
              <div className="absolute inset-4 flex items-center justify-center">
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    border: '1px solid rgba(139, 92, 246, 0.2)',
                    animation: 'spin-slow 25s linear infinite reverse',
                  }}
                />
              </div>
              <div className="absolute inset-8 flex items-center justify-center">
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    border: '1px solid rgba(99, 102, 241, 0.25)',
                    animation: 'spin-slow 20s linear infinite',
                  }}
                />
              </div>

              {/* Central Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-heading text-6xl font-bold gradient-text mb-2">
                    14+
                  </div>
                  <div className="text-sm text-ai-text-secondary uppercase tracking-wider">
                    Years of<br />Excellence
                  </div>
                </div>
              </div>

              {/* Orbiting Dots */}
              {[...Array(8)].map((_, i) => {
                const angle = (i / 8) * Math.PI * 2;
                const radius = 42;
                return (
                  <div
                    key={i}
                    className="absolute w-2.5 h-2.5 rounded-full"
                    style={{
                      background: i % 2 === 0 ? '#6366f1' : '#8b5cf6',
                      top: `${50 + Math.sin(angle) * radius}%`,
                      left: `${50 + Math.cos(angle) * radius}%`,
                      animation: `float ${3 + i * 0.3}s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                      opacity: 0.6,
                      boxShadow: `0 0 10px ${i % 2 === 0 ? 'rgba(99,102,241,0.4)' : 'rgba(139,92,246,0.4)'}`,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
            }`}
          >
            <span className="section-label">Who We Are</span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-8 mb-6">
              Born from Innovation,{' '}
              <span className="gradient-text">Built for the Future</span>
            </h2>

            <p className="text-lg text-ai-text-secondary leading-relaxed mb-8">
              NovaMind is the artificial intelligence division of a technology company
              founded in 2011. What started as a web and app development studio has
              grown into a dedicated team engineering AI solutions that solve real
              business problems across industries.
            </p>

            <p className="text-base text-ai-text-muted leading-relaxed mb-10">
              As such, we are builders at heart — a group of AI technologists who enjoy
              solving difficult problems with clean, reliable AI systems. Rather than
              chasing hype, we focus on artificial intelligence that moves industries
              forward while making business processes smoother, faster, and smarter.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center transition-all duration-700"
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="font-heading text-3xl sm:text-4xl font-bold gradient-text mb-1">
                    <AnimatedCounter
                      target={stat.number}
                      suffix={stat.suffix}
                      isRevealed={isRevealed}
                    />
                  </div>
                  <div className="text-xs text-ai-text-muted uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => scrollToSection('#contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium transition-all duration-300 group"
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
              Learn More About Us
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
