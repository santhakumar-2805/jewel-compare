import React, { useState } from 'react';
import { X, Bot, Sparkles, Send, Calculator, Heart, TrendingUp, Gem, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, Product } from '../data/products';
import { STORES } from '../data/stores';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct
}) => {
  const [activeTab, setActiveTab] = useState<'recommender' | 'budget' | 'wedding' | 'chat'>('recommender');

  // Recommender State
  const [budget, setBudget] = useState(100000);
  const [occasion, setOccasion] = useState('Bridal');
  const [metalPref, setMetalPref] = useState('Gold');
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);

  // Budget Planner State
  const [plannerBudget, setPlannerBudget] = useState(150000);

  // Chat State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Namaste! I am your AI Jewellery Concierge. Ask me anything about gold purity, lowest making charges, or ideal gifts within your budget!' }
  ]);

  if (!isOpen) return null;

  const handleRunRecommendation = () => {
    const matched = PRODUCTS.filter(p => {
      const bestPrice = Math.min(...p.storeListings.map(s => s.totalPrice));
      return bestPrice <= budget && (metalPref === 'All' || p.metal === metalPref);
    });
    setRecommendedProducts(matched);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    // Generate intelligent AI response based on query
    setTimeout(() => {
      let reply = "Based on our live aggregator database across 15+ stores, Malabar Gold and GRT Jewellers currently offer the lowest making charges starting at 4.9% - 5%. For daily wear, 18K gold or platinum is recommended for higher durability!";
      
      if (userMsg.toLowerCase().includes('tanishq')) {
        reply = "Tanishq offers 100% hallmarked gold with Lifetime Maintenance Guarantee and 97% cash buyback policy across all Indian outlets.";
      } else if (userMsg.toLowerCase().includes('diamond') || userMsg.toLowerCase().includes('solitaire')) {
        reply = "CaratLane and BlueStone offer the best solitaire diamond rates starting at VVS1 clarity with free 30-day returns and IGI certification.";
      } else if (userMsg.toLowerCase().includes('wedding') || userMsg.toLowerCase().includes('bridal')) {
        reply = "For bridal shopping, we suggest allocating 65% of budget to 22K Gold Necklaces & Bangles and 35% to certified Diamond Solitaires across Tanishq and Kalyan Jewellers.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 800);
  };

  // Calculate AI Budget breakdown
  const goldAlloc = Math.round(plannerBudget * 0.65);
  const diamondAlloc = Math.round(plannerBudget * 0.25);
  const makingGstAlloc = Math.round(plannerBudget * 0.10);
  const approxGoldGrams = (goldAlloc / 6770).toFixed(1); // 22K rate

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gold-500/30 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-obsidian-950 via-gray-900 to-obsidian-950 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-gold-500/10 rounded-xl border border-gold-500/30">
              <Bot className="w-6 h-6 text-gold-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-white flex items-center space-x-2">
                <span>JewelCompare AI Intelligence Suite</span>
                <span className="bg-amber-400/20 text-amber-300 text-[10px] px-2 py-0.5 rounded-full border border-amber-400/30 uppercase font-sans">v2.5 AI</span>
              </h2>
              <p className="text-xs text-gray-400">AI Recommendation Engine, Wedding Budget Planner & Price Predictor</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800/80 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-800 bg-gray-950/60 px-4 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('recommender')}
            className={`py-3 px-4 flex items-center space-x-1.5 border-b-2 transition ${
              activeTab === 'recommender' ? 'text-gold-400 border-gold-400 font-bold' : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>AI Match Finder</span>
          </button>

          <button
            onClick={() => setActiveTab('budget')}
            className={`py-3 px-4 flex items-center space-x-1.5 border-b-2 transition ${
              activeTab === 'budget' ? 'text-gold-400 border-gold-400 font-bold' : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            <Calculator className="w-4 h-4 text-emerald-400" />
            <span>AI Budget Optimizer</span>
          </button>

          <button
            onClick={() => setActiveTab('wedding')}
            className={`py-3 px-4 flex items-center space-x-1.5 border-b-2 transition ${
              activeTab === 'wedding' ? 'text-gold-400 border-gold-400 font-bold' : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4 text-rose-400" />
            <span>Wedding Concierge</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`py-3 px-4 flex items-center space-x-1.5 border-b-2 transition ${
              activeTab === 'chat' ? 'text-gold-400 border-gold-400 font-bold' : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4 text-amber-400" />
            <span>AI Assistant Chat</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 overflow-y-auto flex-1 scrollbar-thin text-xs text-gray-200">
          {/* TAB 1: AI Match Finder */}
          {activeTab === 'recommender' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-950 p-4 rounded-xl border border-gray-800">
                <div>
                  <label className="block text-gray-400 mb-1 font-bold">Your Max Budget (₹)</label>
                  <input
                    type="number"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-1 font-bold">Occasion</label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white"
                  >
                    <option value="Bridal">Bridal / Wedding</option>
                    <option value="Daily Wear">Daily Wear</option>
                    <option value="Gifting">Gifting / Anniversary</option>
                    <option value="Engagement">Engagement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-1 font-bold">Metal Preference</label>
                  <select
                    value={metalPref}
                    onChange={(e) => setMetalPref(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white"
                  >
                    <option value="All">All Metals</option>
                    <option value="Gold">Gold</option>
                    <option value="Diamond">Diamond</option>
                    <option value="Platinum">Platinum</option>
                    <option value="Silver">Silver</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleRunRecommendation}
                className="w-full py-3 bg-gradient-to-r from-gold-600 via-gold-500 to-amber-500 text-gray-950 font-bold rounded-xl text-sm flex items-center justify-center space-x-2 shadow-gold-sm hover:brightness-110 transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>Run AI Recommendation Engine</span>
              </button>

              {/* Recommendation Results */}
              {recommendedProducts.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="font-serif font-bold text-white text-sm">
                    AI Matched Jewellery Deals ({recommendedProducts.length} Found):
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {recommendedProducts.map(prod => {
                      const best = [...prod.storeListings].sort((a, b) => a.totalPrice - b.totalPrice)[0];
                      return (
                        <div
                          key={prod.id}
                          onClick={() => {
                            onSelectProduct(prod);
                            onClose();
                          }}
                          className="bg-gray-950 border border-gold-500/20 hover:border-gold-400 p-3 rounded-xl flex space-x-3 items-center cursor-pointer transition"
                        >
                          <img src={prod.image} alt={prod.title} className="w-14 h-14 object-cover rounded-lg border border-gray-800" />
                          <div className="flex-1 min-w-0">
                            <h5 className="font-bold text-white truncate">{prod.title}</h5>
                            <p className="text-[10px] text-amber-400">{prod.purity} • {prod.weightGrams}g</p>
                            <span className="text-gold-400 font-bold font-mono">₹{best.totalPrice.toLocaleString()}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: AI Budget Optimizer */}
          {activeTab === 'budget' && (
            <div className="space-y-6">
              <div className="bg-gray-950 p-5 rounded-xl border border-gray-800 text-center space-y-3">
                <h3 className="font-serif font-bold text-white text-base">Enter Your Targeted Total Jewellery Budget</h3>
                <div className="max-w-xs mx-auto">
                  <input
                    type="number"
                    value={plannerBudget}
                    onChange={(e) => setPlannerBudget(Number(e.target.value))}
                    className="w-full bg-gray-900 border border-gold-500/40 rounded-xl px-4 py-2 text-center text-lg font-bold font-mono text-gold-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-amber-950/20 border border-amber-500/30 p-4 rounded-xl text-center">
                  <span className="text-gray-400 uppercase text-[10px] font-bold">Gold Asset Allocation (65%)</span>
                  <p className="text-lg font-bold text-amber-400 font-mono mt-1">₹{goldAlloc.toLocaleString()}</p>
                  <span className="text-[11px] text-gray-300 block mt-1">Approx ~{approxGoldGrams} grams of 22K Gold</span>
                </div>

                <div className="bg-cyan-950/20 border border-cyan-500/30 p-4 rounded-xl text-center">
                  <span className="text-gray-400 uppercase text-[10px] font-bold">Solitaire/Diamond (25%)</span>
                  <p className="text-lg font-bold text-cyan-300 font-mono mt-1">₹{diamondAlloc.toLocaleString()}</p>
                  <span className="text-[11px] text-gray-300 block mt-1">~0.75 - 1.0 Carat VVS Solitaire</span>
                </div>

                <div className="bg-emerald-950/20 border border-emerald-500/30 p-4 rounded-xl text-center">
                  <span className="text-gray-400 uppercase text-[10px] font-bold">Making Charges & GST (10%)</span>
                  <p className="text-lg font-bold text-emerald-400 font-mono mt-1">₹{makingGstAlloc.toLocaleString()}</p>
                  <span className="text-[11px] text-gray-300 block mt-1">Covers 3% GST + Store making</span>
                </div>
              </div>

              <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 space-y-2">
                <h4 className="font-bold text-gold-400 flex items-center">
                  <Sparkles className="w-4 h-4 mr-1.5" />
                  AI Optimization Insight
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  With a budget of ₹{plannerBudget.toLocaleString()}, purchasing 22K Gold from <strong>Malabar Gold</strong> or <strong>GRT Jewellers</strong> saves ~₹{Math.round(plannerBudget * 0.04).toLocaleString()} in making charges compared to standard market rates!
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: Wedding Concierge */}
          {activeTab === 'wedding' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-rose-950/40 via-gray-950 to-rose-950/40 border border-rose-500/30 p-5 rounded-xl text-center">
                <Heart className="w-8 h-8 text-rose-400 mx-auto mb-2" />
                <h3 className="font-serif font-bold text-white text-base">AI Bridal Trousseau Package Recommender</h3>
                <p className="text-xs text-gray-400 max-w-md mx-auto mt-1">
                  Complete wedding jewellery set optimized across Tanishq, Kalyan, and Malabar Gold for maximum gold value and zero wastage.
                </p>
              </div>

              <div className="space-y-3">
                <div className="bg-gray-950 border border-gray-800 p-3.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-full bg-gold-500/20 text-gold-400 font-bold flex items-center justify-center">1</span>
                    <div>
                      <h4 className="font-bold text-white">Bridal 22K Gold Necklace (28.5g)</h4>
                      <p className="text-[10px] text-gray-400">Tanishq Heritage Collection</p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-gold-400">₹2,06,800</span>
                </div>

                <div className="bg-gray-950 border border-gray-800 p-3.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-full bg-gold-500/20 text-gold-400 font-bold flex items-center justify-center">2</span>
                    <div>
                      <h4 className="font-bold text-white">Peacock Gold Bangles Set (36.4g)</h4>
                      <p className="text-[10px] text-gray-400">Bhima Jewellers Zero Loss Guarantee</p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-gold-400">₹2,61,800</span>
                </div>

                <div className="bg-gray-950 border border-gray-800 p-3.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-full bg-gold-500/20 text-gold-400 font-bold flex items-center justify-center">3</span>
                    <div>
                      <h4 className="font-bold text-white">Solitaire Engagement Diamond Ring</h4>
                      <p className="text-[10px] text-gray-400">CaratLane VVS1 Solitaire</p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-gold-400">₹1,32,000</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: AI Chatbot */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-[350px]">
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-xl text-xs ${
                        m.sender === 'user'
                          ? 'bg-gold-500 text-gray-950 font-medium'
                          : 'bg-gray-950 border border-gray-800 text-gray-200'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask AI about gold purity, making charges, or store policies..."
                  className="flex-1 bg-gray-950 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:border-gold-500 focus:outline-none"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-gold-500 hover:bg-gold-400 text-gray-950 p-2.5 rounded-xl font-bold transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
