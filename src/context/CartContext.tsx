import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Coupon } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  deliveryCharge: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  appliedCoupon: Coupon | null;
  discountAmount: number;
  cartTotal: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const FREE_SHIPPING_MIN = 499;
const STANDARD_SHIPPING_FEE = 99;

// Fallback default coupons if not customized in Admin Panel
const getLiveCoupons = (): Coupon[] => {
  const local = localStorage.getItem('moulshi_coupons_override');
  if (local) return JSON.parse(local);
  
  const defaults: Coupon[] = [
    { code: 'WELCOME50', discountType: 'fixed', value: 50, minSubtotal: 299, description: '₹50 off on orders above ₹299' },
    { code: 'MOULSHI10', discountType: 'percentage', value: 10, minSubtotal: 499, description: '10% off on orders above ₹499' }
  ];
  localStorage.setItem('moulshi_coupons_override', JSON.stringify(defaults));
  return defaults;
};


export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const local = localStorage.getItem('moulshi_cart');
    return local ? JSON.parse(local) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() => {
    const local = localStorage.getItem('moulshi_coupon');
    return local ? JSON.parse(local) : null;
  });

  useEffect(() => {
    localStorage.setItem('moulshi_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('moulshi_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('moulshi_coupon');
    }
  }, [appliedCoupon]);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.offerPrice || item.price) * item.quantity, 0);

  // Auto remove coupon if subtotal falls below minimum
  useEffect(() => {
    if (appliedCoupon && cartSubtotal < appliedCoupon.minSubtotal) {
      setAppliedCoupon(null);
    }
  }, [cartSubtotal, appliedCoupon]);

  const deliveryCharge = cartSubtotal >= FREE_SHIPPING_MIN || cartSubtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_MIN - cartSubtotal);

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'fixed') {
      discountAmount = appliedCoupon.value;
    } else if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((cartSubtotal * appliedCoupon.value) / 100);
    }
  }

  const cartTotal = Math.max(0, cartSubtotal - discountAmount + deliveryCharge);

  const addToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const liveCoupons = getLiveCoupons();
    const coupon = liveCoupons.find((c) => c.code === cleanCode);
    if (!coupon) {
      return { success: false, message: 'Invalid coupon code.' };
    }
    if (cartSubtotal < coupon.minSubtotal) {
      return {
        success: false,
        message: `Min. purchase of ₹${coupon.minSubtotal} required for this coupon.`
      };
    }
    setAppliedCoupon(coupon);
    return { success: true, message: `Coupon ${coupon.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        deliveryCharge,
        freeShippingThreshold: FREE_SHIPPING_MIN,
        freeShippingRemaining,
        appliedCoupon,
        discountAmount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
