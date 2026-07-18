import React, { useState } from 'react';
import { useProducts } from '../../context/ProductsContext';
import { Banner } from '../../types';
import { Image as ImageIcon, Edit2, X, Check, Save } from 'lucide-react';

export const AdminBanners: React.FC = () => {
  const { banners, updateBanner } = useProducts();

  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  
  // Edit Form Fields
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imagePath, setImagePath] = useState('');
  const [link, setLink] = useState('');
  const [tag, setTag] = useState('');
  const [badge, setBadge] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleEditClick = (b: Banner) => {
    setEditingBanner(b);
    setTitle(b.title);
    setSubtitle(b.subtitle);
    setImagePath(b.imagePath);
    setLink(b.link);
    setTag(b.tag || '');
    setBadge(b.badge || '');
    setSaveSuccess(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner || !title.trim() || !imagePath.trim()) return;

    updateBanner({
      id: editingBanner.id,
      title: title.trim(),
      subtitle: subtitle.trim(),
      imagePath: imagePath.trim(),
      link: link.trim(),
      tag: tag.trim() || undefined,
      badge: badge.trim() || undefined
    });

    setSaveSuccess(true);
    setTimeout(() => {
      setEditingBanner(null);
      setSaveSuccess(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="pb-4 border-b border-[#F9C7CD]/20 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-serif text-[#3B2F2F]">Promotional Banners</h2>
          <span className="text-[10px] text-[#8E7C74] font-semibold uppercase tracking-wider">Configure home page hero slides</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= LEFT LIST OF BANNERS ================= */}
        <div className="lg:col-span-7 space-y-4">
          {banners.map((b) => (
            <div 
              key={b.id}
              className={`bg-white border p-5 rounded-3xl shadow-soft flex gap-4 items-center relative transition-all ${
                editingBanner?.id === b.id ? 'border-[#9A4E5A] ring-1 ring-[#9A4E5A]/25' : 'border-[#F9C7CD]/15'
              }`}
            >
              {/* Thumbnail */}
              <div className="w-16 h-16 bg-[#FAF6EE] rounded-xl overflow-hidden flex-shrink-0 border border-[#F9C7CD]/10">
                <img 
                  src={`/${b.imagePath}`} 
                  alt={b.title} 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" style="background:%23FAF6EE;"></svg>`;
                  }}
                  className="w-full h-full object-cover" 
                />
              </div>

              {/* Info details */}
              <div className="flex-grow min-w-0 pr-10 space-y-1">
                {b.badge && (
                  <span className="text-[8px] tracking-wider uppercase font-extrabold text-[#9A4E5A] bg-[#FFF0F2] px-2 py-0.5 rounded-full border border-[#F9C7CD]/30 inline-block">
                    {b.badge}
                  </span>
                )}
                <h4 className="font-serif font-bold text-sm text-[#3B2F2F] truncate">{b.title}</h4>
                <p className="text-[10px] text-[#8E7C74] leading-normal line-clamp-2">{b.subtitle}</p>
                <p className="text-[9px] text-[#4A6B5D] font-bold">Link: {b.link}</p>
              </div>

              <button
                onClick={() => handleEditClick(b)}
                className="absolute top-4 right-4 p-2 bg-[#FAF6EE] hover:bg-[#FFF0F2] text-[#5A4E48] hover:text-[#9A4E5A] rounded-full shadow-sm transition-colors border border-[#F9C7CD]/10"
                title="Edit slide"
              >
                <Edit2 size={13} />
              </button>
            </div>
          ))}
        </div>

        {/* ================= RIGHT EDIT FORM WINDOW ================= */}
        <div className="lg:col-span-5">
          {editingBanner ? (
            <form onSubmit={handleFormSubmit} className="bg-[#FAF6EE] border border-[#F9C7CD]/25 p-6 rounded-[2.5rem] space-y-4 shadow-soft">
              <div className="flex justify-between items-center pb-2 border-b border-[#F9C7CD]/10">
                <h3 className="font-serif font-bold text-sm text-[#3B2F2F] flex items-center gap-1">
                  <ImageIcon size={15} /> Modify Hero Slide
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingBanner(null)}
                  className="p-1 rounded-full hover:bg-white text-[#5A4E48]"
                >
                  <X size={16} />
                </button>
              </div>

              {saveSuccess && (
                <p className="p-2.5 bg-[#E2ECE9] border border-[#4A6B5D]/20 text-[#4A6B5D] text-[10px] font-bold rounded-xl flex items-center gap-1 animate-pulse">
                  <Check size={12} /> Slide details updated successfully!
                </p>
              )}

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Slide Title headline *</label>
                <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title headline" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Slide Subtitle description</label>
                <textarea rows={3} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Description paragraph" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Banner local path *</label>
                <input type="text" required value={imagePath} onChange={(e) => setImagePath(e.target.value)} placeholder="e.g. images/banners/hero1.jpg" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Button Link path</label>
                  <input type="text" value={link} onChange={(e) => setLink(e.target.value)} placeholder="/shop?category=..." className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#8E7C74] uppercase">Mini Badge text</label>
                  <input type="text" value={badge} onChange={(e) => setBadge(e.target.value)} placeholder="e.g. Handcrafted" className="w-full px-3 py-2 bg-white border border-[#F9C7CD]/35 rounded-xl text-xs" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold text-xs rounded-full shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save size={13} /> Save Slide Setup
              </button>
            </form>
          ) : (
            <div className="py-12 bg-white border border-dashed border-[#F9C7CD]/35 rounded-[2rem] text-center text-xs text-[#8E7C74] flex flex-col items-center justify-center gap-1.5">
              <ImageIcon size={20} className="text-[#8E7C74]/50" />
              <span>Select a slide edit icon on the left to configure.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
