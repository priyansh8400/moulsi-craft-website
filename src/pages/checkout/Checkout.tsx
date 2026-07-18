import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { 
  CreditCard, 
  MapPin, 
  ShoppingBag, 
  ClipboardCheck, 
  Sparkles,
  Smartphone,
  ChevronRight,
  ShieldCheck,
  Paintbrush
} from 'lucide-react';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, cartSubtotal, deliveryCharge, discountAmount, cartTotal, clearCart } = useCart();
  const { currentUser, placeOrder, addAddress } = useAuth();

  // If cart is empty, redirect back to cart
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [customizationNotes, setCustomizationNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Address Selector (for logged-in users)
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');

  // Sync logged-in user details
  useEffect(() => {
    if (currentUser) {
      setFullName(currentUser.name);
      setEmail(currentUser.email);
      setPhone(currentUser.phone || '');
      
      const defaultAddr = currentUser.addresses.find((a) => a.isDefault) || currentUser.addresses[0];
      if (defaultAddr) {
        setSelectedAddressId(defaultAddr.id);
      }
    }
  }, [currentUser]);

  // Handle Place Order
  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let shippingAddress: any = null;

    if (currentUser && currentUser.addresses.length > 0 && selectedAddressId) {
      shippingAddress = currentUser.addresses.find((a) => a.id === selectedAddressId);
    }

    if (!shippingAddress) {
      // Validate guest/new address fields
      if (!fullName.trim() || !phone.trim() || !addressLine1.trim() || !city.trim() || !state.trim() || !pincode.trim()) {
        alert('Please fill out all mandatory address fields.');
        return;
      }
      
      const guestAddr = {
        id: `addr-${Date.now()}`,
        fullName: fullName.trim(),
        phone: phone.trim(),
        addressLine1: addressLine1.trim(),
        addressLine2: addressLine2.trim(),
        city: city.trim(),
        state: state.trim(),
        pincode: pincode.trim(),
        isDefault: false
      };
      
      shippingAddress = guestAddr;

      // Proactively save address to user account if logged in but had no address
      if (currentUser) {
        addAddress(guestAddr);
      }
    }

    // Map cart items to order items structure
    const orderItems = cartItems.map((item) => ({
      id: item.id,
      productName: item.productName,
      price: item.offerPrice || item.price,
      quantity: item.quantity,
      imagePath: item.imagePath,
      category: item.category
    }));

    // Place order
    const res = placeOrder(
      orderItems,
      shippingAddress,
      paymentMethod.toUpperCase(),
      cartSubtotal,
      discountAmount,
      deliveryCharge,
      cartTotal
    );

    if (res.success) {
      // If customizations notes exist, save them alongside order ID
      if (customizationNotes.trim()) {
        localStorage.setItem(`moulshi_custom_notes_${res.orderId}`, customizationNotes.trim());
      }
      
      // Clear Cart state
      clearCart();
      
      // Navigate to order success/tracking
      navigate(`/order-tracking/${res.orderId}`);
    }
  };

  const selectedShippingAddress = currentUser?.addresses.find((a) => a.id === selectedAddressId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Title */}
      <div className="flex items-center gap-1 text-xs text-[#8E7C74] mb-8 font-semibold select-none">
        <Link to="/" className="hover:text-[#9A4E5A]">Home</Link>
        <ChevronRight size={12} />
        <Link to="/cart" className="hover:text-[#9A4E5A]">Cart</Link>
        <ChevronRight size={12} />
        <span className="text-[#3B2F2F]">Checkout</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* ================= LEFT BILLING / ADDRESS FORM ================= */}
        <form onSubmit={handlePlaceOrderSubmit} className="lg:col-span-8 space-y-6">
          
          {/* Section 1: Customer Details */}
          <div className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-6 md:p-8 rounded-[2rem] shadow-soft space-y-4">
            <h3 className="font-serif font-black text-lg text-[#3B2F2F] flex items-center gap-2 pb-2 border-b border-[#F9C7CD]/10">
              <MapPin size={18} className="text-[#9A4E5A]" /> Shipping Address
            </h3>

            {currentUser && currentUser.addresses.length > 0 ? (
              // Address Selector for logged-in user
              <div className="space-y-4">
                <p className="text-xs text-[#8E7C74] font-semibold">Select a saved shipping destination:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentUser.addresses.map((addr) => (
                    <label 
                      key={addr.id}
                      className={`p-4 bg-white border rounded-2xl cursor-pointer flex flex-col justify-between h-[150px] shadow-sm hover:border-[#9A4E5A]/50 transition-colors ${
                        selectedAddressId === addr.id ? 'border-[#9A4E5A] ring-1 ring-[#9A4E5A]' : 'border-[#F9C7CD]/15'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <input 
                          type="radio" 
                          name="selectedAddress" 
                          value={addr.id}
                          checked={selectedAddressId === addr.id}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="mt-1 accent-[#9A4E5A]"
                        />
                        <div className="text-xs">
                          <p className="font-serif font-bold text-[#3B2F2F]">{addr.fullName}</p>
                          <p className="text-[#8E7C74] leading-relaxed mt-1 font-medium line-clamp-2">
                            {addr.addressLine1}, {addr.addressLine2 ? `${addr.addressLine2}, ` : ''}{addr.city}, {addr.state}
                          </p>
                          <p className="text-[#3B2F2F] font-bold mt-1">Pincode: {addr.pincode}</p>
                        </div>
                      </div>
                      <span className="text-[10px] text-[#8E7C74]">Phone: {addr.phone}</span>
                    </label>
                  ))}
                </div>
                
                <div className="text-right pt-2">
                  <Link to="/profile/addresses" className="text-xs font-bold text-[#9A4E5A] hover:underline">
                    + Add New Address in Profile
                  </Link>
                </div>
              </div>
            ) : (
              // Form for guests or new address
              <div className="space-y-4">
                {!currentUser && (
                  <p className="text-xs text-[#8E7C74] font-semibold">
                    Checking out as guest. Have an account? <Link to="/login" className="text-[#9A4E5A] underline font-bold">Sign in here</Link> for quicker delivery.
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="fullname" className="text-xs font-bold text-[#8E7C74]">Full Name *</label>
                    <input 
                      type="text" 
                      id="fullname"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter name"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="phone" className="text-xs font-bold text-[#8E7C74]">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>
                </div>

                {!currentUser && (
                  <div className="space-y-1">
                    <label htmlFor="email" className="text-xs font-bold text-[#8E7C74]">Email Address *</label>
                    <input 
                      type="email" 
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. customer@example.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label htmlFor="addr1" className="text-xs font-bold text-[#8E7C74]">Address Line 1 *</label>
                  <input 
                    type="text" 
                    id="addr1"
                    required
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    placeholder="House No, Apartment, Street"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="addr2" className="text-xs font-bold text-[#8E7C74]">Address Line 2 (Optional)</label>
                  <input 
                    type="text" 
                    id="addr2"
                    value={addressLine2}
                    onChange={(e) => setAddressLine2(e.target.value)}
                    placeholder="Landmark, Area details"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="city" className="text-xs font-bold text-[#8E7C74]">City / Town *</label>
                    <input 
                      type="text" 
                      id="city"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="state" className="text-xs font-bold text-[#8E7C74]">State *</label>
                    <input 
                      type="text" 
                      id="state"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="State"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="pincode" className="text-xs font-bold text-[#8E7C74]">Pincode *</label>
                    <input 
                      type="text" 
                      id="pincode"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="6 digits"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Order Customizations */}
          <div className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-6 md:p-8 rounded-[2rem] shadow-soft space-y-4">
            <h3 className="font-serif font-black text-lg text-[#3B2F2F] flex items-center gap-2 pb-2 border-b border-[#F9C7CD]/10">
              <Paintbrush size={18} className="text-[#9A4E5A]" /> Order Customizations
            </h3>
            
            <div className="space-y-2">
              <label htmlFor="customs" className="text-xs font-semibold text-[#8E7C74]">
                Any custom specifications or greeting card messages?
              </label>
              <textarea 
                id="customs"
                rows={3}
                value={customizationNotes}
                onChange={(e) => setCustomizationNotes(e.target.value)}
                placeholder="e.g. For initial keychain, letter Initial should be 'K' in lavender yarn. Add a note: 'Happy Birthday Sis!'"
                className="w-full px-3.5 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs"
              />
              <p className="text-[10px] text-[#8E7C74] font-medium italic">
                💡 Only products marked with "Customizable" badge can have yarn colors, text initials, or card notes modified.
              </p>
            </div>
          </div>

          {/* Section 3: Payment Method selection */}
          <div className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-6 md:p-8 rounded-[2rem] shadow-soft space-y-4">
            <h3 className="font-serif font-black text-lg text-[#3B2F2F] flex items-center gap-2 pb-2 border-b border-[#F9C7CD]/10">
              <CreditCard size={18} className="text-[#9A4E5A]" /> Select Payment Method
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* COD */}
              <label 
                className={`p-4 bg-white border rounded-2xl cursor-pointer flex items-center gap-3 transition-colors ${
                  paymentMethod === 'cod' ? 'border-[#9A4E5A] ring-1 ring-[#9A4E5A]' : 'border-[#F9C7CD]/15'
                }`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="accent-[#9A4E5A]"
                />
                <div className="text-xs font-semibold">
                  <p className="text-[#3B2F2F]">Cash On Delivery (COD)</p>
                  <p className="text-[#8E7C74] font-medium text-[10px] mt-0.5">Pay in cash upon doorstep delivery</p>
                </div>
              </label>

              {/* UPI */}
              <label 
                className={`p-4 bg-white border rounded-2xl cursor-pointer flex items-center gap-3 transition-colors ${
                  paymentMethod === 'upi' ? 'border-[#9A4E5A] ring-1 ring-[#9A4E5A]' : 'border-[#F9C7CD]/15'
                }`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={() => setPaymentMethod('upi')}
                  className="accent-[#9A4E5A]"
                />
                <div className="text-xs font-semibold flex items-center gap-1.5">
                  <Smartphone size={16} className="text-[#9A4E5A]" />
                  <div>
                    <p className="text-[#3B2F2F]">UPI Transfer (GPay / PhonePe)</p>
                    <p className="text-[#8E7C74] font-medium text-[10px] mt-0.5">Instant sandbox UPI dummy redirect</p>
                  </div>
                </div>
              </label>

              {/* Credit/Debit Card */}
              <label 
                className={`p-4 bg-white border rounded-2xl cursor-pointer flex items-center gap-3 transition-colors ${
                  paymentMethod === 'card' ? 'border-[#9A4E5A] ring-1 ring-[#9A4E5A]' : 'border-[#F9C7CD]/15'
                }`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="accent-[#9A4E5A]"
                />
                <div className="text-xs font-semibold flex items-center gap-1.5">
                  <CreditCard size={16} className="text-[#9A4E5A]" />
                  <div>
                    <p className="text-[#3B2F2F]">Credit / Debit Card</p>
                    <p className="text-[#8E7C74] font-medium text-[10px] mt-0.5">Visa, Mastercard, RuPay cards supported</p>
                  </div>
                </div>
              </label>

              {/* Netbanking */}
              <label 
                className={`p-4 bg-white border rounded-2xl cursor-pointer flex items-center gap-3 transition-colors ${
                  paymentMethod === 'net' ? 'border-[#9A4E5A] ring-1 ring-[#9A4E5A]' : 'border-[#F9C7CD]/15'
                }`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="net"
                  checked={paymentMethod === 'net'}
                  onChange={() => setPaymentMethod('net')}
                  className="accent-[#9A4E5A]"
                />
                <div className="text-xs font-semibold">
                  <p className="text-[#3B2F2F]">Net Banking / Wallets</p>
                  <p className="text-[#8E7C74] font-medium text-[10px] mt-0.5">Pay via all major Indian banks</p>
                </div>
              </label>
            </div>
          </div>

          {/* Place Order CTA */}
          <button
            type="submit"
            className="w-full py-4 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold rounded-full text-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ClipboardCheck size={16} /> Place Handmade Order
          </button>
        </form>

        {/* ================= RIGHT SUMMARY VIEWPORT ================= */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#F9C7CD]/20 p-6 rounded-[2rem] shadow-premium space-y-4">
            <h3 className="font-serif font-black text-lg text-[#3B2F2F] pb-3 border-b border-[#F9C7CD]/10 flex items-center gap-1.5">
              <ShoppingBag size={18} className="text-[#9A4E5A]" /> Order Summary
            </h3>

            {/* List of items */}
            <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-3 items-center text-xs font-medium">
                  <div className="w-10 h-10 rounded-lg bg-[#FAF6EE] overflow-hidden flex-shrink-0 border border-[#F9C7CD]/10">
                    <img src={`/${item.imagePath}`} alt={item.productName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-[#3B2F2F] font-bold truncate leading-tight">{item.productName}</p>
                    <p className="text-[#8E7C74] text-[10px] mt-0.5">Qty: {item.quantity} &times; ₹{item.offerPrice || item.price}</p>
                  </div>
                  <span className="text-[#3B2F2F] font-bold text-right flex-shrink-0">
                    ₹{(item.offerPrice || item.price) * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Breakdowns */}
            <div className="border-t border-[#F9C7CD]/10 pt-4 space-y-2.5 text-xs font-semibold text-[#5A4E48]">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="text-[#3B2F2F]">₹{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#9A4E5A]">
                  <span>Applied Discount:</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charge:</span>
                <span className="text-[#3B2F2F]">{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
              </div>
            </div>

            <div className="border-t border-[#F9C7CD]/10 pt-4 flex justify-between items-baseline">
              <span className="font-serif font-bold text-sm text-[#3B2F2F]">Grand Total:</span>
              <span className="text-xl font-black text-[#9A4E5A]">₹{cartTotal}</span>
            </div>

            {/* Address snippet confirmation */}
            {currentUser && selectedShippingAddress && (
              <div className="p-3 bg-[#E2ECE9]/50 border border-[#4A6B5D]/10 rounded-2xl text-[10px] text-[#4A6B5D] leading-relaxed">
                <p className="font-bold flex items-center gap-1"><ShieldCheck size={12} /> Shipping Destination Selected:</p>
                <p className="mt-0.5 font-medium">{selectedShippingAddress.fullName} — {selectedShippingAddress.addressLine1}, {selectedShippingAddress.city}</p>
              </div>
            )}
            
            <div className="p-3.5 bg-[#FAF6EE] border border-[#F9C7CD]/10 rounded-2xl text-[10px] text-[#8E7C74] leading-relaxed">
              🌸 **Artisan Note**: Since all creations are handcrafts, thank you for supporting sustainable design and fair artisan trade!
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
