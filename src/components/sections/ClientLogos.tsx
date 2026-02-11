import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useParallax } from '@/hooks/useParallax';

const clients = [
  { name: 'Toshiba', logo: 'TOSHIBA' },
  { name: 'Singtel', logo: 'Singtel' },
  { name: 'PSA', logo: 'PSA' },
  { name: 'GuocoLand', logo: 'GuocoLand' },
  { name: 'Shake Shack', logo: 'SHAKE SHACK' },
  { name: 'Samsung', logo: 'SAMSUNG' },
  { name: 'NUS', logo: 'NUS' },
  { name: 'Singapore Airlines', logo: 'SINGAPORE AIRLINES' },
  { name: 'Sysmex', logo: 'sysmex' },
  { name: 'SMU', logo: 'SMU' },
  { name: 'SUSS', logo: 'SUSS' },
  { name: 'Maxi-Cash', logo: 'Maxi-Cash' },
];

export function ClientLogos() {
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>({ threshold: 0.2 });
  const parallaxRef = useParallax<HTMLDivElement>(0.02);

  // Double the clients for infinite marquee
  const marqueeClients = [...clients, ...clients];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, rgba(5,5,16,1) 0%, rgba(10,10,26,1) 50%, rgba(5,5,16,1) 100%)',
      }}
    >
      <div ref={parallaxRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-wide">
            14+ Years of Trust & Loyalty
          </h2>
        </div>

        {/* Infinite Marquee */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isRevealed ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="marquee mb-6">
            <div className="marquee-content gap-4">
              {marqueeClients.map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="flex-shrink-0 glass-card px-8 py-6 flex items-center justify-center h-20 min-w-[180px] group"
                >
                  <span className="text-sm font-medium text-ai-text-muted group-hover:text-white transition-colors duration-500 uppercase tracking-wider whitespace-nowrap">
                    {client.logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div
          className={`text-center mt-16 transition-all duration-700 delay-500 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-heading text-xl sm:text-2xl text-ai-text-secondary max-w-2xl mx-auto leading-relaxed">
            "We have earned the trust and loyalty of organisations that rely on us
            to handle their most critical digital and AI needs."
          </p>
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-[#050510] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-[#050510] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
