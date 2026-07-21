import React, { useState } from 'react';
import { Calculator, MapPin, TrendingUp, ShieldCheck, Sparkles, LineChart } from 'lucide-react';
import { CURRENT_RATES, CITY_RATES } from '../data/rates';
import { Language, TRANSLATIONS } from '../data/translations';

interface GoldRatesSectionProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
  language: Language;
}

export const GoldRatesSection: React.FC<GoldRatesSectionProps> = ({
  selectedCity,
  onCityChange,
  language
}) => {
  const t = TRANSLATIONS[language];
  const cityData = CITY_RATES.find(c => c.city === selectedCity) || CITY_RATES[0];

  // Calculator State
  const [calcPurity, setCalcPurity] = useState<'24K' | '22K' | '18K' | 'Silver'>('22K');
  const [calcGrams, setCalcGrams] = useState<number>(10);
  const [calcMakingPct, setCalcMakingPct] = useState<number>(8);

  const ratePerGram = calcPurity === '24K'
    ? cityData.gold24k
    : calcPurity === '22K'
    ? cityData.gold22k
    : calcPurity === '18K'
    ? cityData.gold18k
    : cityData.silver;

  const baseCost = ratePerGram * calcGrams;
  const makingCharges = (baseCost * calcMakingPct) / 100;
  const gst = ((baseCost + makingCharges) * 3) / 100;
  const grandTotal = baseCost + makingCharges + gst;

  return (
    <div className="space-y-8 py-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-obsidian-950 via-gray-900 to-obsidian-950 border border-gold-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
              <span>Live India Bullion Index • Updated Today</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-black gold-text-shimmer">
              Today's Gold & Silver Rate in {selectedCity}
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-2 max-w-xl">
              Track live 24K, 22K, 18K gold rate per gram, silver prices across all major Indian cities with instant making charges & 3% GST calculator.
            </p>
          </div>

          <div className="flex items-center bg-gray-950/80 border border-gold-500/30 rounded-xl p-3 text-xs space-x-3 backdrop-blur-md">
            <MapPin className="w-5 h-5 text-gold-400" />
            <div>
              <span className="text-gray-400 block text-[10px] uppercase font-bold">Select City</span>
              <select
                value={selectedCity}
                onChange={(e) => onCityChange(e.target.value)}
                className="bg-transparent text-gold-300 font-serif font-bold text-sm focus:outline-none cursor-pointer"
              >
                {CITY_RATES.map((c) => (
                  <option key={c.city} value={c.city} className="bg-gray-900 text-white">
                    {c.city}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Rate Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 24K Card */}
        <div className="bg-gray-900/90 border border-gold-500/30 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-gold-400 transition">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs text-gold-400 font-serif font-bold uppercase tracking-wider">24K Pure Gold</span>
              <span className="text-[10px] text-gray-500 block">99.9% Purity (Bullion Bar)</span>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              +{CURRENT_RATES.change24h}%
            </span>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold font-mono text-white">₹{cityData.gold24k.toLocaleString()}</span>
            <span className="text-xs text-gray-400">/ gram</span>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-800 flex justify-between text-xs text-gray-400">
            <span>8 Gram (1 Sovereign):</span>
            <span className="font-bold text-gray-200 font-mono">₹{(cityData.gold24k * 8).toLocaleString()}</span>
          </div>
        </div>

        {/* 22K Card */}
        <div className="bg-gray-900/90 border border-gold-500/30 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-gold-400 transition">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs text-amber-400 font-serif font-bold uppercase tracking-wider">22K Standard Gold</span>
              <span className="text-[10px] text-gray-500 block">91.6% Purity (BIS Hallmark)</span>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              +{CURRENT_RATES.change24h}%
            </span>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold font-mono text-white">₹{cityData.gold22k.toLocaleString()}</span>
            <span className="text-xs text-gray-400">/ gram</span>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-800 flex justify-between text-xs text-gray-400">
            <span>8 Gram (1 Sovereign):</span>
            <span className="font-bold text-gray-200 font-mono">₹{(cityData.gold22k * 8).toLocaleString()}</span>
          </div>
        </div>

        {/* 18K Card */}
        <div className="bg-gray-900/90 border border-gold-500/30 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-gold-400 transition">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs text-yellow-500 font-serif font-bold uppercase tracking-wider">18K Diamond Gold</span>
              <span className="text-[10px] text-gray-500 block">75.0% Purity (Studded Jewellery)</span>
            </div>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold font-mono text-white">₹{cityData.gold18k.toLocaleString()}</span>
            <span className="text-xs text-gray-400">/ gram</span>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-800 flex justify-between text-xs text-gray-400">
            <span>8 Gram (1 Sovereign):</span>
            <span className="font-bold text-gray-200 font-mono">₹{(cityData.gold18k * 8).toLocaleString()}</span>
          </div>
        </div>

        {/* Silver Card */}
        <div className="bg-gray-900/90 border border-gray-700 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-gray-500 transition">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs text-gray-300 font-serif font-bold uppercase tracking-wider">Fine Silver</span>
              <span className="text-[10px] text-gray-500 block">99.9% Pure Silver</span>
            </div>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold font-mono text-white">₹{cityData.silver.toLocaleString()}</span>
            <span className="text-xs text-gray-400">/ gram</span>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-800 flex justify-between text-xs text-gray-400">
            <span>1 Kilogram (1000g):</span>
            <span className="font-bold text-gray-200 font-mono">₹{(cityData.silver * 1000).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Interactive Calculator Section */}
      <div className="bg-gray-900/90 border border-gold-500/30 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2.5 bg-gold-500/10 rounded-xl border border-gold-500/30">
            <Calculator className="w-6 h-6 text-gold-400" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-white">Live Jewellery Price Estimator</h2>
            <p className="text-xs text-gray-400">Calculate total cost including gold weight, making charges %, and 3% GST</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-gray-300 font-bold uppercase mb-1.5">Select Purity</label>
              <div className="grid grid-cols-4 gap-2">
                {(['24K', '22K', '18K', 'Silver'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setCalcPurity(p)}
                    className={`py-2 rounded-lg font-bold border transition ${
                      calcPurity === p
                        ? 'bg-gold-500 text-gray-950 border-gold-400 shadow-sm'
                        : 'bg-gray-950 text-gray-400 border-gray-800 hover:text-white'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-300 font-bold uppercase mb-1">
                Weight in Grams: <span className="text-gold-400 font-mono text-sm">{calcGrams}g</span>
              </label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={calcGrams}
                onChange={(e) => setCalcGrams(Math.max(0.1, Number(e.target.value)))}
                className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-2.5 text-white font-mono text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-bold uppercase mb-1">
                Making Charges (%): <span className="text-gold-400 font-mono text-sm">{calcMakingPct}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="25"
                step="1"
                value={calcMakingPct}
                onChange={(e) => setCalcMakingPct(Number(e.target.value))}
                className="w-full accent-gold-500 bg-gray-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
                <span>0% (Wholesale)</span>
                <span>12% (Standard)</span>
                <span>25% (Intricate Bridal)</span>
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div className="bg-gray-950 border border-gold-500/30 rounded-xl p-5 flex flex-col justify-between space-y-3 text-xs">
            <h3 className="font-serif font-bold text-gray-200 text-sm border-b border-gray-800 pb-2">
              Price Calculation Breakdown ({calcPurity} @ {selectedCity})
            </h3>

            <div className="space-y-2 text-gray-300">
              <div className="flex justify-between">
                <span>Base Bullion Price ({calcGrams}g @ ₹{ratePerGram}/g):</span>
                <span className="font-mono font-semibold">₹{baseCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-amber-400">
                <span>Making Charges ({calcMakingPct}%):</span>
                <span className="font-mono font-semibold">+₹{makingCharges.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>GST (3% on Base + Making):</span>
                <span className="font-mono font-semibold">+₹{gst.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-3 flex items-baseline justify-between">
              <span className="text-sm font-bold text-white uppercase">Grand Total Estimate:</span>
              <span className="text-2xl font-bold font-mono text-gold-400">
                ₹{grandTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* City-wise Rates Table */}
      <div className="bg-gray-900/90 border border-gold-500/20 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="font-serif font-bold text-lg text-white">City-wise Bullion Rate Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-gray-950 text-gray-400 uppercase font-bold border-b border-gray-800">
              <tr>
                <th className="p-3">City</th>
                <th className="p-3">24K Gold (₹/g)</th>
                <th className="p-3">22K Gold (₹/g)</th>
                <th className="p-3">18K Gold (₹/g)</th>
                <th className="p-3">Silver (₹/g)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {CITY_RATES.map((city) => (
                <tr key={city.city} className="hover:bg-gray-800/40 transition">
                  <td className="p-3 font-semibold text-white flex items-center">
                    <MapPin className="w-3.5 h-3.5 text-gold-400 mr-1.5" />
                    {city.city}
                  </td>
                  <td className="p-3 font-mono font-bold text-gold-400">₹{city.gold24k.toLocaleString()}</td>
                  <td className="p-3 font-mono text-amber-300">₹{city.gold22k.toLocaleString()}</td>
                  <td className="p-3 font-mono text-yellow-400">₹{city.gold18k.toLocaleString()}</td>
                  <td className="p-3 font-mono text-gray-300">₹{city.silver.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
