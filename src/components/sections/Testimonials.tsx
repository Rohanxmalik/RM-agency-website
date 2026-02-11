import { useState, useEffect } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useParallax } from '@/hooks/useParallax';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "NovaMind built an AI chatbot that quickly became one of the most reliable parts of our customer support. It understands our users, handles real queries, and has genuinely improved our response times.",
    company: "The Pinnacle Group",
  },
  {
    quote: "Working with NovaMind transformed our approach to data analytics. Their AI solutions helped us uncover insights we never knew existed, leading to a 40% increase in operational efficiency.",
    company: "TechVentures Inc.",
  },
  {
    quote: "The team's expertise in AI implementation is unmatched. They delivered a solution that not only met our requirements but exceeded our expectations in every way possible.",
    company: "Global Innovations Ltd.",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>({ threshold: 0.3 });
  const parallaxRef = useParallax<HTMLDivElement>(0.04);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div ref={parallaxRef} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`relative transition-all duration-700 ${
            isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Quote Icon */}
          <div className="flex justify-center mb-8">
            <Quote className="w-16 h-16 text-ai-indigo/15" />
          </div>

          {/* Testimonial Content */}
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 text-center px-4"
                >
                  <blockquote className="font-heading text-xl sm:text-2xl lg:text-3xl text-white leading-relaxed mb-8">
                    "{testimonial.quote}"
                  </blockquote>
                  <cite className="text-sm text-ai-text-muted uppercase tracking-[0.2em] not-italic">
                    — {testimonial.company} —
                  </cite>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-ai-indigo/50 hover:bg-ai-indigo/10 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === currentIndex
                      ? 'w-8 bg-ai-indigo'
                      : 'w-1.5 bg-white/15 hover:bg-white/30'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-ai-indigo/50 hover:bg-ai-indigo/10 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ai-indigo/[0.03] rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
