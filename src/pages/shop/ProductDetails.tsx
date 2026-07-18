import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { ProductCard } from '../../components/shop/ProductCard';
import { 
  Heart, 
  ShoppingCart, 
  Sparkles, 
  Paintbrush, 
  Share2, 
  Check, 
  Truck, 
  ShieldAlert, 
  ArrowLeft,
  Star,
  MessageSquare,
  Clock,
  BookOpen
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'care'>('desc');
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  
  // Custom reviews stored in localStorage
  const [localReviews, setLocalReviews] = useState<{ [key: string]: any[] }>(() => {
    const saved = localStorage.getItem('moulshi_reviews_override');
    return saved ? JSON.parse(saved) : {};
  });
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Retrieve current product
  const product = useMemo(() => products.find((p) => p.id === id), [products, id]);

  // Handle Recently Viewed logic
  useEffect(() => {
    if (!product) return;
    const key = 'moulshi_recently_viewed';
    const local = localStorage.getItem(key);
    let ids: string[] = local ? JSON.parse(local) : [];
    
    // Filter out current, put current at front, slice to 4
    ids = ids.filter((currId) => currId !== product.id);
    ids.unshift(product.id);
    localStorage.setItem(key, JSON.stringify(ids.slice(0, 4)));

    // Reset page variables
    setQuantity(1);
    setActiveTab('desc');
  }, [product]);

  // Retrieve recently viewed products list
  const recentlyViewed = useMemo(() => {
    if (!product) return [];
    const local = localStorage.getItem('moulshi_recently_viewed');
    if (!local) return [];
    const ids: string[] = JSON.parse(local);
    // Return objects matching IDs (excluding active product)
    return products.filter((p) => ids.includes(p.id) && p.id !== product.id);
  }, [products, product]);

  // Retrieve related products (same category, excluding current)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FCFBF7] flex flex-col items-center justify-center gap-4">
        <ShieldAlert size={48} className="text-[#9A4E5A]" />
        <h3 className="font-serif font-black text-xl text-[#3B2F2F]">Product Not Found</h3>
        <p className="text-xs text-[#8E7C74]">The handmade item you are looking for does not exist or has been removed.</p>
        <Link to="/shop" className="px-6 py-2.5 bg-[#9A4E5A] text-white text-xs font-bold rounded-full">Back to Shop</Link>
      </div>
    );
  }

  const finalPrice = product.offerPrice || product.price;
  const hasOffer = !!product.offerPrice;
  const isFav = isInWishlist(product.id);

  // Math for reviews and ratings
  const productReviews = localReviews[product.id] || [
    { name: 'Kirti G.', rating: 5, text: 'So happy with the quality! Beautifully knit and neat details.', date: '12-Jul-2026' },
    { name: 'Megha S.', rating: 5, text: 'Exactly as shown in description. Fits my setup perfectly.', date: '05-Jul-2026' }
  ];

  const avgRating = useMemo(() => {
    const total = productReviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / productReviews.length).toFixed(1);
  }, [productReviews]);

  // Add a review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewText.trim()) return;

    const newReview = {
      name: reviewerName.trim(),
      rating: reviewRating,
      text: reviewText.trim(),
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    };

    const updated = {
      ...localReviews,
      [product.id]: [newReview, ...productReviews]
    };

    setLocalReviews(updated);
    localStorage.setItem('moulshi_reviews_override', JSON.stringify(updated));

    setReviewerName('');
    setReviewText('');
    setReviewRating(5);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  // Image Zoom Hover Effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(1.8)'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({});
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Back Button */}
      <div className="mb-6">
        <Link 
          to="/shop" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5A4E48] hover:text-[#9A4E5A] transition-colors"
        >
          <ArrowLeft size={14} /> Back to Shop catalog
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-16">
        
        {/* ================= LEFT GALLERY COLUMN ================= */}
        <div className="lg:col-span-6 space-y-4">
          <div 
            className="aspect-square bg-[#FAF6EE] rounded-[2rem] border border-[#F9C7CD]/20 overflow-hidden relative shadow-soft cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Badges */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
              {product.handmade && (
                <span className="flex items-center gap-1 px-3 py-1 bg-[#E2ECE9] text-[#4A6B5D] text-[10px] font-bold rounded-full border border-[#4A6B5D]/10 shadow-sm">
                  <Sparkles size={9} className="animate-pulse" /> Handmade with Love
                </span>
              )}
              {product.customizable && (
                <span className="flex items-center gap-1 px-3 py-1 bg-[#FFF0F2] text-[#9A4E5A] text-[10px] font-bold rounded-full border border-[#9A4E5A]/10 shadow-sm">
                  <Paintbrush size={9} /> Customizable
                </span>
              )}
            </div>

            <img
              src={`/${product.imagePath}`}
              alt={product.productName}
              style={zoomStyle}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100" style="background:%23FAF6EE;"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="8" fill="%238E7C74">${product.productName}</text></svg>`;
              }}
              className="w-full h-full object-cover transition-transform duration-100 ease-out"
            />
          </div>

          <p className="text-[10px] text-center text-[#8E7C74] font-semibold">
            💡 Hover over the image to zoom in details
          </p>
        </div>

        {/* ================= RIGHT DETAIL COLUMN ================= */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="text-xs tracking-wider uppercase font-bold text-[#8E7C74] block mb-1">
              {product.category}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#3B2F2F] font-bold tracking-tight">
              {product.productName}
            </h2>
            <div className="text-xs text-[#8E7C74] mt-1 font-medium">SKU: {product.sku}</div>
          </div>

          {/* Ratings badge */}
          <div className="flex items-center gap-2">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className={i < Math.floor(Number(avgRating)) ? 'fill-current' : 'text-gray-200'} />
              ))}
            </div>
            <span className="text-xs font-bold text-[#3B2F2F]">{avgRating} Stars</span>
            <span className="text-xs text-[#8E7C74]">({productReviews.length} verified reviews)</span>
          </div>

          {/* Pricing Box */}
          <div className="p-5 bg-[#FAF6EE] border border-[#F9C7CD]/20 rounded-3xl flex items-baseline gap-4 shadow-inner-soft">
            <span className="text-3xl font-black text-[#9A4E5A]">
              ₹{finalPrice}
            </span>
            {hasOffer && (
              <>
                <span className="text-sm text-[#8E7C74] line-through">
                  Original: ₹{product.price}
                </span>
                <span className="text-xs font-bold text-[#4A6B5D] bg-[#E2ECE9] px-2.5 py-1 rounded-full border border-[#4A6B5D]/10">
                  Save ₹{product.price - product.offerPrice!}
                </span>
              </>
            )}
          </div>

          {/* Inventory details */}
          <div className="text-xs space-y-2 font-medium">
            <div className="flex justify-between border-b border-[#F9C7CD]/10 pb-1.5">
              <span className="text-[#8E7C74]">Material:</span>
              <span className="text-[#3B2F2F] font-bold">{product.material || 'Premium Eco yarn'}</span>
            </div>
            <div className="flex justify-between border-b border-[#F9C7CD]/10 pb-1.5">
              <span className="text-[#8E7C74]">Colour Details:</span>
              <span className="text-[#3B2F2F] font-bold">{product.colour || 'Multicolour pastel'}</span>
            </div>
            <div className="flex justify-between border-b border-[#F9C7CD]/10 pb-1.5">
              <span className="text-[#8E7C74]">Size:</span>
              <span className="text-[#3B2F2F] font-bold">{product.size || 'Standard sizing'}</span>
            </div>
            <div className="flex justify-between pb-1.5">
              <span className="text-[#8E7C74]">Stock Status:</span>
              {product.stock > 0 ? (
                <span className="text-[#4A6B5D] font-bold">In Stock ({product.stock} items remaining)</span>
              ) : (
                <span className="text-[#9A4E5A] font-bold">Sold Out</span>
              )}
            </div>
          </div>

          {/* Actions - Quantity Selector & buttons */}
          <div className="space-y-4 pt-4">
            {product.stock > 0 ? (
              <div className="flex items-center gap-4 flex-wrap">
                {/* Quantity */}
                <div className="flex items-center border border-[#F9C7CD]/30 rounded-full bg-white px-2 py-1 shadow-sm">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-[#5A4E48] hover:bg-[#FFF0F2]"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-[#3B2F2F]">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-[#5A4E48] hover:bg-[#FFF0F2]"
                  >
                    +
                  </button>
                </div>

                <button 
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 min-w-[200px] py-3.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/90 text-white font-bold rounded-full text-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 select-none cursor-pointer"
                >
                  <ShoppingCart size={16} /> Add to Cart
                </button>
              </div>
            ) : (
              <div className="p-4 bg-[#FFF0F2] text-[#9A4E5A] text-xs font-semibold rounded-2xl text-center border border-[#9A4E5A]/20">
                ⚠️ Out of Stock! Drop a line on WhatsApp to preorder this item.
              </div>
            )}

            {product.stock > 0 && (
              <button 
                onClick={handleBuyNow}
                className="w-full py-3.5 bg-[#4A6B5D] hover:bg-[#4A6B5D]/90 text-white font-bold rounded-full text-sm shadow-md transition-all active:scale-98 select-none cursor-pointer"
              >
                Buy It Now
              </button>
            )}
          </div>

          {/* Social Share & Wishlist Toggle */}
          <div className="flex gap-4 pt-2 border-t border-[#F9C7CD]/10">
            <button
              onClick={() => toggleWishlist(product)}
              className="flex-1 py-2.5 px-4 bg-white hover:bg-[#FFF0F2] border border-[#F9C7CD]/20 rounded-full text-xs font-bold text-[#5A4E48] flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Heart size={14} className={isFav ? 'fill-[#9A4E5A] text-[#9A4E5A]' : ''} />
              {isFav ? 'Liked in Wishlist' : 'Add to Wishlist'}
            </button>
            
            <button
              onClick={handleShare}
              className="flex-1 py-2.5 px-4 bg-white hover:bg-[#FAF6EE] border border-[#F9C7CD]/20 rounded-full text-xs font-bold text-[#5A4E48] flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              {copiedLink ? <Check size={14} className="text-[#4A6B5D]" /> : <Share2 size={14} />}
              {copiedLink ? 'Link Copied!' : 'Share Product'}
            </button>
          </div>

          {/* Delivery Note */}
          <div className="p-4 bg-[#E2ECE9]/50 border border-[#4A6B5D]/10 rounded-2xl flex items-start gap-3">
            <Truck className="text-[#4A6B5D] mt-0.5" size={18} />
            <div>
              <p className="text-xs font-bold text-[#4A6B5D]">Delivery Timeline</p>
              <p className="text-[10px] text-[#5A4E48] mt-0.5 leading-relaxed">
                Est. dispatch: **{product.deliveryTime || '3-5 business days'}** via express courier. Custom details might take 2 extra days.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= DETAILED SPECS TABS ================= */}
      <section className="mb-16">
        <div className="flex border-b border-[#F9C7CD]/20 text-sm font-bold">
          <button
            onClick={() => setActiveTab('desc')}
            className={`py-3.5 px-6 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'desc' 
                ? 'border-[#9A4E5A] text-[#9A4E5A]' 
                : 'border-transparent text-[#8E7C74] hover:text-[#5A4E48]'
            }`}
          >
            <BookOpen size={15} /> Description
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`py-3.5 px-6 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'specs' 
                ? 'border-[#9A4E5A] text-[#9A4E5A]' 
                : 'border-transparent text-[#8E7C74] hover:text-[#5A4E48]'
            }`}
          >
            <Sparkles size={15} /> Specifications
          </button>
          <button
            onClick={() => setActiveTab('care')}
            className={`py-3.5 px-6 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'care' 
                ? 'border-[#9A4E5A] text-[#9A4E5A]' 
                : 'border-transparent text-[#8E7C74] hover:text-[#5A4E48]'
            }`}
          >
            <Clock size={15} /> Care Instructions
          </button>
        </div>

        <div className="py-6 text-sm text-[#5A4E48] leading-relaxed max-w-3xl">
          {activeTab === 'desc' && <p>{product.description}</p>}
          {activeTab === 'specs' && (
            <ul className="space-y-2">
              <li>• **SKU Code**: {product.sku}</li>
              <li>• **Product Category**: {product.category}</li>
              <li>• **Core Material**: {product.material || 'Organic cotton yarn'}</li>
              <li>• **Sizing/Dimensions**: {product.size || 'Standard size'}</li>
              <li>• **Customization**: {product.customizable ? 'Yes (Can select custom initials or colors at checkout)' : 'No (Standard pattern)'}</li>
              <li>• **Handmade Badge**: {product.handmade ? '100% Handcrafted item' : 'Crafted assembly'}</li>
            </ul>
          )}
          {activeTab === 'care' && (
            <p>{product.careInstructions || 'Keep away from water. Spot clean dry using a soft microfibre fabric brush.'}</p>
          )}
        </div>
      </section>

      {/* ================= REVIEWS SECTION ================= */}
      <section className="border-t border-[#F9C7CD]/20 pt-12 mb-16">
        <h3 className="font-serif font-black text-2xl text-[#3B2F2F] mb-8 flex items-center gap-2">
          <MessageSquare size={20} className="text-[#9A4E5A]" /> Customer Reviews
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Add review form */}
          <form onSubmit={handleAddReview} className="lg:col-span-5 bg-[#FAF6EE] border border-[#F9C7CD]/20 p-6 rounded-3xl space-y-4 shadow-soft">
            <h4 className="font-serif font-bold text-base text-[#3B2F2F]">Share Your Thoughts</h4>
            
            {reviewSuccess && (
              <p className="text-xs text-[#4A6B5D] font-bold bg-[#E2ECE9] p-2.5 rounded-xl border border-[#4A6B5D]/20 animate-pulse">
                🎉 Thank you! Your review has been saved locally.
              </p>
            )}

            <div className="space-y-1">
              <label htmlFor="name" className="text-xs font-semibold text-[#8E7C74]">Your Name</label>
              <input 
                type="text" 
                id="name"
                required
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g. Priyansh S."
                className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/30 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="rating" className="text-xs font-semibold text-[#8E7C74]">Rating Stars</label>
              <select 
                id="rating"
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/30 rounded-xl text-xs font-bold"
              >
                <option value={5}>5 Stars (Excellent)</option>
                <option value={4}>4 Stars (Good)</option>
                <option value={3}>3 Stars (Average)</option>
                <option value={2}>2 Stars (Poor)</option>
                <option value={1}>1 Star (Awful)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="text" className="text-xs font-semibold text-[#8E7C74]">Review Comments</label>
              <textarea 
                id="text"
                required
                rows={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="How did you like the handiwork? What about details?"
                className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/30 rounded-xl text-xs"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold text-xs rounded-full shadow-sm"
            >
              Submit Review
            </button>
          </form>

          {/* List of reviews */}
          <div className="lg:col-span-7 space-y-4 max-h-[420px] overflow-y-auto pr-2">
            {productReviews.map((rev: any, index: number) => (
              <div key={index} className="p-5 bg-white border border-[#F9C7CD]/10 rounded-2xl shadow-soft space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#3B2F2F] font-serif">{rev.name}</span>
                  <span className="text-[#8E7C74]">{rev.date}</span>
                </div>
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={11} className="fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#5A4E48] leading-relaxed">
                  {rev.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= RELATED PRODUCTS ================= */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#F9C7CD]/20 pt-12 mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif font-black text-2xl text-[#3B2F2F] flex items-center gap-2">
              🌸 Related Crafts
            </h3>
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="text-xs font-bold text-[#9A4E5A] hover:underline">
              Browse Category
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

      {/* ================= RECENTLY VIEWED PRODUCTS ================= */}
      {recentlyViewed.length > 0 && (
        <section className="border-t border-[#F9C7CD]/20 pt-12">
          <h3 className="font-serif font-black text-2xl text-[#3B2F2F] mb-8 flex items-center gap-2">
            ✨ Recently Viewed Stems
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentlyViewed.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
