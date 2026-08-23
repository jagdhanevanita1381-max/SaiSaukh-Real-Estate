import React from 'react';
import { useData } from '../context/DataContext';
import { 
  ShieldCheck, 
  Users, 
  MessageCircle, 
  Calendar, 
  ArrowRight,
  Sparkles,
  Building2,
  MapPin,
  CheckCircle2,
  FileCheck2
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Hero: React.FC = () => {
  const { t, language, contactInfo, openSiteVisitModal } = useData();

  const scrollToPlots = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('plots');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsAppGreeting = language === 'en'
    ? 'Hello Sai Sukh Land Developers, I am interested in viewing available plots.'
    : language === 'hi'
    ? 'नमस्ते Sai Sukh Land Developers, मुझे उपलब्ध प्लॉट्स के बारे में जानकारी चाहिए।'
    : 'नमस्कार Sai Sukh Land Developers, मला उपलब्ध प्लॉट्सबद्दल माहिती हवी आहे.';

  return (
    <section id="home" className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#000000]">
      
      {/* Background Township Image with Luxury Dark Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85')`,
        }}
      />
      {/* Deep Obsidian Overlay matching reference image */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#050B14]/95 to-[#050B14]/80 z-10" />

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Subtext, Buttons & Trust Stats */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Dynamic Main Headline matching Image */}
            <h1 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.15] drop-shadow-md">
              <span>{t.hero.taglineLine1}</span> <br />
              <span className="text-[#F59E0B]">{t.hero.taglineLine2}</span> <br />
              <span>{t.hero.taglineLine3}</span>
            </h1>

            {/* Sub-text */}
            <p className="max-w-xl text-sm sm:text-base text-slate-300 font-normal leading-relaxed text-balance">
              {t.hero.supportingText}
            </p>

            {/* 3 Action Buttons matching Image */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              
              {/* Button 1: Available Plots (Gold) */}
              <button
                onClick={scrollToPlots}
                className="bg-[#F59E0B] hover:bg-[#D97706] text-black px-5 sm:px-6 py-3 rounded-md font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all cursor-pointer group"
              >
                <span>{t.hero.viewPlots}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Button 2: Site Visit Book (Dark/Outlined) */}
              <button
                onClick={() => openSiteVisitModal()}
                className="bg-[#0f172a] hover:bg-[#1e293b] border border-white/20 text-white px-5 sm:px-6 py-3 rounded-md font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#F59E0B]" />
                <span>{t.hero.bookSiteVisit}</span>
              </button>

              {/* Button 3: WhatsApp Chat (Green) */}
              <a
                href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(whatsAppGreeting)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1EBE5D] text-white px-5 sm:px-6 py-3 rounded-md font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{t.hero.contactWhatsApp}</span>
              </a>

            </div>

            {/* 2 Trust Badges at Bottom of Hero Left */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <span>{language === 'en' ? 'Serving you since 2020' : language === 'hi' ? '2020 से आपकी सेवा में' : '2020 पासून आपल्या सेवेत'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#F59E0B]" />
                <span>{language === 'en' ? '100+ Trusted Customers' : language === 'hi' ? '100+ संतुष्ट ग्राहक' : '100+ Trusted Customers'}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Card with Brand Crest Signboard */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/15 aspect-[4/3] w-full max-w-lg group">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
                alt="Sai Sukh Plotted Development Layout"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-4 sm:p-5">
                <div className="bg-black/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-[#F59E0B]/50 shadow-2xl flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#10243E] to-[#03101F] border border-[#F59E0B]/60 flex items-center justify-center p-0.5 shadow">
                    <BrandLogo size="sm" showText={false} />
                  </div>
                  <div>
                    <div className="text-xs font-black text-white tracking-wide font-serif-luxury">SAI SUKH</div>
                    <div className="text-[9px] text-[#F59E0B] font-bold tracking-widest uppercase">Land Developers</div>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="text-[11px] font-bold text-white bg-black/70 px-3 py-1.5 rounded-md border border-white/15 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>Loni Khurd</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
