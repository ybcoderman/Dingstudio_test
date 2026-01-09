import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'HOME' | 'ADMIN') => void;
  currentView: 'HOME' | 'ADMIN';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '홈', href: '#home' },
    { name: '서비스', href: '#services' },
    { name: '포트폴리오', href: '#portfolio' },
    { name: '뉴스', href: '#blog' },
    { name: '문의하기', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    onNavigate('HOME');
    setIsMobileMenuOpen(false);
    
    // Smooth scroll to element
    setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
            className="text-2xl font-bold font-serif cursor-pointer tracking-tighter"
            onClick={() => handleNavClick('#home')}
        >
          <span className="text-white">DING</span>
          <span className="text-brand-purple">.STUDIO</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className="text-gray-300 hover:text-brand-purple transition-colors text-sm font-medium tracking-wide"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => onNavigate(currentView === 'ADMIN' ? 'HOME' : 'ADMIN')}
            className="text-gray-500 hover:text-brand-purple transition-colors ml-4"
            title="관리자 모드"
          >
            <ShieldCheck size={18} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-neutral-900 border-b border-white/10 py-4 px-6 flex flex-col space-y-4 shadow-2xl">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className="text-left text-gray-300 hover:text-brand-purple py-2"
            >
              {link.name}
            </button>
          ))}
          <button 
             onClick={() => {
                onNavigate('ADMIN');
                setIsMobileMenuOpen(false);
             }}
             className="text-left text-brand-purple py-2 font-bold"
          >
            관리자 로그인
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;