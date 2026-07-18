import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Instagram, 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  Sparkles,
  Heart
} from 'lucide-react';
import { useProducts } from '../../context/ProductsContext';

export const Footer: React.FC = () => {
  const { constants } = useProducts();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleWhatsAppClick = () => {
    // Open WhatsApp link using supportPhone and whatsappText from constants
    const cleanPhone = constants.supportPhone.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(constants.whatsappText);
    window.open(`https://wa.me/${cleanPhone}?text=${encodedText}`, '_blank');
  };

  return (
    <footer className="bg-[#FAF6EE] border-t border-[#F9C7CD]/30 text-[#5A4E48] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-serif text-[#3B2F2F] tracking-tight">
              {constants.brandName}
            </h3>
            <p className="text-sm leading-relaxed text-[#8E7C74]">
              {constants.aboutStory}
            </p>
            <div className="flex space-x-3 pt-2">
              <button 
                onClick={handleWhatsAppClick}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#4A6B5D] hover:bg-[#E2ECE9] hover:shadow-sm transition-all border border-[#F9C7CD]/20"
                title="WhatsApp Us"
              >
                <Phone size={18} />
              </button>
              <a 
                href={constants.instagramLink}
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#9A4E5A] hover:bg-[#FFF0F2] hover:shadow-sm transition-all border border-[#F9C7CD]/20"
                title="Follow on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href={`mailto:${constants.supportEmail}`}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#8E7C74] hover:bg-[#E2ECE9]/50 hover:shadow-sm transition-all border border-[#F9C7CD]/20"
                title="Email Us"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-[#3B2F2F] uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#9A4E5A] transition-colors">Home Page</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#9A4E5A] transition-colors">Shop Catalog</Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#9A4E5A] transition-colors">Browse Categories</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#9A4E5A] transition-colors">Brand Story</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#9A4E5A] transition-colors">Get In Touch</Link>
              </li>
            </ul>
          </div>

          {/* Shop Policies & Help */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-[#3B2F2F] uppercase">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/policies?tab=shipping" className="hover:text-[#9A4E5A] transition-colors">Shipping Policy</Link>
              </li>
              <li>
                <Link to="/policies?tab=refund" className="hover:text-[#9A4E5A] transition-colors">Returns & Refunds</Link>
              </li>
              <li>
                <Link to="/policies?tab=privacy" className="hover:text-[#9A4E5A] transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/policies?tab=faqs" className="hover:text-[#9A4E5A] transition-colors">Frequently Asked FAQs</Link>
              </li>
              <li>
                <Link to="/profile/orders" className="hover:text-[#9A4E5A] transition-colors">Track Order</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-[#3B2F2F] uppercase">
              Join Our Tribe
            </h4>
            <p className="text-sm text-[#8E7C74] leading-relaxed">
              Subscribe to get notified about new crocheted collection drops, flash festival offers, and crafting tutorials!
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-4 pr-12 py-3 bg-white border border-[#F9C7CD]/40 rounded-full text-sm text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1 bottom-1 w-10 bg-[#9A4E5A] hover:bg-[#9A4E5A]/90 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <Send size={14} />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-[#4A6B5D] font-medium flex items-center gap-1 mt-1 animate-pulse">
                <Sparkles size={11} /> Welcome to the family! Check your inbox.
              </p>
            )}
          </div>

        </div>

        {/* Brand Contact & Details */}
        <div className="border-t border-[#F9C7CD]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#8E7C74]">
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-[#9A4E5A]" /> {constants.studioLocation}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={13} className="text-[#9A4E5A]" /> {constants.supportEmail}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span>&copy; {new Date().getFullYear()} {constants.brandName}. Made with</span>
            <Heart size={10} className="text-[#9A4E5A] fill-[#9A4E5A] animate-pulse" />
            <span>in India.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
