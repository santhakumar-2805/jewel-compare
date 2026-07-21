import React, { useState } from 'react';
import {
  Search,
  Gem,
  Heart,
  Scale,
  Sparkles,
  User,
  Tag,
  LineChart,
  ShieldCheck,
  Globe,
  Sun,
  Moon,
  LayoutDashboard,
  Bot
} from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  wishlistCount: number;
  compareCount: number;
  onOpenCompare: () => void;
  onOpenAI: () => void;
  onOpenAdmin: () => void;
  activeView: 'home' | 'rates' | 'offers' | 'wishlist';
  onNavigate: (view: 'home' | 'rates' | 'offers' | 'wishlist') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  language,
  onLanguageChange,
  darkMode,
  onToggleDarkMode,
  wishlistCount,
  compareCount,
  onOpenCompare,
  onOpenAI,
  onOpenAdmin,
  activeView,
  onNavigate
}) => {
  const t = TRANSLATIONS[language];
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const quickSearchTags = [
    'Gold Ring',
    'Chain',
    'Necklace',
    'Diamond Ring',
    'Bangles',
    'Platinum Ring',
    'Silver Items'
  ];

  return (
    <>
      <header className="bg-obsidian-900/90 backdrop-blur-md border-b border-gold-500/20 sticky top-9 z-40 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2 text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gold-600 via-gold-400 to-amber-200 p-0.5 shadow-gold-sm group-hover:shadow-gold-glow transition-all duration-300">
                <div className="w-full h-full bg-gray-950 rounded-[10px] flex items-center justify-center">
                  <Gem className="w-6 h-6 text-gold-400 animate-pulse" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-serif font-black tracking-wider gold-text-shimmer">
                  JewelCompare
                </span>
                <span className="block text-[10px] text-gold-400/80 font-medium tracking-wider uppercase">
                  Google Shopping for Jewellery
                </span>
              </div>
            </button>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl hidden md:block">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-10 pr-24 py-2.5 bg-gray-950/80 border border-gold-500/30 rounded-full text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20 transition-all shadow-inner"
                />
                <button
                  onClick={onOpenAI}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-gradient-to-r from-gold-600 to-amber-500 text-gray-950 font-semibold px-3 py-1.5 rounded-full text-xs flex items-center space-x-1 hover:brightness-110 transition shadow-sm"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Ask AI</span>
                </button>
              </div>
            </div>

            {/* Right Action Icons & Controls */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Language Selector */}
              <div className="relative flex items-center bg-gray-800/80 border border-gold-500/20 rounded-lg px-2 py-1 text-xs">
                <Globe className="w-3.5 h-3.5 text-gold-400 mr-1" />
                <select
                  value={language}
                  onChange={(e) => onLanguageChange(e.target.value as Language)}
                  className="bg-transparent text-gray-200 focus:outline-none cursor-pointer text-xs"
                >
                  <option value="en" className="bg-gray-900">English</option>
                  <option value="ta" className="bg-gray-900">தமிழ் (Tamil)</option>
                  <option value="hi" className="bg-gray-900">हिन्दी (Hindi)</option>
                </select>
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={onToggleDarkMode}
                className="p-2 text-gray-300 hover:text-gold-400 rounded-lg hover:bg-gray-800/60 transition"
                title="Toggle Theme"
              >
                {darkMode ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Compare Drawer Button */}
              <button
                onClick={onOpenCompare}
                className="relative p-2 text-gray-300 hover:text-gold-400 rounded-lg hover:bg-gray-800/60 transition flex items-center"
                title="Compare Matrix"
              >
                <Scale className="w-5 h-5 text-gold-400" />
                {compareCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-gray-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                    {compareCount}
                  </span>
                )}
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => onNavigate('wishlist')}
                className={`relative p-2 rounded-lg transition flex items-center ${
                  activeView === 'wishlist' ? 'text-gold-400 bg-gray-800' : 'text-gray-300 hover:text-gold-400 hover:bg-gray-800/60'
                }`}
                title={t.wishlist}
              >
                <Heart className="w-5 h-5 text-rose-400" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Login / User */}
              {userLoggedIn ? (
                <div className="flex items-center space-x-2 bg-gold-500/10 border border-gold-500/30 rounded-lg px-2.5 py-1 text-xs text-gold-300">
                  <User className="w-3.5 h-3.5" />
                  <span className="font-semibold">{userName || 'Santhosh'}</span>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-gold-500/10 border border-gold-500/30 hover:bg-gold-500/20 text-gold-300 font-semibold px-3 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 transition"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Login</span>
                </button>
              )}

              {/* Admin Button */}
              <button
                onClick={onOpenAdmin}
                className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white p-2 rounded-lg text-xs transition border border-gray-700"
                title="Admin Dashboard"
              >
                <LayoutDashboard className="w-4 h-4 text-amber-400" />
              </button>
            </div>
          </div>

          {/* Sub Navigation Bar */}
          <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-800/60 overflow-x-auto text-xs scrollbar-none">
            {/* View Links */}
            <div className="flex items-center space-x-6 font-medium">
              <button
                onClick={() => onNavigate('home')}
                className={`pb-1 transition flex items-center space-x-1 border-b-2 ${
                  activeView === 'home' ? 'text-gold-400 border-gold-400 font-bold' : 'text-gray-400 border-transparent hover:text-gray-200'
                }`}
              >
                <Gem className="w-3.5 h-3.5 mr-1" />
                <span>All Jewellery</span>
              </button>

              <button
                onClick={() => onNavigate('rates')}
                className={`pb-1 transition flex items-center space-x-1 border-b-2 ${
                  activeView === 'rates' ? 'text-gold-400 border-gold-400 font-bold' : 'text-gray-400 border-transparent hover:text-gray-200'
                }`}
              >
                <LineChart className="w-3.5 h-3.5 mr-1" />
                <span>{t.goldCalculator}</span>
              </button>

              <button
                onClick={() => onNavigate('offers')}
                className={`pb-1 transition flex items-center space-x-1 border-b-2 ${
                  activeView === 'offers' ? 'text-gold-400 border-gold-400 font-bold' : 'text-gray-400 border-transparent hover:text-gray-200'
                }`}
              >
                <Tag className="w-3.5 h-3.5 mr-1" />
                <span>{t.offersCoupons}</span>
              </button>

              <button
                onClick={onOpenAI}
                className="pb-1 text-amber-400 hover:text-gold-300 transition flex items-center space-x-1 border-b-2 border-transparent"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1 text-gold-400 animate-spin" />
                <span>AI Wedding & Budget Planner</span>
              </button>
            </div>

            {/* Quick Search Tag Pills */}
            <div className="hidden lg:flex items-center space-x-1.5 ml-4">
              <span className="text-[11px] text-gray-500 font-normal">Quick:</span>
              {quickSearchTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => onSearchChange(tag)}
                  className={`text-[11px] px-2 py-0.5 rounded-full transition border ${
                    searchQuery === tag
                      ? 'bg-gold-500 text-gray-950 font-bold border-gold-400'
                      : 'bg-gray-800/60 text-gray-400 hover:text-white hover:bg-gray-800 border-gray-700/50'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gold-500/30 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-gold-500/30">
                <Gem className="w-6 h-6 text-gold-400" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white">Welcome to JewelCompare</h3>
              <p className="text-xs text-gray-400 mt-1">Sign in to save price drop alerts, track wishlist & store rewards</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setUserLoggedIn(true);
                  setUserName('Santhosh (Google)');
                  setShowLoginModal(false);
                }}
                className="w-full py-2.5 px-4 bg-white text-gray-900 rounded-xl font-semibold text-sm flex items-center justify-center space-x-2 hover:bg-gray-100 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-800"></div></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-gray-900 px-2 text-gray-500">Or Email</span></div>
              </div>

              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-gold-500 focus:outline-none"
              />
              <button
                onClick={() => {
                  setUserLoggedIn(true);
                  setUserName('Jewellery Collector');
                  setShowLoginModal(false);
                }}
                className="w-full py-2.5 bg-gradient-to-r from-gold-600 to-amber-500 text-gray-950 font-bold rounded-xl text-sm hover:brightness-110 transition shadow-gold-sm"
              >
                Sign In / Register
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
