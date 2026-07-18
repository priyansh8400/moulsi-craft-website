import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { KeyRound, Mail, User, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Signup: React.FC = () => {
  const navigate = useNavigate();
  const { signup, currentUser } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      navigate('/profile');
    }
  }, [currentUser, navigate]);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !password || !confirmPassword) return;

    if (password.length < 5) {
      setErrorMsg('Password should be at least 5 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    const res = signup(name.trim(), email.trim(), password);
    if (!res.success) {
      setErrorMsg(res.message);
    } else {
      navigate('/profile');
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
            Registration
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-black text-[#3B2F2F]">
            Join Our Craft Tribe
          </h2>
          <p className="text-xs text-[#8E7C74]">
            Register to keep a ledger of your custom specifications and addresses.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-[#FFF0F2] text-[#9A4E5A] text-xs font-bold rounded-xl border border-[#9A4E5A]/25 flex items-center gap-2">
            <AlertCircle size={15} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="nameInput" className="text-xs font-bold text-[#8E7C74] flex items-center gap-1">
              <User size={12} /> Full Name
            </label>
            <input 
              type="text" 
              id="nameInput"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Priyansh"
              className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="emailInput" className="text-xs font-bold text-[#8E7C74] flex items-center gap-1">
              <Mail size={12} /> Email Address
            </label>
            <input 
              type="email" 
              id="emailInput"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. priyansh@example.com"
              className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="passInput" className="text-xs font-bold text-[#8E7C74] flex items-center gap-1">
              <KeyRound size={12} /> Password
            </label>
            <input 
              type="password" 
              id="passInput"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 5 characters"
              className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="confInput" className="text-xs font-bold text-[#8E7C74] flex items-center gap-1">
              <KeyRound size={12} /> Confirm Password
            </label>
            <input 
              type="password" 
              id="confInput"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
            />
          </div>

          <button 
            type="submit"
            className="w-full py-3 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold rounded-full text-xs shadow-md transition-all active:scale-95 cursor-pointer"
          >
            Create New Account
          </button>
        </form>

        <p className="text-center text-xs text-[#8E7C74]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#9A4E5A] font-bold underline hover:text-[#3B2F2F]">
            Login Here
          </Link>
        </p>

      </motion.div>
    </div>
  );
};
