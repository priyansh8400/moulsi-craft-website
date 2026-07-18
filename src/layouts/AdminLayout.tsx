import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductsContext';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Boxes, 
  Image, 
  Ticket, 
  Users, 
  ClipboardList, 
  Store,
  LogOut,
  Menu,
  X,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminLayout: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const { constants } = useProducts();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Authenticate admin access
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      // Redirect to login if not authenticated or not an admin
      navigate('/login', { replace: true, state: { from: location } });
    }
  }, [currentUser, navigate, location]);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#FCFBF7] flex items-center justify-center">
        <p className="text-sm text-[#8E7C74] animate-pulse">Verifying administrative access...</p>
      </div>
    );
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={18} /> },
    { name: 'Products List', path: '/admin/products', icon: <ShoppingBag size={18} /> },
    { name: 'Inventory View', path: '/admin/inventory', icon: <Boxes size={18} /> },
    { name: 'Banner Manager', path: '/admin/banners', icon: <Image size={18} /> },
    { name: 'Coupon Manager', path: '/admin/coupons', icon: <Ticket size={18} /> },
    { name: 'Orders Manager', path: '/admin/orders', icon: <ClipboardList size={18} /> },
    { name: 'Customer Database', path: '/admin/customers', icon: <Users size={18} /> }
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FAF6EE] border-r border-[#F9C7CD]/30 pt-6">
      {/* Brand Title */}
      <div className="px-6 pb-6 border-b border-[#F9C7CD]/20 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-serif text-[#3B2F2F]">{constants.brandName} Admin</h2>
          <span className="text-[9px] tracking-widest text-[#8E7C74] uppercase font-bold">Store Management</span>
        </div>
        <button className="lg:hidden p-1 text-[#5A4E48] hover:bg-[#FFF0F2] rounded-full" onClick={() => setIsSidebarOpen(false)}>
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                isActive 
                  ? 'bg-[#9A4E5A] text-white shadow-sm' 
                  : 'text-[#5A4E48] hover:bg-[#FFF0F2] hover:text-[#9A4E5A]'
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer Controls */}
      <div className="p-4 border-t border-[#F9C7CD]/20 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-[#4A6B5D] hover:bg-[#E2ECE9] transition-colors"
        >
          <Store size={18} />
          Go To Store
        </Link>
        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold text-[#9A4E5A] hover:bg-[#FFF0F2] transition-colors"
        >
          <LogOut size={18} />
          Logout Admin
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FCFBF7] flex">
      {/* Desktop Sidebar (lg Screen and above) */}
      <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Admin Header */}
        <header className="bg-white border-b border-[#F9C7CD]/20 h-16 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-full hover:bg-[#FFF0F2] text-[#5A4E48]"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-lg font-bold font-serif text-[#3B2F2F] hidden sm:block">
              {navItems.find((n) => n.path === location.pathname)?.name || 'Admin Management'}
            </h1>
          </div>
          
          {/* Admin User badge */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-[#3B2F2F]">{currentUser.name}</p>
              <p className="text-[10px] text-[#4A6B5D] font-semibold flex items-center justify-end gap-1"><UserCheck size={10} /> Authorized System Admin</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#E2ECE9] flex items-center justify-center font-bold text-[#4A6B5D] border border-[#4A6B5D]/20">
              M
            </div>
          </div>
        </header>

        {/* Dashboard Work Area */}
        <main className="p-6 md:p-8 flex-grow">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="max-w-7xl mx-auto"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Mobile Drawer (Sidebar) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-64 z-50 shadow-2xl lg:hidden"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
