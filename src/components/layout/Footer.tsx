import { Mail, Phone, MapPin, Linkedin, Youtube, Facebook, Twitter } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'AI Services', href: '#services' },
  { name: 'Products', href: '#products' },
  { name: 'About Us', href: '#about' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

const services = [
  'AI Chatbots',
  'Image Generation',
  'Data Analytics',
  'Voice AI',
  'Custom AI Solutions',
  'AI Consulting',
];

const contactInfo = [
  { icon: Mail, text: 'hello@novamind.ai' },
  { icon: Phone, text: '+1 (555) 123-4567' },
  { icon: MapPin, text: '123 Innovation Drive, Tech City' },
];

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative border-t border-white/[0.04]" style={{ background: '#030308' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-1 mb-6">
              <span className="font-heading text-2xl font-bold text-white">
                NovaMind
              </span>
              <span className="font-heading text-2xl font-bold text-ai-indigo">
                AI
              </span>
            </a>
            <p className="text-sm text-ai-text-muted leading-relaxed mb-4">
              Powering the Next Chapter of Artificial Intelligence Innovation
            </p>
            <p className="text-sm text-ai-text-muted leading-relaxed">
              We make artificial intelligence practical, dependable, and accessible
              for organizations that want to innovate without complexity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-sm text-ai-text-muted hover:text-ai-indigo transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-ai-text-muted hover:text-ai-indigo transition-colors duration-300 cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Get in Touch
            </h3>
            <ul className="space-y-4 mb-8">
              {contactInfo.map((item) => (
                <li key={item.text} className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-ai-indigo" />
                  <span className="text-sm text-ai-text-muted">{item.text}</span>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/[0.03] flex items-center justify-center text-ai-text-muted hover:bg-ai-indigo hover:text-white transition-all duration-300 border border-white/[0.05]"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.04]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-ai-text-muted">
              NovaMind AI &copy; 2026, all rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-ai-text-muted hover:text-ai-indigo transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-ai-text-muted hover:text-ai-indigo transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
