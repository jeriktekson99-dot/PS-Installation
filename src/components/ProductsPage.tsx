import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSyncDb, useSyncCategories, idToNumber, getImageUrl } from '../sync';
import { 
  ArrowRight, 
  ArrowLeftCircle, 
  ArrowRightCircle, 
  Check, 
  Sun, 
  Zap, 
  Cpu, 
  ShieldCheck, 
  Settings, 
  Wrench, 
  Layers, 
  Inbox, 
  CheckCircle,
  HelpCircle,
  Info,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Star
} from 'lucide-react';


interface ProductsPageProps {
  onStartConsultation: () => void;
  onSelectProduct: (id: number) => void;
  onExploreServices?: () => void;
}

interface ProductItem {
  id: number;
  name: string;
  category: string;
  classification: string;
  specs: string[];
  imageUrl: string;
  price: string;
  rating: number;
  unitsSold: number;
  numericPrice: number;
}

export default function ProductsPage({ onStartConsultation, onSelectProduct, onExploreServices }: ProductsPageProps) {
  // Page state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  // Selected categories state
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Search filter query state
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sorting state: Highest - Lowest, Lowest to Highest, Top Sales, Latest
  const [sortBy, setSortBy] = useState<string>('Latest');

  // Recently Viewed state tracking
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<number[]>([]);

  // Load recently viewed from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('powershift_recently_viewed_products');
      if (stored) {
        setRecentlyViewedIds(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Error loading recently viewed products:", err);
    }
  }, []);

  const handleSelectProduct = (id: number) => {
    try {
      const stored = localStorage.getItem('powershift_recently_viewed_products');
      let ids: number[] = stored ? JSON.parse(stored) : [];
      ids = [id, ...ids.filter(x => x !== id)].slice(0, 5); // limit to 5
      localStorage.setItem('powershift_recently_viewed_products', JSON.stringify(ids));
      setRecentlyViewedIds(ids);
    } catch (err) {
      console.error("Error updating recently viewed products:", err);
    }
    onSelectProduct(id);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (pageNum: number) => {
    setCurrentPage(pageNum);
    const element = document.getElementById('products-grid-start');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // No active inquiry form states needed

  const { db } = useSyncDb();
  const { categories } = useSyncCategories();

  // Dynamically map admin database products to frontend ProductItem structures
  const products: ProductItem[] = useMemo(() => {
    return db.products.map(p => {
      let specs: string[] = ["Availability: " + p.status, "Location: " + p.location, "In Stock: " + p.stock];
      if (p.description) {
        try {
          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = p.description;
          const lis = tempDiv.getElementsByTagName('li');
          if (lis.length > 0) {
            specs = Array.from(lis).map(li => li.textContent || '');
          }
        } catch (err) {
          console.error("Error parsing description specs:", err);
        }
      }

      const numId = idToNumber(p.id);

      // Calculate stable numeric price
      const cleanPrice = (p.price || '').replace(/[^0-9]/g, '');
      const parsedPrice = parseInt(cleanPrice, 10);
      const numericPrice = isNaN(parsedPrice) ? 0 : parsedPrice;

      // Stable ratings based on product id
      const ratingOptions = [4.9, 4.8, 5.0, 4.7];
      const rating = ratingOptions[numId % ratingOptions.length];

      // Stable units sold counts based on product id
      const salesOptions = [1420, 850, 3210, 412, 1950, 680];
      const unitsSold = salesOptions[numId % salesOptions.length];

      return {
        id: numId,
        name: p.name,
        category: p.category,
        classification: p.status === "IN STOCK" ? "Available Tier-1" : p.status,
        specs: specs,
        imageUrl: (p.images && p.images.length > 0) ? getImageUrl(p.images[0]) : "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
        price: p.price || "Contact Us",
        rating: rating,
        unitsSold: unitsSold,
        numericPrice: numericPrice
      };
    });
  }, [db.products]);

  // Popular Hardware List Widget data (3 items)
  const popularHardware = useMemo(() => {
    return products.slice(0, 3).map((p) => ({
      id: p.id,
      name: p.name,
      class: p.classification,
      img: p.imageUrl
    }));
  }, [products]);

  // Recently Viewed Products (Up to 5 items)
  const recentlyViewed = useMemo(() => {
    return recentlyViewedIds
      .map(id => products.find(p => p.id === id))
      .filter((p): p is ProductItem => !!p)
      .slice(0, 5);
  }, [recentlyViewedIds, products]);

  // Load category filter list dynamically from active taxonomy categories
  const categoriesList = useMemo(() => {
    return categories.products
      .filter(c => c.active)
      .map(c => c.name);
  }, [categories.products]);

  // Filter and sort products by selected categories, search query, and sort type
  const filteredProducts = useMemo(() => {
    let result = products;
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.classification.toLowerCase().includes(query) ||
        p.specs.some(s => s.toLowerCase().includes(query))
      );
    }

    // Sort order: Highest - Lowest, Lowest to Highest, Top Sales, Latest
    if (sortBy === 'Highest - Lowest') {
      result = [...result].sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortBy === 'Lowest to Highest') {
      result = [...result].sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === 'Top Sales') {
      result = [...result].sort((a, b) => b.unitsSold - a.unitsSold);
    } else if (sortBy === 'Latest') {
      // Newer items have higher ids
      result = [...result].sort((a, b) => b.id - a.id);
    }

    return result;
  }, [products, selectedCategories, searchQuery, sortBy]);

  // Paginated products
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  // Adjust page number if filtered list shrinks
  React.useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const handleCategoryToggle = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
    setCurrentPage(1); // reset to page 1 upon filtering change
  };

  const selectProductForMessage = (prodName: string) => {
    // Redirect to the interactive procurement consultation planner
    onStartConsultation();
  };

  return (
    <div className="font-sans antialiased text-stone-900 bg-stone-50 min-h-screen">
      
      {/* 1. HERO / BANNER SECTION */}
      <section className="relative min-h-[50vh] flex items-center bg-forest-950 overflow-hidden py-16 sm:py-24 border-b border-forest-900">
        
        {/* Full-width background display showcasing high-capacity solar tracking arrays under clear lighting */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1500&q=80"
            alt="High-capacity solar tracking arrays"
            className="w-full h-full object-cover object-center opacity-45 scale-102 select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent opacity-80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-left"
          >
            <span className="inline-flex items-center gap-2 text-solar-yellow-400 text-xs font-mono font-black tracking-widest uppercase mb-6 select-none">
              <Zap className="w-3.5 h-3.5 fill-solar-yellow-400 text-solar-yellow-400 shrink-0" />
              <span>INDUSTRIAL-GRADE CATALOG</span>
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none mb-6 uppercase">
              Products Catalog
            </h1>
            <p className="text-stone-300 font-sans text-base sm:text-lg lg:text-xl leading-relaxed font-light max-w-xl md:max-w-2xl">
              Industrial-grade solar hardware engineered for maximum yield, structural resilience, and long-term peak performance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. ASYMMETRICAL CONTENT SPLIT (Layout: 2-Column Main Section) */}
      <section id="products-grid-start" className="py-12 sm:py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
          
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            
            {/* MAIN CATALOG COLUMN (Left Side - 70% Width) */}
            <div className="w-full lg:w-[70%] flex flex-col space-y-6">
              
              {/* Top Bar: Search, Category, and Sorting Dropdowns Split Container */}
              <div className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col md:flex-row items-end gap-4 shadow-sm">
                
                {/* Search Input (40% Desktop, 100% Mobile) */}
                <div className="w-full md:w-[40%] space-y-1.5 text-left">
                  <label className="block text-[10px] font-mono font-black text-stone-500 uppercase tracking-widest">
                    Search Hardware
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={handleSearchChange}
                      placeholder="Search hardware..."
                      className="w-full bg-stone-50 border border-stone-200 hover:border-forest-700 text-stone-850 pl-10 pr-12 py-2.5 rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-forest-900 focus:bg-white transition-all placeholder:text-stone-400 placeholder:font-normal"
                    />
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400">
                      <Search className="w-4 h-4" />
                    </div>
                    {searchQuery && (
                      <button
                        onClick={() => { setSearchQuery(''); setCurrentPage(1); }}
                        className="absolute inset-y-0 right-3 flex items-center text-stone-400 hover:text-stone-700 font-mono text-[10px] font-black uppercase cursor-pointer"
                      >
                        CLEAR
                      </button>
                    )}
                  </div>
                </div>

                {/* Category Dropdown (30% Desktop, 100% Mobile) */}
                <div className="w-full md:w-[30%] space-y-1.5 text-left">
                  <label className="block text-[10px] font-mono font-black text-stone-500 uppercase tracking-widest">
                    Hardware Category
                  </label>
                  <div className="relative">
                    <select
                      value={selectedCategories.length === 1 ? selectedCategories[0] : (selectedCategories.length === 0 ? "" : "multiple")}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "multiple") {
                          // Maintain multiple filter
                        } else if (val === "") {
                          setSelectedCategories([]);
                        } else {
                          setSelectedCategories([val]);
                        }
                        setCurrentPage(1);
                      }}
                      className="w-full bg-stone-50 border border-stone-200 hover:border-forest-700 text-stone-850 px-3.5 py-2.5 rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-forest-900 focus:bg-white transition-all cursor-pointer appearance-none"
                    >
                      <option value="">All Categories</option>
                      {categoriesList.map((cat, idx) => (
                        <option key={idx} value={cat}>{cat}</option>
                      ))}
                      {selectedCategories.length > 1 && (
                        <option value="multiple" disabled>Multiple Selected ({selectedCategories.length})</option>
                      )}
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-600">
                      <SlidersHorizontal className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Sorting Dropdown (30% Desktop, 100% Mobile) */}
                <div className="w-full md:w-[30%] space-y-1.5 text-left">
                  <label className="block text-[10px] font-mono font-black text-stone-500 uppercase tracking-widest">
                    Sort By
                  </label>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full bg-stone-50 border border-stone-200 hover:border-forest-700 text-stone-850 px-3.5 py-2.5 rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-forest-900 focus:bg-white transition-all cursor-pointer appearance-none"
                    >
                      <option value="Latest">Latest</option>
                      <option value="Highest - Lowest">Highest - Lowest</option>
                      <option value="Lowest to Highest">Lowest to Highest</option>
                      <option value="Top Sales">Top Sales</option>
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-600">
                      <SlidersHorizontal className="w-4 h-4" />
                    </div>
                  </div>
                </div>

              </div>

              {/* No items fallback state */}
              {filteredProducts.length === 0 && (
                <div className="bg-white border rounded-3xl p-16 text-center text-stone-500 border-stone-200 shadow-sm space-y-4">
                  <Inbox className="w-12 h-12 text-stone-300 mx-auto" />
                  <div>
                    <h3 className="font-display font-black text-lg text-forest-950 leading-tight">No matching hardware components</h3>
                    <p className="text-xs text-stone-500 mt-1 max-w-md mx-auto">Please try clear or uncheck some filter boxes on the right to view Powershift's entire Tier-1 industrial catalog.</p>
                  </div>
                  <button
                    onClick={() => setSelectedCategories([])}
                    className="mt-4 px-4 py-2 border border-stone-300 font-mono text-xs font-bold text-forest-950 rounded-xl hover:bg-stone-50 uppercase tracking-widest cursor-pointer"
                  >
                    RESET CATEGORY FILTERS
                  </button>
                </div>
              )}

              {/* Product Grid: Uniform 2-column layout on tablet/desktop, collapsing to 1 on mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <AnimatePresence mode="wait">
                  {currentProducts.map((p, idx) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="bg-white rounded-3xl border border-stone-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group select-none"
                    >
                      {/* Container design: Image */}
                      <div 
                        onClick={() => handleSelectProduct(p.id)}
                        className="relative aspect-[4/3.3] bg-stone-100 overflow-hidden border-b border-stone-100 cursor-pointer"
                      >
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Content block section: Title Only */}
                      <div className="p-5 text-left flex-grow flex flex-col justify-between">
                        <h3 
                          onClick={() => handleSelectProduct(p.id)}
                          className="font-display font-black text-sm sm:text-base text-forest-950 leading-snug hover:text-solar-yellow-600 transition-colors cursor-pointer line-clamp-2"
                        >
                          {p.name}
                        </h3>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Dynamic Design-Aligned Pagination Bar */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center items-center gap-2 pt-6 border-t border-stone-200/60 w-full">
                  <button
                    onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-stone-600 hover:text-forest-950 hover:border-forest-900 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-stone-600 disabled:hover:border-stone-200 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm active:scale-95 disabled:active:scale-100"
                    title="Previous Page"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`w-10 h-10 rounded-xl font-mono text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm active:scale-95 ${
                        currentPage === pageNum
                          ? 'bg-forest-950 text-white border border-forest-950'
                          : 'bg-white text-stone-600 border border-stone-200 hover:text-forest-950 hover:border-forest-900'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-stone-600 hover:text-forest-950 hover:border-forest-900 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-stone-600 disabled:hover:border-stone-200 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm active:scale-95 disabled:active:scale-100"
                    title="Next Page"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

            </div>

            {/* INTERACTIVE FILTER SIDEBAR (Right Side - 30% Width) */}
            <div className="w-full lg:w-[30%] space-y-6">

              {/* Widget 3 (Product Categories Checklist) - Functional filter toggle navigation */}
              <div className="bg-white border-2 border-forest-950/90 rounded-2xl overflow-hidden shadow-xs">
                
                {/* Info Card Header */}
                <div className="bg-forest-950 p-5 border-b-2 border-solar-yellow-500 text-left">
                  <span className="text-solar-yellow-500 font-mono text-[11px] font-black tracking-widest block uppercase mb-1.5">
                    HARDWARE SECTOR FILTERS
                  </span>
                  <h3 className="font-display font-black text-lg tracking-tight leading-none text-white">
                    Product Categories
                  </h3>
                </div>

                <div className="p-5 space-y-3 text-left">
                  {categoriesList.map((cat, idx) => {
                    const isChecked = selectedCategories.includes(cat);
                    return (
                      <button
                        key={idx}
                        onClick={() => handleCategoryToggle(cat)}
                        className="w-full flex items-center gap-3.5 py-2 border-b border-stone-100 last:border-b-0 text-left cursor-pointer group/cat select-none"
                      >
                        <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all ${
                          isChecked
                            ? 'bg-forest-950 border-forest-950 text-solar-yellow-500 shadow-xs'
                            : 'bg-white border-stone-300 group-hover/cat:border-forest-750'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3.5]" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className={`font-display font-black text-sm leading-tight block truncate transition-colors ${
                            isChecked ? 'text-forest-950 font-black' : 'text-stone-850 group-hover/cat:text-forest-950'
                          }`}>
                            {cat}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedCategories.length > 0 && (
                  <div className="px-5 pb-5">
                    <button
                      onClick={() => {
                        setSelectedCategories([]);
                        setCurrentPage(1);
                      }}
                      className="w-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-mono text-[10px] font-black uppercase py-2 rounded-xl tracking-wider transition-all cursor-pointer text-center"
                    >
                      CLEAR SELECTED FILTERS ({selectedCategories.length})
                    </button>
                  </div>
                )}
              </div>

              {/* Widget 1 (Popular Hardware List) */}
              <div className="bg-white border-2 border-forest-950/90 rounded-2xl overflow-hidden shadow-xs">
                
                {/* Info Card Header */}
                <div className="bg-forest-950 p-5 border-b-2 border-solar-yellow-500 text-left">
                  <span className="text-solar-yellow-500 font-mono text-[11px] font-black tracking-widest block uppercase mb-1.5">
                    DEPLOYMENT FAVORITES
                  </span>
                  <h3 className="font-display font-black text-lg tracking-tight leading-none text-white">
                    Popular Hardware
                  </h3>
                </div>

                <div className="p-5 space-y-4 text-left">
                  {popularHardware.map(pop => (
                    <button
                      key={pop.id}
                      onClick={() => handleSelectProduct(pop.id)}
                      className="w-full flex items-center gap-3.5 py-2 border-b border-stone-100 last:border-b-0 text-left cursor-pointer group/pop select-none"
                    >
                      <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-stone-150 bg-stone-100 flex items-center justify-center">
                        <img
                          src={pop.img}
                          alt={pop.name}
                          className="w-full h-full object-cover group-hover/pop:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="font-display font-black text-sm text-stone-900 block leading-tight truncate group-hover/pop:text-solar-yellow-600 transition-colors">
                          {pop.name}
                        </span>
                        <span className="text-xs text-stone-500 font-light font-sans block truncate mt-0.5">
                          {pop.class}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Widget 2 (Recently Viewed Products) */}
              {recentlyViewed.length > 0 && (
                <div className="bg-white border-2 border-forest-950/90 rounded-2xl overflow-hidden shadow-xs">
                  
                  {/* Info Card Header */}
                  <div className="bg-forest-950 p-5 border-b-2 border-solar-yellow-500 text-left">
                    <span className="text-solar-yellow-500 font-mono text-[11px] font-black tracking-widest block uppercase mb-1.5">
                      RECENTLY VIEWED
                    </span>
                    <h3 className="font-display font-black text-lg tracking-tight leading-none text-white">
                      Recently Viewed Products
                    </h3>
                  </div>

                  <div className="p-5 space-y-4 text-left">
                    {recentlyViewed.map((gr) => (
                      <button
                        key={gr.id}
                        onClick={() => handleSelectProduct(gr.id)}
                        className="w-full flex items-center gap-3.5 py-2 border-b border-stone-100 last:border-b-0 text-left cursor-pointer group/rec select-none"
                      >
                        <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-stone-150 bg-stone-100 flex items-center justify-center">
                          <img
                            src={gr.imageUrl}
                            alt={gr.name}
                            className="w-full h-full object-cover group-hover/rec:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="font-display font-black text-sm text-stone-900 block leading-tight truncate group-hover/rec:text-solar-yellow-600 transition-colors">
                            {gr.name}
                          </span>
                          <span className="text-xs text-stone-500 font-light font-sans block truncate mt-0.5">
                            {gr.category}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      </section>



      {/* 3. BOTTOM CLOSING CTA SECTION */}
      <section className="relative bg-forest-950 text-white py-20 sm:py-24 border-t border-forest-800 overflow-hidden">
        {/* Full-width gradient-over-image background resembling hero section */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1600&q=80"
            alt="Ready to Work Together"
            className="w-full h-full object-cover object-center opacity-45 scale-102 select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent opacity-80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-6">
          <span className="inline-block text-solar-yellow-500 text-xs font-mono font-black tracking-widest uppercase">
            LET'S PARTNER
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-none mb-6">
            READY TO WORK TOGETHER?
          </h2>
          <p className="max-w-3xl text-stone-300 font-sans text-base sm:text-lg lg:text-xl font-light leading-relaxed">
            Whether it's a home solar installation or complex commercial systems, our team delivers absolute mathematical and electrical precision to your projects.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4">
            <button
              onClick={onStartConsultation}
              className="group inline-flex items-center gap-3 bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 px-8 py-4 rounded-xl font-display font-black text-base tracking-wider shadow-lg hover:shadow-solar-yellow-500/20 transition-all duration-300 transform active:scale-95 w-full sm:w-auto justify-center cursor-pointer"
            >
              <span>GET STARTED NOW</span>
              <ArrowRight className="w-5 h-5 text-forest-950 group-hover:translate-x-1 transition-transform" />
            </button>

            {onExploreServices && (
              <button
                onClick={onExploreServices}
                className="group inline-flex items-center gap-3 bg-transparent hover:bg-white/10 text-white border-2 border-white px-8 py-4 rounded-xl font-display font-black text-base tracking-wider transition-all duration-300 transform active:scale-95 w-full sm:w-auto justify-center cursor-pointer"
              >
                <span>EXPLORE OUR SERVICES</span>
              </button>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
