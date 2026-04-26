import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Practice Areas', path: '/practice.php' },
  { name: 'About', path: '/about.php' },
  { name: 'Our Advocates', path: '/advocates.php' },
  { name: 'Resources', path: '/resources.php', badge: 'OSINT' },
  { name: 'Blog', path: '/blog.php' },
  { name: 'Contact', path: '/contact.php' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      '.nav-item',
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'py-2 glass border-b border-brand-muted/20 shadow-lg' : 'py-4 bg-brand-bg/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 z-50">
          <img src="/src/assets/images/logo.png" alt="LLM Advocates Logo" className="h-10 w-10 object-contain filter invert" />
          <span className="font-display text-xl font-bold tracking-wider text-brand-text">LLM ADVOCATES</span>
        </Link>

        <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path || (location.pathname === '/' && link.path === '/');
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-item relative px-3 py-2 text-sm font-medium transition-colors font-display tracking-wide ${
                  isActive ? 'text-brand-primary' : 'text-brand-text hover:text-brand-primary'
                }`}
              >
                {link.name}
                {link.badge && (
                  <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-brand-muted text-brand-text font-mono border border-brand-muted/50">
                    {link.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-primary transform origin-left transition-transform duration-300 ease-out" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="md:hidden flex items-center z-50">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-brand-text hover:text-brand-primary focus:outline-none"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 w-full glass border-b border-brand-muted/20 transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-screen opacity-100 py-4' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="px-4 space-y-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium font-display ${
                  isActive
                    ? 'bg-brand-primary/10 text-brand-primary border-l-2 border-brand-primary'
                    : 'text-brand-text hover:bg-brand-surface hover:text-brand-primary'
                }`}
              >
                {link.name}
                {link.badge && (
                  <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-brand-muted text-brand-text font-mono">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
