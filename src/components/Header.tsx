import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', labelTamil: 'சேவைகள்', labelEnglish: 'Services' },
    { href: '#gallery', labelTamil: 'தொகுப்பு', labelEnglish: 'Gallery' },
    { href: '#testimonials', labelTamil: 'கருத்துக்கள்', labelEnglish: 'Reviews' },
    { href: '#about', labelTamil: 'எங்களை பற்றி', labelEnglish: 'About' },
    { href: '#contact', labelTamil: 'தொடர்பு', labelEnglish: 'Contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-surface/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <span className="text-white font-bold text-lg">ம</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-heading font-semibold text-xl text-text">
                {siteContent.businessName.tamil}
              </div>
              <div className="text-xs text-text-muted">
                {siteContent.businessName.english}
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-text-muted hover:text-accent transition-colors duration-200 font-medium"
              >
                <span className="block text-sm">{link.labelTamil}</span>
                <span className="block text-xs opacity-75">{link.labelEnglish}</span>
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <a
            href="tel:04412345678"
            className="hidden md:flex items-center space-x-2 bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Phone className="w-4 h-4" />
            <span>அழைக்க</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-text hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-border">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-text-muted hover:text-accent transition-colors duration-200 font-medium py-2"
                >
                  <span className="block text-base">{link.labelTamil}</span>
                  <span className="block text-sm opacity-75">{link.labelEnglish}</span>
                </a>
              ))}
              <a
                href="tel:04412345678"
                className="flex items-center justify-center space-x-2 bg-accent text-white px-6 py-3 rounded-full font-semibold mt-4"
              >
                <Phone className="w-4 h-4" />
                <span>அழைக்க: 044-1234-5678</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
