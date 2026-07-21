import React from 'react';
import { Filter, RotateCcw, Check, Sparkles } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';
import { STORES } from '../data/stores';

export interface FilterState {
  category: string;
  metal: string;
  purity: string[];
  maxPrice: number;
  maxWeight: number;
  gender: string[];
  stores: string[];
  occasion: string[];
  stoneType: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onResetFilters: () => void;
  language: Language;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  language
}) => {
  const t = TRANSLATIONS[language];

  const categories = [
    'All',
    'Gold Ring',
    'Chain',
    'Necklace',
    'Bracelet',
    'Earrings',
    'Bangles',
    'Pendant',
    'Nose Pin',
    'Diamond Ring',
    'Platinum Ring',
    'Silver Items'
  ];

  const purities = ['18K', '22K', '24K', '925 Silver', '950 Platinum'];
  const genders = ['Women', 'Men', 'Kids', 'Unisex'];
  const occasions = ['Bridal', 'Daily Wear', 'Festive', 'Gifting', 'Engagement'];
  const stoneTypes = ['Solitaire Diamond', 'Cluster Diamond', 'Ruby', 'Emerald', 'Sapphire', 'CZ Stone', 'None'];

  const toggleArrayFilter = (key: 'purity' | 'gender' | 'stores' | 'occasion' | 'stoneType', value: string) => {
    const currentList = [...filters[key]];
    const updatedList = currentList.includes(value)
      ? currentList.filter(item => item !== value)
      : [...currentList, value];

    onFilterChange({ ...filters, [key]: updatedList });
  };

  return (
    <aside className="bg-gray-900/90 border border-gold-500/20 rounded-2xl p-5 shadow-xl space-y-6 text-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-800 pb-3">
        <div className="flex items-center space-x-2 font-serif font-bold text-gold-400 text-base">
          <Filter className="w-4 h-4" />
          <span>Filter Jewellery</span>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs text-gray-400 hover:text-gold-300 flex items-center space-x-1 transition"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Category Selection */}
      <div>
        <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
          Category
        </label>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange({ ...filters, category: cat })}
              className={`text-xs px-2.5 py-1 rounded-lg border transition ${
                filters.category === cat
                  ? 'bg-gold-500 text-gray-950 font-bold border-gold-400 shadow-sm'
                  : 'bg-gray-950/60 text-gray-300 border-gray-800 hover:border-gold-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex justify-between items-center text-xs mb-1.5">
          <label className="font-bold uppercase text-gray-400 tracking-wider">
            Max Price:
          </label>
          <span className="text-gold-400 font-bold font-mono">
            ₹{filters.maxPrice.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min="5000"
          max="500000"
          step="5000"
          value={filters.maxPrice}
          onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-gold-500 bg-gray-800 h-1.5 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
          <span>₹5,000</span>
          <span>₹5,00,000+</span>
        </div>
      </div>

      {/* Weight Range Slider */}
      <div>
        <div className="flex justify-between items-center text-xs mb-1.5">
          <label className="font-bold uppercase text-gray-400 tracking-wider">
            Max Weight:
          </label>
          <span className="text-gold-400 font-bold font-mono">
            {filters.maxWeight} grams
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="50"
          step="1"
          value={filters.maxWeight}
          onChange={(e) => onFilterChange({ ...filters, maxWeight: Number(e.target.value) })}
          className="w-full accent-gold-500 bg-gray-800 h-1.5 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
          <span>1g</span>
          <span>50g+</span>
        </div>
      </div>

      {/* Metal & Purity */}
      <div>
        <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
          Metal & Purity
        </label>
        <div className="grid grid-cols-2 gap-2">
          {purities.map((pur) => {
            const isSelected = filters.purity.includes(pur);
            return (
              <button
                key={pur}
                onClick={() => toggleArrayFilter('purity', pur)}
                className={`text-xs px-2.5 py-1.5 rounded-lg border text-left flex items-center justify-between transition ${
                  isSelected
                    ? 'bg-gold-500/10 text-gold-300 border-gold-400 font-semibold'
                    : 'bg-gray-950/60 text-gray-400 border-gray-800 hover:border-gray-700'
                }`}
              >
                <span>{pur}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-gold-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gender */}
      <div>
        <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
          Gender / Category
        </label>
        <div className="grid grid-cols-2 gap-2">
          {genders.map((g) => {
            const isSelected = filters.gender.includes(g);
            return (
              <button
                key={g}
                onClick={() => toggleArrayFilter('gender', g)}
                className={`text-xs px-2.5 py-1.5 rounded-lg border text-left flex items-center justify-between transition ${
                  isSelected
                    ? 'bg-gold-500/10 text-gold-300 border-gold-400 font-semibold'
                    : 'bg-gray-950/60 text-gray-400 border-gray-800 hover:border-gray-700'
                }`}
              >
                <span>{g}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-gold-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Stores */}
      <div>
        <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
          Jewellery Stores ({STORES.length})
        </label>
        <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
          {STORES.map((store) => {
            const isSelected = filters.stores.includes(store.id);
            return (
              <label
                key={store.id}
                className="flex items-center space-x-2 text-xs text-gray-300 hover:text-white cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleArrayFilter('stores', store.id)}
                  className="rounded border-gray-700 text-gold-500 focus:ring-gold-500/20 bg-gray-950"
                />
                <span className="truncate">{store.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
          Occasion
        </label>
        <div className="flex flex-wrap gap-1.5">
          {occasions.map((occ) => {
            const isSelected = filters.occasion.includes(occ);
            return (
              <button
                key={occ}
                onClick={() => toggleArrayFilter('occasion', occ)}
                className={`text-[11px] px-2.5 py-1 rounded-full border transition ${
                  isSelected
                    ? 'bg-amber-400/20 text-amber-300 border-amber-400 font-semibold'
                    : 'bg-gray-950/60 text-gray-400 border-gray-800'
                }`}
              >
                {occ}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
