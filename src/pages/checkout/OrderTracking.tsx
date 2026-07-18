import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Sparkles, 
  MapPin, 
  Search, 
  Calendar, 
  CreditCard,
  CheckCircle,
  Clock,
  ArrowRight,
  Package,
  Boxes
} from 'lucide-react';
import { motion } from 'framer-motion';

export const OrderTracking: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { allOrders } = useAuth();
  
  const [searchOrderId, setSearchOrderId] = useState('');
  const [searchError, setSearchError] = useState(false);

  // Look up order in context
  const order = useMemo(() => {
    if (!orderId) return null;
    return allOrders.find((o) => o.id.toUpperCase() === orderId.toUpperCase());
  }, [allOrders, orderId]);

  // Load custom specifications from localStorage
  const customizationNotes = useMemo(() => {
    if (!orderId) return null;
    return localStorage.getItem(`moulshi_custom_notes_${orderId.toUpperCase()}`);
  }, [orderId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(false);
    if (!searchOrderId.trim()) return;

    const found = allOrders.some((o) => o.id.toUpperCase() === searchOrderId.trim().toUpperCase());
    if (found) {
      navigate(`/order-tracking/${searchOrderId.trim().toUpperCase()}`);
      setSearchOrderId('');
    } else {
      setSearchError(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* ================= CASE 1: ORDER LOGGED ================= */}
      {order ? (
        <div className="space-y-8">
          
          {/* Header confirmation card */}
          <div className="bg-[#E2ECE9] border border-[#4A6B5D]/20 p-6 md:p-8 rounded-[2rem] text-center space-y-3 shadow-soft">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto text-[#4A6B5D] shadow-sm">
              <CheckCircle size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif font-black text-xl text-[#3B2F2F]">Order Handcrafted Successfully!</h3>
              <p className="text-xs text-[#5A4E48] font-semibold">
                Your order ID is <span className="text-[#9A4E5A] font-extrabold">{order.id}</span>
              </p>
              <p className="text-[10px] text-[#8E7C74]">
                A tracking ledger has been logged in browser LocalStorage.
              </p>
            </div>
          </div>

          {/* Interactive Demo Tip */}
          <div className="p-4 bg-[#FFF0F2] text-[#9A4E5A] text-xs font-semibold rounded-2xl border border-[#9A4E5A]/25 flex flex-wrap items-center justify-between gap-3 shadow-sm select-none">
            <span className="flex items-center gap-1.5">
              <Sparkles size={14} className="animate-spin-slow" />
              <span>**Demo Tip**: Sign in as Admin (`admin@moulshi.com` / password `admin`) to update this order's status!</span>
            </span>
            <Link to="/login" className="underline hover:text-[#3B2F2F]">Sign in Admin &rarr;</Link>
          </div>

          {/* Grid Layout: Tracking Timeline (Left) & Order Details (Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* 1. Vertical Timeline (7 cols) */}
            <div className="md:col-span-7 bg-[#FAF6EE] border border-[#F9C7CD]/20 p-6 md:p-8 rounded-[2rem] shadow-soft">
              <h4 className="font-serif font-bold text-base text-[#3B2F2F] mb-6 flex items-center gap-1.5">
                <Boxes size={18} className="text-[#9A4E5A]" /> Tracking Timeline
              </h4>

              <div className="relative pl-6 space-y-8 border-l border-[#F9C7CD]/30 ml-3">
                {order.trackingTimeline.map((step, idx) => {
                  const isCompleted = step.completed;
                  return (
                    <div key={idx} className="relative">
                      {/* Timeline dot */}
                      <span className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-[#4A6B5D] border-[#4A6B5D]' 
                          : 'bg-white border-[#F9C7CD]/50'
                      }`}>
                        {isCompleted && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>

                      <div className="space-y-0.5">
                        <div className="flex justify-between items-baseline gap-2">
                          <p className={`text-xs font-bold ${isCompleted ? 'text-[#3B2F2F]' : 'text-[#8E7C74]'}`}>
                            {step.status}
                          </p>
                          <span className="text-[9px] text-[#8E7C74] font-medium whitespace-nowrap">
                            {step.timestamp}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#8E7C74] leading-relaxed font-medium">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Order Summary Details (5 cols) */}
            <div className="md:col-span-5 space-y-6">
              
              {/* Order Info */}
              <div className="bg-white border border-[#F9C7CD]/15 p-5 rounded-[2rem] shadow-soft space-y-4 text-xs font-semibold text-[#5A4E48]">
                <h4 className="font-serif font-bold text-sm text-[#3B2F2F] pb-2 border-b border-[#F9C7CD]/10 flex items-center gap-1.5">
                  <Package size={15} /> Order Information
                </h4>
                
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-[#9A4E5A]" />
                  <div>
                    <p className="text-[#8E7C74] text-[10px]">Date Placed</p>
                    <p className="text-[#3B2F2F] font-bold">{order.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <CreditCard size={14} className="text-[#9A4E5A]" />
                  <div>
                    <p className="text-[#8E7C74] text-[10px]">Payment Mode</p>
                    <p className="text-[#3B2F2F] font-bold">{order.paymentMethod}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin size={14} className="text-[#9A4E5A] mt-0.5" />
                  <div>
                    <p className="text-[#8E7C74] text-[10px]">Shipping Destination</p>
                    <p className="text-[#3B2F2F] font-bold leading-normal">
                      {order.shippingAddress.fullName}<br />
                      {order.shippingAddress.addressLine1}, {order.shippingAddress.city} - {order.shippingAddress.pincode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Customizations note if exists */}
              {customizationNotes && (
                <div className="bg-[#FFF0F2]/50 border border-[#F9C7CD]/20 p-5 rounded-2xl shadow-soft text-xs text-[#9A4E5A] leading-relaxed">
                  <p className="font-bold flex items-center gap-1">🌸 Customized Specifications:</p>
                  <p className="mt-1 font-medium bg-white/70 p-2.5 rounded-xl border border-[#F9C7CD]/10">"{customizationNotes}"</p>
                </div>
              )}

              {/* Items checklist */}
              <div className="bg-white border border-[#F9C7CD]/15 p-5 rounded-[2rem] shadow-soft space-y-3">
                <h4 className="font-serif font-bold text-xs text-[#3B2F2F] pb-2 border-b border-[#F9C7CD]/10">
                  Products Purchased
                </h4>
                
                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-[#8E7C74] truncate pr-4">{item.productName} &times; {item.quantity}</span>
                      <span className="text-[#3B2F2F] font-bold">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#F9C7CD]/10 pt-3 flex justify-between items-baseline text-xs font-bold">
                  <span className="text-[#3B2F2F]">Grand Total Paid:</span>
                  <span className="text-base text-[#9A4E5A] font-black">₹{order.total}</span>
                </div>
              </div>

            </div>

          </div>

          <div className="text-center pt-4">
            <Link 
              to="/shop" 
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A4E5A] hover:underline"
            >
              Continue Shopping <ArrowRight size={13} />
            </Link>
          </div>

        </div>
      ) : (
        /* ================= CASE 2: LOOKUP SEARCH FORM ================= */
        <div className="max-w-md mx-auto bg-[#FAF6EE] border border-[#F9C7CD]/20 p-8 rounded-[2.5rem] shadow-soft text-center space-y-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto text-[#9A4E5A] border border-[#F9C7CD]/20 shadow-sm">
            <Search size={24} />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif font-black text-xl text-[#3B2F2F]">Track Your Craft Order</h3>
            <p className="text-xs text-[#8E7C74] leading-relaxed">
              Enter your six-digit order number (e.g. MC-ORD-123456) to look up its current handcrafting status.
            </p>
          </div>

          {searchError && (
            <p className="text-xs text-[#9A4E5A] font-bold bg-white p-2.5 rounded-xl border border-[#9A4E5A]/10 animate-pulse">
              ⚠️ Order ID not found. Verify the ID and try again.
            </p>
          )}

          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <input 
              type="text" 
              placeholder="e.g. MC-ORD-123456"
              value={searchOrderId}
              onChange={(e) => setSearchOrderId(e.target.value)}
              required
              className="flex-grow px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-[#9A4E5A]"
            />
            <button 
              type="submit"
              className="px-5 py-2.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/90 text-white font-bold text-xs rounded-full shadow-sm"
            >
              Track
            </button>
          </form>

          <p className="text-[10px] text-[#8E7C74] font-medium italic leading-relaxed pt-2">
            * Checkouts placed on this browser are logged inside LocalStorage and can be tracked instantly.
          </p>
        </div>
      )}

    </div>
  );
};
