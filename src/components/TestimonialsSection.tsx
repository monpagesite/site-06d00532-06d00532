import React, { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = siteContent;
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

    const cards = sectionRef.current?.querySelectorAll('.testimonial-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-accent text-sm uppercase tracking-wide font-semibold mb-3 font-tamil">
            {testimonials.label}
          </div>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text mb-4 font-tamil">
            {testimonials.heading}
          </h2>
          <p className="text-lg text-text-muted font-tamil">
            {testimonials.subtext}
          </p>
          <p className="text-base text-text-muted/80 mt-2">
            {testimonials.subtextEnglish}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.cards.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="testimonial-card opacity-0 bg-surface rounded-3xl p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-accent/30" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Testimonial Text */}
              <div className="mb-6 space-y-3">
                <p className="text-text-muted leading-relaxed font-tamil text-sm">
                  "{testimonial.testimonialTamil}"
                </p>
                <p className="text-text-muted/70 leading-relaxed text-sm italic">
                  "{testimonial.testimonialEnglish}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center space-x-4 pt-6 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.nameEnglish}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-text font-tamil">
                    {testimonial.nameTamil}
                  </div>
                  <div className="text-sm text-text-muted">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 bg-surface rounded-2xl px-8 py-6 shadow-lg">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">4.9</div>
              <div className="flex items-center justify-center space-x-1 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <div className="text-sm text-text-muted mt-1">Google Reviews</div>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">500+</div>
              <div className="text-sm text-text-muted mt-2 font-tamil">மொத்த மதிப்புரைகள்</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
