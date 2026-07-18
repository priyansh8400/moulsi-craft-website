import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductsContext';
import { 
  ShoppingBag, 
  Heart, 
  User as UserIcon, 
  Menu, 
  X, 
  Search, 
  ChevronDown, 
  Sparkles,
  LogOut,
  LayoutDashboard,
  Settings,
  Package
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, freeShippingRemaining, cartSubtotal } = useCart();
  const { wishlistCount } = useWishlist();
  const { currentUser, logout } = useAuth();
  const { constants } = useProducts();

  const nameParts = constants.brandName.split(' ');
  const firstName = nameParts[0] || 'Moulshi';
  const lastName = nameParts.slice(1).join(' ') || 'Crafts';

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const activeLinkClass = (path: string) => {
    const isActive = location.pathname === path;
    return `relative py-2 text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-[#9A4E5A]' : 'text-[#5A4E48] hover:text-[#9A4E5A]'
    }`;
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FCFBF7]/95 backdrop-blur-md border-b border-[#F9C7CD]/20 shadow-sm">
      {/* Dynamic Free Shipping Bar */}
      <div className="bg-[#E2ECE9] py-2 text-center text-xs font-semibold text-[#4A6B5D] px-4 flex items-center justify-center gap-1.5 transition-all duration-300">
        <Sparkles size={13} className="animate-spin-slow" />
        {cartSubtotal === 0 ? (
          <span>Free shipping on all handmade wonders above ₹499!</span>
        ) : freeShippingRemaining > 0 ? (
          <span>Add <span className="font-bold text-[#9A4E5A]">₹{freeShippingRemaining}</span> more to unlock free shipping!</span>
        ) : (
          <span className="flex items-center gap-1">🎉 Yay! Your order qualifies for <span className="font-bold underline">Free Shipping</span>!</span>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-[#FFF0F2] text-[#5A4E48] focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Brand Logo */}
          <Link to="/" className="flex flex-col items-center md:items-start select-none">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#3B2F2F] font-serif leading-none flex items-center gap-1">
              {firstName} {lastName && <span className="text-[#9A4E5A] text-xl">{lastName}</span>}
            </h1>
            <span className="text-[10px] tracking-[0.2em] font-medium text-[#8E7C74] uppercase mt-0.5">{constants.brandSubtitle}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className={activeLinkClass('/')}>
              Home
              {location.pathname === '/' && (
                <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9A4E5A]" />
              )}
            </Link>
            <Link to="/shop" className={activeLinkClass('/shop')}>
              Shop
              {location.pathname === '/shop' && (
                <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9A4E5A]" />
              )}
            </Link>
            <Link to="/categories" className={activeLinkClass('/categories')}>
              Categories
              {location.pathname === '/categories' && (
                <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9A4E5A]" />
              )}
            </Link>
            <Link to="/about" className={activeLinkClass('/about')}>
              About
              {location.pathname === '/about' && (
                <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9A4E5A]" />
              )}
            </Link>
            <Link to="/contact" className={activeLinkClass('/contact')}>
              Contact
              {location.pathname === '/contact' && (
                <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9A4E5A]" />
              )}
            </Link>
          </nav>

          {/* Actions & Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            
            {/* Search Toggle */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 rounded-full hover:bg-[#FFF0F2] text-[#5A4E48] hover:text-[#9A4E5A] transition-colors"
              title="Search products"
            >
              <Search size={21} />
            </button>

            {/* Wishlist Link */}
            <Link 
              to="/wishlist" 
              className="p-2 rounded-full hover:bg-[#FFF0F2] text-[#5A4E48] hover:text-[#9A4E5A] transition-colors relative"
              title="My Wishlist"
            >
              <Heart size={21} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#9A4E5A] text-white text-[10px] w-5 h-5 flex items-center justify-center font-bold rounded-full border-2 border-[#FCFBF7]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link 
              to="/cart" 
              className="p-2 rounded-full hover:bg-[#FFF0F2] text-[#5A4E48] hover:text-[#9A4E5A] transition-colors relative"
              title="Shopping Cart"
            >
              <ShoppingBag size={21} />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0.6 }} 
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 bg-[#4A6B5D] text-white text-[10px] w-5 h-5 flex items-center justify-center font-bold rounded-full border-2 border-[#FCFBF7]"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            {/* User Account / Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="p-2 rounded-full hover:bg-[#FFF0F2] text-[#5A4E48] hover:text-[#9A4E5A] transition-colors flex items-center gap-0.5"
                title="Account Menu"
              >
                <UserIcon size={21} />
                <ChevronDown size={14} className={`transition-transform duration-200 ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isUserDropdownOpen && (
                  <>
                    {/* Overlay to close on outside click */}
                    <div className="fixed inset-0 z-10" onClick={() => setIsUserDropdownOpen(false)} />
                    
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="absolute right-0 mt-3 w-56 bg-[#FCFBF7] border border-[#F9C7CD]/30 rounded-2xl shadow-premium z-20 overflow-hidden"
                    >
                      <div className="px-4 py-3 bg-[#FFF0F2]/40 border-b border-[#F9C7CD]/20">
                        <p className="text-xs text-[#8E7C74] font-medium">Welcome</p>
                        <p className="text-sm font-semibold text-[#3B2F2F] truncate">
                          {currentUser ? currentUser.name : 'Guest User'}
                        </p>
                      </div>
                      
                      <div className="py-1">
                        {currentUser ? (
                          <>
                            {currentUser.role === 'admin' ? (
                              <Link 
                                to="/admin" 
                                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#4A6B5D] hover:bg-[#E2ECE9] font-medium"
                                onClick={() => setIsUserDropdownOpen(false)}
                              >
                                <LayoutDashboard size={16} />
                                Admin Dashboard
                              </Link>
                            ) : (
                              <>
                                <Link 
                                  to="/profile" 
                                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#5A4E48] hover:bg-[#FFF0F2]/50"
                                  onClick={() => setIsUserDropdownOpen(false)}
                                >
                                  <Settings size={16} />
                                  My Profile
                                </Link>
                                <Link 
                                  to="/profile/orders" 
                                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#5A4E48] hover:bg-[#FFF0F2]/50"
                                  onClick={() => setIsUserDropdownOpen(false)}
                                >
                                  <Package size={16} />
                                  My Orders
                                </Link>
                              </>
                            )}
                            <hr className="border-[#F9C7CD]/20 my-1" />
                            <button 
                              onClick={() => {
                                logout();
                                setIsUserDropdownOpen(false);
                                navigate('/');
                              }}
                              className="flex items-center gap-2.5 w-full text-left px-4 py-2.5 text-sm text-[#9A4E5A] hover:bg-[#FFF0F2] font-medium"
                            >
                              <LogOut size={16} />
                              Logout
                            </button>
                          </>
                        ) : (
                          <>
                            <Link 
                              to="/login" 
                              className="block px-4 py-2.5 text-sm text-[#5A4E48] hover:bg-[#FFF0F2]/50 font-medium"
                              onClick={() => setIsUserDropdownOpen(false)}
                            >
                              Sign In
                            </Link>
                            <Link 
                              to="/signup" 
                              className="block px-4 py-2.5 text-sm text-[#9A4E5A] hover:bg-[#FFF0F2] font-semibold"
                              onClick={() => setIsUserDropdownOpen(false)}
                            >
                              Create Account
                            </Link>
                          </>
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Search Bar Panel */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-[#F9C7CD]/20 bg-[#FAF6EE] overflow-hidden"
          >
            <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
              <form onSubmit={handleSearchSubmit} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Search for clips, keychains, lamps, lippan art..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-[#FCFBF7] border border-[#F9C7CD]/40 rounded-full text-sm text-[#2D2522] focus:outline-none focus:ring-2 focus:ring-[#9A4E5A]/40"
                  autoFocus
                />
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/90 text-white rounded-full font-semibold text-sm transition-colors shadow-sm flex items-center gap-1.5"
                >
                  <Search size={16} />
                  Search
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Drawer Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />
            {/* Drawer Content */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-72 bg-[#FCFBF7] z-50 shadow-2xl p-6 flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex flex-col">
                  <span className="text-xl font-bold font-serif text-[#3B2F2F]">{constants.brandName}</span>
                  <span className="text-[8px] tracking-wider text-[#8E7C74] uppercase">{constants.brandSubtitle}</span>
                </Link>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 rounded-full hover:bg-[#FFF0F2] text-[#5A4E48]">
                  <X size={20} />
                </button>
              </div>

              <nav className="flex flex-col space-y-4 mb-auto">
                <Link 
                  to="/" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#5A4E48] hover:text-[#9A4E5A] py-2 border-b border-[#F9C7CD]/10"
                >
                  Home
                </Link>
                <Link 
                  to="/shop" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#5A4E48] hover:text-[#9A4E5A] py-2 border-b border-[#F9C7CD]/10"
                >
                  Shop
                </Link>
                <Link 
                  to="/categories" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#5A4E48] hover:text-[#9A4E5A] py-2 border-b border-[#F9C7CD]/10"
                >
                  Categories
                </Link>
                <Link 
                  to="/about" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#5A4E48] hover:text-[#9A4E5A] py-2 border-b border-[#F9C7CD]/10"
                >
                  About Brand
                </Link>
                <Link 
                  to="/contact" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#5A4E48] hover:text-[#9A4E5A] py-2"
                >
                  Contact Us
                </Link>
              </nav>

              <div className="border-t border-[#F9C7CD]/20 pt-6">
                {currentUser ? (
                  <div className="flex flex-col gap-3">
                    <p className="text-xs text-[#8E7C74]">Logged in as <span className="font-semibold text-[#3B2F2F]">{currentUser.name}</span></p>
                    {currentUser.role === 'admin' ? (
                      <Link 
                        to="/admin" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#E2ECE9] hover:bg-[#E2ECE9]/80 text-[#4A6B5D] rounded-full text-sm font-semibold transition-colors"
                      >
                        <LayoutDashboard size={15} />
                        Admin Dashboard
                      </Link>
                    ) : (
                      <Link 
                        to="/profile" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#FFF0F2] hover:bg-[#FFF0F2]/80 text-[#9A4E5A] rounded-full text-sm font-semibold transition-colors"
                      >
                        <Settings size={15} />
                        My Profile
                      </Link>
                    )}
                    <button 
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                        navigate('/');
                      }}
                      className="py-2.5 px-4 border border-[#9A4E5A]/30 text-[#9A4E5A] rounded-full text-sm font-semibold hover:bg-[#FFF0F2]/30 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link 
                      to="/login" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-2.5 px-4 bg-[#FFF0F2] text-[#9A4E5A] text-center rounded-full text-sm font-semibold hover:bg-[#FFF0F2]/80 transition-colors"
                    >
                      Login
                    </Link>
                    <Link 
                      to="/signup" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-2.5 px-4 bg-[#9A4E5A] text-white text-center rounded-full text-sm font-semibold hover:bg-[#9A4E5A]/90 transition-colors"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
