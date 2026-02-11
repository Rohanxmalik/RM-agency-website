import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useParallax } from '@/hooks/useParallax';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>({ threshold: 0.3 });
  const parallaxRef = useParallax<HTMLDivElement>(0.03);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(5,5,16,1) 50%, rgba(139,92,246,0.06) 100%)',
        }}
      />

      {/* Border Lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ai-indigo/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ai-indigo/20 to-transparent" />

      <div ref={parallaxRef} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-700 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business{' '}
            <span className="gradient-text">with AI?</span>
          </h2>

          <p className="text-lg text-ai-text-secondary max-w-2xl mx-auto mb-10">
            Book a free consultation with our team and discover how AI can drive
            real results for your organization.
          </p>

          <button
            onClick={scrollToContact}
            className="glass-button px-10 py-5 rounded-full text-lg font-semibold text-white uppercase tracking-wider inline-flex items-center gap-3 group"
          >
            <span>Contact Us Today</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-ai-indigo/30 animate-float" />
      <div className="absolute top-3/4 right-1/4 w-3 h-3 rounded-full bg-ai-violet/20 animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-2 h-2 rounded-full bg-ai-cyan/20 animate-float" style={{ animationDelay: '2s' }} />
    </section>
  );
}
