import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Smartphone, User as UserIcon, LogOut, ChevronDown } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  user: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, user, onLoginClick, onLogoutClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Smartphone className={`h-6 w-6 mr-2 ${isScrolled ? 'text-black' : 'text-black md:text-white'}`} />
            <span className={`font-semibold text-xl tracking-tight ${isScrolled ? 'text-black' : 'text-black md:text-white'}`}>
              Lumina
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'AirPods'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors hover:opacity-70 ${
                  isScrolled ? 'text-gray-800' : 'text-gray-100'
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onCartClick}
              className={`relative p-2 rounded-full transition-colors hover:bg-black/5 ${
                isScrolled ? 'text-gray-800' : 'text-black md:text-white'
              }`}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-blue-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account Section */}
            <div className="relative">
              {user ? (
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`flex items-center space-x-2 p-1.5 pr-3 rounded-full transition-all ${
                    isScrolled 
                      ? 'hover:bg-gray-100 text-gray-800' 
                      : 'hover:bg-white/10 text-black md:text-white'
                  }`}
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full border border-gray-200" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="text-xs font-medium max-w-[80px] truncate hidden sm:block">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3 h-3 opacity-70" />
                </button>
              ) : (
                <button
                  onClick={onLoginClick}
                  className={`p-2 rounded-full transition-colors hover:bg-black/5 ${
                    isScrolled ? 'text-gray-800' : 'text-black md:text-white'
                  }`}
                >
                  <UserIcon className="h-5 w-5" />
                </button>
              )}

              {/* User Dropdown */}
              {isUserMenuOpen && user && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50">
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      onLogoutClick();
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={`h-6 w-6 ${isScrolled ? 'text-black' : 'text-black'}`} />
              ) : (
                <Menu className={`h-6 w-6 ${isScrolled ? 'text-black' : 'text-black'}`} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-16 left-0 w-full shadow-lg border-b border-gray-200 py-4 px-4 flex flex-col space-y-4 animate-in slide-in-from-top-5">
           {['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'AirPods'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            {!user && (
              <button 
                onClick={() => {
                  onLoginClick();
                  setIsMobileMenuOpen(false);
                }}
                className="text-lg font-medium text-blue-600 py-2 text-left"
              >
                Sign In
              </button>
            )}
        </div>
      )}
      
      {/* Click outside to close user menu */}
      {isUserMenuOpen && (
        <div className="fixed inset-0 z-[-1]" onClick={() => setIsUserMenuOpen(false)}></div>
      )}
    </nav>
  );
};

export default Header;