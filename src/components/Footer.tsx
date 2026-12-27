import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Mail, Phone } from 'lucide-react';
import { contact } from '../data/contact';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-[#0057B8] to-[#003d82] p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-[#FFD60A]" />
              </div>
              <div>
                <span className="text-xl font-bold">FreshTech</span>
                <span className="block text-xs text-gray-400">Solutions LLC</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional cleaning and restoration services that make your space shine like new.
              Quality, reliability, and customer satisfaction guaranteed.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  onClick={scrollToTop}
                  className="text-gray-400 hover:text-[#FFD60A] transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  onClick={scrollToTop}
                  className="text-gray-400 hover:text-[#FFD60A] transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={scrollToTop}
                  className="text-gray-400 hover:text-[#FFD60A] transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-[#FFD60A] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  {contact.addressLine1}<br />
                  {contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail className="w-5 h-5 text-[#FFD60A] flex-shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-gray-400 hover:text-[#FFD60A] transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone className="w-5 h-5 text-[#FFD60A] flex-shrink-0" />
                <a
                  href={contact.phoneHref}
                  className="text-gray-400 hover:text-[#FFD60A] transition-colors"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} FreshTech Solutions LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
