import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { KeyRound, Mail, Sparkles, User, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, currentUser } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      const from = (location.state as any)?.from?.pathname || '/';
      if (currentUser.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate(from, { replace: true });
      }
    }
  }, [currentUser, navigate, location]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password) return;

    const res = login(email.trim(), password);
    if (!res.success) {
      setErrorMsg(res.message);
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
            Member Signin
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-black text-[#3B2F2F]">
            Welcome Back
          </h2>
          <p className="text-xs text-[#8E7C74]">
            Access your orders, saved addresses, and profile dashboard.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-[#FFF0F2] text-[#9A4E5A] text-xs font-bold rounded-xl border border-[#9A4E5A]/25 flex items-center gap-2">
            <AlertCircle size={15} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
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
              placeholder="e.g. admin@moulshi.com"
              className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-baseline">
              <label htmlFor="passInput" className="text-xs font-bold text-[#8E7C74] flex items-center gap-1">
                <KeyRound size={12} /> Password
              </label>
              <Link to="/forgot-password" className="text-[10px] text-[#9A4E5A] hover:underline font-semibold">
                Forgot password?
              </Link>
            </div>
            <input 
              type="password" 
              id="passInput"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-inner-soft"
            />
          </div>

          <button 
            type="submit"
            className="w-full py-3 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold rounded-full text-xs shadow-md transition-all active:scale-95 cursor-pointer"
          >
            Sign In Account
          </button>
        </form>

        <div className="p-3.5 bg-white rounded-2xl border border-[#F9C7CD]/15 space-y-1 text-[10px] text-[#8E7C74]">
          <p className="font-bold text-[#3B2F2F] flex items-center gap-1">
            <Sparkles size={11} className="text-[#9A4E5A]" /> Demo Accounts Logins:
          </p>
          <p>• **Admin Panel**: User: `admin@moulshi.com` / Pass: `admin`</p>
          <p>• **Guest User**: Sign up a new account below to test checkout!</p>
        </div>

        <p className="text-center text-xs text-[#8E7C74]">
          New to Moulshi Crafts?{' '}
          <Link to="/signup" className="text-[#9A4E5A] font-bold underline hover:text-[#3B2F2F]">
            Create Account
          </Link>
        </p>

      </motion.div>
    </div>
  );
};
