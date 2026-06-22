import React from 'react';
import { Phone, Calendar } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-gradient-to-b from-background to-surface overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-3 bg-accent/10 text-accent px-4 py-2 rounded-full">
              <span className="font-tamil font-medium text-sm">
                {hero.badge.tamil}
              </span>
              <span className="w-px h-4 bg-accent/30"></span>
              <span className="text-xs font-semibold">{hero.badge.subtitle}</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="font-heading font-bold text-5xl md:text-7xl leading-tight text-text">
                <span className="block font-tamil">{hero.headline.line1Tamil}</span>
                <span className="block text-accent mt-2">{hero.headline.line2Tamil}</span>
              </h1>
              <p className="text-xl md:text-2xl text-text-muted font-light mt-4">
                {hero.headline.english}
              </p>
            </div>

            {/* Subtext */}
            <div className="space-y-3 max-w-xl">
              <p className="text-lg md:text-xl text-text-muted leading-relaxed font-tamil">
                {hero.subtext.tamil}
              </p>
              <p className="text-base md:text-lg text-text-muted/80 leading-relaxed">
                {hero.subtext.english}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center space-x-2 bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:bg-accent/90 hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <Calendar className="w-5 h-5" />
                <span className="font-tamil">{hero.cta.primary}</span>
              </a>
              <a
                href={`tel:${hero.cta.phoneNumber.replace(/[-\s]/g, '')}`}
                className="inline-flex items-center justify-center space-x-2 border-2 border-accent text-accent px-8 py-4 rounded-full text-lg font-semibold hover:bg-accent/5 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                <span className="font-tamil">{hero.cta.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative animate-fade-in-right">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={hero.image.url}
                alt={hero.image.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs hidden md:block">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">⭐</span>
                  </div>
                </div>
                <div>
                  <div className="font-bold text-2xl text-text">2000+</div>
                  <div className="text-sm text-text-muted font-tamil">மகிழ்ச்சியான மணமகள்கள்</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
