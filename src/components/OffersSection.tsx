import React, { useState } from 'react';
import { Tag, Copy, Check, ExternalLink, Sparkles, Gift } from 'lucide-react';
import { STORES } from '../data/stores';

export const OffersSection: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedStoreFilter, setSelectedStoreFilter] = useState<string>('All');

  const offers = [
    {
      id: 'off-1',
      storeId: 'tanishq',
      storeName: 'Tanishq',
      code: 'TANISHQ20',
      title: 'Flat 20% Off on Making Charges',
      description: 'Applicable on Gold Jewellery above ₹50,000 across all Tanishq outlets.',
      expiry: 'Valid till 31st August 2026',
      url: 'https://www.tanishq.co.in'
    },
    {
      id: 'off-2',
      storeId: 'kalyan',
      storeName: 'Kalyan Jewellers',
      code: 'KALYAN500',
      title: 'Flat ₹500 Off/Gram Gold Discount',
      description: 'Special bullion rebate on 22K Gold Antique sets & bridal wear.',
      expiry: 'Valid till 15th August 2026',
      url: 'https://www.kalyanjewellers.net'
    },
    {
      id: 'off-3',
      storeId: 'malabar',
      storeName: 'Malabar Gold',
      code: 'MALABAR0MC',
      title: '0% Making Charge on Selected Items',
      description: 'Zero wastage and 0% making charges on light-weight daily wear collections.',
      expiry: 'Limited Time Offer',
      url: 'https://www.malabargoldanddiamonds.com'
    },
    {
      id: 'off-4',
      storeId: 'caratlane',
      storeName: 'CaratLane',
      code: 'CARAT15SOL',
      title: 'Flat 15% Off on Diamond Solitaires',
      description: 'Includes free home try-on service + 100% lifetime exchange value.',
      expiry: 'Valid this week only',
      url: 'https://www.caratlane.com'
    },
    {
      id: 'off-5',
      storeId: 'grt',
      storeName: 'GRT Jewellers',
      code: 'GRTSAVINGS',
      title: '1 Month Free Bonus on Gold Scheme',
      description: 'Enroll in 11-month gold savings plan and get 100% discount on making charges.',
      expiry: 'Ongoing Festive Offer',
      url: 'https://www.grtjewels.com'
    },
    {
      id: 'off-6',
      storeId: 'bluestone',
      storeName: 'BlueStone',
      code: 'BLUEFIRST10',
      title: 'Flat ₹1000 Instant Discount on First Purchase',
      description: 'Valid on 18K/22K gold rings, pendants and silver jewellery.',
      expiry: 'Valid for New Users',
      url: 'https://www.bluestone.com'
    }
  ];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const filteredOffers = selectedStoreFilter === 'All'
    ? offers
    : offers.filter(o => o.storeName === selectedStoreFilter);

  return (
    <div className="space-y-8 py-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-obsidian-950 via-gray-900 to-obsidian-950 border border-gold-500/30 rounded-2xl p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Gift className="w-4 h-4 text-gold-400" />
            <span>Verified Store Promo Coupons</span>
          </div>
          <h1 className="text-3xl font-serif font-bold gold-text-shimmer">
            Latest Jewellery Store Offers & Deals
          </h1>
          <p className="text-xs text-gray-300 mt-1">
            Exclusive cashback codes, 0% making charge vouchers, and gold savings bonuses from 15+ top brands.
          </p>
        </div>
      </div>

      {/* Store Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedStoreFilter('All')}
          className={`text-xs px-3 py-1.5 rounded-xl border transition ${
            selectedStoreFilter === 'All'
              ? 'bg-gold-500 text-gray-950 font-bold border-gold-400'
              : 'bg-gray-900 text-gray-300 border-gray-800 hover:border-gray-700'
          }`}
        >
          All Stores ({offers.length})
        </button>
        {STORES.slice(0, 8).map(store => (
          <button
            key={store.id}
            onClick={() => setSelectedStoreFilter(store.name)}
            className={`text-xs px-3 py-1.5 rounded-xl border transition ${
              selectedStoreFilter === store.name
                ? 'bg-gold-500 text-gray-950 font-bold border-gold-400'
                : 'bg-gray-900 text-gray-300 border-gray-800 hover:border-gray-700'
            }`}
          >
            {store.name}
          </button>
        ))}
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredOffers.map((offer) => (
          <div
            key={offer.id}
            className="bg-gray-900/90 border border-gold-500/20 hover:border-gold-400/60 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xl transition"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-gold-400 bg-gold-500/10 px-2.5 py-0.5 rounded border border-gold-500/30">
                  {offer.storeName}
                </span>
                <span className="text-[10px] text-gray-400">{offer.expiry}</span>
              </div>
              <h3 className="font-serif font-bold text-white text-base leading-snug">{offer.title}</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">{offer.description}</p>
            </div>

            <div className="pt-3 border-t border-gray-800 flex items-center justify-between gap-3">
              {/* Coupon Code Pill */}
              <div className="bg-gray-950 border border-dashed border-gold-500/40 rounded-xl px-3 py-1.5 flex items-center space-x-2 flex-1 justify-between">
                <span className="font-mono font-bold text-gold-300 text-xs tracking-wider">{offer.code}</span>
                <button
                  onClick={() => handleCopyCode(offer.code)}
                  className="text-gray-400 hover:text-gold-400 text-[11px] flex items-center space-x-1"
                >
                  {copiedCode === offer.code ? (
                    <span className="text-emerald-400 font-bold flex items-center"><Check className="w-3.5 h-3.5 mr-0.5" /> Copied!</span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Redirect Button */}
              <a
                href={offer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-gray-700 text-white p-2.5 rounded-xl border border-gray-700 transition"
                title={`Visit ${offer.storeName}`}
              >
                <ExternalLink className="w-4 h-4 text-gold-400" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
