import React from 'react';
import { TrendingUp, MapPin, RefreshCw, Sparkles, ShieldCheck } from 'lucide-react';
import { CURRENT_RATES, CITY_RATES } from '../data/rates';
import { Language, TRANSLATIONS } from '../data/translations';

interface GoldRateTickerProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
  language: Language;
}

export const GoldRateTicker: React.FC<GoldRateTickerProps> = ({
  selectedCity,
  onCityChange,
  language
}) => {
  const t = TRANSLATIONS[language];
  const cityData = CITY_RATES.find(c => c.city === selectedCity) || CITY_RATES[0];

  return (
    <div className="bg-gradient-to-r from-obsidian-950 via-gray-900 to-obsidian-950 border-b border-gold-500/20 text-xs py-2 px-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Market Status Ticker */}
        <div className="flex items-center space-x-3">
          <span className="flex items-center text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1.5 inline-block"></span>
            {t.liveTicker}
          </span>
          <span className="text-gray-400 hidden sm:inline">
            Refreshed: <span className="text-gray-200 font-medium">{CURRENT_RATES.lastUpdated}</span>
          </span>
        </div>

        {/* Center: Live Bullion Rates */}
        <div className="flex items-center space-x-6 overflow-x-auto py-1 scrollbar-none">
          <div className="flex items-center space-x-1.5 whitespace-nowrap">
            <span className="text-gold-400 font-serif font-bold">24K:</span>
            <span className="font-bold text-white">₹{cityData.gold24k.toLocaleString()}</span>
            <span className="text-gray-400 text-[10px]">{t.perGram}</span>
          </div>

          <div className="flex items-center space-x-1.5 whitespace-nowrap">
            <span className="text-amber-400 font-serif font-bold">22K:</span>
            <span className="font-bold text-white">₹{cityData.gold22k.toLocaleString()}</span>
            <span className="text-gray-400 text-[10px]">{t.perGram}</span>
          </div>

          <div className="flex items-center space-x-1.5 whitespace-nowrap">
            <span className="text-yellow-500 font-serif font-bold">18K:</span>
            <span className="font-bold text-white">₹{cityData.gold18k.toLocaleString()}</span>
            <span className="text-gray-400 text-[10px]">{t.perGram}</span>
          </div>

          <div className="flex items-center space-x-1.5 whitespace-nowrap">
            <span className="text-gray-300 font-serif font-bold">Silver:</span>
            <span className="font-bold text-white">₹{cityData.silver.toLocaleString()}</span>
            <span className="text-gray-400 text-[10px]">{t.perGram}</span>
          </div>

          <div className="flex items-center space-x-1 text-emerald-400 font-semibold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
            <TrendingUp className="w-3 h-3" />
            <span>+{CURRENT_RATES.change24h}% (24h)</span>
          </div>
        </div>

        {/* Right: City Selector & BIS Hallmark Badge */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center text-gold-400 text-[11px] bg-gold-500/10 px-2 py-1 rounded border border-gold-500/20">
            <MapPin className="w-3.5 h-3.5 mr-1" />
            <select
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="bg-transparent text-gold-300 font-medium focus:outline-none cursor-pointer"
            >
              {CITY_RATES.map((c) => (
                <option key={c.city} value={c.city} className="bg-gray-900 text-white">
                  {c.city}
                </option>
              ))}
            </select>
          </div>

          <span className="hidden md:flex items-center text-gray-300 text-[11px] bg-gray-800/80 px-2 py-1 rounded border border-gray-700">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400 mr-1" />
            BIS 916 Hallmark Verified
          </span>
        </div>
      </div>
    </div>
  );
};
