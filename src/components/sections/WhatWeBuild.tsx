import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useParallax } from '@/hooks/useParallax';
import { Brain, Palette, Sparkles, Zap, Image, Layers, Eye, Download, BarChart3, TrendingUp, FileText, ShieldCheck } from 'lucide-react';

const products = [
  {
    name: 'AI Chatbot Platform',
    tag: 'Conversational AI',
    headline: 'Intelligent Assistants That Truly Understand Your Business',
    description: 'Our AI chatbots answer user questions using your internal company data. They can be tailored in tone and response style to align seamlessly with your brand identity.',
    features: [
      { icon: Brain, title: 'Context-Aware Responses', desc: 'Understands nuance, remembers conversation history, and provides relevant answers from your knowledge base.' },
      { icon: Palette, title: 'Custom Brand Personality', desc: 'Configure tone, language style, and personality to match your brand voice perfectly.' },
      { icon: Sparkles, title: 'Animated Mascots & Widgets', desc: 'Custom-designed animated characters that enhance visual appeal and increase on-site engagement.' },
      { icon: Zap, title: 'Real-Time Learning', desc: 'Continuously improves from interactions, getting smarter with every conversation.' },
    ],
    image: 'chatbot',
    layout: 'left',
  },
  {
    name: 'AI Interior Design Studio',
    tag: 'Generative AI',
    headline: 'Transform Spaces Instantly with AI-Powered Design',
    description: 'Users upload a room photo and select a style — then the AI generates photorealistic design images instantly. Visualize outcomes clearly before making any decisions.',
    features: [
      { icon: Image, title: 'Photo-to-Design Generation', desc: 'Upload any room photo and get multiple AI-generated redesign options in seconds.' },
      { icon: Layers, title: 'Multiple Style Presets', desc: 'Choose from modern, minimalist, industrial, Scandinavian, and dozens more design styles.' },
      { icon: Eye, title: 'Photorealistic Output', desc: 'AI generates designs so realistic they\'re indistinguishable from professional renders.' },
      { icon: Download, title: 'Export & Share', desc: 'Download high-resolution outputs and share with clients or contractors instantly.' },
    ],
    image: 'interior',
    layout: 'right',
  },
  {
    name: 'AI Data-to-Decision Engine',
    tag: 'Business Intelligence',
    headline: 'Turn Raw Data Into Strategic Decisions in Real Time',
    description: 'Users submit business data and the AI produces structured analysis — SWOT assessments, valuations, market insights — transforming raw inputs into actionable outputs automatically.',
    features: [
      { icon: BarChart3, title: 'Automated SWOT Analysis', desc: 'AI evaluates strengths, weaknesses, opportunities, and threats from your business data.' },
      { icon: TrendingUp, title: 'Real-Time Valuations', desc: 'Get instant business valuations and financial projections powered by AI models.' },
      { icon: FileText, title: 'Structured Report Generation', desc: 'Automatically generates professional reports from raw data inputs.' },
      { icon: ShieldCheck, title: 'Enterprise-Grade Security', desc: 'Your data is processed securely with encryption at rest and in transit.' },
    ],
    image: 'analytics',
    layout: 'left',
  },
];

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const { ref, isRevealed } = useScrollReveal<HTMLDivElement>({ threshold: 0.15 });
  const isImageLeft = product.layout === 'left';

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
        isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className={`${isImageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="relative group">
          <div className="glass-card p-6 overflow-hidden tilt-card shimmer">
            {/* Product Image Placeholder */}
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-ai-bg-secondary to-ai-bg relative">
              <div className="absolute inset-0 flex items-center justify-center">
                {product.image === 'chatbot' && (
                  <div className="relative w-full h-full p-8">
                    <div className="w-full h-full rounded-lg bg-ai-bg/80 border border-white/10 p-4 flex flex-col gap-3">
                      <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                        <div className="w-8 h-8 rounded-full bg-ai-indigo/20 flex items-center justify-center">
                          <Brain className="w-4 h-4 text-ai-indigo" />
                        </div>
                        <span className="text-sm text-white">AI Assistant</span>
                      </div>
                      <div className="flex-1 flex flex-col gap-2">
                        <div className="self-start max-w-[80%] p-3 rounded-lg bg-white/5 text-xs text-ai-text-secondary">
                          Hello! How can I help you today?
                        </div>
                        <div className="self-end max-w-[80%] p-3 rounded-lg bg-ai-indigo/20 text-xs text-white">
                          I need help with my order
                        </div>
                        <div className="self-start max-w-[80%] p-3 rounded-lg bg-white/5 text-xs text-ai-text-secondary">
                          I'd be happy to help! Could you provide your order number?
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.image === 'interior' && (
                  <div className="relative w-full h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-ai-violet/10 via-ai-indigo/10 to-ai-cyan/10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="grid grid-cols-2 gap-4 p-8 w-full">
                        <div className="aspect-square rounded-lg bg-ai-bg/60 border border-white/10 flex items-center justify-center">
                          <span className="text-xs text-ai-text-muted">Before</span>
                        </div>
                        <div className="aspect-square rounded-lg bg-gradient-to-br from-ai-indigo/20 to-ai-violet/20 border border-ai-indigo/30 flex items-center justify-center">
                          <span className="text-xs text-ai-indigo">After (AI)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.image === 'analytics' && (
                  <div className="relative w-full h-full p-8">
                    <div className="w-full h-full rounded-lg bg-ai-bg/80 border border-white/10 p-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-white">Business Analytics</span>
                        <div className="flex gap-2">
                          <div className="w-2 h-2 rounded-full bg-ai-indigo" />
                          <div className="w-2 h-2 rounded-full bg-ai-violet" />
                          <div className="w-2 h-2 rounded-full bg-ai-cyan" />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="p-3 rounded-lg bg-white/5">
                            <div className="text-xs text-ai-text-muted mb-1">Metric {i}</div>
                            <div className="text-lg font-semibold text-white">{85 + i * 5}%</div>
                          </div>
                        ))}
                      </div>
                      <div className="h-24 flex items-end gap-2">
                        {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t bg-gradient-to-t from-ai-indigo to-ai-violet"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-ai-bg/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-ai-indigo/15 to-ai-violet/15 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
        </div>
      </div>

      {/* Content */}
      <div className={`${isImageLeft ? 'lg:order-2' : 'lg:order-1'}`}>
        {/* Tag */}
        <span
          className="inline-flex px-3 py-1 rounded-full text-xs uppercase tracking-wider text-ai-indigo mb-4"
          style={{
            background: 'rgba(99, 102, 241, 0.08)',
            border: '1px solid rgba(99, 102, 241, 0.15)',
          }}
        >
          {product.tag}
        </span>

        {/* Headline */}
        <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
          {product.headline}
        </h3>

        {/* Description */}
        <p className="text-ai-text-secondary leading-relaxed mb-8">
          {product.description}
        </p>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {product.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-3 group/feature">
              <div className="w-10 h-10 rounded-lg bg-ai-indigo/10 flex items-center justify-center flex-shrink-0 group-hover/feature:bg-ai-indigo/20 transition-colors duration-300">
                <feature.icon className="w-5 h-5 text-ai-indigo" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">
                  {feature.title}
                </h4>
                <p className="text-xs text-ai-text-muted leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WhatWeBuild() {
  const { ref: headerRef, isRevealed: headerRevealed } = useScrollReveal<HTMLDivElement>({ threshold: 0.3 });
  const parallaxRef = useParallax<HTMLDivElement>(0.02);

  return (
    <section id="products" className="relative py-32 overflow-hidden">
      <div ref={parallaxRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center mb-20 transition-all duration-700 ${
            headerRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-label">What We Build</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-8 mb-6">
            Intelligent Products Built for{' '}
            <span className="gradient-text">Real-World Impact</span>
          </h2>
          <p className="text-lg text-ai-text-secondary max-w-2xl mx-auto">
            We develop AI Chatbots, AI Image Generation & Editing tools, AI Search &
            Recommendation engines, Voice-AI solutions, and AI-powered decision systems.
          </p>
        </div>

        {/* Products */}
        <div className="space-y-32">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
