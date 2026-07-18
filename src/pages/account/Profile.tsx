import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { 
  User, 
  MapPin, 
  Package, 
  Heart, 
  Settings as SettingsIcon, 
  Sparkles,
  Phone,
  Mail,
  Trash2,
  CheckCircle,
  Eye,
  Plus,
  Lock,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, updateProfile, addAddress, removeAddress, setDefaultAddress } = useAuth();
  const { wishlistItems, removeFromWishlist } = useWishlist();

  // Tab State
  const [activeTab, setActiveTab] = useState<'info' | 'addr' | 'orders' | 'wish' | 'settings'>('info');

  // Form States
  const [profName, setProfName] = useState('');
  const [profPhone, setProfPhone] = useState('');
  const [profSuccess, setProfSuccess] = useState(false);

  // Address Modal/Form State
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newFullName, setNewFullName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAddr1, setNewAddr1] = useState('');
  const [newAddr2, setNewAddr2] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPincode, setNewPincode] = useState('');
  const [newIsDefault, setNewIsDefault] = useState(false);

  // Change Password Mock State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passSuccess, setPassSuccess] = useState(false);

  // Auth Protection
  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    // Pre-fill profile
    setProfName(currentUser.name);
    setProfPhone(currentUser.phone || '');
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setProfSuccess(false);
    const res = updateProfile(profName, profPhone);
    if (res.success) {
      setProfSuccess(true);
      setTimeout(() => setProfSuccess(false), 3000);
    }
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName.trim() || !newPhone.trim() || !newAddr1.trim() || !newCity.trim() || !newState.trim() || !newPincode.trim()) {
      alert('Please fill in all mandatory fields.');
      return;
    }

    addAddress({
      fullName: newFullName.trim(),
      phone: newPhone.trim(),
      addressLine1: newAddr1.trim(),
      addressLine2: newAddr2.trim(),
      city: newCity.trim(),
      state: newState.trim(),
      pincode: newPincode.trim(),
      isDefault: newIsDefault
    });

    // Reset Address Form
    setNewFullName('');
    setNewPhone('');
    setNewAddr1('');
    setNewAddr2('');
    setNewCity('');
    setNewState('');
    setNewPincode('');
    setNewIsDefault(false);
    setShowAddressForm(false);
  };

  const handlePassUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (oldPassword && newPassword) {
      setPassSuccess(true);
      setOldPassword('');
      setNewPassword('');
      setTimeout(() => setPassSuccess(false), 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      <div className="text-center md:text-left mb-8 md:mb-12">
        <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#3B2F2F]">My Account Hub</h2>
        <span className="text-[10px] text-[#8E7C74] font-semibold tracking-wider">Manage your handmade purchases & settings</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= LEFT ACC SIDEBAR ================= */}
        <aside className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-3 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#F9C7CD]/20 pr-0 lg:pr-6">
          <button
            onClick={() => setActiveTab('info')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'info' ? 'bg-[#9A4E5A] text-white shadow-sm' : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <User size={15} /> Account Details
          </button>
          
          <button
            onClick={() => setActiveTab('addr')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'addr' ? 'bg-[#9A4E5A] text-white shadow-sm' : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <MapPin size={15} /> Saved Addresses
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'orders' ? 'bg-[#9A4E5A] text-white shadow-sm' : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <Package size={15} /> Order History
            {currentUser.orders.length > 0 && (
              <span className="ml-1 bg-[#4A6B5D] text-white text-[9px] px-1.5 py-0.5 rounded-full">
                {currentUser.orders.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('wish')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'wish' ? 'bg-[#9A4E5A] text-white shadow-sm' : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <Heart size={15} /> Liked Wishlist
            {wishlistItems.length > 0 && (
              <span className="ml-1 bg-[#9A4E5A]/20 text-[#9A4E5A] text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                {wishlistItems.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'settings' ? 'bg-[#9A4E5A] text-white shadow-sm' : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <SettingsIcon size={15} /> Settings
          </button>
        </aside>

        {/* ================= RIGHT WORKSPACE ================= */}
        <main className="lg:col-span-9 bg-white border border-[#F9C7CD]/20 p-6 md:p-8 rounded-[2rem] shadow-soft min-h-[420px]">
          <AnimatePresence mode="wait">
            
            {/* 1. Account Info */}
            {activeTab === 'info' && (
              <motion.div
                key="info"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <h3 className="font-serif font-black text-lg text-[#3B2F2F] pb-2 border-b border-[#F9C7CD]/10 flex items-center gap-1.5">
                  <User size={18} className="text-[#9A4E5A]" /> Profile Details
                </h3>

                {profSuccess && (
                  <p className="p-3 bg-[#E2ECE9] border border-[#4A6B5D]/20 text-[#4A6B5D] text-xs font-bold rounded-xl flex items-center gap-1 animate-pulse">
                    <CheckCircle size={14} /> Profile details saved successfully!
                  </p>
                )}

                <form onSubmit={handleProfileUpdate} className="space-y-4 max-w-md">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Email Address (Read-Only)</label>
                    <div className="w-full px-4 py-2.5 bg-[#FAF6EE]/50 border border-[#F9C7CD]/15 rounded-2xl text-xs text-[#8E7C74] flex items-center gap-1.5">
                      <Mail size={12} /> {currentUser.email}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="pName" className="text-[10px] font-bold text-[#8E7C74] uppercase">Full Name</label>
                    <input 
                      type="text" 
                      id="pName"
                      required
                      value={profName}
                      onChange={(e) => setProfName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="pPhone" className="text-[10px] font-bold text-[#8E7C74] uppercase">Contact Phone</label>
                    <input 
                      type="tel" 
                      id="pPhone"
                      value={profPhone}
                      onChange={(e) => setProfPhone(e.target.value)}
                      placeholder="Contact number"
                      className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="px-6 py-2.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/90 text-white font-bold text-xs rounded-full shadow-sm cursor-pointer"
                  >
                    Save Profile Settings
                  </button>
                </form>
              </motion.div>
            )}

            {/* 2. Saved Addresses */}
            {activeTab === 'addr' && (
              <motion.div
                key="addr"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#F9C7CD]/10">
                  <h3 className="font-serif font-black text-lg text-[#3B2F2F] flex items-center gap-1.5">
                    <MapPin size={18} className="text-[#9A4E5A]" /> Saved Destinations
                  </h3>
                  {!showAddressForm && (
                    <button
                      onClick={() => setShowAddressForm(true)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-[#FFF0F2] text-[#9A4E5A] border border-[#F9C7CD]/20 text-[10px] font-bold rounded-full hover:bg-[#9A4E5A] hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus size={11} /> Add New
                    </button>
                  )}
                </div>

                {showAddressForm && (
                  <form onSubmit={handleAddAddress} className="bg-[#FAF6EE]/50 border border-[#F9C7CD]/25 p-5 rounded-2xl space-y-4 max-w-lg">
                    <h4 className="font-serif font-bold text-xs text-[#3B2F2F]">Create New Address</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-[#8E7C74] font-bold uppercase">Recipient Name *</label>
                        <input type="text" required value={newFullName} onChange={(e) => setNewFullName(e.target.value)} placeholder="Full name" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-[#8E7C74] font-bold uppercase">Phone Number *</label>
                        <input type="tel" required value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="Phone" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-[#8E7C74] font-bold uppercase">Address Line 1 *</label>
                      <input type="text" required value={newAddr1} onChange={(e) => setNewAddr1(e.target.value)} placeholder="House/Flat No, street details" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#8E7C74] font-bold uppercase">Address Line 2 (Optional)</label>
                      <input type="text" value={newAddr2} onChange={(e) => setNewAddr2(e.target.value)} placeholder="Area landmark details" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-[#8E7C74] font-bold uppercase">City *</label>
                        <input type="text" required value={newCity} onChange={(e) => setNewCity(e.target.value)} placeholder="City" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-[#8E7C74] font-bold uppercase">State *</label>
                        <input type="text" required value={newState} onChange={(e) => setNewState(e.target.value)} placeholder="State" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-[#8E7C74] font-bold uppercase">Pincode *</label>
                        <input type="text" required value={newPincode} onChange={(e) => setNewPincode(e.target.value)} placeholder="Pincode" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                      </div>
                    </div>

                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A4E48] cursor-pointer">
                      <input type="checkbox" checked={newIsDefault} onChange={(e) => setNewIsDefault(e.target.checked)} className="accent-[#9A4E5A]" />
                      Set as default shipping address
                    </label>

                    <div className="flex gap-2">
                      <button type="submit" className="px-5 py-2 bg-[#9A4E5A] text-white font-bold text-xs rounded-full">Save Address</button>
                      <button type="button" onClick={() => setShowAddressForm(false)} className="px-5 py-2 border border-[#8E7C74]/35 text-[#8E7C74] font-bold text-xs rounded-full">Cancel</button>
                    </div>
                  </form>
                )}

                {currentUser.addresses.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentUser.addresses.map((addr) => (
                      <div 
                        key={addr.id}
                        className={`p-4 bg-white border rounded-2xl flex flex-col justify-between h-[155px] shadow-sm relative ${
                          addr.isDefault ? 'border-[#9A4E5A] ring-1 ring-[#9A4E5A]/30' : 'border-[#F9C7CD]/20'
                        }`}
                      >
                        <div className="text-xs space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-serif font-bold text-[#3B2F2F]">{addr.fullName}</span>
                            {addr.isDefault && (
                              <span className="bg-[#E2ECE9] text-[#4A6B5D] text-[8px] font-bold px-2 py-0.5 rounded-full">Default</span>
                            )}
                          </div>
                          <p className="text-[#8E7C74] font-medium leading-relaxed line-clamp-2">
                            {addr.addressLine1}, {addr.addressLine2 ? `${addr.addressLine2}, ` : ''}{addr.city}, {addr.state}
                          </p>
                          <p className="text-[#3B2F2F] font-bold">Pincode: {addr.pincode}</p>
                          <p className="text-[#8E7C74] text-[10px]">Phone: {addr.phone}</p>
                        </div>

                        <div className="flex gap-3 mt-3 pt-2.5 border-t border-[#F9C7CD]/10 text-[10px] font-bold">
                          {!addr.isDefault && (
                            <button onClick={() => setDefaultAddress(addr.id)} className="text-[#4A6B5D] hover:underline cursor-pointer">Set Default</button>
                          )}
                          <button onClick={() => removeAddress(addr.id)} className="text-[#9A4E5A] hover:underline flex items-center gap-0.5 ml-auto cursor-pointer">
                            <Trash2 size={10} /> Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  !showAddressForm && (
                    <div className="py-12 text-center text-xs text-[#8E7C74] bg-[#FAF6EE]/30 border border-dashed border-[#F9C7CD]/35 rounded-2xl">
                      🌸 No shipping destinations cataloged. Click "Add New" above to save one.
                    </div>
                  )
                )}
              </motion.div>
            )}

            {/* 3. Orders list */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <h3 className="font-serif font-black text-lg text-[#3B2F2F] pb-2 border-b border-[#F9C7CD]/10 flex items-center gap-1.5">
                  <Package size={18} className="text-[#9A4E5A]" /> Order Logs
                </h3>

                {currentUser.orders.length > 0 ? (
                  <div className="space-y-4">
                    {currentUser.orders.map((ord) => (
                      <div key={ord.id} className="bg-white border border-[#F9C7CD]/20 p-5 rounded-3xl shadow-soft space-y-3.5">
                        <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
                          <div>
                            <span className="text-[#8E7C74] font-semibold">Order ID:</span>{' '}
                            <span className="font-bold text-[#3B2F2F]">{ord.id}</span>
                          </div>
                          <span className="text-[#8E7C74]">{ord.date}</span>
                        </div>

                        {/* Items thumbnail summary */}
                        <div className="flex items-center gap-2 overflow-x-auto py-1">
                          {ord.items.map((it, idx) => (
                            <div key={idx} className="w-10 h-10 rounded-lg bg-[#FAF6EE] border border-[#F9C7CD]/10 overflow-hidden flex-shrink-0" title={`${it.productName} (x${it.quantity})`}>
                              <img src={`/${it.imagePath}`} alt={it.productName} className="w-full h-full object-cover" />
                            </div>
                          ))}
                          <span className="text-[10px] text-[#8E7C74] font-semibold ml-1">({ord.items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                        </div>

                        <div className="flex justify-between items-center border-t border-[#F9C7CD]/10 pt-3 text-xs font-semibold">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-[#9A4E5A]">₹{ord.total}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              ord.status === 'Delivered' 
                                ? 'bg-[#E2ECE9] text-[#4A6B5D] border border-[#4A6B5D]/10' 
                                : 'bg-[#FFF0F2] text-[#9A4E5A] border border-[#9A4E5A]/10'
                            }`}>
                              {ord.status}
                            </span>
                          </div>
                          <Link 
                            to={`/order-tracking/${ord.id}`}
                            className="flex items-center gap-1 text-[10px] font-bold text-[#9A4E5A] hover:underline"
                          >
                            Track Status <Eye size={12} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-3 bg-[#FAF6EE]/30 border border-dashed border-[#F9C7CD]/35 rounded-2xl">
                    <span className="text-2xl">📦</span>
                    <p className="text-xs text-[#8E7C74]">No purchases found. Let's make your first checkout!</p>
                    <Link to="/shop" className="inline-block px-5 py-2 bg-[#9A4E5A] text-white text-[10px] font-bold rounded-full">Go To Shop</Link>
                  </div>
                )}
              </motion.div>
            )}

            {/* 4. Liked Wishlist */}
            {activeTab === 'wish' && (
              <motion.div
                key="wish"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <h3 className="font-serif font-black text-lg text-[#3B2F2F] pb-2 border-b border-[#F9C7CD]/10 flex items-center gap-1.5">
                  <Heart size={18} className="text-[#9A4E5A]" /> Wishlist Collection
                </h3>

                {wishlistItems.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {wishlistItems.map((prod) => (
                      <div key={prod.id} className="bg-[#FAF6EE]/40 border border-[#F9C7CD]/15 rounded-2xl p-4 flex flex-col justify-between h-[210px] shadow-sm relative group hover:border-[#9A4E5A]/45 transition-colors">
                        <button
                          onClick={() => removeFromWishlist(prod.id)}
                          className="absolute top-3 right-3 p-1.5 bg-white rounded-full text-[#9A4E5A] hover:bg-[#FFF0F2] shadow-sm cursor-pointer z-10"
                          title="Remove"
                        >
                          <Trash2 size={12} />
                        </button>
                        
                        <div>
                          <div className="w-12 h-12 bg-white rounded-xl overflow-hidden border border-[#F9C7CD]/10 mb-3">
                            <img src={`/${prod.imagePath}`} alt={prod.productName} className="w-full h-full object-cover" />
                          </div>
                          <Link to={`/product/${prod.id}`}>
                            <h4 className="font-serif font-bold text-xs text-[#3B2F2F] line-clamp-1 hover:text-[#9A4E5A]">{prod.productName}</h4>
                          </Link>
                          <p className="text-[10px] text-[#8E7C74] mt-1 line-clamp-2">{prod.description}</p>
                        </div>

                        <div className="flex justify-between items-center border-t border-[#F9C7CD]/10 pt-2.5 text-[10px] font-bold">
                          <span className="text-[#9A4E5A] font-extrabold">₹{prod.offerPrice || prod.price}</span>
                          <Link to={`/product/${prod.id}`} className="text-[#4A6B5D] hover:underline flex items-center gap-0.5">Shop Details <ArrowRight size={10} /></Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-2 bg-[#FAF6EE]/30 border border-dashed border-[#F9C7CD]/35 rounded-2xl text-xs text-[#8E7C74]">
                    🌸 Wishlist is currently empty. Star items in the shop!
                  </div>
                )}
              </motion.div>
            )}

            {/* 5. Settings */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <h3 className="font-serif font-black text-lg text-[#3B2F2F] pb-2 border-b border-[#F9C7CD]/10 flex items-center gap-1.5">
                  <SettingsIcon size={18} className="text-[#9A4E5A]" /> Account Preferences
                </h3>

                {passSuccess && (
                  <p className="p-3 bg-[#E2ECE9] border border-[#4A6B5D]/20 text-[#4A6B5D] text-xs font-bold rounded-xl flex items-center gap-1 animate-pulse">
                    <CheckCircle size={14} /> Password updated successfully!
                  </p>
                )}

                <form onSubmit={handlePassUpdate} className="space-y-4 max-w-sm">
                  <h4 className="font-serif font-bold text-xs text-[#3B2F2F] flex items-center gap-1.5"><Lock size={13} /> Change Password</h4>
                  
                  <div className="space-y-1">
                    <label htmlFor="oldP" className="text-[10px] font-bold text-[#8E7C74] uppercase">Current Password</label>
                    <input 
                      type="password" 
                      id="oldP"
                      required
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="Old password"
                      className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="newP" className="text-[10px] font-bold text-[#8E7C74] uppercase">New Password</label>
                    <input 
                      type="password" 
                      id="newP"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New password (min. 5 chars)"
                      className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="px-6 py-2.5 bg-[#9A4E5A] text-white font-bold text-xs rounded-full shadow-sm cursor-pointer"
                  >
                    Change Credentials
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

      </div>

    </div>
  );
};
