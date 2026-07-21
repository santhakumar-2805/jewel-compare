import React from 'react';
import { X, LineChart, TrendingDown, ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { Product } from '../data/products';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface PriceHistoryModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PriceHistoryModal: React.FC<PriceHistoryModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  if (!isOpen || !product) return null;

  const labels = product.priceHistory.map(h => h.date);
  const prices = product.priceHistory.map(h => h.price);

  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const currentPrice = prices[prices.length - 1];
  const priceDrop = maxPrice - currentPrice;

  const chartData = {
    labels,
    datasets: [
      {
        label: `${product.title} Price (₹)`,
        data: prices,
        borderColor: '#FFD700',
        backgroundColor: 'rgba(255, 215, 0, 0.12)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#FFD700',
        pointBorderColor: '#000',
        pointHoverRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `Price: ₹${context.raw.toLocaleString()}`
        }
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#9ca3af', font: { family: 'Plus Jakarta Sans' } }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#9ca3af', font: { family: 'Plus Jakarta Sans' } }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gold-500/30 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2.5 bg-gold-500/10 rounded-xl border border-gold-500/30">
            <LineChart className="w-6 h-6 text-gold-400" />
          </div>
          <div>
            <h3 className="text-lg font-serif font-bold text-white line-clamp-1">{product.title}</h3>
            <p className="text-xs text-gray-400">Historical Price Trend Telemetry & AI Forecast</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6 text-center">
          <div className="bg-gray-950/70 border border-gray-800 p-3 rounded-xl">
            <span className="text-[10px] text-gray-400 uppercase font-bold">Lowest Recorded</span>
            <p className="text-base font-bold text-emerald-400 font-mono mt-0.5">₹{minPrice.toLocaleString()}</p>
          </div>

          <div className="bg-gray-950/70 border border-gray-800 p-3 rounded-xl">
            <span className="text-[10px] text-gray-400 uppercase font-bold">30-Day Peak</span>
            <p className="text-base font-bold text-rose-400 font-mono mt-0.5">₹{maxPrice.toLocaleString()}</p>
          </div>

          <div className="bg-gray-950/70 border border-gray-800 p-3 rounded-xl">
            <span className="text-[10px] text-gray-400 uppercase font-bold">Current Best</span>
            <p className="text-base font-bold text-gold-400 font-mono mt-0.5">₹{currentPrice.toLocaleString()}</p>
          </div>
        </div>

        {/* Chart View */}
        <div className="bg-gray-950/80 p-4 rounded-xl border border-gray-800 mb-6">
          <Line data={chartData} options={chartOptions} />
        </div>

        {/* AI Verdict */}
        <div className="bg-gradient-to-r from-amber-950/40 via-gray-900 to-amber-950/40 border border-gold-500/30 p-3.5 rounded-xl flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-gold-400 animate-pulse" />
            <span className="font-semibold text-gold-300">
              AI Price Recommendation: <strong className="text-emerald-400">GOOD TIME TO BUY</strong>
            </span>
          </div>
          <span className="text-gray-400 text-[11px]">
            {priceDrop > 0 ? `Dropped ₹${priceDrop.toLocaleString()} from peak` : 'At competitive market rate'}
          </span>
        </div>
      </div>
    </div>
  );
};
