import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { 
  ShoppingBag, 
  Trash2, 
  Sparkles, 
  ArrowRight, 
  ChevronRight, 
  Percent, 
  Truck,
  RotateCcw
} from 'lucide-react';
import { motion } from 'framer-motion';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    cartSubtotal,
    deliveryCharge,
    freeShippingThreshold,
    freeShippingRemaining,
    appliedCoupon,
    discountAmount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponSuccess(null);

    if (!couponCode.trim()) return;

    const res = applyCoupon(couponCode);
    if (res.success) {
      setCouponSuccess(res.message);
      setCouponCode('');
    } else {
      setCouponError(res.message);
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponSuccess(null);
    setCouponError(null);
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-[#FFF0F2] rounded-full flex items-center justify-center mx-auto text-[#9A4E5A] border border-[#F9C7CD]/20 shadow-sm">
          <ShoppingBag size={32} />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif font-black text-2xl text-[#3B2F2F]">Your shopping cart is empty</h2>
          <p className="text-xs text-[#8E7C74] max-w-xs mx-auto leading-relaxed">
            Fill it with hand-knitted flower clips, crochet bouquets, mirror art, and warm glowing lamps.
          </p>
        </div>
        <Link 
          to="/shop" 
          className="inline-flex items-center gap-1.5 px-8 py-3.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold rounded-full text-sm shadow-md transition-all active:scale-95"
        >
          Browse Shop Catalog <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  // Free shipping percentage calc
  const progressPercent = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Breadcrumb / Title */}
      <div className="flex items-center gap-1 text-xs text-[#8E7C74] mb-8 font-semibold select-none">
        <Link to="/" className="hover:text-[#9A4E5A]">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-[#9A4E5A]">Shop</Link>
        <ChevronRight size={12} />
        <span className="text-[#3B2F2F]">Shopping Cart</span>
      </div>

      <h2 className="text-2xl md:text-3xl font-serif text-[#3B2F2F] font-bold tracking-tight mb-8">
        Your Craft Bag ({cartItems.length} items)
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* ================= LEFT LIST OF ITEMS ================= */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Shipping Meter Banner */}
          <div className="bg-[#FAF6EE] p-5 rounded-3xl border border-[#F9C7CD]/20 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5 text-[#5A4E48]">
                <Truck size={16} className="text-[#9A4E5A]" />
                {freeShippingRemaining > 0 ? 'Progress to Free Shipping' : '🎉 You qualified for Free Shipping!'}
              </span>
              <span className="text-[#9A4E5A]">₹{cartSubtotal} / ₹{freeShippingThreshold}</span>
            </div>
            
            <div className="w-full bg-[#FFF0F2] h-2.5 rounded-full overflow-hidden border border-[#F9C7CD]/10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.5 }}
                className="bg-[#4A6B5D] h-full rounded-full"
              />
            </div>

            {freeShippingRemaining > 0 && (
              <p className="text-[10px] text-[#8E7C74] font-medium">
                Add <span className="font-bold text-[#9A4E5A]">₹{freeShippingRemaining}</span> more of handmade items to escape the ₹99 delivery charge!
              </p>
            )}
          </div>

          {/* Cart table/cards */}
          <div className="space-y-4">
            {cartItems.map((item) => {
              const itemPrice = item.offerPrice || item.price;
              return (
                <div 
                  key={item.id}
                  className="bg-white border border-[#F9C7CD]/15 p-4 rounded-3xl shadow-soft flex gap-4 items-center relative"
                >
                  {/* Photo */}
                  <Link to={`/product/${item.id}`} className="w-20 h-20 rounded-2xl bg-[#FAF6EE] overflow-hidden flex-shrink-0 border border-[#F9C7CD]/10">
                    <img 
                      src={`/${item.imagePath}`} 
                      alt={item.productName}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 100 100" style="background:%23FAF6EE;"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%238E7C74">${item.productName}</text></svg>`;
                      }}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  {/* Info details */}
                  <div className="flex-grow min-w-0 pr-6">
                    <span className="text-[9px] tracking-wider uppercase font-semibold text-[#8E7C74]">
                      {item.category}
                    </span>
                    <Link to={`/product/${item.id}`}>
                      <h4 className="font-serif font-bold text-sm text-[#3B2F2F] hover:text-[#9A4E5A] truncate mt-0.5">
                        {item.productName}
                      </h4>
                    </Link>
                    
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span className="text-sm font-bold text-[#9A4E5A]">₹{itemPrice}</span>
                      {item.offerPrice && (
                        <span className="text-[10px] text-[#8E7C74] line-through">₹{item.price}</span>
                      )}
                    </div>
                  </div>

                  {/* Quantity and Subtotal */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 flex-shrink-0">
                    <div className="flex items-center border border-[#F9C7CD]/35 rounded-full bg-[#FCFBF7] px-1.5 py-0.5">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-[#5A4E48] hover:bg-[#FFF0F2]"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-[#3B2F2F]">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-[#5A4E48] hover:bg-[#FFF0F2]"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right hidden sm:block min-w-[70px]">
                      <p className="text-xs text-[#8E7C74] font-semibold">Total</p>
                      <p className="text-sm font-bold text-[#3B2F2F]">₹{itemPrice * item.quantity}</p>
                    </div>
                  </div>

                  {/* Delete Trash Button */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="absolute top-4 right-4 p-1.5 text-[#8E7C74] hover:text-[#9A4E5A] hover:bg-[#FFF0F2] rounded-full transition-colors active:scale-90"
                    title="Remove item"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>

        </div>

        {/* ================= RIGHT SUMMARY LAYOUT ================= */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Coupon discount codes */}
          <div className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-5 rounded-3xl shadow-soft space-y-4">
            <h3 className="font-serif font-black text-base text-[#3B2F2F] flex items-center gap-1.5">
              <Percent size={16} className="text-[#9A4E5A]" /> Promo Coupon
            </h3>

            {appliedCoupon ? (
              <div className="bg-white p-3 rounded-2xl border border-[#4A6B5D]/25 flex items-center justify-between shadow-sm">
                <div>
                  <p className="text-[10px] text-[#4A6B5D] font-bold uppercase tracking-wider">Coupon Applied</p>
                  <p className="text-sm font-black font-serif text-[#3B2F2F]">{appliedCoupon.code}</p>
                  <p className="text-[9px] text-[#8E7C74] font-medium">{appliedCoupon.description}</p>
                </div>
                <button 
                  onClick={handleRemoveCoupon}
                  className="p-1 text-[#9A4E5A] hover:bg-[#FFF0F2] rounded-full"
                  title="Remove coupon"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Coupon (e.g. MOULSHI10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-grow px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-[#9A4E5A]"
                />
                <button 
                  type="submit"
                  className="px-4 py-2 bg-[#9A4E5A] hover:bg-[#9A4E5A]/90 text-white font-bold text-xs rounded-full shadow-sm cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}

            {couponError && (
              <p className="text-[10px] text-[#9A4E5A] font-bold">{couponError}</p>
            )}
            {couponSuccess && (
              <p className="text-[10px] text-[#4A6B5D] font-bold">{couponSuccess}</p>
            )}
            
            <p className="text-[9px] text-[#8E7C74] font-medium leading-relaxed">
              💡 Hint: Try copy-pasting codes from home offers (e.g. **WELCOME50** or **MOULSHI10**).
            </p>
          </div>

          {/* Pricing breakdown summary */}
          <div className="bg-white border border-[#F9C7CD]/20 p-6 rounded-[2rem] shadow-premium space-y-4">
            <h3 className="font-serif font-black text-lg text-[#3B2F2F] pb-3 border-b border-[#F9C7CD]/10">
              Order Summary
            </h3>

            <div className="space-y-2.5 text-xs font-semibold text-[#5A4E48]">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="text-[#3B2F2F]">₹{cartSubtotal}</span>
              </div>
              
              {appliedCoupon && (
                <div className="flex justify-between text-[#9A4E5A]">
                  <span>Discount ({appliedCoupon.code}):</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping Fees:</span>
                <span className="text-[#3B2F2F]">
                  {deliveryCharge === 0 ? (
                    <span className="text-[#4A6B5D] font-bold underline">FREE</span>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </span>
              </div>
            </div>

            <div className="border-t border-[#F9C7CD]/10 pt-4 flex justify-between items-baseline">
              <span className="font-serif font-bold text-base text-[#3B2F2F]">Grand Total:</span>
              <span className="text-2xl font-black text-[#9A4E5A]">₹{cartTotal}</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold rounded-full text-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight size={15} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
