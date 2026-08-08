/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Cpu, // Changed from Rocket to Cpu
  Search, 
  ChevronDown, 
  Tag, 
  Info, 
  Phone,
  LayoutGrid,
  Smartphone,
  Laptop,
  Headphones,
  Gamepad2,
  Keyboard
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCategories(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const categories = [
    { name: 'Laptops & PCs', icon: Laptop, path: '/products?cat=Laptops' },
    { name: 'Mice & Keyboards', icon: Keyboard, path: '/products?cat=Mice-Keyboards' },
    { name: 'Audio & Headsets', icon: Headphones, path: '/products?cat=Audio' },
    { name: 'Smartphones', icon: Smartphone, path: '/products?cat=Smartphones' },
    { name: 'Gaming Accessories', icon: Gamepad2, path: '/products?cat=Gaming' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b border-white/5 ${
          isScrolled ? 'bg-primary/80 backdrop-blur-xl py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between gap-8">
            {/* Left: Logo */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-purple-glow rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <Cpu className="text-white w-6 h-6" /> {/* Changed Icon Here */}
              </div>
              <div className="hidden sm:block text-left">
                <h1 className="text-xl font-display font-bold leading-tight tracking-tight">
                  TECH<span className="text-accent">MART</span>
                </h1>
                <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] leading-none mt-0.5">
                  Next-Gen Tech Store
                </p>
              </div>
            </Link>

            {/* Center: Search Bar */}
            <form 
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-2xl relative group"
            >
              <div className="absolute inset-0 bg-accent/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for laptops, mobiles, accessories..."
                className="relative w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-6 pr-14 text-sm focus:outline-none focus:border-accent focus:bg-white/10 transition-all placeholder-gray-500"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-accent text-white rounded-full hover:scale-110 transition-transform"
              >
                <Search size={16} />
              </button>
            </form>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 md:gap-4 shrink-0">
              {/* Profile Dropdown */}
              <div className="relative" ref={profileRef}>
                <button 
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                >
                  <User size={20} />
                </button>
                
                <AnimatePresence>
                  {showProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2 w-48 glass rounded-2xl p-2 shadow-2xl overflow-hidden"
                    >
                      <Link to="/login" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium">
                        Login / Sign Up
                      </Link>
                      <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium text-left">
                        My Orders
                      </button>
                      <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium text-left border-t border-white/5 mt-1 pt-3 text-red-400">
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <Link to="/cart" className="relative group p-2 text-gray-400 hover:text-white">
                <ShoppingCart size={22} className="group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-white text-[9px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full border-2 border-primary">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2 text-gray-400 hover:text-white"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>

          {/* Bottom Row: Navigation */}
          <div className="hidden md:flex items-center justify-center gap-8 mt-4 border-t border-white/5 pt-3">
            <Link to="/" className={`text-[11px] font-black uppercase tracking-[0.15em] transition-all hover:text-accent ${location.pathname === '/' ? 'text-accent' : 'text-gray-400'}`}>
              Home
            </Link>
            <Link to="/products" className={`text-[11px] font-black uppercase tracking-[0.15em] transition-all hover:text-accent ${location.pathname === '/products' ? 'text-accent' : 'text-gray-400'}`}>
              Products
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button 
                onMouseEnter={() => setShowCategories(true)}
                className={`text-[11px] font-black uppercase tracking-[0.15em] transition-all hover:text-accent flex items-center gap-1.5 ${showCategories ? 'text-accent' : 'text-gray-400'}`}
              >
                Categories <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {showCategories && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onMouseLeave={() => setShowCategories(false)}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 glass rounded-3xl p-4 shadow-3xl grid grid-cols-1 gap-2"
                  >
                    {categories.map((cat) => (
                      <Link
                        key={cat.name}
                        to={cat.path}
                        className="flex items-center gap-4 p-3 rounded-2xl hover:bg-accent/10 group transition-all"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors text-gray-500">
                          <cat.icon size={20} />
                        </div>
                        <span className="text-sm font-semibold text-gray-300 group-hover:text-white">{cat.name}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/products?filter=deals" className="text-[11px] font-black uppercase tracking-[0.15em] transition-all hover:text-accent text-gray-400 flex items-center gap-2">
              Deals <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-[8px] px-1.5 py-0.5 rounded-full animate-pulse">HOT</span>
            </Link>
            <Link to="/support" className={`text-[11px] font-black uppercase tracking-[0.15em] transition-all hover:text-accent ${location.pathname === '/support' ? 'text-accent' : 'text-gray-400'}`}>
              Support
            </Link>
            <Link to="/about" className={`text-[11px] font-black uppercase tracking-[0.15em] transition-all hover:text-accent ${location.pathname === '/about' ? 'text-accent' : 'text-gray-400'}`}>
              About
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm glass z-[101] p-6 shadow-2xl border-l border-white/10 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-xl font-display font-bold">Menu</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-gray-400 hover:text-white bg-white/5 rounded-lg"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="relative mb-8">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-accent"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              </form>

              <div className="space-y-1">
                <MobileNavLink to="/" icon={Cpu} label="Home" onClick={() => setMobileMenuOpen(false)} /> {/* Changed Icon Here */}
                <MobileNavLink to="/products" icon={LayoutGrid} label="All Products" onClick={() => setMobileMenuOpen(false)} />
                
                <div className="py-2">
                  <p className="text-[10px] font-black tracking-[0.2em] text-gray-500 uppercase px-4 mb-2">Categories</p>
                  {categories.map((cat) => (
                    <MobileNavLink 
                      key={cat.name} 
                      to={cat.path} 
                      icon={cat.icon} 
                      label={cat.name} 
                      onClick={() => setMobileMenuOpen(false)} 
                    />
                  ))}
                </div>

                <div className="py-2 border-t border-white/5 mt-4 pt-4">
                  <MobileNavLink to="/about" icon={Info} label="About Us" onClick={() => setMobileMenuOpen(false)} />
                  <MobileNavLink to="/contact" icon={Phone} label="Contact Support" onClick={() => setMobileMenuOpen(false)} />
                </div>
              </div>

              <div className="mt-8">
                <Link 
                  to="/login" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-3 bg-white text-primary font-bold py-4 rounded-2xl hover:bg-gray-200 transition-colors"
                >
                  <User size={20} /> Account Access
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const MobileNavLink: React.FC<{ to: string, icon: any, label: string, onClick: () => void }> = ({ to, icon: Icon, label, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-all group"
  >
    <Icon size={20} className="text-gray-500 group-hover:text-accent transition-colors" />
    <span className="text-gray-300 group-hover:text-white font-medium">{label}</span>
  </Link>
);

export default Navbar;
