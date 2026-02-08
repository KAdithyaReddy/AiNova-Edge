import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import InteractiveButton from './InteractiveButton';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { name: 'Digital Transformation', href: '/services/digital-transformation' },
    { name: 'Data Engineering', href: '/services/data-engineering' },
    { name: 'Analytics & Intelligence', href: '/services/analytics-intelligence' },
    { name: 'AI Solutions', href: '/services/ai-solutions' },
    { name: 'Staff Augmentation', href: '/services/staff-augmentation' },
    { name: 'Managed Services', href: '/services/managed-services' },
    { name: 'Offshore Development Centers (ODC)', href: '/services/offshore-development' },
    { name: 'Global Capability Centers (GCC)', href: '/services/global-capability' }
  ];

  const industries = [
    { name: 'Healthcare', href: '/industries/healthcare' },
    { name: 'Financial Services', href: '/industries/financial-services' },
    { name: 'Manufacturing', href: '/industries/manufacturing' },
    { name: 'Legal Services', href: '/industries/legal-services' },
    { name: 'Education', href: '/industries/education' },
    { name: 'Professional Services', href: '/industries/professional-services' },
    { name: 'Retail', href: '/industries/retail' },
    { name: 'Government', href: '/industries/government' }
  ];

  const navigation = [
    { 
      name: 'Services', 
      href: '/services',
      dropdown: services
    },
    { 
      name: 'Industries', 
      href: '/industries',
      dropdown: industries
    },
    { name: 'Who We Are', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Get in Touch', href: '/contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className={`transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg py-2'
          : 'bg-white py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
    <Link to="/" className="flex items-center space-x-4 group cursor-pointer">
  <img
    src="/logo.png"
    alt="AiNova-Edge"
    className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
  />

  <div className="flex flex-col">
    <h1 className="text-xl font-extrabold tracking-tight leading-none">
      <span className="text-[#164B7D]">AiNova</span>
      <span className="text-[#FFD93D]">-Edge</span>
    </h1>

    {/* accent line – tighter spacing */}
    <span className="w-10 h-0.5 bg-[#FFD93D] mt-0.5 mb-0.5 rounded-full"></span>

    <p className="text-xs text-[#4B6B8F] font-medium tracking-wide leading-tight">
      Innovation at every edge
    </p>
  </div>
</Link>


            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setHoveredMenu(item.name)}
                  onMouseLeave={() => setHoveredMenu(null)}
                >
                  {item.name === 'Get in Touch' ? (
                    <Link
                      to={item.href}
                      className="relative bg-[#FFD93D] text-[#164B7D] px-6 py-2.5 rounded-full font-semibold text-sm shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#F7C815] border-2 border-[#FFD93D] hover:border-[#F7C815]"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <Link
                      to={item.href}
                      className={`relative font-medium text-sm transition-all duration-300 group flex items-center ${
                        location.pathname === item.href || (item.dropdown && item.dropdown.some(sub => location.pathname === sub.href))
                          ? 'text-[#164B7D]'
                          : 'text-slate-700 hover:text-[#164B7D]'
                      }`}
                    >
                      {item.name}
                      {item.dropdown && (
                        <ChevronDown className="w-3.5 h-3.5 ml-1 transition-transform duration-300 group-hover:rotate-180" />
                      )}
                      <span className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                        location.pathname === item.href || (item.dropdown && item.dropdown.some(sub => location.pathname === sub.href))
                          ? 'w-full'
                          : 'w-0 group-hover:w-full'
                      }`} style={{ backgroundColor: '#164B7D' }}></span>
                    </Link>
                  )}

                  {/* Dropdown Menu */}
                  {item.dropdown && item.name !== 'Get in Touch' && (
                    <div
                      className={`absolute top-full left-0 mt-3 w-80 bg-white rounded-lg shadow-xl border border-gray-200 py-3 z-50 transition-all duration-300 ${
                        hoveredMenu === item.name ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}
                      onMouseEnter={() => setHoveredMenu(item.name)}
                      onMouseLeave={() => setHoveredMenu(null)}
                    >
                      <div className="px-3 py-2">
                        <h3 className="text-sm font-semibold text-[#164B7D] mb-2 border-b border-gray-200 pb-2">
                          {item.name}
                        </h3>
                        <div className="space-y-1">
                          {item.dropdown.map((subItem, index) => (
                            <Link
                              key={index}
                              to={subItem.href}
                              className="block px-3 py-2 text-sm font-medium text-slate-600 hover:text-[#164B7D] hover:bg-blue-50 rounded-md transition-all duration-200"
                              onClick={() => setHoveredMenu(null)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden relative z-10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 relative">
                <span className={`absolute top-0 left-0 w-full h-0.5 bg-slate-800 transition-all duration-300 ${isMenuOpen ? 'rotate-45 top-3' : ''}`}></span>
                <span className={`absolute top-3 left-0 w-full h-0.5 bg-slate-800 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`absolute top-6 left-0 w-full h-0.5 bg-slate-800 transition-all duration-300 ${isMenuOpen ? '-rotate-45 top-3' : ''}`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b transition-all duration-500 ${
            isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}>
            <div className="px-4 py-5 space-y-3">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.name === 'Get in Touch' ? (
                    <Link
                      to={item.href}
                      className="block bg-[#FFD93D] text-[#164B7D] px-5 py-2.5 rounded-full font-semibold text-sm text-center shadow-lg"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <>
                      <Link
                        to={item.href}
                        className={`block font-medium text-sm py-2 transition-colors duration-300 ${
                          location.pathname === item.href
                            ? 'text-[#164B7D]'
                            : 'text-slate-700 hover:text-[#164B7D]'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                      {item.dropdown && (
                        <div className="ml-4 mt-2 space-y-1.5">
                          {item.dropdown.map((subItem, index) => (
                            <Link
                              key={index}
                              to={subItem.href}
                              className="block text-xs font-medium text-slate-600 py-1 hover:text-[#164B7D]"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;