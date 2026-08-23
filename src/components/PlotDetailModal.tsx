import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { PlotAvailability } from '../types';
import { 
  X, 
  MapPin, 
  Ruler, 
  Tag, 
  TrendingUp, 
  Sparkles, 
  Route, 
  CheckCircle, 
  FileCheck2, 
  Calendar, 
  MessageCircle,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Check,
  Ban
} from 'lucide-react';

export const PlotDetailModal: React.FC = () => {
  const { 
    language,
    selectedPlot, 
    closePlotDetailModal, 
    openSiteVisitModal, 
    contactInfo,
    adminSession,
    updatePlot
  } = useData();

  const [statusNotification, setStatusNotification] = useState<string | null>(null);

  if (!selectedPlot) return null;

  const isSold = selectedPlot.availability === 'Sold';
  const isReserved = selectedPlot.availability === 'Reserved';
  const isAvailable = selectedPlot.availability === 'Available';
  const isOwner = !!adminSession?.isAuthenticated;

  const handleStatusChange = (newStatus: PlotAvailability) => {
    updatePlot(selectedPlot.id, { availability: newStatus });
    const msg = newStatus === 'Sold' 
      ? 'Plot marked as SOLD OUT. The SOLD stamp is now displayed on the image.' 
      : `Plot status updated to ${newStatus}.`;
    setStatusNotification(msg);
    setTimeout(() => setStatusNotification(null), 3500);
  };

  const formatPrice = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const whatsAppMsg = isSold
    ? (language === 'en'
        ? `Hello Sai Sukh Developers, I saw that ${selectedPlot.projectName} - ${selectedPlot.plotNumber} is SOLD OUT. Are there any other available plots in this layout?`
        : `नमस्कार, मला समजले की ${selectedPlot.projectName} चा प्लॉट ${selectedPlot.plotNumber} विक्री झाला आहे. या लेआउटमध्ये इतर उपलब्ध प्लॉट आहेत का?`)
    : (language === 'en'
        ? `Hello, I would like full details regarding ${selectedPlot.projectName} - ${selectedPlot.plotNumber} (${selectedPlot.plotSize}).`
        : `नमस्कार, मला ${selectedPlot.projectName} मधील ${selectedPlot.plotNumber} (${selectedPlot.plotSize}) बद्दल सविस्तर माहिती हवी आहे.`);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#06152E] rounded-2xl shadow-2xl border border-[#F59E0B]/40 overflow-hidden my-8 animate-in fade-in zoom-in duration-200 text-white">
        
        {/* Header */}
        <div className="bg-[#03101F] text-white p-4 sm:p-5 flex items-center justify-between border-b border-[#F59E0B]/30">
          <div>
            <div className="text-xs text-[#F59E0B] font-bold uppercase tracking-wider font-serif-luxury flex items-center gap-2">
              <span>{selectedPlot.plotNumber} – {language === 'en' ? 'Plot Details' : 'तपशील'}</span>
              {isSold && (
                <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  Sold Out
                </span>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white font-serif-luxury">
              {selectedPlot.projectName}
            </h3>
          </div>

          <button
            onClick={closePlotDetailModal}
            className="w-8 h-8 rounded-full bg-[#06152E] hover:bg-red-900/60 text-slate-300 hover:text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* OWNER / ADMIN QUICK CONTROLS BAR (Visible when logged in) */}
          {isOwner && (
            <div className="bg-[#03101F] p-3.5 rounded-xl border border-[#F59E0B]/50 shadow-lg space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B]">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Owner Options: Set Plot Status</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">
                  Current: <strong className={isSold ? 'text-red-400 font-bold' : isAvailable ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>{selectedPlot.availability}</strong>
                </span>
              </div>

              {/* Status Radio / Action Buttons */}
              <div className="grid grid-cols-3 gap-2">
                
                {/* Available Option */}
                <button
                  type="button"
                  onClick={() => handleStatusChange('Available')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isAvailable
                      ? 'bg-emerald-600 text-white ring-2 ring-emerald-400 shadow-md'
                      : 'bg-[#06152E] text-slate-300 hover:bg-emerald-950/60 hover:text-emerald-300 border border-emerald-900/50'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Available</span>
                </button>

                {/* Reserved Option */}
                <button
                  type="button"
                  onClick={() => handleStatusChange('Reserved')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isReserved
                      ? 'bg-amber-600 text-black ring-2 ring-amber-400 shadow-md'
                      : 'bg-[#06152E] text-slate-300 hover:bg-amber-950/60 hover:text-amber-300 border border-amber-900/50'
                  }`}
                >
                  <span>Reserved</span>
                </button>

                {/* Sold / Sold Out Option */}
                <button
                  type="button"
                  onClick={() => handleStatusChange('Sold')}
                  className={`py-2 px-3 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSold
                      ? 'bg-red-600 text-white ring-2 ring-red-400 shadow-lg animate-pulse'
                      : 'bg-[#06152E] text-red-300 hover:bg-red-950/70 hover:text-white border border-red-900/60'
                  }`}
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>Sold (Sold Out)</span>
                </button>
              </div>

              {/* Status Update Toast */}
              {statusNotification && (
                <div className="p-2 rounded bg-emerald-950/90 border border-emerald-500/50 text-[11px] text-emerald-200 text-center font-medium">
                  ✓ {statusNotification}
                </div>
              )}
            </div>
          )}

          {/* Image with SOLD OUT Badge & Text Overlay */}
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-900 border border-white/10 shadow-inner">
            <img
              src={selectedPlot.image || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'}
              alt={selectedPlot.projectName}
              className={`w-full h-full object-cover transition-transform duration-500 ${isSold ? 'grayscale-[40%] contrast-110' : ''}`}
              referrerPolicy="no-referrer"
            />
            
            {/* Top Left Badges */}
            <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
              {isSold ? (
                <span className="px-3 py-1 rounded-md text-xs font-black bg-red-600 text-white uppercase tracking-wider shadow-lg border border-red-400">
                  🔴 SOLD OUT
                </span>
              ) : isReserved ? (
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-amber-500 text-black uppercase tracking-wider shadow-lg">
                  🟡 Reserved / Booked
                </span>
              ) : (
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-[#064E45] text-emerald-200 border border-emerald-400/40 shadow-lg">
                  🟢 {language === 'en' ? 'Available' : 'उपलब्ध'}
                </span>
              )}
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#F59E0B] text-black shadow-lg">
                {language === 'en' ? 'Clear 7/12' : '7/12 Clear'}
              </span>
            </div>

            {/* SOLD OUT OVERLAY & TEXT DIRECTLY ON THE IMAGE */}
            {isSold && (
              <div className="absolute inset-0 bg-black/65 backdrop-blur-[1.5px] flex flex-col items-center justify-center p-4 text-center z-10">
                {/* Bold Stamp Badge */}
                <div className="bg-gradient-to-r from-red-800 via-red-600 to-rose-800 text-white border-2 border-[#F59E0B] px-6 py-2.5 sm:px-8 sm:py-3 rounded-xl shadow-2xl transform -rotate-2 mb-2 flex items-center gap-2.5">
                  <Ban className="w-6 h-6 text-[#F59E0B] stroke-[3]" />
                  <span className="text-2xl sm:text-3xl font-black tracking-widest uppercase font-serif-luxury drop-shadow">
                    SOLD OUT
                  </span>
                </div>

                {/* Clear descriptive text on the image */}
                <p className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider drop-shadow bg-black/70 px-4 py-1.5 rounded-md border border-white/20 mt-1">
                  This plot is sold out / हा प्लॉट विक्री झाला आहे
                </p>
                <p className="text-[11px] text-amber-200/90 mt-1.5 font-medium">
                  {language === 'en' 
                    ? 'Inquire with us for other upcoming and available plots in this layout.' 
                    : 'या लेआउटमधील इतर उपलब्ध प्लॉट्ससाठी संपर्क करा.'}
                </p>
              </div>
            )}
          </div>

          {/* Pricing & Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[#03101F] border border-white/10 text-left">
              <div className="text-xs text-slate-400">
                {language === 'en' ? 'Starting Price' : 'किंमत'}
              </div>
              <div className={`text-base sm:text-xl font-bold font-serif-luxury ${isSold ? 'text-slate-300 line-through' : 'text-[#F59E0B]'}`}>
                {formatPrice(selectedPlot.price)}*
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#03101F] border border-white/10 text-left">
              <div className="text-xs text-slate-400">
                {language === 'en' ? 'Price Per Guntha' : 'प्रति गुंठा दर'}
              </div>
              <div className="text-base sm:text-xl font-bold text-emerald-400 font-serif-luxury">
                {formatPrice(selectedPlot.pricePerGuntha)}*
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#03101F] border border-white/10 text-left col-span-2 sm:col-span-1">
              <div className="text-xs text-slate-400">
                {language === 'en' ? 'Plot Size / Area' : 'क्षेत्रफळ'}
              </div>
              <div className="text-base sm:text-xl font-bold text-white font-serif-luxury">
                {selectedPlot.plotSize}
              </div>
            </div>
          </div>

          {/* Detailed Specs List */}
          <div className="space-y-3 border-t border-white/10 pt-4">
            <h4 className="font-bold text-sm text-white font-serif-luxury">
              {language === 'en' ? 'Features & Specifications:' : 'वैशिष्ट्ये आणि तपशील (Specifications):'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200">
              <div className="flex items-center gap-2.5 p-3 bg-[#03101F] border border-white/5 rounded-xl">
                <CheckCircle className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  <strong>{language === 'en' ? 'Plot Number:' : 'प्लॉट नंबर:'}</strong> {selectedPlot.plotNumber}
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-[#03101F] border border-white/5 rounded-xl">
                <Route className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  <strong>{language === 'en' ? 'Internal Road Width:' : 'रस्ता रुंदी:'}</strong> {selectedPlot.roadWidth}
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-[#03101F] border border-white/5 rounded-xl">
                <FileCheck2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  <strong>{language === 'en' ? 'Documentation:' : 'दस्तऐवज:'}</strong> {language === 'en' ? 'Individual 7/12 with Mutation Entry' : 'स्वतंत्र ७/१२ व फेरफार नोंद'}
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-[#03101F] border border-white/5 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  <strong>{language === 'en' ? 'Zone:' : 'झोन:'}</strong> {language === 'en' ? 'NA / Residential & Commercial Land' : 'NA / Residential Plot'}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => {
                closePlotDetailModal();
                openSiteVisitModal(selectedPlot.projectId);
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-black" />
              <span>
                {isSold 
                  ? (language === 'en' ? 'Inquire for Next Available Plot' : 'इतर उपलब्ध प्लॉटसाठी Site Visit Book करा')
                  : (language === 'en' ? 'Book Site Visit for this Plot' : 'या प्लॉटसाठी Site Visit Book करा')}
              </span>
            </button>

            <a
              href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(whatsAppMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>{language === 'en' ? 'Chat on WhatsApp' : 'WhatsApp वर बोला'}</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};

