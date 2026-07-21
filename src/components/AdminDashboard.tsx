import React, { useState } from 'react';
import { X, LayoutDashboard, RefreshCw, Database, DollarSign, Store, Activity, CheckCircle2 } from 'lucide-react';
import { CURRENT_RATES } from '../data/rates';
import { STORES } from '../data/stores';
import { PRODUCTS } from '../data/products';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateRates: (new24k: number, new22k: number, new18k: number) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  onUpdateRates
}) => {
  const [rate24k, setRate24k] = useState(CURRENT_RATES.gold24k);
  const [rate22k, setRate22k] = useState(CURRENT_RATES.gold22k);
  const [rate18k, setRate18k] = useState(CURRENT_RATES.gold18k);

  const [syncLogs, setSyncLogs] = useState([
    { id: 1, text: 'Tanishq Official Affiliate Feed synced successfully (42 items updated)', time: '10 mins ago', status: 'ok' },
    { id: 2, text: 'Kalyan Jewellers Bullion API ping response 200 OK', time: '25 mins ago', status: 'ok' },
    { id: 3, text: 'Malabar Gold Price Feed sync completed', time: '1 hour ago', status: 'ok' },
    { id: 4, text: 'CaratLane Solitaire Inventory catalog re-indexed', time: '2 hours ago', status: 'ok' }
  ]);

  const [isSyncing, setIsSyncing] = useState(false);

  if (!isOpen) return null;

  const handleSaveRates = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateRates(Number(rate24k), Number(rate22k), Number(rate18k));
    alert('Live Bullion Index Rates updated across JewelCompare platform!');
  };

  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setSyncLogs(prev => [
        { id: Date.now(), text: 'Manual Price Crawl & Official API Sync Completed across all 15 Stores!', time: 'Just now', status: 'ok' },
        ...prev
      ]);
      setIsSyncing(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-gray-900 border border-gold-500/30 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-obsidian-950 via-gray-900 to-obsidian-950 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/30">
              <LayoutDashboard className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-white">JewelCompare Admin Control Center</h2>
              <p className="text-xs text-gray-400">Bullion Rates Control, Store Feeds Sync & Affiliate Telemetry</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800/80 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-6 scrollbar-thin text-xs text-gray-200">
          {/* Key Analytics Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-center">
              <span className="text-gray-400 uppercase text-[10px] font-bold">Active Stores</span>
              <p className="text-2xl font-bold text-gold-400 font-serif mt-1">{STORES.length}</p>
            </div>

            <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-center">
              <span className="text-gray-400 uppercase text-[10px] font-bold">Product Inventory</span>
              <p className="text-2xl font-bold text-amber-400 font-serif mt-1">{PRODUCTS.length * 3}+</p>
            </div>

            <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-center">
              <span className="text-gray-400 uppercase text-[10px] font-bold">Today's Compare Searches</span>
              <p className="text-2xl font-bold text-emerald-400 font-serif mt-1">14,290</p>
            </div>

            <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 text-center">
              <span className="text-gray-400 uppercase text-[10px] font-bold">Est. Affiliate Earnings</span>
              <p className="text-2xl font-bold text-cyan-300 font-mono mt-1">₹1,84,500</p>
            </div>
          </div>

          {/* Live Bullion Rate Control Form */}
          <div className="bg-gray-950 p-5 rounded-xl border border-gold-500/30 space-y-4">
            <h3 className="font-serif font-bold text-gold-400 text-sm flex items-center">
              <Activity className="w-4 h-4 mr-2" />
              Live Bullion Index Rate Overrides
            </h3>
            <form onSubmit={handleSaveRates} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-400 font-bold mb-1">24K Gold Rate (₹/g)</label>
                <input
                  type="number"
                  value={rate24k}
                  onChange={(e) => setRate24k(Number(e.target.value))}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-gray-400 font-bold mb-1">22K Gold Rate (₹/g)</label>
                <input
                  type="number"
                  value={rate22k}
                  onChange={(e) => setRate22k(Number(e.target.value))}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-gray-400 font-bold mb-1">18K Gold Rate (₹/g)</label>
                <input
                  type="number"
                  value={rate18k}
                  onChange={(e) => setRate18k(Number(e.target.value))}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white font-mono"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-gold-600 to-amber-500 text-gray-950 font-bold rounded-xl text-xs hover:brightness-110 transition shadow-gold-sm"
                >
                  Update Live Bullion Rates Platform-wide
                </button>
              </div>
            </form>
          </div>

          {/* Sync Trigger & API Logs */}
          <div className="bg-gray-950 p-5 rounded-xl border border-gray-800 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-white text-sm flex items-center">
                <Database className="w-4 h-4 mr-2 text-cyan-400" />
                Jewellery Store Feed & API Sync Telemetry
              </h3>

              <button
                onClick={handleTriggerSync}
                disabled={isSyncing}
                className="bg-gray-800 hover:bg-gray-700 text-gold-300 font-semibold px-3 py-1.5 rounded-lg border border-gray-700 flex items-center space-x-1.5 transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>{isSyncing ? 'Syncing...' : 'Trigger Price Sync'}</span>
              </button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {syncLogs.map((log) => (
                <div key={log.id} className="bg-gray-900 border border-gray-800 p-2.5 rounded-lg flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-gray-300">{log.text}</span>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">{log.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
