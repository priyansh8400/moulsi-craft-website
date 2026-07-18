import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductsContext';
import { 
  IndianRupee, 
  ShoppingBag, 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  Package, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { allOrders, allUsers } = useAuth();
  const { products } = useProducts();

  // Metrics calculation
  const totalSales = useMemo(() => {
    return allOrders.reduce((sum, order) => sum + order.total, 0);
  }, [allOrders]);

  const avgOrderValue = useMemo(() => {
    if (allOrders.length === 0) return 0;
    return Math.round(totalSales / allOrders.length);
  }, [allOrders, totalSales]);

  const lowStockCount = useMemo(() => {
    return products.filter((p) => p.stock <= 15).length;
  }, [products]);

  // Retrieve categories share count
  const categoriesShare = useMemo(() => {
    const counts: { [key: string]: number } = {};
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({
      name,
      count,
      percent: Math.round((count / products.length) * 100)
    })).sort((a, b) => b.count - a.count);
  }, [products]);

  // Low stock products details
  const lowStockItems = useMemo(() => {
    return products.filter((p) => p.stock <= 15).slice(0, 4);
  }, [products]);

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-[#FAF6EE] border border-[#F9C7CD]/25 p-6 md:p-8 rounded-[2.5rem] shadow-soft flex items-center justify-between flex-wrap gap-4">
        <div className="space-y-1">
          <h2 className="text-xl md:text-2xl font-serif font-black text-[#3B2F2F] flex items-center gap-1.5">
            <Sparkles size={20} className="text-[#9A4E5A] animate-pulse" /> Shop Operations Dashboard
          </h2>
          <p className="text-xs text-[#8E7C74] font-medium">
            Review live client sessions, adjust handmade stock, and trace checkout orders.
          </p>
        </div>
        <div className="text-[10px] font-bold text-[#4A6B5D] bg-[#E2ECE9] px-3.5 py-1.5 rounded-full border border-[#4A6B5D]/15">
          📅 Sandbox Active
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1: Sales */}
        <div className="bg-white border border-[#F9C7CD]/15 p-5 rounded-3xl shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E2ECE9] text-[#4A6B5D] flex items-center justify-center font-bold">
            <IndianRupee size={20} />
          </div>
          <div>
            <p className="text-[10px] text-[#8E7C74] font-bold uppercase tracking-wider">Gross Sales</p>
            <h4 className="text-xl font-serif font-black text-[#3B2F2F]">₹{totalSales}</h4>
          </div>
        </div>

        {/* Metric 2: Orders */}
        <div className="bg-white border border-[#F9C7CD]/15 p-5 rounded-3xl shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF0F2] text-[#9A4E5A] flex items-center justify-center font-bold">
            <ShoppingBag size={20} />
          </div>
          <div>
            <p className="text-[10px] text-[#8E7C74] font-bold uppercase tracking-wider">Total Orders</p>
            <h4 className="text-xl font-serif font-black text-[#3B2F2F]">{allOrders.length}</h4>
          </div>
        </div>

        {/* Metric 3: AOV */}
        <div className="bg-white border border-[#F9C7CD]/15 p-5 rounded-3xl shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF6EE] text-[#5A4E48] flex items-center justify-center font-bold">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-[10px] text-[#8E7C74] font-bold uppercase tracking-wider">Avg Order Value</p>
            <h4 className="text-xl font-serif font-black text-[#3B2F2F]">₹{avgOrderValue}</h4>
          </div>
        </div>

        {/* Metric 4: Low Stock */}
        <div className="bg-white border border-[#F9C7CD]/15 p-5 rounded-3xl shadow-soft flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${
            lowStockCount > 0 ? 'bg-[#FFF0F2] text-[#9A4E5A]' : 'bg-[#E2ECE9] text-[#4A6B5D]'
          }`}>
            <AlertTriangle size={20} />
          </div>
          <div>
            <p className="text-[10px] text-[#8E7C74] font-bold uppercase tracking-wider">Low Stock alerts</p>
            <h4 className="text-xl font-serif font-black text-[#3B2F2F]">{lowStockCount} items</h4>
          </div>
        </div>

      </div>

      {/* Charts & Warnings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Category distribution (7 cols) */}
        <div className="lg:col-span-7 bg-[#FAF6EE] border border-[#F9C7CD]/20 p-6 rounded-[2.5rem] shadow-soft space-y-6">
          <h3 className="font-serif font-bold text-base text-[#3B2F2F]">
            Product Catalog Distribution
          </h3>

          <div className="space-y-4">
            {categoriesShare.slice(0, 5).map((cat) => (
              <div key={cat.name} className="space-y-1.5 text-xs font-semibold text-[#5A4E48]">
                <div className="flex justify-between">
                  <span>{cat.name}</span>
                  <span className="text-[#3B2F2F] font-bold">{cat.count} products ({cat.percent}%)</span>
                </div>
                <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-[#F9C7CD]/10">
                  <div 
                    className="bg-[#9A4E5A] h-full rounded-full"
                    style={{ width: `${cat.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alerts (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#F9C7CD]/15 p-6 rounded-[2.5rem] shadow-soft flex flex-col justify-between">
          <div>
            <h3 className="font-serif font-bold text-base text-[#3B2F2F] mb-4 flex items-center gap-1">
              ⚠️ Low Stock Warning
            </h3>
            {lowStockItems.length > 0 ? (
              <div className="space-y-3">
                {lowStockItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs border-b border-[#F9C7CD]/10 pb-2">
                    <span className="text-[#8E7C74] font-medium truncate max-w-[180px]">{item.productName}</span>
                    <span className="text-[#9A4E5A] font-bold">{item.stock} left</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#4A6B5D] font-bold bg-[#E2ECE9] p-3 rounded-2xl text-center">
                ✅ All inventory levels are healthy!
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-[#F9C7CD]/10 text-right">
            <Link 
              to="/admin/inventory"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#9A4E5A] hover:underline"
            >
              Adjust Inventory <ArrowRight size={13} />
            </Link>
          </div>
        </div>

      </div>

      {/* Recent Orders List */}
      <div className="bg-white border border-[#F9C7CD]/15 p-6 rounded-[2.5rem] shadow-soft">
        <div className="flex justify-between items-center pb-3 border-b border-[#F9C7CD]/15 mb-4">
          <h3 className="font-serif font-bold text-base text-[#3B2F2F] flex items-center gap-1.5">
            <Package size={18} /> Recent Orders placed
          </h3>
          <Link to="/admin/orders" className="text-xs font-bold text-[#9A4E5A] hover:underline flex items-center gap-1">
            Manage All
          </Link>
        </div>

        {allOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead>
                <tr className="text-[#8E7C74] uppercase text-[9px] border-b border-[#F9C7CD]/10">
                  <th className="py-2 pb-3">Order ID</th>
                  <th className="py-2 pb-3">Date Placed</th>
                  <th className="py-2 pb-3">Recipient</th>
                  <th className="py-2 pb-3">Total Paid</th>
                  <th className="py-2 pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F9C7CD]/10 text-[#5A4E48]">
                {allOrders.slice(0, 5).map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FAF6EE]/30">
                    <td className="py-3 font-bold text-[#3B2F2F]">{ord.id}</td>
                    <td className="py-3">{ord.date}</td>
                    <td className="py-3">{ord.shippingAddress.fullName}</td>
                    <td className="py-3 font-bold text-[#9A4E5A]">₹{ord.total}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        ord.status === 'Delivered' ? 'bg-[#E2ECE9] text-[#4A6B5D]' : 'bg-[#FFF0F2] text-[#9A4E5A]'
                      }`}>
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-[#8E7C74] text-center py-6">🌸 No orders logged yet. Place checkouts in the shop!</p>
        )}
      </div>

    </div>
  );
};
