import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useParallax } from '@/hooks/useParallax';

export function WhatWeDo() {
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>({ threshold: 0.2 });
  const parallaxRef = useParallax<HTMLDivElement>(0.03);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-32 overflow-hidden"
    >
      <div ref={parallaxRef}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Label */}
        <div
          className={`transition-all duration-700 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-label">What We Do</span>
        </div>

        {/* Heading */}
        <h2
          className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-8 mb-8 leading-tight transition-all duration-700 delay-100 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          We Build Advanced{' '}
          <span className="gradient-text">AI Systems</span>{' '}
          That Transform How Businesses Operate
        </h2>

        {/* Description */}
        <p
          className={`text-lg text-ai-text-secondary leading-relaxed max-w-3xl mx-auto mb-12 transition-all duration-700 delay-200 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Our work spans a growing suite of intelligent products — from conversational
          AI that understands context, to image-based engines that generate, edit, and
          interpret visuals, to decision systems that turn raw data into strategic insight.
        </p>

        {/* Second Paragraph */}
        <p
          className={`text-base text-ai-text-muted leading-relaxed max-w-2xl mx-auto transition-all duration-700 delay-300 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          We bring the AI technology to make it happen. Furthermore, our goal isn't
          just to follow the future of AI; instead, it's to help shape it for the businesses.
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-ai-indigo/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-ai-violet/5 rounded-full blur-3xl -translate-y-1/2" />
      </div>
    </section>
  );
}
