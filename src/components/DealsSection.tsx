import React from 'react';
import { useData } from '../context/DataContext';
import { Sparkles, Tag, Clock, MessageCircle, Calendar } from 'lucide-react';

export const DealsSection: React.FC = () => {
  const { deals, contactInfo, openSiteVisitModal } = useData();

  const activeDeals = deals.filter((d) => d.active);

  if (activeDeals.length === 0) return null;

  return (
    <section id="deals" className="py-16 bg-gradient-to-b from-[#03101F] to-[#06152E] relative overflow-hidden border-y border-amber-500/30">
      {/* Glow Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4C430] text-slate-950 text-xs font-black uppercase tracking-wider mb-2 shadow-lg">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Limited Period Special Offers</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white">
            खास ऑफर्स व डिस्काउंट योजना
          </h2>
        </div>

        {/* Deals Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {activeDeals.map((deal) => (
            <div
              key={deal.id}
              className="rounded-2xl bg-[#03101F] border-2 border-[#F4C430]/70 p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Discount Corner Ribbon */}
              <div className="absolute top-0 right-0 bg-gradient-to-l from-rose-600 to-amber-500 text-white font-extrabold text-xs px-4 py-1.5 rounded-bl-xl shadow-lg">
                {deal.discount}
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 mb-2">
                  <Clock className="w-3.5 h-3.5 text-[#F4C430]" />
                  <span>Valid Until: {deal.validUntil}</span>
                </div>

                <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white mb-2">
                  {deal.marathiTitle || deal.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 mb-5 leading-relaxed">
                  {deal.marathiDescription || deal.description}
                </p>

                {/* Price Comparisons */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-[#06152E] border border-amber-500/30 mb-5">
                  <div>
                    <span className="text-[11px] text-slate-400 block line-through">नियमित किंमत:</span>
                    <span className="text-sm font-semibold text-slate-400 line-through">{deal.oldPrice}</span>
                  </div>
                  <div className="text-lg text-amber-400 font-bold">→</div>
                  <div>
                    <span className="text-[11px] text-emerald-400 block font-semibold">ऑफर किंमत:</span>
                    <span className="font-serif-luxury text-xl font-extrabold gold-gradient-text">{deal.newPrice}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(deal.whatsappMessage || `नमस्कार, मला ${deal.title} ऑफरबद्दल माहिती हवी आहे.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-xl bg-[#064E45] hover:bg-[#086358] border border-emerald-400/40 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp वर क्लेम करा</span>
                </a>

                <button
                  onClick={() => openSiteVisitModal(deal.projectId)}
                  className="py-2.5 px-4 rounded-xl gold-gradient-bg text-slate-950 hover:brightness-110 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Site Visit बुक करा</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
