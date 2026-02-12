import { TorusScene } from '@/components/three/TorusScene';
import { ScrollGradientBackground } from '@/components/layout/ScrollGradientBackground';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroNew } from '@/components/sections/HeroNew';
import { HeroScene } from '@/components/three/HeroScene';
import { WhatWeDo } from '@/components/sections/WhatWeDo';
import { WhatWeBuild } from '@/components/sections/WhatWeBuild';
import { WhoWeAre } from '@/components/sections/WhoWeAre';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTASection } from '@/components/sections/CTASection';
import { WhatsAppWidget } from '@/components/widgets/WhatsAppWidget';
import { BackToTop } from '@/components/widgets/BackToTop';

function App() {
  return (
    <div className="relative min-h-screen bg-transparent noise-overlay">
      {/* Scroll-reactive gradient background (z: -1) */}
      <ScrollGradientBackground />

      {/* 3D Torus Scene (fixed, z: 0, hidden during hero) */}
      <TorusScene />

      {/* 3D Hero Scene (fixed, z: 2, fades out after hero) */}
      <HeroScene />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroNew />
        <WhatWeDo />
        <WhatWeBuild />
        <WhoWeAre />
        <WhyChooseUs />
        <ClientLogos />
        <Testimonials />
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Widgets */}
      <WhatsAppWidget />
      <BackToTop />
    </div>
  );
}

export default App;
