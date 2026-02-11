import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useParallax } from '@/hooks/useParallax';
import { Cpu, Rocket, Puzzle, Handshake, Globe, ArrowRight } from 'lucide-react';

const differentiators = [
  {
    number: '01',
    title: 'Deep Engineering Expertise',
    description: 'Building on years of complex software development experience, we create AI with a reliable, enterprise-ready foundation. Our engineers don\'t just implement — they architect.',
    icon: Cpu,
  },
  {
    number: '02',
    title: 'Products Built for Real Use',
    description: 'We don\'t create prototypes disguised as products. We engineer technology that performs reliably in production and thrives even in imperfect, real-world scenarios.',
    icon: Rocket,
  },
  {
    number: '03',
    title: 'Flexible & Integration-Friendly',
    description: 'Our AI components are built with adaptability — designed to connect easily with your existing systems, straightforward to configure, and simple to scale.',
    icon: Puzzle,
  },
  {
    number: '04',
    title: 'Long-Term Partnership Mindset',
    description: 'Delivering a project is only the beginning. We work closely with your team to keep improving performance, adapting to new needs, and maximizing ROI over time.',
    icon: Handshake,
  },
  {
    number: '05',
    title: 'Globally Capable, Locally Grounded',
    description: 'We combine global AI expertise with deep local market understanding — delivering precision, accountability, and quality no matter where you operate.',
    icon: Globe,
  },
];

export function WhyChooseUs() {
  const { ref: headerRef, isRevealed: headerRevealed } = useScrollReveal<HTMLDivElement>({ threshold: 0.3 });
  const { ref: cardsRef, isRevealed: cardsRevealed } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 });
  const parallaxRef = useParallax<HTMLDivElement>(0.03);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <div ref={parallaxRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Sticky Header */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div
              ref={headerRef}
              className={`transition-all duration-700 ${
                headerRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span className="section-label">Why Choose Us</span>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-8 mb-6 leading-tight">
                Every Solution We Develop Is Shaped by{' '}
                <span className="gradient-text">Real Operational Challenges</span>
              </h2>

              <p className="text-lg text-ai-text-secondary leading-relaxed mb-8">
                Choosing NovaMind means partnering with a team that approaches artificial
                intelligence with the discipline of engineers and the curiosity of innovators.
              </p>

              <button
                onClick={() => scrollToSection('#contact')}
                className="glass-button px-8 py-4 rounded-full text-base font-semibold text-white uppercase tracking-wider flex items-center gap-2 group"
              >
                <span>Start Your AI Journey</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right - Differentiator Cards */}
          <div ref={cardsRef} className="space-y-4">
            {differentiators.map((item, index) => (
              <div
                key={item.number}
                className={`glass-card p-6 transition-all duration-700 group cursor-default ${
                  cardsRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-6">
                  {/* Number */}
                  <div className="flex-shrink-0">
                    <span className="font-heading text-5xl font-bold text-ai-indigo/15 group-hover:text-ai-indigo/30 transition-colors duration-500">
                      {item.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-ai-indigo/10 flex items-center justify-center group-hover:bg-ai-indigo/20 transition-all duration-300">
                        <item.icon className="w-5 h-5 text-ai-indigo" />
                      </div>
                      <h3 className="font-heading text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-ai-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-ai-indigo/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-ai-violet/[0.03] rounded-full blur-3xl" />
    </section>
  );
}
