import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIconMap = {
  Facebook,
  Instagram,
  Twitter,
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="font-heading text-2xl font-semibold mb-4">
              {siteContent.brand.name}
            </h3>
            <p className="text-white/80 leading-relaxed">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Hours Column */}
          <div>
            <h4 className="font-medium text-lg mb-4">{siteContent.footer.hours.title}</h4>
            <ul className="space-y-2">
              {siteContent.footer.hours.schedule.map((item, index) => (
                <li key={index} className="text-white/80 text-sm leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-medium text-lg mb-4">{siteContent.footer.contact.title}</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(siteContent.footer.contact.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-white/80 hover:text-white transition-colors text-sm group"
                >
                  <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                  <span className="group-hover:underline underline-offset-2">
                    {siteContent.footer.contact.address}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteContent.footer.contact.phone.replace(/\D/g, '')}`}
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm group"
                >
                  <Phone size={16} className="flex-shrink-0" />
                  <span className="group-hover:underline underline-offset-2">
                    {siteContent.footer.contact.phone}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteContent.footer.contact.email}`}
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm group"
                >
                  <Mail size={16} className="flex-shrink-0" />
                  <span className="group-hover:underline underline-offset-2">
                    {siteContent.footer.contact.email}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <h4 className="font-medium text-lg mb-4">{siteContent.footer.social.title}</h4>
            <div className="flex gap-3">
              {siteContent.footer.social.links.map((link, index) => {
                const Icon = socialIconMap[link.icon as keyof typeof socialIconMap];
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-all duration-200 hover:scale-110"
                    aria-label={link.platform}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-white/60 text-sm text-center">
            {siteContent.footer.legal}
          </p>
        </div>
      </div>
    </footer>
  );
};
