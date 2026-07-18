import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-8 rounded-[2.5rem] shadow-soft space-y-6"
      >
        <div className="text-center space-y-2">
          <span className="text-[10px] tracking-[0.2em] font-extrabold text-[#9A4E5A] uppercase bg-white px-3 py-1 rounded-full border border-[#F9C7CD]/35">
            Reset Password
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-black text-[#3B2F2F]">
            Recover Credentials
          </h2>
          <p className="text-xs text-[#8E7C74]">
            Enter your account email to receive a recovery link.
          </p>
        </div>

        {submitted ? (
          <div className="p-4 bg-[#E2ECE9] border border-[#4A6B5D]/20 text-[#4A6B5D] text-xs font-semibold rounded-2xl space-y-3">
            <div className="flex items-center gap-1.5 font-bold">
              <CheckCircle2 size={16} /> Link Transmitted
            </div>
            <p className="leading-relaxed">
              If an account is associated with **{email}**, a simulated recovery link has been logged in debug consoles.
            </p>
            <Link 
              to="/login" 
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A4E5A] hover:underline pt-2"
            >
              <ArrowLeft size={13} /> Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleResetSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="emailInput" className="text-xs font-bold text-[#8E7C74] flex items-center gap-1">
                <Mail size={12} /> Registered Email
              </label>
              <input 
                type="email" 
                id="emailInput"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. customer@example.com"
                className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold rounded-full text-xs shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Send Recovery Link
            </button>

            <div className="text-center pt-2">
              <Link 
                to="/login" 
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E7C74] hover:text-[#9A4E5A] hover:underline"
              >
                <ArrowLeft size={13} /> Back to Login
              </Link>
            </div>
          </form>
        )}

      </motion.div>
    </div>
  );
};
