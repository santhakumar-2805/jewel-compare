import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { GoldRateTicker } from './components/GoldRateTicker';
import { ProductCard } from './components/ProductCard';
import { FilterSidebar, FilterState } from './components/FilterSidebar';
import { CompareModal } from './components/CompareModal';
import { PriceHistoryModal } from './components/PriceHistoryModal';
import { PriceAlertModal } from './components/PriceAlertModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { AdminDashboard } from './components/AdminDashboard';
import { GoldRatesSection } from './components/GoldRatesSection';
import { OffersSection } from './components/OffersSection';

import { PRODUCTS, Product } from './data/products';
import { STORES } from './data/stores';
import { Language, TRANSLATIONS } from './data/translations';
import { CURRENT_RATES } from './data/rates';
import { Gem, Sparkles, Scale, ShieldCheck, Award, Heart, LineChart, ChevronRight, TrendingUp } from 'lucide-react';

export function App() {
  // Navigation & View
  const [activeView, setActiveView] = useState<'home' | 'rates' | 'offers' | 'wishlist'>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCity, setSelectedCity] = useState('Mumbai');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    metal: 'All',
    purity: [],
    maxPrice: 500000,
    maxWeight: 50,
    gender: [],
    stores: [],
    occasion: [],
    stoneType: []
  });

  // User States
  const [wishlist, setWishlist] = useState<string[]>(['prod-1', 'prod-2']);
  const [compareList, setCompareList] = useState<string[]>(['prod-1', 'prod-4']);

  // Modals
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedHistoryProduct, setSelectedHistoryProduct] = useState<Product | null>(null);
  const [selectedAlertProduct, setSelectedAlertProduct] = useState<Product | null>(null);

  const t = TRANSLATIONS[language];

  // Dark Mode Sync
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Reset Filters
  const handleResetFilters = () => {
    setFilters({
      category: 'All',
      metal: 'All',
      purity: [],
      maxPrice: 500000,
      maxWeight: 50,
      gender: [],
      stores: [],
      occasion: [],
      stoneType: []
    });
    setSearchQuery('');
  };

  // Toggle Wishlist
  const handleToggleWishlist = (id: string) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Toggle Compare
  const handleToggleCompare = (id: string) => {
    setCompareList(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        if (prev.length >= 4) {
          alert('You can compare up to 4 jewellery items side-by-side.');
          return prev;
        }
        return [...prev, id];
      }
    });
  };

  // Update Bullion Rates via Admin Panel
  const handleUpdateRates = (n24: number, n22: number, n18: number) => {
    CURRENT_RATES.gold24k = n24;
    CURRENT_RATES.gold22k = n22;
    CURRENT_RATES.gold18k = n18;
  };

  // Filtering Logic
  const filteredProducts = PRODUCTS.filter(product => {
    // Search Query Match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = product.title.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      const matchMetal = product.metal.toLowerCase().includes(q);
      const matchStore = product.storeListings.some(s => s.storeName.toLowerCase().includes(q));
      if (!matchTitle && !matchCat && !matchMetal && !matchStore) return false;
    }

    // Category
    if (filters.category !== 'All' && product.category !== filters.category) return false;

    // Purity
    if (filters.purity.length > 0 && !filters.purity.includes(product.purity)) return false;

    // Gender
    if (filters.gender.length > 0 && !filters.gender.includes(product.gender)) return false;

    // Occasion
    if (filters.occasion.length > 0 && !filters.occasion.includes(product.occasion)) return false;

    // Weight
    if (product.weightGrams > filters.maxWeight) return false;

    // Price
    const lowestPrice = Math.min(...product.storeListings.map(s => s.totalPrice));
    if (lowestPrice > filters.maxPrice) return false;

    // Store Filter
    if (filters.stores.length > 0) {
      const hasStore = product.storeListings.some(s => filters.stores.includes(s.storeId));
      if (!hasStore) return false;
    }

    return true;
  });

  const comparedProducts = PRODUCTS.filter(p => compareList.includes(p.id));
  const wishlistedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col font-sans">
      {/* Top Live Ticker */}
      <GoldRateTicker
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        language={language}
      />

      {/* Main Navbar */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        language={language}
        onLanguageChange={setLanguage}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        wishlistCount={wishlist.length}
        compareCount={compareList.length}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        activeView={activeView}
        onNavigate={setActiveView}
      />

      {/* Main App Content View Switcher */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {/* VIEW 1: RATES PAGE */}
        {activeView === 'rates' && (
          <GoldRatesSection
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            language={language}
          />
        )}

        {/* VIEW 2: OFFERS PAGE */}
        {activeView === 'offers' && <OffersSection />}

        {/* VIEW 3: WISHLIST PAGE */}
        {activeView === 'wishlist' && (
          <div className="space-y-6 py-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-white flex items-center space-x-2">
                  <Heart className="w-6 h-6 text-rose-500 fill-current" />
                  <span>My Saved Jewellery Wishlist ({wishlistedProducts.length})</span>
                </h1>
                <p className="text-xs text-gray-400 mt-1">Saved items receive automatic price drop notifications</p>
              </div>
              <button
                onClick={() => setActiveView('home')}
                className="text-xs text-gold-400 hover:underline"
              >
                Back to Catalogue
              </button>
            </div>

            {wishlistedProducts.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <Heart className="w-12 h-12 text-gray-600 mx-auto" />
                <h3 className="text-lg font-serif font-semibold text-gray-400">Your Wishlist is Empty</h3>
                <p className="text-xs text-gray-500">Tap the heart icon on any jewellery item to save it here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistedProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    isCompared={compareList.includes(product.id)}
                    onToggleCompare={handleToggleCompare}
                    onOpenPriceHistory={setSelectedHistoryProduct}
                    onOpenPriceAlert={setSelectedAlertProduct}
                    language={language}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: HOME & MAIN CATALOGUE */}
        {activeView === 'home' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="relative rounded-3xl bg-gradient-to-r from-obsidian-950 via-gray-900 to-obsidian-950 border border-gold-500/30 p-8 shadow-2xl overflow-hidden">
              <div className="absolute right-0 top-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="max-w-2xl relative z-10 space-y-4">
                <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/30 px-3 py-1 rounded-full text-gold-300 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>India's #1 Jewellery Price Intelligence Engine</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-serif font-black gold-text-shimmer leading-tight">
                  Compare Jewellery Prices Across 15+ Top Brands
                </h1>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Find the guaranteed lowest price on Gold Rings, Chains, Necklaces, Solitaires & Platinum Bands across <strong>Tanishq, Kalyan, Malabar Gold, Joyalukkas, CaratLane, BlueStone</strong> & more.
                </p>

                {/* Hero Feature Tags */}
                <div className="flex flex-wrap gap-3 pt-2 text-xs">
                  <div className="flex items-center space-x-1 text-gray-300 bg-gray-900/80 px-3 py-1.5 rounded-xl border border-gray-800">
                    <ShieldCheck className="w-4 h-4 text-gold-400" />
                    <span>BIS 916 Hallmark Assured</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-300 bg-gray-900/80 px-3 py-1.5 rounded-xl border border-gray-800">
                    <Scale className="w-4 h-4 text-amber-400" />
                    <span>Side-by-Side Making Charge Matrix</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-300 bg-gray-900/80 px-3 py-1.5 rounded-xl border border-gray-800">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span>Live 24K/22K Rate Sync</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Supported Store Brand Network Showcase */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="font-bold uppercase tracking-wider">Comparing Products From Major Stores:</span>
                <span>15 Verified Partners</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2.5">
                {STORES.slice(0, 8).map(store => (
                  <div
                    key={store.id}
                    onClick={() => {
                      setFilters(prev => ({ ...prev, stores: [store.id] }));
                    }}
                    className="bg-gray-900/80 border border-gray-800 hover:border-gold-500/40 p-2.5 rounded-xl text-center cursor-pointer transition group"
                  >
                    <span className="font-serif font-bold text-xs text-gray-200 group-hover:text-gold-400 truncate block">
                      {store.name}
                    </span>
                    <span className="text-[9px] text-amber-400 block font-mono mt-0.5">
                      Starts {store.makingChargeStarts} MC
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Catalog Grid + Filter Sidebar Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-2">
              {/* Left Column: Filter Sidebar */}
              <div className="lg:col-span-1">
                <FilterSidebar
                  filters={filters}
                  onFilterChange={setFilters}
                  onResetFilters={handleResetFilters}
                  language={language}
                />
              </div>

              {/* Right Column: Products Grid */}
              <div className="lg:col-span-3 space-y-4">
                {/* Results Header */}
                <div className="flex items-center justify-between bg-gray-900/80 border border-gray-800 p-4 rounded-2xl">
                  <div>
                    <h2 className="font-serif font-bold text-lg text-white">
                      {filters.category === 'All' ? 'All Jewellery Collections' : `${filters.category} Collection`}
                    </h2>
                    <p className="text-xs text-gray-400">
                      Showing {filteredProducts.length} items from lowest store price
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 text-xs">
                    <span className="text-gray-400">Sort by:</span>
                    <select className="bg-gray-950 text-gold-300 border border-gray-700 rounded-lg px-2.5 py-1 focus:outline-none cursor-pointer">
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="weight">Gold Weight</option>
                      <option value="discount">Highest Discount %</option>
                    </select>
                  </div>
                </div>

                {/* Product Grid */}
                {filteredProducts.length === 0 ? (
                  <div className="bg-gray-900/60 border border-gray-800 rounded-2xl text-center py-16 space-y-3">
                    <Gem className="w-12 h-12 text-gray-600 mx-auto" />
                    <h3 className="text-lg font-serif font-semibold text-gray-300">No Jewellery Items Match Your Filter</h3>
                    <p className="text-xs text-gray-500 max-w-sm mx-auto">
                      Try adjusting your price range, gold weight slider, or purity selection to see more products.
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs px-4 py-2 rounded-xl font-bold hover:bg-gold-500/20 transition"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        onToggleWishlist={handleToggleWishlist}
                        isCompared={compareList.includes(product.id)}
                        onToggleCompare={handleToggleCompare}
                        onOpenPriceHistory={setSelectedHistoryProduct}
                        onOpenPriceAlert={setSelectedAlertProduct}
                        language={language}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Compare Drawer Trigger (When items are selected) */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsCompareOpen(true)}
            className="bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 text-gray-950 font-bold px-5 py-3 rounded-full shadow-gold-glow flex items-center space-x-2 hover:scale-105 transition"
          >
            <Scale className="w-5 h-5" />
            <span>Compare Selected ({compareList.length}/4)</span>
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-obsidian-950 border-t border-gold-500/20 py-10 mt-16 text-xs text-gray-400">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <span className="text-xl font-serif font-black gold-text-shimmer">JewelCompare</span>
            <p className="text-xs text-gray-400 leading-relaxed">
              India's premier jewellery price aggregator and bullion intelligence platform. Compare real-time prices, making charges, and store policies across Tanishq, Kalyan, Malabar Gold, Joyalukkas, CaratLane, BlueStone and 15+ verified stores.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-sm mb-3">Jewellery Categories</h4>
            <ul className="space-y-2">
              <li><button onClick={() => { setSearchQuery('Gold Ring'); setActiveView('home'); }} className="hover:text-gold-400">Gold Rings (18K, 22K)</button></li>
              <li><button onClick={() => { setSearchQuery('Necklace'); setActiveView('home'); }} className="hover:text-gold-400">Bridal Gold Necklaces</button></li>
              <li><button onClick={() => { setSearchQuery('Diamond Ring'); setActiveView('home'); }} className="hover:text-gold-400">Solitaire Diamond Rings</button></li>
              <li><button onClick={() => { setSearchQuery('Platinum Ring'); setActiveView('home'); }} className="hover:text-gold-400">Platinum Bands</button></li>
              <li><button onClick={() => { setSearchQuery('Silver Items'); setActiveView('home'); }} className="hover:text-gold-400">Sterling 925 Silver Items</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-sm mb-3">Live Rates & Tools</h4>
            <ul className="space-y-2">
              <li><button onClick={() => setActiveView('rates')} className="hover:text-gold-400">Today's 24K Gold Rate</button></li>
              <li><button onClick={() => setActiveView('rates')} className="hover:text-gold-400">Today's 22K Gold Rate</button></li>
              <li><button onClick={() => setActiveView('rates')} className="hover:text-gold-400">City-wise Bullion Index</button></li>
              <li><button onClick={() => setIsAIOpen(true)} className="hover:text-gold-400">AI Wedding Budget Planner</button></li>
              <li><button onClick={() => setActiveView('offers')} className="hover:text-gold-400">Store Coupons & Deals</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-white text-sm mb-3">Legal & Affiliate Disclaimer</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              JewelCompare is an independent comparison platform. All product images, store trademarks (Tanishq, Kalyan, Malabar, etc.) belong to their respective owners. Every "Buy Now" link redirects to official partner stores via affiliate feeds. Prices update periodically.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-8 mt-8 border-t border-gray-900 flex justify-between items-center text-[11px] text-gray-500">
          <span>© 2026 JewelCompare Inc. All Rights Reserved.</span>
          <span>Designed with Luxury Gold Aesthetics</span>
        </div>
      </footer>

      {/* Modals */}
      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        comparedProducts={comparedProducts}
        onRemoveFromCompare={handleToggleCompare}
        onClearAll={() => setCompareList([])}
      />

      <PriceHistoryModal
        product={selectedHistoryProduct}
        isOpen={!!selectedHistoryProduct}
        onClose={() => setSelectedHistoryProduct(null)}
      />

      <PriceAlertModal
        product={selectedAlertProduct}
        isOpen={!!selectedAlertProduct}
        onClose={() => setSelectedAlertProduct(null)}
      />

      <AIAssistantModal
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        onSelectProduct={(p) => {
          setSelectedHistoryProduct(p);
          setActiveView('home');
        }}
      />

      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onUpdateRates={handleUpdateRates}
      />
    </div>
  );
}
