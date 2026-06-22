import React from 'react';
import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const { footer, contact } = siteContent;

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">ம</span>
              </div>
              <div>
                <div className="font-heading font-semibold text-lg text-text font-tamil">
                  {siteContent.businessName.tamil}
                </div>
              </div>
            </div>
            <p className="text-text-muted mb-4 font-tamil text-sm">
              {footer.tagline.tamil}
            </p>
            <p className="text-text-muted/80 text-sm">
              {footer.tagline.english}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-text mb-4 font-tamil">
              {footer.quickLinks.headingTamil}
            </h3>
            <ul className="space-y-3">
              {footer.quickLinks.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-text-muted hover:text-accent transition-colors duration-200 text-sm block"
                  >
                    <span className="font-tamil">{link.labelTamil}</span>
                    <span className="text-xs opacity-75 ml-1">({link.label})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-text mb-4 font-tamil">
              {footer.services.headingTamil}
            </h3>
            <ul className="space-y-3">
              {footer.services.items.map((item, index) => (
                <li key={index} className="text-text-muted text-sm">
                  <span className="font-tamil">{item.labelTamil}</span>
                  <span className="text-xs opacity-75 block">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-text mb-4 font-tamil">
              {footer.social.headingTamil}
            </h3>
            <div className="space-y-4 mb-6">
              <a
                href={`tel:${contact.details.phone}`}
                className="flex items-center space-x-2 text-text-muted hover:text-accent transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{contact.details.phone}</span>
              </a>
              <a
                href={`mailto:${contact.details.email}`}
                className="flex items-center space-x-2 text-text-muted hover:text-accent transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>{contact.details.email}</span>
              </a>
              <div className="flex items-start space-x-2 text-text-muted text-sm">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="leading-relaxed">{contact.details.address}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3">
              <a
                href={footer.social.links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={footer.social.links[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={footer.social.links[2].url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all duration-300"
                aria-label="WhatsApp"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <div className="text-center text-text-muted text-sm">
            <p className="font-tamil mb-1">{footer.copyright.text}</p>
            <p className="opacity-75">{footer.copyright.textEnglish}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
