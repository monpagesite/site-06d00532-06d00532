import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const GallerySection: React.FC = () => {
  const { gallery } = siteContent;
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

    const items = sectionRef.current?.querySelectorAll('.gallery-item');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-accent text-sm uppercase tracking-wide font-semibold mb-3 font-tamil">
            {gallery.label}
          </div>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text mb-4 font-tamil">
            {gallery.heading}
          </h2>
          <p className="text-lg text-text-muted font-tamil">
            {gallery.subtext}
          </p>
          <p className="text-base text-text-muted/80 mt-2">
            {gallery.subtextEnglish}
          </p>
        </div>

        {/* Gallery Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.images.map((image, index) => (
            <div
              key={image.id}
              className={`gallery-item opacity-0 relative rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer ${
                index === 0 || index === 5 ? 'md:row-span-2' : ''
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Overlay Text */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-semibold text-lg capitalize">
                    {image.category.replace('-', ' ')}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block text-accent hover:text-accent/80 font-semibold text-lg border-b-2 border-accent hover:border-accent/80 transition-colors duration-200 font-tamil"
          >
            உங்கள் முன்பதிவை செய்யுங்கள் →
          </a>
        </div>
      </div>
    </section>
  );
};
