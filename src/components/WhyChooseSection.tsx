import React, { useEffect, useRef } from 'react';
import { Award, GraduationCap, Building2, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Award,
  GraduationCap,
  Building2,
};

export const WhyChooseSection: React.FC = () => {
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
    <section ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            data-reveal
            className="opacity-0 translate-y-8"
            style={{ transitionDelay: '0s' }}
          >
            <p className="text-xs uppercase tracking-wider text-secondary font-medium mb-4">
              {siteContent.whyChoose.overline}
            </p>
          </div>
          
          <h2
            data-reveal
            className="font-heading text-4xl md:text-5xl font-semibold text-primary opacity-0 translate-y-8"
            style={{ transitionDelay: '0.1s' }}
          >
            {siteContent.whyChoose.heading}
          </h2>
        </div>

        {/* Trust Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {siteContent.whyChoose.pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];
            return (
              <div
                key={index}
                data-reveal
                className="text-center opacity-0 translate-y-8"
                style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center mb-6 text-accent">
                  <Icon size={48} strokeWidth={1.5} />
                </div>
                
                <div className="font-heading text-5xl md:text-6xl font-semibold text-primary mb-2">
                  {pillar.stat}
                </div>
                
                <p className="text-xs uppercase tracking-wider text-secondary font-medium mb-4 letterspacing-[0.05em]">
                  {pillar.label}
                </p>
                
                <p className="text-muted leading-relaxed max-w-[280px] mx-auto">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
