import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { AlertCircle, Phone, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const BookingSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    petName: '',
    ownerName: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    notes: '',
  });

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you shortly to confirm your appointment.');
    setFormData({
      petName: '',
      ownerName: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      notes: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="booking" ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div
            data-reveal
            className="opacity-0 translate-y-8"
            style={{ transitionDelay: '0s' }}
          >
            <p className="text-xs uppercase tracking-wider text-secondary font-medium mb-4">
              {siteContent.booking.overline}
            </p>
          </div>
          
          <h2
            data-reveal
            className="font-heading text-4xl md:text-5xl font-semibold text-primary mb-4 opacity-0 translate-y-8"
            style={{ transitionDelay: '0.1s' }}
          >
            {siteContent.booking.heading}
          </h2>
          
          <p
            data-reveal
            className="text-lg text-muted opacity-0 translate-y-8"
            style={{ transitionDelay: '0.2s' }}
          >
            {siteContent.booking.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
          {/* Booking Form */}
          <div
            data-reveal
            className="bg-white rounded-2xl border border-border p-8 md:p-10 shadow-sm opacity-0 translate-y-8"
            style={{ transitionDelay: '0.3s' }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Pet Name */}
                <div>
                  <label htmlFor="petName" className="block text-sm font-medium text-text mb-2">
                    {siteContent.booking.formLabels.petName}
                  </label>
                  <input
                    type="text"
                    id="petName"
                    name="petName"
                    value={formData.petName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                {/* Owner Name */}
                <div>
                  <label htmlFor="ownerName" className="block text-sm font-medium text-text mb-2">
                    {siteContent.booking.formLabels.ownerName}
                  </label>
                  <input
                    type="text"
                    id="ownerName"
                    name="ownerName"
                    value={formData.ownerName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                    {siteContent.booking.formLabels.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-text mb-2">
                    {siteContent.booking.formLabels.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Service */}
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-text mb-2">
                    {siteContent.booking.formLabels.service}
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  >
                    <option value="">Select a service</option>
                    {siteContent.booking.serviceOptions.map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-text mb-2">
                    {siteContent.booking.formLabels.date}
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-text mb-2">
                  {siteContent.booking.formLabels.notes}
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-accent/90 transition-all duration-200 hover:scale-[1.01] shadow-lg hover:shadow-xl"
              >
                {siteContent.booking.formLabels.submit}
              </button>
            </form>
          </div>

          {/* Emergency Contact Card */}
          <div
            data-reveal
            className="opacity-0 translate-y-8"
            style={{ transitionDelay: '0.4s' }}
          >
            <div className="bg-emergency/5 border border-emergency/20 rounded-2xl p-8 h-full flex flex-col">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-emergency">
                  <AlertCircle size={32} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-primary mb-2">
                    {siteContent.booking.emergency.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {siteContent.booking.emergency.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4 mt-auto">
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-3 p-4 bg-white rounded-xl border border-border hover:border-accent hover:shadow-md transition-all duration-200 group"
                >
                  <div className="text-accent">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-xs text-muted mb-1">Call now</div>
                    <div className="text-primary font-semibold group-hover:text-accent transition-colors">
                      {siteContent.booking.emergency.phone}
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/15551234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-white rounded-xl border border-border hover:border-accent hover:shadow-md transition-all duration-200 group"
                >
                  <div className="text-accent">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <div className="text-xs text-muted mb-1">Message on</div>
                    <div className="text-primary font-semibold group-hover:text-accent transition-colors">
                      {siteContent.booking.emergency.whatsapp}
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
