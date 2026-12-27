import { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Composant réutilisable pour les liens avec effet de soulignement
  const NavLink = ({ to, children }: { to: string; children: ReactNode }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        className={`relative font-medium transition-colors group py-2 ${
          isActive ? 'text-[#FFD60A]' : 'text-white'
        }`}
      >
        {children}
        <span 
          className={`absolute bottom-0 left-0 h-0.5 bg-[#FFD60A] transition-all duration-300 ${
            isActive ? 'w-full' : 'w-0 group-hover:w-full'
          }`}
        />
      </Link>
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0057B8] shadow-lg' : 'bg-[#0057B8]/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Section Logo (Gauche) */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              onClick={scrollToTop}
              className="flex items-center space-x-3 group"
            >
              <div className="bg-white p-1.5 rounded-md shadow-sm group-hover:scale-105 transition-transform">
                <img 
                  src="/logofresh.png" 
                  alt="FreshTech Logo" 
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div className="hidden lg:block">
                <span className="text-xl font-bold text-white uppercase tracking-wider">FreshTech</span>
                <span className="block text-xs text-blue-100/80">Solutions LLC</span>
              </div>
            </Link>
          </div>

          {/* Section Navigation Centrée (Milieu) */}
          <nav className="hidden md:flex flex-1 justify-center items-center space-x-10">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          {/* Section Bouton (Droite) */}
          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="bg-[#FFD60A] text-gray-900 px-6 py-2.5 rounded-lg font-semibold hover:bg-[#ffd000] transition-all hover:shadow-lg hover:scale-105"
            >
              Get a Quote
            </Link>
          </div>

          {/* Bouton Mobile */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 text-white hover:text-[#FFD60A] transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0057B8] border-t border-blue-400/30">
          <div className="px-4 py-4 space-y-3 text-center">
            <Link to="/" className="block py-2 font-medium text-white">Home</Link>
            <Link to="/services" className="block py-2 font-medium text-white">Services</Link>
            <Link to="/contact" className="block py-2 font-medium text-white">Contact</Link>
            <Link
              to="/contact"
              className="block bg-[#FFD60A] text-gray-900 px-6 py-2.5 rounded-lg font-semibold text-center mt-4"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}