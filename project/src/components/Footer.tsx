import React from 'react';
import { Phone, Mail, MapPin, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#164B7D] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center">
              <img
                src="/logo.png"
                alt="AiNova-Edge"
                className="h-24 w-auto hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <p className="text-gray-200 leading-relaxed">
              Delivering enterprise-grade AI and digital innovation solutions that transform businesses and drive measurable results.
            </p>
            <div className="flex space-x-4">
              <a href="https://linkedin.com" className="text-gray-200 hover:text-[#FFD93D] transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" className="text-gray-200 hover:text-[#FFD93D] transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#FFD93D]">Services</h4>
            <ul className="space-y-3 text-gray-200">
              <li><Link to="/services/digital-transformation" className="hover:text-[#FFD93D] transition-colors duration-300">Digital Transformation</Link></li>
              <li><Link to="/services/ai-solutions" className="hover:text-[#FFD93D] transition-colors duration-300">AI Solutions</Link></li>
              <li><Link to="/services/data-engineering" className="hover:text-[#FFD93D] transition-colors duration-300">Data Engineering</Link></li>
              <li><Link to="/services/analytics-intelligence" className="hover:text-[#FFD93D] transition-colors duration-300">Analytics & Intelligence</Link></li>
              <li><Link to="/services/managed-services" className="hover:text-[#FFD93D] transition-colors duration-300">Managed Services</Link></li>
              <li><Link to="/services/staff-augmentation" className="hover:text-[#FFD93D] transition-colors duration-300">Staff Augmentation</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#FFD93D]">Company</h4>
            <ul className="space-y-3 text-gray-200">
              <li><Link to="/about" className="hover:text-[#FFD93D] transition-colors duration-300">About Us</Link></li>
              <li><Link to="/industries" className="hover:text-[#FFD93D] transition-colors duration-300">Industries</Link></li>
              <li><Link to="/careers" className="hover:text-[#FFD93D] transition-colors duration-300">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-[#FFD93D] transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#FFD93D]">Contact</h4>
            <div className="space-y-4 text-gray-200">
              <div className="flex items-center space-x-3 hover:text-[#FFD93D] transition-colors duration-300">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+1 (813) 351-0234</span>
              </div>
              <div className="flex items-center space-x-3 hover:text-[#FFD93D] transition-colors duration-300">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>hr@ainova-edge.com</span>
              </div>
              <div className="flex items-center space-x-3 hover:text-[#FFD93D] transition-colors duration-300">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span>25154 Lambrusco loop, Lutz, Florida 33559</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-200 mb-4 md:mb-0">
              &copy; 2025 AiNova-Edge. All rights reserved.
            </p>
            <div className="flex space-x-6 text-gray-200">
              <Link to="/privacy" className="hover:text-[#FFD93D] transition-colors duration-300">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-[#FFD93D] transition-colors duration-300">Terms of Service</Link>
              <Link to="/security" className="hover:text-[#FFD93D] transition-colors duration-300">Security</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;