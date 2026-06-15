import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const TeamSection: React.FC = () => {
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
    <section id="team" ref={sectionRef} className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div
            data-reveal
            className="opacity-0 translate-y-8"
            style={{ transitionDelay: '0s' }}
          >
            <p className="text-xs uppercase tracking-wider text-secondary font-medium mb-4">
              {siteContent.team.overline}
            </p>
          </div>
          
          <h2
            data-reveal
            className="font-heading text-4xl md:text-5xl font-semibold text-primary mb-4 opacity-0 translate-y-8"
            style={{ transitionDelay: '0.1s' }}
          >
            {siteContent.team.heading}
          </h2>
          
          <p
            data-reveal
            className="text-lg text-muted opacity-0 translate-y-8"
            style={{ transitionDelay: '0.2s' }}
          >
            {siteContent.team.subtext}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {siteContent.team.members.map((member, index) => (
            <div
              key={index}
              data-reveal
              className="group opacity-0 translate-y-8"
              style={{ transitionDelay: `${0.3 + index * 0.1}s` }}
            >
              {/* Photo */}
              <div className="mb-6 overflow-hidden rounded-xl">
                <img
                  src={member.image}
                  alt={member.imageAlt}
                  className="w-full h-auto aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div>
                <h3 className="font-heading text-2xl font-semibold text-primary mb-1">
                  {member.name}
                </h3>
                
                <p className="text-secondary font-medium mb-3">
                  {member.role}
                </p>
                
                <p className="text-sm text-muted leading-relaxed mb-2">
                  {member.credentials}
                </p>
                
                <p className="text-sm text-primary font-medium">
                  Specialty: {member.specialty}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
