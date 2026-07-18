import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';
import { ProductCard } from '../../components/shop/ProductCard';
import { 
  Filter, 
  ChevronDown, 
  RotateCcw, 
  Grid, 
  SlidersHorizontal,
  X,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Shop: React.FC = () => {
  const { products, categories, loading } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  // Mobile filters toggle
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(1500); // Max range default
  const [sortBy, setSortBy] = useState<string>('default');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Sync state with URL query search parameters on mount/change
  useEffect(() => {
    const urlCat = searchParams.get('category');
    const urlSearch = searchParams.get('search');
    const urlSort = searchParams.get('sort');

    if (urlCat) setSelectedCategory(urlCat);
    else setSelectedCategory('All');

    if (urlSearch) setSearchQuery(urlSearch);
    else setSearchQuery('');

    if (urlSort) setSortBy(urlSort);
    else setSortBy('default');

    // Reset to page 1 on filter change
    setCurrentPage(1);
  }, [searchParams]);

  // Handle category selector
  const handleCategorySelect = (category: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (category === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', category);
    }
    setSearchParams(newParams);
  };

  // Handle Sort
  const handleSortChange = (sortVal: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (sortVal === 'default') {
      newParams.delete('sort');
    } else {
      newParams.set('sort', sortVal);
    }
    setSearchParams(newParams);
  };

  // Handle Search Input Submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (searchQuery.trim()) {
      newParams.set('search', searchQuery.trim());
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams);
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchParams({});
    setPriceRange(1500);
    setSearchQuery('');
  };

  // Filter and Sort Math computation (useMemo for performance)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.productName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Price range filter
    result = result.filter((p) => (p.offerPrice || p.price) <= priceRange);

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => (a.offerPrice || a.price) - (b.offerPrice || b.price));
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => (b.offerPrice || b.price) - (a.offerPrice || a.price));
    } else if (sortBy === 'name-az') {
      result.sort((a, b) => a.productName.localeCompare(b.productName));
    } else if (sortBy === 'name-za') {
      result.sort((a, b) => b.productName.localeCompare(a.productName));
    } else if (sortBy === 'newest') {
      // Dummy sorting by SKU or reverse order (assuming catalog order is newest first)
      result.reverse();
    }

    return result;
  }, [products, selectedCategory, searchQuery, priceRange, sortBy]);

  // Paginated Segment
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FCFBF7] flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-full border-4 border-[#9A4E5A]/20 border-t-[#9A4E5A] animate-spin" />
        <p className="text-sm font-semibold text-[#8E7C74] font-serif">Loading products catalog...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Title Header */}
      <div className="text-center md:text-left mb-8 md:mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F]">
          Moulshi Shop
        </h2>
        <p className="text-xs text-[#8E7C74] mt-1 font-semibold tracking-wider">
          Showing {filteredProducts.length} of {products.length} unique handcrafted items
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* ================= DESKTOP FILTERS SIDEBAR ================= */}
        <aside className="hidden lg:block bg-[#FAF6EE] border border-[#F9C7CD]/20 p-6 rounded-3xl sticky top-28 space-y-8 shadow-soft">
          <div className="flex items-center justify-between pb-3 border-b border-[#F9C7CD]/20">
            <h3 className="font-serif font-black text-lg text-[#3B2F2F] flex items-center gap-2">
              <Filter size={18} /> Filters
            </h3>
            <button 
              onClick={resetFilters} 
              className="text-xs font-bold text-[#9A4E5A] hover:underline flex items-center gap-1 select-none"
              title="Reset all filters"
            >
              <RotateCcw size={12} /> Clear All
            </button>
          </div>

          {/* Search box inside sidebar */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B2F2F]">Search catalog</h4>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input 
                type="text" 
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3 pr-9 py-2 bg-[#FCFBF7] border border-[#F9C7CD]/30 rounded-2xl text-xs text-[#2D2522] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A]"
              />
              <button 
                type="submit" 
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E7C74] hover:text-[#9A4E5A]"
              >
                <Search size={14} />
              </button>
            </form>
          </div>

          {/* Categories select list */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B2F2F]">Categories</h4>
            <div className="space-y-1.5 flex flex-col">
              <button
                onClick={() => handleCategorySelect('All')}
                className={`text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === 'All' 
                    ? 'bg-[#9A4E5A] text-white' 
                    : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
                }`}
              >
                All Categories ({products.length})
              </button>
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      selectedCategory === cat 
                        ? 'bg-[#9A4E5A] text-white' 
                        : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price filter slide-bar */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B2F2F]">Max Price</h4>
              <span className="text-xs font-bold text-[#9A4E5A]">₹{priceRange}</span>
            </div>
            <input
              type="range"
              min="20"
              max="1500"
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-[#9A4E5A] h-1.5 bg-[#FFF0F2] rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#8E7C74] font-semibold">
              <span>₹20</span>
              <span>₹1,500</span>
            </div>
          </div>
        </aside>

        {/* ================= PRODUCTS VIEWPORT ================= */}
        <section className="lg:col-span-3 space-y-6">
          
          {/* Controls Bar (Sort/Mobile Filter Toggle) */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[#FAF6EE] rounded-3xl border border-[#F9C7CD]/20 shadow-sm">
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              <button
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-1 px-4 py-2 bg-white hover:bg-[#FFF0F2] text-[#5A4E48] border border-[#F9C7CD]/20 rounded-2xl text-xs font-bold transition-all shadow-sm"
              >
                <SlidersHorizontal size={14} /> Filters
              </button>
              
              <div className="text-xs text-[#8E7C74] font-semibold hidden md:block">
                Showing <span className="text-[#3B2F2F] font-bold">{paginatedProducts.length}</span> of {filteredProducts.length} filtered results
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <label htmlFor="sortBy" className="text-xs font-semibold text-[#8E7C74]">Sort By:</label>
              <div className="relative">
                <select
                  id="sortBy"
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="appearance-none bg-white border border-[#F9C7CD]/20 rounded-2xl py-2 pl-4 pr-10 text-xs font-bold text-[#5A4E48] focus:outline-none focus:ring-1 focus:ring-[#9A4E5A] shadow-sm select-none cursor-pointer"
                >
                  <option value="default">Best Match</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name-az">Name: A to Z</option>
                  <option value="name-za">Name: Z to A</option>
                  <option value="newest">Newest Catalog</option>
                </select>
                <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8E7C74] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Active filter badges display */}
          {(selectedCategory !== 'All' || searchQuery.trim() || priceRange < 1500) && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#8E7C74] font-semibold">Active:</span>
              {selectedCategory !== 'All' && (
                <span className="bg-[#FFF0F2] text-[#9A4E5A] px-3 py-1 rounded-full border border-[#F9C7CD]/35 font-bold flex items-center gap-1 shadow-sm">
                  Category: {selectedCategory}
                  <button onClick={() => handleCategorySelect('All')} className="hover:text-[#3B2F2F] ml-0.5"><X size={12} /></button>
                </span>
              )}
              {searchQuery.trim() && (
                <span className="bg-[#FFF0F2] text-[#9A4E5A] px-3 py-1 rounded-full border border-[#F9C7CD]/35 font-bold flex items-center gap-1 shadow-sm">
                  Search: "{searchQuery}"
                  <button onClick={() => {
                    const newParams = new URLSearchParams(searchParams);
                    newParams.delete('search');
                    setSearchParams(newParams);
                  }} className="hover:text-[#3B2F2F] ml-0.5"><X size={12} /></button>
                </span>
              )}
              {priceRange < 1500 && (
                <span className="bg-[#FFF0F2] text-[#9A4E5A] px-3 py-1 rounded-full border border-[#F9C7CD]/35 font-bold flex items-center gap-1 shadow-sm">
                  Max price: ₹{priceRange}
                  <button onClick={() => setPriceRange(1500)} className="hover:text-[#3B2F2F] ml-0.5"><X size={12} /></button>
                </span>
              )}
            </div>
          )}

          {/* Grid of Product Cards */}
          {paginatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-4 bg-[#FAF6EE]/30 rounded-3xl border border-dashed border-[#F9C7CD]/30 max-w-lg mx-auto">
              <span className="text-3xl">🌸</span>
              <h3 className="font-serif font-black text-lg text-[#3B2F2F]">No products match your filters</h3>
              <p className="text-xs text-[#8E7C74] max-w-xs mx-auto leading-relaxed">
                Try searching for a different item name or resetting the category filter choices.
              </p>
              <button 
                onClick={resetFilters}
                className="px-6 py-2 bg-[#9A4E5A] hover:bg-[#9A4E5A]/90 text-white font-bold text-xs rounded-full shadow-sm transition-all"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-6">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="p-2.5 rounded-full bg-[#FAF6EE] text-[#5A4E48] hover:bg-[#FFF0F2] border border-[#F9C7CD]/20 shadow-sm disabled:opacity-40 disabled:hover:bg-[#FAF6EE] cursor-pointer"
              >
                <ChevronDown size={14} className="rotate-90" />
              </button>
              
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-9 h-9 rounded-full font-bold text-xs transition-all border shadow-sm ${
                    currentPage === i + 1
                      ? 'bg-[#9A4E5A] text-white border-[#9A4E5A]'
                      : 'bg-white text-[#5A4E48] border-[#F9C7CD]/20 hover:bg-[#FFF0F2]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="p-2.5 rounded-full bg-[#FAF6EE] text-[#5A4E48] hover:bg-[#FFF0F2] border border-[#F9C7CD]/20 shadow-sm disabled:opacity-40 disabled:hover:bg-[#FAF6EE] cursor-pointer"
              >
                <ChevronDown size={14} className="-rotate-90" />
              </button>
            </div>
          )}
        </section>
      </div>

      {/* ================= MOBILE FILTERS DRAWER ================= */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 right-0 w-80 bg-[#FCFBF7] z-50 p-6 flex flex-col lg:hidden shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#F9C7CD]/20 mb-6">
                <h3 className="font-serif font-black text-lg text-[#3B2F2F]">Shop Filters</h3>
                <button 
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="p-1 rounded-full hover:bg-[#FFF0F2] text-[#5A4E48]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 flex-grow">
                {/* Search */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B2F2F]">Search product</h4>
                  <form onSubmit={(e) => { handleSearchSubmit(e); setIsMobileFiltersOpen(false); }} className="relative">
                    <input 
                      type="text" 
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-3 pr-9 py-2.5 bg-white border border-[#F9C7CD]/35 rounded-2xl text-xs text-[#2D2522]"
                    />
                    <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E7C74]">
                      <Search size={14} />
                    </button>
                  </form>
                </div>

                {/* Categories */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B2F2F]">Categories</h4>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => { handleCategorySelect('All'); setIsMobileFiltersOpen(false); }}
                      className={`text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                        selectedCategory === 'All' ? 'bg-[#9A4E5A] text-white' : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
                      }`}
                    >
                      All Categories ({products.length})
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => { handleCategorySelect(cat); setIsMobileFiltersOpen(false); }}
                        className={`text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                          selectedCategory === cat ? 'bg-[#9A4E5A] text-white' : 'text-[#5A4E48] hover:bg-[#FFF0F2]'
                        }`}
                      >
                        {cat} ({products.filter((p) => p.category === cat).length})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="space-y-3 pb-8">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B2F2F]">Max Price</h4>
                    <span className="text-xs font-bold text-[#9A4E5A]">₹{priceRange}</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="1500"
                    step="10"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-[#9A4E5A] h-1.5 bg-[#FFF0F2] rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#8E7C74]">
                    <span>₹20</span>
                    <span>₹1,500</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F9C7CD]/20 flex gap-3">
                <button
                  onClick={() => { resetFilters(); setIsMobileFiltersOpen(false); }}
                  className="flex-1 py-3 text-center border border-[#9A4E5A]/35 text-[#9A4E5A] font-bold text-xs rounded-full hover:bg-[#FFF0F2] transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="flex-1 py-3 bg-[#9A4E5A] hover:bg-[#9A4E5A]/95 text-white font-bold text-xs text-center rounded-full shadow-sm"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
