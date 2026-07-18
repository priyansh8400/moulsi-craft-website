import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Truck, 
  RotateCcw, 
  ShieldCheck, 
  HelpCircle,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Policies: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'shipping' | 'refund' | 'privacy' | 'faqs'>('shipping');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'shipping' || tab === 'refund' || tab === 'privacy' || tab === 'faqs') {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabChange = (tab: 'shipping' | 'refund' | 'privacy' | 'faqs') => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const faqs = [
    {
      q: 'Are these items truly 100% hand-knitted?',
      a: 'Yes, absolutely! Crochet stitches cannot be replicated by any industrial machine. Every single crochet leaf, rose stem, clutcher detail, and keychain loop you purchase is knit using hand needles by our artisans in Lucknow.'
    },
    {
      q: 'How do I submit custom instructions for my order?',
      a: 'Products with the "Customizable" badge can be personalized. When checking out, write your requests (such as yarn color adjustments or letter initials) in the "Order Customizations" box before finalizing payment.'
    },
    {
      q: 'What is the delivery time for custom orders?',
      a: 'Since we knit items to order, standard items are dispatched in 2-4 days. Customizable letters or large bouquets might require 2 additional days to ensure perfection. Shipping takes another 2-3 business days.'
    },
    {
      q: 'How do I clean my crochet products?',
      a: 'For hair clips and keychains, spot cleaning using a soft cloth with warm water and baby soap is recommended. For crochet bouquets, use a hair dryer on the "cool" setting to gently blow away dust. Do not wash in washing machines.'
    },
    {
      q: 'Can I request bulk orders for wedding favors or baby showers?',
      a: 'Yes! We love bulk requests. Reach out to our design team directly via the WhatsApp link on the Contact page or email us at hello@moulshicrafts.com for special bulk rates and delivery timelines.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8E7C74]">Studio Policies</span>
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F] mt-2">
          Help & Policies
        </h2>
        <div className="w-12 h-1 bg-[#F9C7CD] mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= TABS NAVIGATION SIDEBAR ================= */}
        <aside className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#F9C7CD]/20 pr-0 lg:pr-6">
          <button
            onClick={() => handleTabChange('shipping')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'shipping' 
                ? 'bg-[#9A4E5A] text-white shadow-sm' 
                : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <Truck size={15} /> Shipping Policy
          </button>

          <button
            onClick={() => handleTabChange('refund')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'refund' 
                ? 'bg-[#9A4E5A] text-white shadow-sm' 
                : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <RotateCcw size={15} /> Returns & Refunds
          </button>

          <button
            onClick={() => handleTabChange('privacy')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'privacy' 
                ? 'bg-[#9A4E5A] text-white shadow-sm' 
                : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <ShieldCheck size={15} /> Privacy Policy
          </button>

          <button
            onClick={() => handleTabChange('faqs')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'faqs' 
                ? 'bg-[#9A4E5A] text-white shadow-sm' 
                : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
            }`}
          >
            <HelpCircle size={15} /> FAQs / Questions
          </button>
        </aside>

        {/* ================= WORKSPACE PANELS ================= */}
        <main className="lg:col-span-9 bg-white border border-[#F9C7CD]/20 p-6 md:p-8 rounded-[2rem] shadow-soft min-h-[400px]">
          
          <AnimatePresence mode="wait">
            
            {/* SHIPPING PANEL */}
            {activeTab === 'shipping' && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6 text-sm text-[#5A4E48] leading-relaxed"
              >
                <h3 className="font-serif font-black text-xl text-[#3B2F2F] flex items-center gap-2">
                  <Truck className="text-[#9A4E5A]" /> Shipping & Dispatch Policies
                </h3>
                
                <div className="space-y-4">
                  <p>
                    All items ordered from **Moulshi Crafts** are handcrafted lovingly to order. We do not maintain bulk factory storage. Therefore, our turnaround and dispatch schedules differ from traditional marketplaces.
                  </p>
                  
                  <h4 className="font-bold text-[#3B2F2F]">1. Shipping Tariffs</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>**Flat Rate Shipping**: Orders below ₹499 carry a shipping fee of **₹99** pan-India.</li>
                    <li>**Free Shipping**: Orders valued at **₹499 or above** qualify for automatic free standard shipping.</li>
                  </ul>

                  <h4 className="font-bold text-[#3B2F2F]">2. Dispatch Timelines</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>**Standard Clips & Clutchers**: Dispatched in 2-3 business days.</li>
                    <li>**Bouquets & Clay Lippan Art**: Dispatched in 4-6 business days due to intricate drying/knitting times.</li>
                    <li>**Custom Letter Keychains**: Dispatched in 3-5 business days.</li>
                  </ul>

                  <h4 className="font-bold text-[#3B2F2F]">3. Courier Transit</h4>
                  <p>
                    Once dispatched from our studio in Lucknow, tracking details are sent via email/SMS. Standard transit takes:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>**Metro Cities**: 2-3 business days.</li>
                    <li>**Rest of India**: 4-6 business days.</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {/* RETURN PANEL */}
            {activeTab === 'refund' && (
              <motion.div
                key="refund"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6 text-sm text-[#5A4E48] leading-relaxed"
              >
                <h3 className="font-serif font-black text-xl text-[#3B2F2F] flex items-center gap-2">
                  <RotateCcw className="text-[#9A4E5A]" /> Return, Exchange & Refund Policies
                </h3>

                <div className="space-y-4">
                  <p>
                    Due to the highly personalized, made-to-order, and artisanal nature of handmade items, we maintain a **no return, no exchange** policy on all orders unless they arrive damaged or defective.
                  </p>

                  <h4 className="font-bold text-[#3B2F2F]">1. Transit Damage / Incorrect Items</h4>
                  <p>
                    If an item arrives damaged in shipping or is incorrect compared to what you ordered:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Notify us within **48 hours** of package delivery by emailing hello@moulshicrafts.com.</li>
                    <li>**Unboxing Video Requirement**: To prevent fraudulent claims, a continuous unboxing video showing the shipping label and the damage is mandatory. We cannot process claims without this.</li>
                  </ul>

                  <h4 className="font-bold text-[#3B2F2F]">2. Refund Processing</h4>
                  <p>
                    Upon review of the unboxing video, if the claim is valid, we will:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Ship out a replacement copy of the product immediately at no extra charge, OR</li>
                    <li>Initiate a full refund to your original payment channel. Refunds take **5-7 business days** to reflect in your bank account.</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {/* PRIVACY PANEL */}
            {activeTab === 'privacy' && (
              <motion.div
                key="privacy"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6 text-sm text-[#5A4E48] leading-relaxed"
              >
                <h3 className="font-serif font-black text-xl text-[#3B2F2F] flex items-center gap-2">
                  <ShieldCheck className="text-[#9A4E5A]" /> Data & Privacy Statement
                </h3>

                <div className="space-y-4">
                  <p>
                    Your trust is of paramount importance to us. This policy details how Moulshi Crafts handles your information on this static storefront application.
                  </p>

                  <h4 className="font-bold text-[#3B2F2F]">1. Local Browser Storage</h4>
                  <p>
                    Since this is a static website, we utilize your browser's local sandbox storage (`localStorage`) to save:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Your shopping cart items and applied discount coupons.</li>
                    <li>Favorited wishlist items.</li>
                    <li>Simulated account registrations and addresses.</li>
                    <li>Demo order tracking history.</li>
                  </ul>

                  <h4 className="font-bold text-[#3B2F2F]">2. Direct Payment Safety</h4>
                  <p>
                    We do not store credit card credentials, UPI details, or net banking logs. This storefront operates in a sandbox simulation mode. No real money transaction occurs on checkout.
                  </p>

                  <h4 className="font-bold text-[#3B2F2F]">3. Cookie Usage</h4>
                  <p>
                    We do not use tracking cookies or third-party marketing tags on this static layout.
                  </p>
                </div>
              </motion.div>
            )}

            {/* FAQS PANEL */}
            {activeTab === 'faqs' && (
              <motion.div
                key="faqs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <h3 className="font-serif font-black text-xl text-[#3B2F2F] mb-6 flex items-center gap-2">
                  <HelpCircle className="text-[#9A4E5A]" /> Frequently Asked Questions
                </h3>

                <div className="space-y-3">
                  {faqs.map((faq, i) => {
                    const isExpanded = expandedFaq === i;
                    return (
                      <div 
                        key={i}
                        className="bg-[#FAF6EE]/50 border border-[#F9C7CD]/15 rounded-2xl overflow-hidden shadow-sm"
                      >
                        <button
                          onClick={() => setExpandedFaq(isExpanded ? null : i)}
                          className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-semibold text-[#3B2F2F] text-xs md:text-sm hover:bg-[#FFF0F2]/45 transition-colors focus:outline-none"
                        >
                          <span className="flex items-center gap-1.5 font-serif font-bold">
                            <Sparkles size={11} className="text-[#9A4E5A]" />
                            {faq.q}
                          </span>
                          <ChevronDown size={14} className={`text-[#8E7C74] transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="border-t border-[#F9C7CD]/10 bg-white"
                            >
                              <p className="px-6 py-4 text-xs md:text-sm text-[#5A4E48] leading-relaxed">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </main>
      </div>

    </div>
  );
};
