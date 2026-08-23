import React from 'react';
import { useData } from '../context/DataContext';
import { Plot, PlotAvailability } from '../types';
import { 
  MapPin, 
  Ruler, 
  Tag, 
  TrendingUp, 
  Sparkles, 
  Route, 
  Calendar, 
  MessageCircle,
  Ban,
  Lock
} from 'lucide-react';

export const AvailablePlotsSection: React.FC = () => {
  const { 
    t, 
    language,
    plots, 
    contactInfo, 
    openSiteVisitModal, 
    openPlotDetailModal,
    adminSession,
    updatePlot
  } = useData();

  const isOwner = !!adminSession?.isAuthenticated;

  const formatPrice = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="plots" className="py-14 sm:py-20 bg-[#f8fafc] text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-serif-luxury">
            {t.plots.heading}
          </h2>
          {isOwner && (
            <p className="text-xs text-amber-700 font-semibold mt-1">
              👑 Owner Mode Active: Click any plot to view details or toggle its availability (Available / Sold Out).
            </p>
          )}
        </div>

        {/* 4 Plot Cards Grid matching Reference Image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plots.map((plot) => {
            const isSold = plot.availability === 'Sold';
            const isReserved = plot.availability === 'Reserved';
            const displayImage = plot.image || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80';
            const plotLocation = 'Loni Khurd, Tal. Rahata, Ahmednagar';

            const whatsAppPlotMsg = isSold
              ? (language === 'en'
                  ? `Hello Sai Sukh Developers, I saw that ${plot.projectName} - ${plot.plotNumber} is SOLD OUT. Are there any other available plots in this layout?`
                  : `नमस्कार, मला समजले की ${plot.projectName} चा प्लॉट ${plot.plotNumber} विक्री झाला आहे. या लेआउटमध्ये इतर उपलब्ध प्लॉट आहेत का?`)
              : (language === 'en'
                  ? `Hello, I would like more information about ${plot.projectName} - ${plot.plotNumber} (${plot.plotSize}).`
                  : `नमस्कार, मला ${plot.projectName} मधील ${plot.plotNumber} बद्दल माहिती हवी आहे.`);

            return (
              <div
                key={plot.id}
                className={`rounded-xl bg-white border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group hover:-translate-y-1 ${
                  isSold ? 'border-red-200 ring-1 ring-red-100' : 'border-slate-200'
                }`}
              >
                {/* Card Image with Available / Sold Badge & Overlay */}
                <div 
                  onClick={() => openPlotDetailModal(plot)}
                  className="relative aspect-[16/11] overflow-hidden bg-slate-100 cursor-pointer"
                >
                  <img
                    src={displayImage}
                    alt={plot.projectName}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                      isSold ? 'grayscale-[35%] contrast-110' : ''
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Status Badge Top Left */}
                  <div className="absolute top-2.5 left-2.5 z-20">
                    {isSold ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-black bg-red-600 text-white uppercase shadow-md border border-red-400">
                        <Ban className="w-3 h-3 stroke-[2.5]" />
                        <span>SOLD OUT</span>
                      </span>
                    ) : isReserved ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-black shadow">
                        Reserved
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#032b28] text-white shadow">
                        Available
                      </span>
                    )}
                  </div>

                  {/* SOLD OUT STAMP & TEXT ON IMAGE */}
                  {isSold && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] flex flex-col items-center justify-center p-3 text-center z-10 transition-opacity">
                      {/* Bold Stamp Badge */}
                      <div className="bg-gradient-to-r from-red-800 via-red-600 to-rose-800 text-white border-2 border-[#F59E0B] px-4 py-1.5 rounded-lg shadow-xl transform -rotate-3 mb-1.5 flex items-center gap-1.5">
                        <Ban className="w-4 h-4 text-[#F59E0B] stroke-[3]" />
                        <span className="text-base sm:text-lg font-black tracking-widest uppercase font-serif-luxury drop-shadow">
                          SOLD OUT
                        </span>
                      </div>

                      {/* Text appearing on image */}
                      <p className="text-[11px] font-bold text-white uppercase tracking-wide drop-shadow bg-black/75 px-2.5 py-0.5 rounded border border-white/20">
                        {language === 'en' ? 'This plot is sold out' : 'हा प्लॉट विक्री झाला आहे'}
                      </p>
                    </div>
                  )}

                  {/* Owner badge in image corner */}
                  {isOwner && (
                    <div className="absolute bottom-2 right-2 z-20">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[#F59E0B] text-[9px] font-bold border border-[#F59E0B]/50 shadow">
                        <Lock className="w-2.5 h-2.5" />
                        <span>Owner Controls</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content Body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  
                  {/* Title & Location */}
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 
                        onClick={() => openPlotDetailModal(plot)}
                        className="font-bold text-sm sm:text-base text-slate-900 leading-snug font-serif-luxury cursor-pointer hover:text-amber-600 transition-colors"
                      >
                        {plot.projectName}
                      </h3>
                      {isSold && (
                        <span className="text-[10px] font-bold text-red-600 uppercase">
                          Sold
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-slate-500 text-[11px] mt-0.5">
                      <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                      <span className="truncate">{plotLocation}</span>
                    </div>
                  </div>

                  {/* Key Specifications List with Yellow/Gold Icons */}
                  <div className="space-y-1.5 text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Ruler className="w-3 h-3 text-amber-500" />
                        <span>Plot Size</span>
                      </span>
                      <span className="font-semibold text-slate-900">{plot.plotSize}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Tag className="w-3 h-3 text-amber-500" />
                        <span>Plot Number</span>
                      </span>
                      <span className="font-semibold text-slate-900">{plot.plotNumber}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <span className="text-amber-500 font-bold text-xs">₹</span>
                        <span>Starting Price</span>
                      </span>
                      <span className={`font-bold ${isSold ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                        {formatPrice(plot.price)}*
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3 text-amber-500" />
                        <span>Price Range</span>
                      </span>
                      <span className="font-semibold text-slate-900">
                        {formatPrice(plot.price)} – {formatPrice(Math.round(plot.price * 1.9))}*
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        <span>Price Per Guntha</span>
                      </span>
                      <span className="font-bold text-slate-900">{formatPrice(plot.pricePerGuntha)}*</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Route className="w-3 h-3 text-amber-500" />
                        <span>Road Width</span>
                      </span>
                      <span className="font-semibold text-slate-900">{plot.roadWidth}</span>
                    </div>

                  </div>

                  {/* OWNER STATUS SELECTOR (Shown directly when logged in) */}
                  {isOwner && (
                    <div className="bg-amber-50 p-2 rounded-lg border border-amber-200 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-bold text-amber-900">
                        <span className="flex items-center gap-1">
                          <Lock className="w-3 h-3 text-amber-700" />
                          <span>Owner Status:</span>
                        </span>
                        <select
                          value={plot.availability}
                          onChange={(e) => updatePlot(plot.id, { availability: e.target.value as PlotAvailability })}
                          className="bg-white text-slate-900 text-[10px] font-bold border border-amber-300 rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer"
                        >
                          <option value="Available">🟢 Available</option>
                          <option value="Reserved">🟡 Reserved</option>
                          <option value="Sold">🔴 Sold (Sold Out)</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* 3 Action Buttons Row: View Details, Site Visit, WhatsApp */}
                  <div className="grid grid-cols-7 gap-1.5 pt-1">
                    {/* View Details Button */}
                    <button
                      onClick={() => openPlotDetailModal(plot)}
                      className="col-span-3 py-1.5 px-1 rounded bg-[#031d2e] hover:bg-slate-800 text-white text-[11px] font-bold text-center transition-colors cursor-pointer"
                    >
                      {isSold ? 'Details / Status' : 'View Details'}
                    </button>

                    {/* Site Visit Button */}
                    <button
                      onClick={() => openSiteVisitModal(plot.projectId)}
                      className="col-span-3 py-1.5 px-1 rounded bg-[#031d2e] hover:bg-slate-800 text-white text-[11px] font-bold text-center transition-all cursor-pointer"
                    >
                      {isSold ? 'Inquire Other' : 'Site Visit'}
                    </button>

                    {/* WhatsApp Icon Button */}
                    <a
                      href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(whatsAppPlotMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="col-span-1 py-1.5 rounded bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center transition-colors shadow"
                      title={language === 'en' ? 'WhatsApp Chat' : 'WhatsApp संपर्क'}
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer Line */}
        <div className="text-center mt-6">
          <p className="text-[11px] text-slate-500 italic">
            *Prices may vary depending on plot size, location and availability. Contact us for current pricing.
          </p>
        </div>

      </div>
    </section>
  );
};
