import React from 'react';
import { useData } from '../context/DataContext';
import { Tag, TrendingUp, Sparkles } from 'lucide-react';

export const PriceBanner: React.FC = () => {
  const { t, priceStats } = useData();

  const formatPrice = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="bg-white py-6 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Deep Indigo/Purple-Navy Gradient Banner matching reference screenshot */}
        <div className="rounded-xl bg-gradient-to-r from-[#0a192f] via-[#1a1438] to-[#2e0842] border border-white/10 p-5 sm:p-7 text-white shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-white/15 items-center text-center">
            
            {/* Box 1: Starting From */}
            <div className="flex items-center justify-center gap-3.5 px-4 pt-1 md:pt-0">
              <div className="w-10 h-10 rounded-lg bg-emerald-950/70 border border-emerald-500/40 flex items-center justify-center shrink-0 shadow">
                <Tag className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-slate-300">
                  {t.priceBanner.startingFrom}
                </div>
                <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight font-serif-luxury">
                  {formatPrice(priceStats.startingPrice)}*
                </div>
              </div>
            </div>

            {/* Box 2: Price Range */}
            <div className="flex items-center justify-center gap-3.5 px-4 pt-3 md:pt-0">
              <div className="w-10 h-10 rounded-lg bg-blue-950/70 border border-blue-500/40 flex items-center justify-center shrink-0 shadow">
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-slate-300">
                  {t.priceBanner.priceRange}
                </div>
                <div className="text-xl sm:text-2xl font-black text-white tracking-tight font-serif-luxury">
                  ₹4,99,000 – ₹20,00,000*
                </div>
              </div>
            </div>

            {/* Box 3: Price Per Guntha */}
            <div className="flex items-center justify-center gap-3.5 px-4 pt-3 md:pt-0">
              <div className="w-10 h-10 rounded-lg bg-purple-950/70 border border-[#F59E0B]/40 flex items-center justify-center shrink-0 shadow">
                <Sparkles className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-slate-300">
                  {t.priceBanner.perGuntha}
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#F59E0B] tracking-tight font-serif-luxury">
                  {formatPrice(priceStats.pricePerGuntha)}*
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Footnote */}
        <div className="text-center mt-3">
          <p className="text-[11px] text-slate-500 italic">
            *Prices may vary depending on plot size, location and availability. Contact us for current pricing.
          </p>
        </div>

      </div>
    </div>
  );
};
