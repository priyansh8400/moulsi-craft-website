import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Phone, 
  Instagram, 
  Send, 
  CheckCircle2
} from 'lucide-react';
import { useProducts } from '../../context/ProductsContext';

export const Contact: React.FC = () => {
  const { constants } = useProducts();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleWhatsApp = () => {
    const cleanPhone = constants.supportPhone.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(constants.whatsappText);
    window.open(`https://wa.me/${cleanPhone}?text=${encodedText}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Page Title */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[10px] tracking-[0.2em] font-extrabold text-[#9A4E5A] uppercase bg-[#FFF0F2] px-3.5 py-1.5 rounded-full border border-[#F9C7CD]/45">
          Get In Touch
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F] mt-3">
          We'd Love to Hear From You
        </h2>
        <p className="text-xs text-[#8E7C74] mt-2 max-w-sm mx-auto leading-relaxed">
          Questions about sizing? Need a custom initial keychain or a personalized bouquet color? Reach out to our design studio.
        </p>
        <div className="w-12 h-1 bg-[#F9C7CD] mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* ================= LEFT DETAIL CARD ================= */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-8 rounded-[2rem] shadow-soft space-y-6">
            <h3 className="text-xl font-bold font-serif text-[#3B2F2F]">Studio Location</h3>
            
            <div className="space-y-4 text-xs font-semibold text-[#5A4E48]">
              <div className="flex items-start gap-3">
                <MapPin className="text-[#9A4E5A] mt-0.5" size={18} />
                <div>
                  <p className="text-[#3B2F2F] font-serif font-bold text-sm">{constants.brandName} HQ</p>
                  <p className="text-[#8E7C74] font-medium mt-1 leading-relaxed">
                    {constants.studioAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="text-[#9A4E5A] mt-0.5" size={18} />
                <div>
                  <p className="text-[#3B2F2F] font-serif font-bold text-sm">Email Inquiries</p>
                  <a href={`mailto:${constants.supportEmail}`} className="text-[#8E7C74] font-medium hover:text-[#9A4E5A] mt-1 block">
                    {constants.supportEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="text-[#9A4E5A] mt-0.5" size={18} />
                <div>
                  <p className="text-[#3B2F2F] font-serif font-bold text-sm">Direct Call / WhatsApp</p>
                  <p className="text-[#8E7C74] font-medium mt-1">
                    {constants.supportPhone} (Mon-Sat, 10 AM - 6 PM)
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#F9C7CD]/20 pt-6 space-y-3">
              <p className="text-xs text-[#8E7C74] font-bold uppercase tracking-wider">Instant Chat Channels</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleWhatsApp}
                  className="py-2.5 px-4 bg-[#E2ECE9] hover:bg-[#E2ECE9]/80 text-[#4A6B5D] rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-sm cursor-pointer"
                >
                  <Phone size={13} /> WhatsApp
                </button>
                <a
                  href={constants.instagramLink}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-4 bg-[#FFF0F2] hover:bg-[#FFF0F2]/80 text-[#9A4E5A] rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-sm"
                >
                  <Instagram size={13} /> Instagram
                </a>
              </div>
            </div>
          </div>

          {/* ================= GOOGLE MAP PLACEHOLDER ================= */}
          <div className="bg-[#E2ECE9] h-[220px] rounded-[2rem] border border-[#4A6B5D]/10 overflow-hidden relative shadow-soft flex items-center justify-center">
            {/* Map vector mockup */}
            <div className="absolute inset-0 bg-[#E2ECE9] opacity-[0.4] bg-[radial-gradient(#4A6B5D_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="relative z-10 text-center space-y-1">
              <MapPin size={32} className="text-[#9A4E5A] mx-auto animate-bounce" />
              <p className="text-xs font-black font-serif text-[#3B2F2F]">{constants.brandName} Map</p>
              <p className="text-[9px] text-[#4A6B5D] font-bold uppercase">{constants.studioLocation}</p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="inline-block mt-2 px-4 py-1 bg-white border border-[#4A6B5D]/20 text-[#4A6B5D] font-bold text-[10px] rounded-full hover:bg-[#E2ECE9] shadow-sm transition-colors"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* ================= RIGHT FORM COLUMN ================= */}
        <div className="lg:col-span-7 bg-[#FCFBF7] border border-[#F9C7CD]/20 p-8 rounded-[2rem] shadow-soft">
          <h3 className="text-2xl font-serif font-black text-[#3B2F2F] mb-6">Send A Message</h3>
          
          {submitted && (
            <div className="mb-6 p-4 bg-[#E2ECE9] border border-[#4A6B5D]/20 text-[#4A6B5D] text-xs font-bold rounded-2xl flex items-center gap-2 animate-pulse">
              <CheckCircle2 size={16} />
              <span>Thank you! Your inquiry was successfully dispatched. We'll reply within 24 hours.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="formName" className="text-xs font-bold text-[#8E7C74]">Your Name</label>
                <input 
                  type="text" 
                  id="formName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priyansh"
                  className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="formEmail" className="text-xs font-bold text-[#8E7C74]">Email Address</label>
                <input 
                  type="email" 
                  id="formEmail"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. priyansh@example.com"
                  className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="formSubject" className="text-xs font-bold text-[#8E7C74]">Subject (Optional)</label>
              <input 
                type="text" 
                id="formSubject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Custom bouquet request"
                className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="formMessage" className="text-xs font-bold text-[#8E7C74]">Message Details</label>
              <textarea 
                id="formMessage"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Briefly describe what you'd like to ask..."
                className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-3 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold text-xs rounded-full shadow-md transition-all active:scale-95 flex items-center gap-1.5 justify-center sm:w-auto w-full cursor-pointer"
            >
              <Send size={13} />
              Send Message
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
