import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Heart, ShoppingCart, Sparkles, Paintbrush, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isFav = isInWishlist(product.id);
  const finalPrice = product.offerPrice || product.price;
  const originalPrice = product.offerPrice ? product.price : null;
  
  // Simulated rating based on SKU length to keep it static but varied
  const rating = 4 + (product.sku.length % 10) * 0.1;
  const reviewCount = 8 + (product.sku.length * 3) % 25;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative bg-[#FCFBF7] border border-[#F9C7CD]/20 rounded-3xl overflow-hidden shadow-soft flex flex-col h-full"
    >
      {/* Badges / Wishlist Heart floating controls */}
      <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5 items-start">
        {product.handmade && (
          <span className="flex items-center gap-1 px-2.5 py-1 bg-[#E2ECE9] text-[#4A6B5D] text-[10px] font-bold rounded-full border border-[#4A6B5D]/10 shadow-sm">
            <Sparkles size={9} className="animate-pulse" /> Handmade
          </span>
        )}
        {product.customizable && (
          <span className="flex items-center gap-1 px-2.5 py-1 bg-[#FFF0F2] text-[#9A4E5A] text-[10px] font-bold rounded-full border border-[#9A4E5A]/10 shadow-sm">
            <Paintbrush size={9} /> Customizable
          </span>
        )}
      </div>

      <button
        onClick={() => toggleWishlist(product)}
        className="absolute top-3.5 right-3.5 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-[#5A4E48] hover:text-[#9A4E5A] hover:bg-white shadow-sm border border-[#F9C7CD]/20 transition-all active:scale-90"
        title={isFav ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <Heart size={16} className={isFav ? 'fill-[#9A4E5A] text-[#9A4E5A]' : ''} />
      </button>

      {/* Image container */}
      <Link to={`/product/${product.id}`} className="block overflow-hidden bg-[#FAF6EE] relative aspect-square">
        <img
          src={`/${product.imagePath}`}
          alt={product.productName}
          onError={(e) => {
            // Display a beautiful gradient placeholder with text if image file is not yet uploaded
            const target = e.target as HTMLImageElement;
            target.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" style="background:%23FAF6EE;"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%238E7C74">${product.productName}</text></svg>`;
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
            <span className="bg-white text-[#9A4E5A] px-4 py-1.5 text-xs font-bold rounded-full uppercase tracking-wider">Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Details info */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <span className="text-[10px] tracking-wider uppercase font-semibold text-[#8E7C74] block mb-1">
            {product.category}
          </span>
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-serif text-base text-[#3B2F2F] font-bold tracking-tight hover:text-[#9A4E5A] transition-colors leading-tight mb-1.5 truncate">
              {product.productName}
            </h3>
          </Link>
          
          {/* Ratings UI */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={12} 
                  className={i < Math.floor(rating) ? 'fill-current' : 'text-gray-200'} 
                />
              ))}
            </div>
            <span className="text-[10px] font-medium text-[#8E7C74] mt-0.5">
              ({reviewCount})
            </span>
          </div>
        </div>

        <div>
          {/* Price & Add to Cart */}
          <div className="flex items-center justify-between mt-2 pt-3 border-t border-[#F9C7CD]/10">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-[#9A4E5A]">
                ₹{finalPrice}
              </span>
              {originalPrice && (
                <span className="text-xs text-[#8E7C74] line-through">
                  ₹{originalPrice}
                </span>
              )}
            </div>

            {product.stock > 0 ? (
              <button
                onClick={() => addToCart(product, 1)}
                className="p-2 bg-[#9A4E5A] text-white rounded-full hover:bg-[#9A4E5A]/90 transition-colors shadow-sm cursor-pointer active:scale-95 flex items-center justify-center"
                title="Add to Cart"
              >
                <ShoppingCart size={14} />
              </button>
            ) : (
              <span className="text-[10px] font-bold text-[#8E7C74] uppercase">Sold Out</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
