import React, { useState } from 'react';
import { useProducts } from '../../context/ProductsContext';
import { Product } from '../../types';
import { Boxes, Plus, Minus, Check, Save } from 'lucide-react';

export const AdminInventory: React.FC = () => {
  const { products, updateProduct } = useProducts();

  // Stock edit states
  const [stockEdits, setStockEdits] = useState<{ [key: string]: number }>({});
  const [savedStatus, setSavedStatus] = useState<{ [key: string]: boolean }>({});

  const handleStockInputChange = (productId: string, val: string) => {
    const num = val === '' ? 0 : Math.max(0, parseInt(val));
    setStockEdits((prev) => ({ ...prev, [productId]: num }));
  };

  const handleQuickAdjust = (p: Product, change: number) => {
    const currentEdit = stockEdits[p.id] !== undefined ? stockEdits[p.id] : p.stock;
    const nextVal = Math.max(0, currentEdit + change);
    setStockEdits((prev) => ({ ...prev, [p.id]: nextVal }));
  };

  const handleSaveStock = (p: Product) => {
    const finalStock = stockEdits[p.id] !== undefined ? stockEdits[p.id] : p.stock;
    
    // Save to context override
    updateProduct({
      ...p,
      stock: finalStock
    });

    setSavedStatus((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setSavedStatus((prev) => ({ ...prev, [p.id]: false }));
    }, 2000);
  };

  const lowStockList = products.filter((p) => p.stock <= 15);

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="pb-4 border-b border-[#F9C7CD]/20 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-serif text-[#3B2F2F]">Inventory Management</h2>
          <span className="text-[10px] text-[#8E7C74] font-semibold uppercase tracking-wider">Monitor and replenish craft stock levels</span>
        </div>
      </div>

      {/* Warnings Panel */}
      {lowStockList.length > 0 && (
        <div className="bg-[#FFF0F2] border border-[#9A4E5A]/20 p-5 rounded-3xl space-y-3 shadow-sm">
          <h3 className="text-xs font-bold text-[#9A4E5A] uppercase tracking-wider flex items-center gap-1.5">
            ⚠️ Low Stock Alert ({lowStockList.length} items)
          </h3>
          <p className="text-[10px] text-[#8E7C74] leading-relaxed font-semibold">
            Artisans should prioritize crafting the following high-demand collections before catalog items sell out.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {lowStockList.map((item) => (
              <span key={item.id} className="text-[10px] bg-white border border-[#9A4E5A]/15 text-[#9A4E5A] px-3 py-1 rounded-full font-bold shadow-sm">
                {item.productName} ({item.stock} left)
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Main Stock Table */}
      <div className="bg-white border border-[#F9C7CD]/20 rounded-[2.5rem] shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-medium">
            <thead>
              <tr className="text-[#8E7C74] uppercase text-[9px] border-b border-[#F9C7CD]/10 bg-[#FAF6EE]/50">
                <th className="px-6 py-3.5">Craft Item</th>
                <th className="px-6 py-3.5">SKU</th>
                <th className="px-6 py-3.5">Category</th>
                <th className="px-6 py-3.5 text-center">Status</th>
                <th className="px-6 py-3.5">Stock Level</th>
                <th className="px-6 py-3.5 text-center">Adjust Quantity</th>
                <th className="px-6 py-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F9C7CD]/10 text-[#5A4E48]">
              {products.map((p) => {
                const currentStock = stockEdits[p.id] !== undefined ? stockEdits[p.id] : p.stock;
                const isSaved = savedStatus[p.id];
                
                return (
                  <tr key={p.id} className="hover:bg-[#FAF6EE]/30">
                    <td className="px-6 py-4 font-bold text-[#3B2F2F]">{p.productName}</td>
                    <td className="px-6 py-4 font-semibold">{p.sku}</td>
                    <td className="px-6 py-4">{p.category}</td>
                    
                    <td className="px-6 py-4 text-center">
                      {p.stock === 0 ? (
                        <span className="bg-[#FFF0F2] text-[#9A4E5A] px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border border-[#9A4E5A]/10">Sold Out</span>
                      ) : p.stock <= 15 ? (
                        <span className="bg-amber-50 text-amber-600 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border border-amber-500/10">Low Stock</span>
                      ) : (
                        <span className="bg-[#E2ECE9] text-[#4A6B5D] px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border border-[#4A6B5D]/10">Healthy</span>
                      )}
                    </td>

                    <td className="px-6 py-4 font-bold">
                      <input 
                        type="number"
                        min="0"
                        value={currentStock}
                        onChange={(e) => handleStockInputChange(p.id, e.target.value)}
                        className={`w-16 px-2 py-1 bg-white border border-[#F9C7CD]/35 rounded-xl text-center text-xs font-bold ${
                          currentStock !== p.stock ? 'border-[#9A4E5A] text-[#9A4E5A]' : 'text-[#3B2F2F]'
                        }`}
                      />
                    </td>

                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-1">
                        <button 
                          onClick={() => handleQuickAdjust(p, -5)}
                          className="w-7 h-7 rounded-full bg-[#FAF6EE] text-[#5A4E48] hover:bg-[#FFF0F2] flex items-center justify-center font-bold text-[10px] border border-[#F9C7CD]/10 shadow-sm"
                          title="Subtract 5"
                        >
                          -5
                        </button>
                        <button 
                          onClick={() => handleQuickAdjust(p, -1)}
                          className="w-7 h-7 rounded-full bg-[#FAF6EE] text-[#5A4E48] hover:bg-[#FFF0F2] flex items-center justify-center font-bold text-xs border border-[#F9C7CD]/10 shadow-sm"
                          title="Subtract 1"
                        >
                          <Minus size={10} />
                        </button>
                        <button 
                          onClick={() => handleQuickAdjust(p, 1)}
                          className="w-7 h-7 rounded-full bg-[#FAF6EE] text-[#5A4E48] hover:bg-[#FFF0F2] flex items-center justify-center font-bold text-xs border border-[#F9C7CD]/10 shadow-sm"
                          title="Add 1"
                        >
                          <Plus size={10} />
                        </button>
                        <button 
                          onClick={() => handleQuickAdjust(p, 5)}
                          className="w-7 h-7 rounded-full bg-[#FAF6EE] text-[#5A4E48] hover:bg-[#FFF0F2] flex items-center justify-center font-bold text-[10px] border border-[#F9C7CD]/10 shadow-sm"
                          title="Add 5"
                        >
                          +5
                        </button>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <button
                        disabled={currentStock === p.stock}
                        onClick={() => handleSaveStock(p)}
                        className={`px-3 py-1.5 rounded-full font-bold text-[10px] flex items-center gap-1.5 mx-auto transition-all duration-300 shadow-sm select-none active:scale-95 ${
                          isSaved 
                            ? 'bg-[#4A6B5D] text-white'
                            : currentStock !== p.stock 
                              ? 'bg-[#9A4E5A] hover:bg-[#9A4E5A]/90 text-white cursor-pointer' 
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                        }`}
                      >
                        {isSaved ? <Check size={11} /> : <Save size={11} />}
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
