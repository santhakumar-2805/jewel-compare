import React from 'react';
import { X, Scale, ExternalLink, ShieldCheck, CheckCircle2, Award, Star } from 'lucide-react';
import { Product } from '../data/products';
import { STORES } from '../data/stores';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: Product[];
  onRemoveFromCompare: (productId: string) => void;
  onClearAll: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  comparedProducts,
  onRemoveFromCompare,
  onClearAll
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-gray-900 border border-gold-500/30 rounded-2xl w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-obsidian-950 via-gray-900 to-obsidian-950 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gold-500/10 rounded-xl border border-gold-500/30">
              <Scale className="w-6 h-6 text-gold-400" />
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-white">
                Jewellery Side-by-Side Comparison Matrix
              </h2>
              <p className="text-xs text-gray-400">
                Comparing {comparedProducts.length} items across Price, Weight, Making Charges, and Store Policies
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {comparedProducts.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-gray-400 hover:text-rose-400 underline transition"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800/80 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-x-auto flex-1 scrollbar-thin">
          {comparedProducts.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto border border-gray-700">
                <Scale className="w-8 h-8 text-gray-500" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-gray-300">No Jewellery Selected to Compare</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Click the scale icon on any product card to add items to your side-by-side comparison matrix.
              </p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr>
                  <th className="p-4 bg-gray-950/80 border-b border-gray-800 text-xs font-bold uppercase text-gray-400 w-48">
                    Specification
                  </th>
                  {comparedProducts.map((product) => {
                    const bestListing = [...product.storeListings].sort((a, b) => a.totalPrice - b.totalPrice)[0];
                    return (
                      <th key={product.id} className="p-4 bg-gray-950/40 border-b border-gray-800 min-w-[220px] relative">
                        <button
                          onClick={() => onRemoveFromCompare(product.id)}
                          className="absolute top-2 right-2 p-1 text-gray-400 hover:text-rose-400 rounded bg-gray-900"
                          title="Remove item"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-24 h-24 object-cover rounded-xl border border-gold-500/30 mb-3 mx-auto shadow-md"
                        />
                        <h4 className="font-serif font-bold text-sm text-gray-100 text-center line-clamp-2">
                          {product.title}
                        </h4>
                        <div className="text-center mt-2">
                          <span className="text-lg font-bold text-gold-400">
                            ₹{bestListing.totalPrice.toLocaleString()}
                          </span>
                          <span className="block text-[10px] text-gray-400">
                            Best price via {bestListing.storeName}
                          </span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 text-xs text-gray-300">
                {/* Category & Metal */}
                <tr>
                  <td className="p-4 bg-gray-950/40 font-semibold text-gray-400">Metal & Purity</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-center font-bold text-amber-300">
                      {p.purity} {p.metal}
                    </td>
                  ))}
                </tr>

                {/* Weight */}
                <tr>
                  <td className="p-4 bg-gray-950/40 font-semibold text-gray-400">Gold Weight</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-center font-mono font-semibold text-white">
                      {p.weightGrams} Grams
                    </td>
                  ))}
                </tr>

                {/* Making Charges */}
                <tr>
                  <td className="p-4 bg-gray-950/40 font-semibold text-gray-400">Making Charges %</td>
                  {comparedProducts.map((p) => {
                    const best = [...p.storeListings].sort((a, b) => a.totalPrice - b.totalPrice)[0];
                    return (
                      <td key={p.id} className="p-4 text-center text-emerald-400 font-bold">
                        {best.makingChargesPct}% (₹{best.makingChargesAmount.toLocaleString()})
                      </td>
                    );
                  })}
                </tr>

                {/* Stores Available */}
                <tr>
                  <td className="p-4 bg-gray-950/40 font-semibold text-gray-400">Available Stores</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-center">
                      <div className="flex flex-wrap justify-center gap-1">
                        {p.storeListings.map((s) => (
                          <span key={s.storeId} className="bg-gray-800 px-2 py-0.5 rounded text-[10px] text-gold-300">
                            {s.storeName}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Warranty & Exchange */}
                <tr>
                  <td className="p-4 bg-gray-950/40 font-semibold text-gray-400">Warranty & Exchange</td>
                  {comparedProducts.map((p) => {
                    const bestStore = STORES.find(s => s.id === p.storeListings[0].storeId) || STORES[0];
                    return (
                      <td key={p.id} className="p-4 text-center space-y-1">
                        <div className="text-[11px] text-gray-300 flex items-center justify-center">
                          <ShieldCheck className="w-3.5 h-3.5 text-gold-400 mr-1 inline" />
                          <span>{bestStore.warranty}</span>
                        </div>
                        <div className="text-[10px] text-gray-400">{bestStore.exchangePolicy}</div>
                      </td>
                    );
                  })}
                </tr>

                {/* Buyback Policy */}
                <tr>
                  <td className="p-4 bg-gray-950/40 font-semibold text-gray-400">Buyback Guarantee</td>
                  {comparedProducts.map((p) => {
                    const bestStore = STORES.find(s => s.id === p.storeListings[0].storeId) || STORES[0];
                    return (
                      <td key={p.id} className="p-4 text-center text-gray-300">
                        {bestStore.buybackPolicy}
                      </td>
                    );
                  })}
                </tr>

                {/* Action Row */}
                <tr>
                  <td className="p-4 bg-gray-950/40 font-semibold text-gray-400">Get Deal</td>
                  {comparedProducts.map((p) => {
                    const best = [...p.storeListings].sort((a, b) => a.totalPrice - b.totalPrice)[0];
                    return (
                      <td key={p.id} className="p-4 text-center">
                        <a
                          href={best.affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gradient-to-r from-gold-600 to-amber-500 text-gray-950 font-bold py-2 px-3 rounded-lg text-xs inline-flex items-center space-x-1 hover:brightness-110 shadow-sm"
                        >
                          <span>Buy @ {best.storeName}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
