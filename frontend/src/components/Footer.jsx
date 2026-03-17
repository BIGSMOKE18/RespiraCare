import React from 'react';
import { Activity, Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#0A2463] via-[#1E3A8A] to-[#0A2463] text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <Activity className="w-7 h-7 text-[#D4AF37]" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">PulmoCare</h3>
                <p className="text-xs text-gray-300">AI Diagnostics</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Advanced AI-powered platform for COPD and Pneumonia diagnostics, delivering clinical-grade accuracy.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D4AF37]">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 text-sm">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 text-sm">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#resources" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 text-sm">
                  Resources
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 text-sm">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D4AF37]">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#privacy" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#hipaa" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 text-sm">
                  HIPAA Compliance
                </a>
              </li>
              <li>
                <a href="#cookies" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 text-sm">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D4AF37]">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-300 text-sm">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span>info@pulmocare.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300 text-sm">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>1-800-PULMO-CARE</span>
              </li>
              <li className="flex items-start gap-2 text-gray-300 text-sm">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-1" />
                <span>123 Medical Plaza, Healthcare District</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-300 text-sm">
              © {currentYear} PulmoCare | Designed with <Heart className="inline w-4 h-4 text-[#D4AF37] mx-1" /> for Health
            </p>
            <div className="flex items-center gap-6">
              <a href="#facebook" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200">
                <span className="text-sm">Facebook</span>
              </a>
              <a href="#twitter" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200">
                <span className="text-sm">Twitter</span>
              </a>
              <a href="#linkedin" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200">
                <span className="text-sm">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
