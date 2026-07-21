import React, { useState } from 'react';
import { X, Bell, CheckCircle2, Sparkles } from 'lucide-react';
import { Product } from '../data/products';

interface PriceAlertModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PriceAlertModal: React.FC<PriceAlertModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  const [email, setEmail] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!isOpen || !product) return null;

  const bestListing = [...product.storeListings].sort((a, b) => a.totalPrice - b.totalPrice)[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        onClose();
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gold-500/30 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-gold-500/30">
            <Bell className="w-6 h-6 text-gold-400 animate-bounce" />
          </div>
          <h3 className="text-lg font-serif font-bold text-white">Set Price Drop Alert</h3>
          <p className="text-xs text-gray-400 mt-1 line-clamp-1">{product.title}</p>
        </div>

        {subscribed ? (
          <div className="bg-emerald-950/40 border border-emerald-500/30 p-6 rounded-xl text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h4 className="font-bold text-white text-base">Alert Active!</h4>
            <p className="text-xs text-gray-300">
              We'll notify you instantly at <strong>{email}</strong> when price drops below ₹{targetPrice || (bestListing.totalPrice * 0.95).toFixed(0)}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="bg-gray-950 p-3 rounded-xl border border-gray-800 flex justify-between items-center">
              <span className="text-gray-400">Current Best Price:</span>
              <span className="text-gold-400 font-bold font-mono text-sm">₹{bestListing.totalPrice.toLocaleString()}</span>
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-1">Target Price (₹)</label>
              <input
                type="number"
                required
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                placeholder={`e.g. ₹${Math.round(bestListing.totalPrice * 0.9)}`}
                className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-1">Email / WhatsApp Number</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 text-gray-950 font-bold rounded-xl hover:brightness-110 transition shadow-gold-sm flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Notify Me on Price Drop</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
