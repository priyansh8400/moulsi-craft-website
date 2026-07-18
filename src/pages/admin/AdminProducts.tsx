import React, { useState } from 'react';
import { useProducts } from '../../context/ProductsContext';
import { Product } from '../../types';
import { Plus, Edit2, Trash2, X, AlertCircle } from 'lucide-react';

export const AdminProducts: React.FC = () => {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useProducts();

  // Mode state: 'list' | 'add' | 'edit'
  const [mode, setMode] = useState<'list' | 'add' | 'edit'>('list');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Clips');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [offerPrice, setOfferPrice] = useState<number | undefined>(undefined);
  const [stock, setStock] = useState(1);
  const [sku, setSku] = useState('');
  const [material, setMaterial] = useState('');
  const [colour, setColour] = useState('');
  const [size, setSize] = useState('');
  const [handmade, setHandmade] = useState(true);
  const [customizable, setCustomizable] = useState(false);
  const [careInstructions, setCareInstructions] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('3-5 business days');
  const [imagePath, setImagePath] = useState('');

  const resetForm = () => {
    setName('');
    setCategory('Clips');
    setDescription('');
    setPrice(0);
    setOfferPrice(undefined);
    setStock(1);
    setSku('');
    setMaterial('');
    setColour('');
    setSize('');
    setHandmade(true);
    setCustomizable(false);
    setCareInstructions('');
    setDeliveryTime('3-5 business days');
    setImagePath('');
    setSelectedProduct(null);
  };

  const handleCreateClick = () => {
    resetForm();
    setMode('add');
  };

  const handleEditClick = (p: Product) => {
    setSelectedProduct(p);
    setName(p.productName);
    setCategory(p.category);
    setDescription(p.description);
    setPrice(p.price);
    setOfferPrice(p.offerPrice);
    setStock(p.stock);
    setSku(p.sku);
    setMaterial(p.material || '');
    setColour(p.colour || '');
    setSize(p.size || '');
    setHandmade(p.handmade);
    setCustomizable(p.customizable);
    setCareInstructions(p.careInstructions || '');
    setDeliveryTime(p.deliveryTime || '3-5 business days');
    setImagePath(p.imagePath);
    setMode('edit');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !sku.trim() || !imagePath.trim()) {
      alert('Please fill out Name, SKU, and Image Path.');
      return;
    }

    const payload = {
      productName: name.trim(),
      category,
      description: description.trim(),
      price: Number(price),
      offerPrice: offerPrice ? Number(offerPrice) : undefined,
      stock: Number(stock),
      sku: sku.trim(),
      material: material.trim() || undefined,
      colour: colour.trim() || undefined,
      size: size.trim() || undefined,
      handmade,
      customizable,
      careInstructions: careInstructions.trim() || undefined,
      deliveryTime: deliveryTime.trim() || undefined,
      imagePath: imagePath.trim()
    };

    if (mode === 'add') {
      addProduct(payload);
    } else if (mode === 'edit' && selectedProduct) {
      updateProduct({
        ...payload,
        id: selectedProduct.id
      });
    }

    resetForm();
    setMode('list');
  };

  const handleDeleteClick = (productId: string) => {
    if (window.confirm('Are you sure you want to delete this handmade item? This resets in-memory defaults unless cached.')) {
      deleteProduct(productId);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header bar */}
      <div className="flex justify-between items-center pb-4 border-b border-[#F9C7CD]/20">
        <div>
          <h2 className="text-xl font-bold font-serif text-[#3B2F2F]">Shop Products list</h2>
          <span className="text-[10px] text-[#8E7C74] font-semibold uppercase tracking-wider">Catalog override manager</span>
        </div>
        {mode === 'list' && (
          <button
            onClick={handleCreateClick}
            className="flex items-center gap-1 px-4 py-2.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold text-xs rounded-full shadow-sm cursor-pointer select-none active:scale-95 transition-transform"
          >
            <Plus size={14} /> Add Product
          </button>
        )}
      </div>

      {/* ================= STATE 1: CREATE / EDIT FORM ================= */}
      {mode !== 'list' && (
        <form onSubmit={handleFormSubmit} className="bg-[#FAF6EE] border border-[#F9C7CD]/25 p-6 md:p-8 rounded-[2.5rem] space-y-6 shadow-soft max-w-4xl">
          <div className="flex justify-between items-center pb-2 border-b border-[#F9C7CD]/10">
            <h3 className="font-serif font-black text-lg text-[#3B2F2F]">
              {mode === 'add' ? 'Create Product Entry' : `Edit Product: ${selectedProduct?.productName}`}
            </h3>
            <button
              type="button"
              onClick={() => { resetForm(); setMode('list'); }}
              className="p-1 rounded-full hover:bg-white text-[#5A4E48]"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Column 1 */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Product Name *</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sunflower Clip" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs font-bold">
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8E7C74] uppercase">SKU Code *</label>
                <input type="text" required value={sku} onChange={(e) => setSku(e.target.value)} placeholder="e.g. MC-CLP-001" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Image relative Path *</label>
                <input type="text" required value={imagePath} onChange={(e) => setImagePath(e.target.value)} placeholder="e.g. images/clips/sunflower.jpg" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Price (₹) *</label>
                  <input type="number" required min="0" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Offer Price (₹)</label>
                  <input type="number" min="0" value={offerPrice || ''} onChange={(e) => setOfferPrice(e.target.value ? Number(e.target.value) : undefined)} placeholder="None" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Stock Level *</label>
                <input type="number" required min="0" value={stock} onChange={(e) => setStock(Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Core Material</label>
                <input type="text" value={material} onChange={(e) => setMaterial(e.target.value)} placeholder="e.g. Milk Cotton yarn" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Colour</label>
                  <input type="text" value={colour} onChange={(e) => setColour(e.target.value)} placeholder="Colour details" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Dimensions</label>
                  <input type="text" value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 2.5 inches" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                </div>
              </div>
            </div>

            {/* Column 3 */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Delivery Window</label>
                <input type="text" value={deliveryTime} onChange={(e) => setDeliveryTime(e.target.value)} placeholder="e.g. 3-5 business days" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A4E48] cursor-pointer">
                  <input type="checkbox" checked={handmade} onChange={(e) => setHandmade(e.target.checked)} className="accent-[#9A4E5A]" />
                  Handmade Item
                </label>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5A4E48] cursor-pointer">
                  <input type="checkbox" checked={customizable} onChange={(e) => setCustomizable(e.target.checked)} className="accent-[#9A4E5A]" />
                  Customizable Item
                </label>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Care Instructions</label>
                <input type="text" value={careInstructions} onChange={(e) => setCareInstructions(e.target.value)} placeholder="Spot clean dry, flat lay to dry..." className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>
            </div>

          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#8E7C74] uppercase">Product Description *</label>
            <textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Write description detail..." className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
          </div>

          <div className="p-3 bg-[#E2ECE9] text-[#4A6B5D] text-[10px] font-semibold rounded-2xl flex items-start gap-1.5 border border-[#4A6B5D]/15 leading-relaxed">
            <AlertCircle size={14} className="mt-0.5" />
            <span>Adding products updates the current local session cache. Drop images matching the relative path (e.g. `public/images/clips/new_item.jpg`) in the project directory for final static deployment.</span>
          </div>

          <div className="flex gap-3">
            <button type="submit" className="px-6 py-2.5 bg-[#9A4E5A] text-white font-bold text-xs rounded-full cursor-pointer">
              {mode === 'add' ? 'Add Product' : 'Save Changes'}
            </button>
            <button type="button" onClick={() => { resetForm(); setMode('list'); }} className="px-6 py-2.5 border border-[#8E7C74]/35 text-[#8E7C74] font-bold text-xs rounded-full">
              Cancel
            </button>
          </div>

        </form>
      )}

      {/* ================= STATE 2: PRODUCTS TABLE LIST ================= */}
      {mode === 'list' && (
        <div className="bg-white border border-[#F9C7CD]/20 rounded-[2.5rem] shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead>
                <tr className="text-[#8E7C74] uppercase text-[9px] border-b border-[#F9C7CD]/10 bg-[#FAF6EE]/50">
                  <th className="px-6 py-3.5">Thumbnail</th>
                  <th className="px-6 py-3.5">Product Name</th>
                  <th className="px-6 py-3.5">Category</th>
                  <th className="px-6 py-3.5">SKU</th>
                  <th className="px-6 py-3.5">Original Price</th>
                  <th className="px-6 py-3.5">Offer Price</th>
                  <th className="px-6 py-3.5">Stock</th>
                  <th className="px-6 py-3.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F9C7CD]/10 text-[#5A4E48]">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF6EE]/30">
                    <td className="px-6 py-3">
                      <div className="w-10 h-10 rounded-lg bg-[#FAF6EE] border border-[#F9C7CD]/10 overflow-hidden">
                        <img 
                          src={`/${p.imagePath}`} 
                          alt={p.productName} 
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" style="background:%23FAF6EE;"></svg>`;
                          }}
                          className="w-full h-full object-cover" 
                        />
                      </div>
                    </td>
                    <td className="px-6 py-3 font-bold text-[#3B2F2F] max-w-[180px] truncate" title={p.productName}>{p.productName}</td>
                    <td className="px-6 py-3 font-semibold">{p.category}</td>
                    <td className="px-6 py-3 font-semibold">{p.sku}</td>
                    <td className="px-6 py-3">₹{p.price}</td>
                    <td className="px-6 py-3 text-[#9A4E5A] font-bold">{p.offerPrice ? `₹${p.offerPrice}` : '—'}</td>
                    <td className="px-6 py-3">
                      <span className={`font-bold ${p.stock <= 15 ? 'text-[#9A4E5A] font-black' : 'text-[#4A6B5D]'}`}>
                        {p.stock} pcs
                      </span>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <div className="flex justify-center items-center gap-3">
                        <button 
                          onClick={() => handleEditClick(p)}
                          className="p-1.5 hover:bg-[#FFF0F2] text-[#5A4E48] hover:text-[#9A4E5A] rounded-full transition-colors"
                          title="Edit product"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(p.id)}
                          className="p-1.5 hover:bg-[#FFF0F2] text-[#8E7C74] hover:text-[#9A4E5A] rounded-full transition-colors"
                          title="Delete product"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
