import React, { useEffect, useRef } from 'react';
import { Heart, Activity, Scissors, AlertCircle, Shield, MessageCircle, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Heart,
  Activity,
  Scissors,
  AlertCircle,
  Shield,
  MessageCircle,
};

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('[data-reveal]');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div
            data-reveal
            className="opacity-0 translate-y-8"
            style={{ transitionDelay: '0s' }}
          >
            <p className="text-xs uppercase tracking-wider text-secondary font-medium mb-4">
              {siteContent.services.overline}
            </p>
          </div>
          
          <h2
            data-reveal
            className="font-heading text-4xl md:text-5xl font-semibold text-primary mb-4 opacity-0 translate-y-8"
            style={{ transitionDelay: '0.1s' }}
          >
            {siteContent.services.heading}
          </h2>
          
          <p
            data-reveal
            className="text-lg text-muted opacity-0 translate-y-8"
            style={{ transitionDelay: '0.2s' }}
          >
            {siteContent.services.subtext}
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteContent.services.items.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={index}
                data-reveal
                className="group bg-white border border-border rounded-2xl p-8 hover:shadow-lg hover:border-accent transition-all duration-300 hover:-translate-y-1 opacity-0 translate-y-8"
                style={{ transitionDelay: `${0.3 + index * 0.08}s` }}
              >
                <div className="text-secondary mb-4 group-hover:text-accent transition-colors duration-300">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                
                <h3 className="font-heading text-2xl font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                
                <p className="text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
