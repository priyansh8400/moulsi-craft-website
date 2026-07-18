import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';
import { ProductCard } from '../../components/shop/ProductCard';
import { 
  Sparkles, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Layers, 
  Scissors, 
  CheckCircle,
  Copy,
  Star,
  Quote,
  Instagram as InstaIcon,
  MessageCircle,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { products, banners, loading } = useProducts();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [copyCodeSuccess, setCopyCodeSuccess] = useState<string | null>(null);

  // Auto-rotate hero slider
  useEffect(() => {
    if (banners.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopyCodeSuccess(text);
    setTimeout(() => setCopyCodeSuccess(null), 3000);
  };

  if (loading || products.length === 0) {
    return (
      <div className="min-h-screen bg-[#FCFBF7] flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-full border-4 border-[#9A4E5A]/20 border-t-[#9A4E5A] animate-spin" />
        <p className="text-sm font-semibold text-[#8E7C74] font-serif">Spinning our crochet yarn...</p>
      </div>
    );
  }

  // Filter sections
  const bestSellers = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  const featuredCats = [
    { name: 'Clips', count: products.filter(p => p.category === 'Clips').length, color: 'bg-[#FFF0F2] border-[#F9C7CD]/30 text-[#9A4E5A]' },
    { name: 'Clutchers', count: products.filter(p => p.category === 'Clutchers').length, color: 'bg-[#FAF6EE] border-[#8E7C74]/20 text-[#5A4E48]' },
    { name: 'Flowers', count: products.filter(p => p.category === 'Flowers').length, color: 'bg-[#E2ECE9] border-[#4A6B5D]/20 text-[#4A6B5D]' },
    { name: 'Lippan Art', count: products.filter(p => p.category === 'Lippan Art').length, color: 'bg-[#FFF0F2] border-[#F9C7CD]/30 text-[#9A4E5A]' },
    { name: 'Keychains', count: products.filter(p => p.category === 'Keychains').length, color: 'bg-[#FAF6EE] border-[#8E7C74]/20 text-[#5A4E48]' },
    { name: 'Dancing Flower Pots', count: products.filter(p => p.category === 'Dancing Flower Pots').length, color: 'bg-[#E2ECE9] border-[#4A6B5D]/20 text-[#4A6B5D]' },
    { name: 'Hairbands', count: products.filter(p => p.category === 'Hairbands').length, color: 'bg-[#FFF0F2] border-[#F9C7CD]/30 text-[#9A4E5A]' },
    { name: 'Lamps', count: products.filter(p => p.category === 'Lamps').length, color: 'bg-[#FAF6EE] border-[#8E7C74]/20 text-[#5A4E48]' },
    { name: 'Other Products', count: products.filter(p => p.category === 'Other Products').length, color: 'bg-[#E2ECE9] border-[#4A6B5D]/20 text-[#4A6B5D]' }
  ];

  const testimonials = [
    {
      name: 'Ananya Sharma',
      location: 'Delhi',
      stars: 5,
      comment: 'Absolutely in love with the Rose Crochet Bouquet! It looks so realistic on my study desk, feels extremely soft, and the wrapping was beautiful. Best gift that never fades!'
    },
    {
      name: 'Priyansh Srivastava',
      location: 'Lucknow',
      stars: 5,
      comment: 'The Peacock Lippan Art panel adds a stunning, sparkling ethnic vibes to our living room. You can tell real effort was put into hand-painting and clay sculpting. Simply premium.'
    },
    {
      name: 'Moulshi Chaturvedi',
      location: 'Mumbai',
      stars: 5,
      comment: 'Bought the Cute Boba Tea keychain and the Sunflower Clips. Extremely adorable and sturdy! Highly recommend Moulshi Crafts for cute, unique accessories.'
    }
  ];

  const instas = [
    { id: 1, likes: '243', comments: '18', color: 'bg-[#FFF0F2]' },
    { id: 2, likes: '182', comments: '12', color: 'bg-[#FAF6EE]' },
    { id: 3, likes: '315', comments: '26', color: 'bg-[#E2ECE9]' },
    { id: 4, likes: '298', comments: '22', color: 'bg-[#FFF0F2]' },
    { id: 5, likes: '154', comments: '9', color: 'bg-[#FAF6EE]' },
    { id: 6, likes: '412', comments: '35', color: 'bg-[#E2ECE9]' }
  ];

  return (
    <div className="overflow-hidden">
      
      {/* 1. Hero Banner Slider */}
      <section className="relative h-[480px] md:h-[600px] bg-[#FAF6EE] overflow-hidden">
        <AnimatePresence mode="wait">
          {banners.map((banner, index) => {
            if (index !== currentSlide) return null;
            return (
              <motion.div
                key={banner.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 flex flex-col justify-center"
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#9A4E5A_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  <div className="lg:col-span-7 text-center lg:text-left space-y-4 md:space-y-6">
                    {banner.badge && (
                      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#FFF0F2] text-[#9A4E5A] text-xs font-bold rounded-full border border-[#F9C7CD]/40 uppercase tracking-widest shadow-sm">
                        <Sparkles size={11} className="animate-pulse" /> {banner.badge}
                      </span>
                    )}
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif text-[#3B2F2F] tracking-tight leading-tight">
                      {banner.title}
                    </h2>
                    <p className="text-sm md:text-base lg:text-lg text-[#5A4E48] leading-relaxed max-w-xl mx-auto lg:mx-0">
                      {banner.subtitle}
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-4">
                      <Link 
                        to={banner.link} 
                        className="px-8 py-3.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold rounded-full text-sm shadow-md transition-all flex items-center gap-2 group active:scale-95"
                      >
                        Explore Collection
                        <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
                      </Link>
                      <Link 
                        to="/about" 
                        className="px-8 py-3.5 border border-[#5A4E48]/30 hover:bg-white text-[#5A4E48] font-bold rounded-full text-sm transition-all"
                      >
                        Our Process
                      </Link>
                    </div>
                  </div>

                  {/* Right image visual dummy container */}
                  <div className="lg:col-span-5 hidden lg:flex justify-center relative">
                    <div className="w-[340px] h-[340px] rounded-full border-[10px] border-[#FCFBF7] shadow-premium overflow-hidden bg-gradient-to-tr from-[#FFF0F2] via-[#FAF6EE] to-[#E2ECE9] flex items-center justify-center">
                      <img 
                        src={`/${banner.imagePath}`}
                        alt={banner.title}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                        }}
                        className="w-full h-full object-cover"
                      />
                      {/* Spring decoration */}
                      <div className="absolute -bottom-2 -left-2 w-20 h-20 rounded-full border border-dashed border-[#F9C7CD]/50" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Slider Controls */}
        <button 
          onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/70 hover:bg-white text-[#5A4E48] rounded-full shadow-sm border border-[#F9C7CD]/10 z-20 active:scale-90 transition-transform hidden sm:block"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/70 hover:bg-white text-[#5A4E48] rounded-full shadow-sm border border-[#F9C7CD]/10 z-20 active:scale-90 transition-transform hidden sm:block"
        >
          <ChevronRight size={20} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
          {banners.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-[#9A4E5A]' : 'w-2.5 bg-[#9A4E5A]/25'}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Featured Categories Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8E7C74]">Browse Artistry</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F] mt-2">
            Featured Categories
          </h2>
          <div className="w-12 h-1 bg-[#F9C7CD] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-4 md:gap-5">
          {featuredCats.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <Link 
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className={`flex flex-col items-center justify-between p-4 h-32 rounded-3xl border ${cat.color} hover:scale-105 transition-transform text-center shadow-sm select-none group`}
              >
                <div className="w-10 h-10 rounded-full bg-white/70 flex items-center justify-center font-bold text-base shadow-inner-soft group-hover:bg-white transition-colors">
                  🌸
                </div>
                <div>
                  <h4 className="text-xs font-extrabold tracking-tight leading-snug line-clamp-2">
                    {cat.name}
                  </h4>
                  <span className="text-[9px] text-[#8E7C74] font-medium block mt-0.5">
                    {cat.count} items
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Bestsellers Products Section */}
      <section className="py-16 bg-[#FAF6EE]/50 border-t border-b border-[#F9C7CD]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8E7C74]">Loved By All</span>
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F] mt-1">
                Our Best Sellers
              </h2>
            </div>
            <Link to="/shop" className="text-sm font-bold text-[#9A4E5A] hover:underline flex items-center gap-1.5 select-none">
              View All Products
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Festival Offer Banner & Coupon Code */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ scale: 0.98, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-[#FFF0F2] to-[#FAF6EE] rounded-[2.5rem] border border-[#F9C7CD]/30 p-8 md:p-12 overflow-hidden shadow-premium"
        >
          <div className="absolute right-0 top-0 w-48 h-48 rounded-full bg-[#E2ECE9]/50 filter blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="text-[10px] tracking-[0.2em] font-extrabold text-[#9A4E5A] uppercase bg-[#FFF0F2] px-3 py-1 rounded-full border border-[#F9C7CD]/40">Festival Sparkles</span>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif font-black text-[#3B2F2F]">
                Celebrate Handcrafting With Special Offers
              </h3>
              <p className="text-sm text-[#5A4E48] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Unlock exclusive checkout savings. Every single creation is carefully knit and molded by hand. Enjoy free delivery on orders above ₹499!
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col justify-center gap-4">
              {/* Coupon 1 */}
              <div className="bg-white p-4 rounded-2xl shadow-soft border border-[#F9C7CD]/20 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] text-[#8E7C74] font-bold uppercase">10% OFF SITEWIDE</p>
                  <p className="text-lg font-black font-serif text-[#3B2F2F]">MOULSHI10</p>
                </div>
                <button
                  onClick={() => copyToClipboard('MOULSHI10')}
                  className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 transition-all active:scale-95 ${
                    copyCodeSuccess === 'MOULSHI10' 
                      ? 'bg-[#4A6B5D] text-white' 
                      : 'bg-[#FFF0F2] text-[#9A4E5A] hover:bg-[#9A4E5A] hover:text-white'
                  }`}
                >
                  {copyCodeSuccess === 'MOULSHI10' ? <CheckCircle size={12} /> : <Copy size={12} />}
                  {copyCodeSuccess === 'MOULSHI10' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Coupon 2 */}
              <div className="bg-white p-4 rounded-2xl shadow-soft border border-[#F9C7CD]/20 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] text-[#8E7C74] font-bold uppercase">Flat ₹50 Off</p>
                  <p className="text-lg font-black font-serif text-[#3B2F2F]">WELCOME50</p>
                </div>
                <button
                  onClick={() => copyToClipboard('WELCOME50')}
                  className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 transition-all active:scale-95 ${
                    copyCodeSuccess === 'WELCOME50' 
                      ? 'bg-[#4A6B5D] text-white' 
                      : 'bg-[#FFF0F2] text-[#9A4E5A] hover:bg-[#9A4E5A] hover:text-white'
                  }`}
                >
                  {copyCodeSuccess === 'WELCOME50' ? <CheckCircle size={12} /> : <Copy size={12} />}
                  {copyCodeSuccess === 'WELCOME50' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. New Arrivals Section */}
      <section className="py-16 bg-[#FCFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8E7C74]">Freshly Knitted</span>
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F] mt-1">
                Explore New Arrivals
              </h2>
            </div>
            <Link to="/shop?sort=newest" className="text-sm font-bold text-[#9A4E5A] hover:underline flex items-center gap-1.5 select-none">
              Explore All New
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Handmade Process / Why Moulshi */}
      <section className="py-16 md:py-24 bg-[#E2ECE9]/45 border-t border-b border-[#F9C7CD]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#4A6B5D]">The Heart of Crafting</span>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F] mt-2">
              Our Handmade Story
            </h2>
            <div className="w-12 h-1 bg-[#4A6B5D]/40 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="bg-[#FCFBF7] p-8 rounded-[2rem] border border-[#F9C7CD]/10 shadow-soft text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#FFF0F2] text-[#9A4E5A] flex items-center justify-center mx-auto shadow-sm">
                <Scissors size={24} />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#3B2F2F]">100% Hand-Crocheted</h3>
              <p className="text-sm text-[#8E7C74] leading-relaxed">
                Every rose bouquet, cute keychain, and hair clip is carefully knit using soft, premium cotton yarn. No automated factory lines—just dedicated handiwork.
              </p>
            </div>

            <div className="bg-[#FCFBF7] p-8 rounded-[2rem] border border-[#F9C7CD]/10 shadow-soft text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#FAF6EE] text-[#5A4E48] flex items-center justify-center mx-auto shadow-sm">
                <Layers size={24} />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#3B2F2F]">Premium Craft Mud Relief</h3>
              <p className="text-sm text-[#8E7C74] leading-relaxed">
                Our mirror Lippan art panels are sculpted using traditional organic clay and shaped mirrors, paying homage to regional Gujarati heritage.
              </p>
            </div>

            <div className="bg-[#FCFBF7] p-8 rounded-[2rem] border border-[#F9C7CD]/10 shadow-soft text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#E2ECE9] text-[#4A6B5D] flex items-center justify-center mx-auto shadow-sm">
                <Sparkles size={24} />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#3B2F2F]">Customisable Gifts</h3>
              <p className="text-sm text-[#8E7C74] leading-relaxed">
                Add custom initials, select colors, or specify custom sizing. We craft custom dreams, perfect for gifting your loved ones on special occasions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Reviews Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8E7C74]">Kind Words</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F] mt-2">
            Reviews from Our Tribe
          </h2>
          <div className="w-12 h-1 bg-[#F9C7CD] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div 
              key={idx}
              className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-8 rounded-3xl shadow-soft relative flex flex-col justify-between"
            >
              <Quote className="absolute top-4 right-6 text-[#9A4E5A]/10 w-12 h-12 pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex text-amber-400">
                  {[...Array(test.stars)].map((_, i) => (
                    <Star key={i} size={15} className="fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#5A4E48] leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F9C7CD]/10 flex items-center justify-between text-xs font-bold">
                <span className="text-[#3B2F2F] font-serif">{test.name}</span>
                <span className="text-[#8E7C74]">{test.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Instagram Gallery Grid */}
      <section className="py-12 bg-[#FAF6EE]/30 border-t border-[#F9C7CD]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-[10px] tracking-[0.2em] font-extrabold text-[#9A4E5A] uppercase flex items-center justify-center gap-1.5">
              <InstaIcon size={12} /> @moulshi.crafts
            </span>
            <h3 className="text-xl md:text-2xl font-serif font-black text-[#3B2F2F] mt-1">
              Insta Craft Diaries
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {instas.map((insta) => (
              <div 
                key={insta.id}
                className={`aspect-square rounded-2xl overflow-hidden relative group border border-[#F9C7CD]/25 ${insta.color} flex items-center justify-center text-[#8E7C74]/40 font-bold select-none cursor-pointer`}
              >
                <span>🌸 Feed Pic</span>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#9A4E5A]/85 flex items-center justify-center gap-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-1 font-semibold text-xs">
                    <Heart size={14} className="fill-white" />
                    {insta.likes}
                  </div>
                  <div className="flex items-center gap-1 font-semibold text-xs">
                    <MessageCircle size={14} className="fill-white" />
                    {insta.comments}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
