import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) {
      const elements = contentRef.current.querySelectorAll('[data-reveal]');
      elements.forEach((el) => observer.observe(el));
    }

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative bg-background pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div ref={contentRef} className="max-w-2xl">
            {/* Badge */}
            <div
              data-reveal
              className="inline-block mb-6 opacity-0 translate-y-8"
              style={{ transitionDelay: '0s' }}
            >
              <span className="text-xs uppercase tracking-wider text-secondary font-medium">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              data-reveal
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-semibold text-primary leading-[1.1] tracking-tight mb-6 opacity-0 translate-y-8"
              style={{ transitionDelay: '0.1s' }}
            >
              {siteContent.hero.headline}
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              className="text-lg md:text-xl text-muted leading-relaxed mb-8 max-w-[520px] opacity-0 translate-y-8"
              style={{ transitionDelay: '0.2s' }}
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTAs */}
            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 mb-8 opacity-0 translate-y-8"
              style={{ transitionDelay: '0.3s' }}
            >
              <button
                onClick={scrollToBooking}
                className="bg-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-accent/90 transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
              >
                {siteContent.hero.primaryCta}
              </button>
              <a
                href="tel:+15551234567"
                className="text-primary font-medium text-lg px-8 py-4 hover:underline underline-offset-4 transition-all duration-200 text-center"
              >
                {siteContent.hero.secondaryCta}
              </a>
            </div>

            {/* Trust Indicator */}
            <div
              data-reveal
              className="flex items-center gap-3 opacity-0 translate-y-8"
              style={{ transitionDelay: '0.4s' }}
            >
              <div className="flex text-accent text-lg" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <span className="text-sm text-muted">4.9/5 from 340 reviews</span>
            </div>
          </div>

          {/* Right Column - Image */}
          <div
            ref={imageRef}
            data-reveal
            className="relative opacity-0"
            style={{ transitionDelay: '0.4s' }}
          >
            <div className="relative lg:-ml-8">
              <img
                src={siteContent.hero.image}
                alt={siteContent.hero.imageAlt}
                className="w-full h-auto rounded-2xl shadow-2xl object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
