import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  shop: ['Menswear', 'Womenswear', 'Children', 'Accessories', 'Footwear'],
  collections: ['Heritage Line', 'Country Collection', 'Urban Modern', 'Seasonal Classics'],
  company: ['Our Story', 'Craftsmanship', 'Sustainability', 'Careers'],
  support: ['Contact Us', 'Shipping & Returns', 'Size Guide', 'Care Instructions'],
};

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="font-display text-3xl text-foreground tracking-wide">
                HERITAGE
              </h3>
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mt-1">
                Est. 1892 · British Luxury
              </p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-sm">
              A leading luxury fashion house renowned for timeless British elegance. From our signature sweaters to refined countryside attire, every piece embodies over a century of heritage craftsmanship.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Mayfair, London W1K</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+44 (0)20 7123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>enquiries@heritage.co.uk</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-foreground mb-5">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-foreground mb-5">Collections</h4>
            <ul className="space-y-3">
              {footerLinks.collections.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-foreground mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-foreground mb-5">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-muted-foreground tracking-wide">
            © 2025 Heritage. All rights reserved. Royal Warrant Holder since 1924.
          </p>
          <div className="flex gap-8">
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-wide"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-wide"
            >
              Terms & Conditions
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-wide"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};