import React, { useState, useEffect } from 'react';
import { Coupon } from '../../types';
import { Ticket, Plus, Trash2, X, Check, Save } from 'lucide-react';

export const AdminCoupons: React.FC = () => {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [value, setValue] = useState(10);
  const [minSubtotal, setMinSubtotal] = useState(299);
  const [description, setDescription] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  // Load coupons from localStorage
  useEffect(() => {
    const local = localStorage.getItem('moulshi_coupons_override');
    if (local) {
      setCoupons(JSON.parse(local));
    } else {
      const defaults: Coupon[] = [
        { code: 'WELCOME50', discountType: 'fixed', value: 50, minSubtotal: 299, description: '₹50 off on orders above ₹299' },
        { code: 'MOULSHI10', discountType: 'percentage', value: 10, minSubtotal: 499, description: '10% off on orders above ₹499' }
      ];
      localStorage.setItem('moulshi_coupons_override', JSON.stringify(defaults));
      setCoupons(defaults);
    }
  }, []);

  const saveCouponsToStorage = (newCoupons: Coupon[]) => {
    setCoupons(newCoupons);
    localStorage.setItem('moulshi_coupons_override', JSON.stringify(newCoupons));
  };

  const handleAddCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!code.trim() || !description.trim()) {
      alert('Please fill out Code and Description.');
      return;
    }

    const cleanCode = code.trim().toUpperCase();

    if (coupons.some((c) => c.code === cleanCode)) {
      alert('A coupon code with this exact name already exists.');
      return;
    }

    const newCoupon: Coupon = {
      code: cleanCode,
      discountType,
      value: Number(value),
      minSubtotal: Number(minSubtotal),
      description: description.trim()
    };

    const updated = [newCoupon, ...coupons];
    saveCouponsToStorage(updated);
    
    setCode('');
    setDescription('');
    setValue(10);
    setMinSubtotal(299);
    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      setShowAddForm(false);
    }, 1500);
  };

  const handleDeleteCoupon = (targetCode: string) => {
    if (window.confirm(`Are you sure you want to delete coupon ${targetCode}?`)) {
      const updated = coupons.filter((c) => c.code !== targetCode);
      saveCouponsToStorage(updated);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="pb-4 border-b border-[#F9C7CD]/20 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-serif text-[#3B2F2F]">Checkout Coupons</h2>
          <span className="text-[10px] text-[#8E7C74] font-semibold uppercase tracking-wider">Manage customer checkout discount codes</span>
        </div>
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-1 px-4 py-2.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold text-xs rounded-full shadow-sm cursor-pointer select-none active:scale-95 transition-transform"
          >
            <Plus size={14} /> Create Coupon
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= LEFT LIST OF COUPONS ================= */}
        <div className="lg:col-span-7 bg-white border border-[#F9C7CD]/20 rounded-[2.5rem] shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead>
                <tr className="text-[#8E7C74] uppercase text-[9px] border-b border-[#F9C7CD]/10 bg-[#FAF6EE]/50">
                  <th className="px-6 py-3.5">Promo Code</th>
                  <th className="px-6 py-3.5">Discount Type</th>
                  <th className="px-6 py-3.5">Value</th>
                  <th className="px-6 py-3.5">Min Subtotal</th>
                  <th className="px-6 py-3.5">Details</th>
                  <th className="px-6 py-3.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F9C7CD]/10 text-[#5A4E48]">
                {coupons.map((c) => (
                  <tr key={c.code} className="hover:bg-[#FAF6EE]/30">
                    <td className="px-6 py-4 font-black font-serif text-sm text-[#3B2F2F]">{c.code}</td>
                    <td className="px-6 py-4 font-semibold capitalize">{c.discountType}</td>
                    <td className="px-6 py-4 font-bold text-[#9A4E5A]">
                      {c.discountType === 'percentage' ? `${c.value}%` : `₹${c.value}`}
                    </td>
                    <td className="px-6 py-4 font-semibold">₹{c.minSubtotal}</td>
                    <td className="px-6 py-4 max-w-[150px] truncate" title={c.description}>{c.description}</td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => handleDeleteCoupon(c.code)}
                        className="p-1.5 hover:bg-[#FFF0F2] text-[#8E7C74] hover:text-[#9A4E5A] rounded-full transition-colors"
                        title="Delete coupon"
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= RIGHT FORM WINDOW ================= */}
        <div className="lg:col-span-5">
          {showAddForm ? (
            <form onSubmit={handleAddCouponSubmit} className="bg-[#FAF6EE] border border-[#F9C7CD]/25 p-6 rounded-[2.5rem] space-y-4 shadow-soft">
              <div className="flex justify-between items-center pb-2 border-b border-[#F9C7CD]/10">
                <h3 className="font-serif font-bold text-sm text-[#3B2F2F] flex items-center gap-1">
                  <Ticket size={15} /> Add New Coupon
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="p-1 rounded-full hover:bg-white text-[#5A4E48]"
                >
                  <X size={16} />
                </button>
              </div>

              {successMsg && (
                <p className="p-2.5 bg-[#E2ECE9] border border-[#4A6B5D]/20 text-[#4A6B5D] text-[10px] font-bold rounded-xl flex items-center gap-1 animate-pulse">
                  <Check size={12} /> Coupon added and live!
                </p>
              )}

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Coupon Code *</label>
                <input type="text" required value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. FESTIVAL20" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Discount Type</label>
                  <select value={discountType} onChange={(e) => setDiscountType(e.target.value as any)} className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs font-bold">
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Flat (₹)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Discount Value *</label>
                  <input type="number" required min="1" value={value} onChange={(e) => setValue(Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Min purchase Subtotal (₹) *</label>
                <input type="number" required min="0" value={minSubtotal} onChange={(e) => setMinSubtotal(Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Description / Headline *</label>
                <input type="text" required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. 20% off on purchase of ₹999+" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold text-xs rounded-full shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save size={13} /> Add Coupon
              </button>
            </form>
          ) : (
            <div className="py-12 bg-white border border-dashed border-[#F9C7CD]/35 rounded-[2rem] text-center text-xs text-[#8E7C74] flex flex-col items-center justify-center gap-1.5">
              <Ticket size={20} className="text-[#8E7C74]/50" />
              <span>Select "Create Coupon" above to add new checkout code.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
