import React, { useState } from 'react';
import {
  Heart,
  Scale,
  Bell,
  LineChart,
  ExternalLink,
  ShieldCheck,
  Star,
  ChevronDown,
  Info,
  Check
} from 'lucide-react';
import { Product } from '../data/products';
import { Language, TRANSLATIONS } from '../data/translations';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  isCompared: boolean;
  onToggleCompare: (productId: string) => void;
  onOpenPriceHistory: (product: Product) => void;
  onOpenPriceAlert: (product: Product) => void;
  language: Language;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  isCompared,
  onToggleCompare,
  onOpenPriceHistory,
  onOpenPriceAlert,
  language
}) => {
  const t = TRANSLATIONS[language];
  const [selectedStoreIndex, setSelectedStoreIndex] = useState(0);
  const [showPriceBreakdown, setShowPriceBreakdown] = useState(false);

  // Sorted stores by total price (lowest first)
  const sortedListings = [...product.storeListings].sort((a, b) => a.totalPrice - b.totalPrice);
  const bestListing = sortedListings[selectedStoreIndex] || sortedListings[0];
  const lowestPriceListing = sortedListings[0];
  const maxPriceListing = sortedListings[sortedListings.length - 1];

  const priceSavings = maxPriceListing.totalPrice - lowestPriceListing.totalPrice;

  return (
    <div className="group bg-gray-900/90 border border-gold-500/20 hover:border-gold-400/60 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-gold-glow flex flex-col justify-between relative">
      {/* Top Badges */}
      <div className="relative aspect-square overflow-hidden bg-gray-950">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-black/40"></div>

        {/* Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <span className="bg-gradient-to-r from-gold-600 to-amber-500 text-gray-950 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-md uppercase tracking-wider">
            {product.purity} • {product.metal}
          </span>
          {priceSavings > 0 && (
            <span className="bg-emerald-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-sm shadow-sm">
              Save up to ₹{priceSavings.toLocaleString()}
            </span>
          )}
        </div>

        {/* Top Right Action Icons */}
        <div className="absolute top-3 right-3 flex flex-col space-y-1.5 z-10">
          <button
            onClick={() => onToggleWishlist(product.id)}
            className={`p-2 rounded-full backdrop-blur-md transition shadow-md ${
              isWishlisted ? 'bg-rose-500 text-white' : 'bg-gray-900/80 text-gray-300 hover:text-rose-400'
            }`}
            title="Add to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={() => onToggleCompare(product.id)}
            className={`p-2 rounded-full backdrop-blur-md transition shadow-md ${
              isCompared ? 'bg-gold-500 text-gray-950 font-bold' : 'bg-gray-900/80 text-gray-300 hover:text-gold-400'
            }`}
            title="Add to Compare Matrix"
          >
            {isCompared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
          </button>
        </div>

        {/* Bottom Overlay Info */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center z-10">
          <span className="bg-gray-900/90 border border-gold-500/30 text-gold-300 text-xs px-2.5 py-1 rounded-full backdrop-blur-md font-semibold">
            {product.weightGrams} grams
          </span>

          <button
            onClick={() => onOpenPriceHistory(product)}
            className="bg-gray-900/90 hover:bg-gold-500/20 text-gold-400 text-xs px-2.5 py-1 rounded-full border border-gold-500/30 backdrop-blur-md flex items-center space-x-1 transition"
          >
            <LineChart className="w-3.5 h-3.5" />
            <span>Price Graph</span>
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span>{product.category} • {product.gender}</span>
            <div className="flex items-center text-amber-400 font-semibold bg-amber-400/10 px-1.5 py-0.5 rounded">
              <Star className="w-3 h-3 fill-current mr-1 text-amber-400" />
              <span>{bestListing.rating}</span>
              <span className="text-gray-400 text-[10px] ml-1">({bestListing.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-serif font-bold text-gray-100 text-sm line-clamp-2 group-hover:text-gold-300 transition">
            {product.title}
          </h3>
        </div>

        {/* Store Comparison Selector */}
        <div className="bg-gray-950/70 border border-gray-800 rounded-xl p-2.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400 font-medium">Compare Store Offers ({product.storeListings.length}):</span>
            <select
              value={selectedStoreIndex}
              onChange={(e) => setSelectedStoreIndex(Number(e.target.value))}
              className="bg-gray-900 text-gold-300 border border-gold-500/30 rounded px-2 py-0.5 text-xs font-semibold focus:outline-none cursor-pointer"
            >
              {sortedListings.map((store, idx) => (
                <option key={store.storeId} value={idx} className="bg-gray-900 text-white">
                  {store.storeName} - ₹{store.totalPrice.toLocaleString()} {idx === 0 ? '🏆 Best Deal' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Price & Offer Highlight */}
          <div className="flex items-baseline justify-between pt-1">
            <div>
              <div className="flex items-baseline space-x-2">
                <span className="text-xl font-bold text-white">
                  ₹{bestListing.totalPrice.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500 line-through">
                  ₹{bestListing.originalPrice.toLocaleString()}
                </span>
                <span className="text-xs font-bold text-emerald-400">
                  {bestListing.discountPct}% OFF
                </span>
              </div>
              <p className="text-[10px] text-gray-400 mt-0.5">
                Sold by <span className="text-gold-300 font-semibold">{bestListing.storeName}</span>
              </p>
            </div>

            <button
              onClick={() => setShowPriceBreakdown(!showPriceBreakdown)}
              className="text-[11px] text-gold-400 hover:underline flex items-center"
              title="View Making Charge & GST Breakdown"
            >
              <Info className="w-3.5 h-3.5 mr-0.5" />
              <span>Breakdown</span>
            </button>
          </div>

          {/* Price Breakdown Popover */}
          {showPriceBreakdown && (
            <div className="mt-2 pt-2 border-t border-gray-800 text-[11px] space-y-1 text-gray-300 bg-gray-900/90 p-2 rounded-lg">
              <div className="flex justify-between">
                <span>Base Gold/Metal Cost:</span>
                <span className="font-mono">₹{(bestListing.totalPrice - bestListing.makingChargesAmount - bestListing.gstAmount).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-amber-400">
                <span>Making Charges ({bestListing.makingChargesPct}%):</span>
                <span className="font-mono">+₹{bestListing.makingChargesAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>GST (3%):</span>
                <span className="font-mono">+₹{bestListing.gstAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-white border-t border-gray-700 pt-1">
                <span>Final Store Price:</span>
                <span className="text-gold-400 font-mono">₹{bestListing.totalPrice.toLocaleString()}</span>
              </div>
            </div>
          )}
        </div>

        {/* Store Offer Pill */}
        {bestListing.offers.length > 0 && (
          <div className="text-[11px] text-emerald-400 bg-emerald-950/30 border border-emerald-500/20 px-2.5 py-1 rounded-lg flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span className="truncate">{bestListing.offers[0]}</span>
          </div>
        )}

        {/* Card Action Buttons */}
        <div className="flex items-center space-x-2 pt-2">
          <button
            onClick={() => onOpenPriceAlert(product)}
            className="p-2.5 bg-gray-800 hover:bg-gold-500/20 text-gray-300 hover:text-gold-400 rounded-xl border border-gray-700 transition"
            title="Set Price Alert"
          >
            <Bell className="w-4 h-4" />
          </button>

          {/* Direct Affiliate Buy Link */}
          <a
            href={bestListing.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 hover:brightness-110 text-gray-950 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-gold-sm transition group/btn"
          >
            <span>{t.buyNow} ({bestListing.storeName})</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
};
