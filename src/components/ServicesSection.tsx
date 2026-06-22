import React, { useEffect, useRef } from 'react';
import { Sparkles, Sparkle, Scissors, Flower2, Hand } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Sparkles,
  Sparkle,
  Scissors,
  Flower2,
  Hand,
};

export const ServicesSection: React.FC = () => {
  const { services } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);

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

    const cards = sectionRef.current?.querySelectorAll('.service-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-accent text-sm uppercase tracking-wide font-semibold mb-3 font-tamil">
            {services.label}
          </div>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text mb-4 font-tamil">
            {services.heading}
          </h2>
          <p className="text-lg text-text-muted font-tamil">
            {services.subtext}
          </p>
          <p className="text-base text-text-muted/80 mt-2">
            {services.subtextEnglish}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.cards.map((service, index) => {
            const Icon = iconMap[service.iconName] || Sparkles;
            return (
              <div
                key={service.id}
                className="service-card opacity-0 bg-surface rounded-3xl p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <Icon className="w-12 h-12 text-accent group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-2xl text-text mb-3 font-tamil">
                  {service.titleTamil}
                </h3>
                <p className="text-base text-primary font-medium mb-4">
                  {service.titleEnglish}
                </p>
                <p className="text-text-muted leading-relaxed mb-4 font-tamil text-sm">
                  {service.descriptionTamil}
                </p>
                <p className="text-text-muted/80 leading-relaxed mb-4 text-sm">
                  {service.descriptionEnglish}
                </p>

                {/* Pricing */}
                <div className="pt-4 border-t border-border">
                  <span className="text-sm text-accent font-semibold font-tamil">
                    {service.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
