import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-border shadow-sm'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-heading text-2xl font-semibold text-primary hover:opacity-80 transition-opacity"
            >
              {siteContent.brand.name}
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('services')}
                className="text-[15px] text-text hover:text-primary transition-colors duration-200"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('team')}
                className="text-[15px] text-text hover:text-primary transition-colors duration-200"
              >
                Our Team
              </button>
              <button
                onClick={() => scrollToSection('booking')}
                className="text-[15px] text-text hover:text-primary transition-colors duration-200"
              >
                Contact
              </button>
            </nav>

            {/* CTA Button */}
            <button
              onClick={() => scrollToSection('booking')}
              className="hidden md:block bg-accent text-white px-8 py-3 rounded-full font-medium text-[15px] hover:bg-accent/90 transition-all duration-200 hover:scale-[1.02]"
            >
              {siteContent.hero.primaryCta}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 text-primary hover:bg-primary/5 rounded-lg transition-colors"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div className="absolute inset-0 bg-primary">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
                <span className="font-heading text-2xl font-semibold text-white">
                  {siteContent.brand.name}
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-2 p-6">
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-white text-3xl font-heading font-semibold text-left py-4 hover:translate-x-2 transition-transform duration-200"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection('team')}
                  className="text-white text-3xl font-heading font-semibold text-left py-4 hover:translate-x-2 transition-transform duration-200"
                >
                  Our Team
                </button>
                <button
                  onClick={() => scrollToSection('booking')}
                  className="text-white text-3xl font-heading font-semibold text-left py-4 hover:translate-x-2 transition-transform duration-200"
                >
                  Contact
                </button>
              </nav>

              {/* CTA in Mobile Menu */}
              <div className="mt-auto p-6">
                <button
                  onClick={() => scrollToSection('booking')}
                  className="w-full bg-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-accent/90 transition-colors"
                >
                  {siteContent.hero.primaryCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
