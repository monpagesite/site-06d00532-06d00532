import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-item');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('முன்பதிவு கோரிக்கை பெறப்பட்டது! நாங்கள் விரைவில் உங்களை தொடர்பு கொள்வோம்.');
    setFormData({ name: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" ref={sectionRef} className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-accent text-sm uppercase tracking-wide font-semibold mb-3 font-tamil">
            {contact.label}
          </div>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text mb-4 font-tamil">
            {contact.heading}
          </h2>
          <p className="text-lg text-text-muted font-tamil">
            {contact.subtext}
          </p>
          <p className="text-base text-text-muted/80 mt-2">
            {contact.subtextEnglish}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="reveal-item opacity-0">
            <form onSubmit={handleSubmit} className="bg-surface rounded-3xl p-8 md:p-10 shadow-lg space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-text mb-2 font-tamil">
                  {contact.form.nameTamil}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200"
                  placeholder={contact.form.nameEnglish}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-text mb-2 font-tamil">
                  {contact.form.phoneTamil}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200"
                  placeholder={contact.form.phoneEnglish}
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-text mb-2 font-tamil">
                  {contact.form.serviceTamil}
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200"
                >
                  <option value="">Select a service</option>
                  <option value="bridal">திருமண அலங்காரம் (Bridal)</option>
                  <option value="facial">முகப்பராமரிப்பு (Facial)</option>
                  <option value="hair">கூந்தல் வடிவமைப்பு (Hair)</option>
                  <option value="haldi">மஞ்சள் நீராட்டு (Haldi)</option>
                  <option value="mehendi">மருதாணி (Mehendi)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-text mb-2 font-tamil">
                  {contact.form.messageTamil}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 resize-none"
                  placeholder={contact.form.messageEnglish}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:bg-accent/90 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <Send className="w-5 h-5" />
                <span className="font-tamil">{contact.form.submitTamil}</span>
              </button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="reveal-item opacity-0 space-y-6">
            {/* Address */}
            <div className="bg-surface rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-text mb-2 font-tamil">
                    {contact.details.addressTamil}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {contact.details.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-surface rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-text mb-2 font-tamil">
                    {contact.details.phoneTamil}
                  </h3>
                  <a href={`tel:${contact.details.phone}`} className="block text-text-muted hover:text-accent transition-colors">
                    {contact.details.phone}
                  </a>
                  <a href={`https://wa.me/${contact.details.whatsapp.replace(/[\s+-]/g, '')}`} className="block text-text-muted hover:text-accent transition-colors mt-1">
                    WhatsApp: {contact.details.whatsapp}
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-surface rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-text mb-2 font-tamil">
                    {contact.details.emailTamil}
                  </h3>
                  <a href={`mailto:${contact.details.email}`} className="text-text-muted hover:text-accent transition-colors">
                    {contact.details.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-surface rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-text mb-2 font-tamil">
                    {contact.details.hoursTamil}
                  </h3>
                  {contact.details.hours.map((hour, index) => (
                    <p key={index} className="text-text-muted">
                      {hour}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
