import Link from "next/link";
import { Battery, Zap, Phone, Mail, MapPin, Camera, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-12 md:pt-16 pb-6 md:pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-10 md:mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Battery className="h-7 w-7 md:h-8 md:w-8 text-text-primary group-hover:text-brand-green transition-colors" />
                <Zap className="h-3.5 w-3.5 md:h-4 md:w-4 text-brand-green absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fill-brand-green" />
              </div>
              <span className="font-bold text-lg md:text-xl tracking-tight text-text-primary">
                Saktimax <span className="text-brand-green">ENERGY</span>
              </span>
            </Link>
            <p className="text-text-muted text-xs md:text-sm leading-relaxed max-w-xs">
              Ek Charge — Pura Bharosa. Premium LiFePO4 lithium batteries for
              EVs, E-Rickshaws, Home Inverters, and Solar.
            </p>
            <div className="flex gap-3 md:gap-4">
              <a
                href="https://instagram.com/Saktimax.energy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-background border border-border flex items-center justify-center text-text-muted hover:text-brand-green hover:border-brand-green transition-all"
              >
                <Camera size={18} className="md:hidden" />
                <Camera size={20} className="hidden md:block" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-text-primary mb-4 md:mb-6">Products</h4>
            <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-text-muted">
              <li>
                <Link
                  href="/products?category=ev-scooty"
                  className="hover:text-brand-green transition-colors"
                >
                  EV Scooty Batteries
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=e-rickshaw"
                  className="hover:text-brand-green transition-colors"
                >
                  E-Rickshaw Batteries
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=inverter"
                  className="hover:text-brand-green transition-colors"
                >
                  Home Inverter Batteries
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=solar"
                  className="hover:text-brand-green transition-colors"
                >
                  Solar Storage
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-text-primary mb-4 md:mb-6">Company</h4>
            <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-text-muted">
              <li>
                <Link
                  href="/about"
                  className="hover:text-brand-green transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-brand-green transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#dealer"
                  className="hover:text-brand-green transition-colors"
                >
                  Dealer Inquiry
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-brand-green transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-text-primary mb-4 md:mb-6">Contact Us</h4>
            <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-text-muted">
              <li className="flex items-start gap-3">
                <Phone size={16} className="md:hidden text-brand-green shrink-0 mt-0.5" />
                <Phone size={18} className="hidden md:block text-brand-green shrink-0 mt-0.5" />
                <a
                  href="tel:+917900246254"
                  className="hover:text-brand-green transition-colors"
                >
                  +91 7900246254
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="md:hidden text-brand-green shrink-0 mt-0.5" />
                <Mail size={18} className="hidden md:block text-brand-green shrink-0 mt-0.5" />
                <a
                  href="mailto:Saktimax.energy@gmail.com"
                  className="hover:text-brand-green transition-colors"
                >
                  Saktimax.energy@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="md:hidden text-brand-green shrink-0 mt-0.5"
                />
                <MapPin
                  size={18}
                  className="hidden md:block text-brand-green shrink-0 mt-0.5"
                />
                <span>Amroha, Uttar Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <p>
            © {new Date().getFullYear()} Saktimax Energy. All rights reserved.
          </p>
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-500 fill-red-500" /> in
            India
          </p>
        </div>
      </div>
    </footer>
  );
}
