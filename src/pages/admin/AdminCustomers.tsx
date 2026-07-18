import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, Mail, Phone, Calendar } from 'lucide-react';

export const AdminCustomers: React.FC = () => {
  const { allUsers } = useAuth();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="pb-4 border-b border-[#F9C7CD]/20">
        <h2 className="text-xl font-bold font-serif text-[#3B2F2F]">Customer Database</h2>
        <span className="text-[10px] text-[#8E7C74] font-semibold uppercase tracking-wider">Review registered shoppers and purchase loyalty records</span>
      </div>

      {/* Main Table */}
      <div className="bg-white border border-[#F9C7CD]/20 rounded-[2.5rem] shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-medium">
            <thead>
              <tr className="text-[#8E7C74] uppercase text-[9px] border-b border-[#F9C7CD]/10 bg-[#FAF6EE]/50">
                <th className="px-6 py-4">Customer ID</th>
                <th className="px-6 py-4">Shopper Name</th>
                <th className="px-6 py-4">Email Address</th>
                <th className="px-6 py-4">Phone Number</th>
                <th className="px-6 py-4">Account Type</th>
                <th className="px-6 py-4 text-center">Orders Placed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F9C7CD]/10 text-[#5A4E48]">
              {allUsers.map((user) => (
                <tr key={user.id} className="hover:bg-[#FAF6EE]/30">
                  <td className="px-6 py-4 font-semibold text-[#8E7C74]">{user.id}</td>
                  <td className="px-6 py-4 font-bold text-[#3B2F2F]">{user.name}</td>
                  <td className="px-6 py-4 font-semibold flex items-center gap-1.5 py-4">
                    <Mail size={12} className="text-[#8E7C74]" />
                    {user.email}
                  </td>
                  <td className="px-6 py-4">
                    {user.phone ? (
                      <span className="flex items-center gap-1">
                        <Phone size={12} className="text-[#8E7C74]" /> {user.phone}
                      </span>
                    ) : (
                      <span className="text-gray-300 italic">No number</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                      user.role === 'admin' 
                        ? 'bg-[#E2ECE9] text-[#4A6B5D] border border-[#4A6B5D]/10' 
                        : 'bg-[#FAF6EE] text-[#5A4E48] border border-[#FAF6EE]/50'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-[#9A4E5A]">
                    {user.role === 'admin' ? '—' : `${user.orders?.length || 0} checkouts`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
