import React, { useEffect, useRef } from 'react';
import { Award, Users, Heart, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const AboutSection: React.FC = () => {
  const { about } = siteContent;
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

    const elements = sectionRef.current?.querySelectorAll('.reveal-item');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const statIcons = [Users, Clock, Award, Heart];

  return (
    <section id="about" ref={sectionRef} className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <div className="reveal-item opacity-0 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={about.image.url}
                alt={about.image.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl shadow-xl p-6 hidden md:block">
              <div className="text-center">
                <Award className="w-10 h-10 mx-auto mb-2" />
                <div className="font-bold text-xl">9+</div>
                <div className="text-sm font-tamil">வருடங்கள்</div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <div className="reveal-item opacity-0">
              <div className="text-accent text-sm uppercase tracking-wide font-semibold mb-3 font-tamil">
                {about.label}
              </div>
              <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text mb-6 font-tamil leading-tight">
                {about.heading}
              </h2>
            </div>

            <div className="reveal-item opacity-0 space-y-4">
              <p className="text-lg text-text-muted leading-relaxed font-tamil">
                {about.content.paragraph1Tamil}
              </p>
              <p className="text-base text-text-muted/80 leading-relaxed">
                {about.content.paragraph1English}
              </p>
            </div>

            <div className="reveal-item opacity-0 space-y-4">
              <p className="text-lg text-text-muted leading-relaxed font-tamil">
                {about.content.paragraph2Tamil}
              </p>
              <p className="text-base text-text-muted/80 leading-relaxed">
                {about.content.paragraph2English}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="reveal-item opacity-0 grid grid-cols-2 gap-6 pt-8">
              {about.stats.map((stat, index) => {
                const Icon = statIcons[index];
                return (
                  <div
                    key={index}
                    className="bg-background rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    <Icon className="w-8 h-8 text-accent mb-3" />
                    <div className="font-bold text-3xl text-text mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-text-muted font-tamil">
                      {stat.labelTamil}
                    </div>
                    <div className="text-xs text-text-muted/70 mt-1">
                      {stat.labelEnglish}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
