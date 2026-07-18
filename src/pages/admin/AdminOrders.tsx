import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Order } from '../../types';
import { ClipboardList, ArrowRight, Eye, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminOrders: React.FC = () => {
  const { allOrders, updateOrderStatus } = useAuth();

  const handleStatusChange = (orderId: string, nextStatus: Order['status']) => {
    updateOrderStatus(orderId, nextStatus);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="pb-4 border-b border-[#F9C7CD]/20 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold font-serif text-[#3B2F2F]">Orders Manager</h2>
          <span className="text-[10px] text-[#8E7C74] font-semibold uppercase tracking-wider">Modify delivery stages and track buyer checkouts</span>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-[#F9C7CD]/20 rounded-[2.5rem] shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-medium">
            <thead>
              <tr className="text-[#8E7C74] uppercase text-[9px] border-b border-[#F9C7CD]/10 bg-[#FAF6EE]/50">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date Placed</th>
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Items Summary</th>
                <th className="px-6 py-4">Total Paid</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Adjust Status</th>
                <th className="px-6 py-4 text-center">Track</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F9C7CD]/10 text-[#5A4E48]">
              {allOrders.length > 0 ? (
                allOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FAF6EE]/30">
                    <td className="px-6 py-4 font-bold text-[#3B2F2F]">{ord.id}</td>
                    <td className="px-6 py-4 font-semibold text-[#8E7C74]">{ord.date}</td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-[#3B2F2F]">{ord.shippingAddress.fullName}</p>
                      <p className="text-[10px] text-[#8E7C74] font-medium leading-normal truncate max-w-[150px]" title={`${ord.shippingAddress.addressLine1}, ${ord.shippingAddress.city}`}>
                        {ord.shippingAddress.addressLine1}, {ord.shippingAddress.city}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold line-clamp-1 max-w-[180px]">
                        {ord.items.map((it) => `${it.productName} (x${it.quantity})`).join(', ')}
                      </p>
                      <p className="text-[9px] text-[#8E7C74]">Count: {ord.items.reduce((sum, i) => sum + i.quantity, 0)} items</p>
                    </td>
                    <td className="px-6 py-4 font-black text-[#9A4E5A]">₹{ord.total}</td>
                    <td className="px-6 py-4 font-bold uppercase text-[10px]">{ord.paymentMethod}</td>
                    
                    <td className="px-6 py-4">
                      <select
                        value={ord.status}
                        onChange={(e) => handleStatusChange(ord.id, e.target.value as any)}
                        className="bg-white border border-[#F9C7CD]/35 rounded-xl px-2.5 py-1 text-xs font-bold text-[#5A4E48] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] select-none cursor-pointer"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Handcrafting">Handcrafting</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                    
                    <td className="px-6 py-4 text-center">
                      <Link
                        to={`/order-tracking/${ord.id}`}
                        target="_blank"
                        className="p-1.5 hover:bg-[#FFF0F2] text-[#9A4E5A] rounded-full inline-block transition-colors"
                        title="View order tracking timeline page"
                      >
                        <Eye size={13} />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-xs text-[#8E7C74] bg-[#FAF6EE]/15">
                    🌸 No client orders logged on this sandbox. Go check out items to create log entries!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
