import React from 'react';
import { useData } from '../context/DataContext';
import { 
  Route, 
  Zap, 
  FileCheck2, 
  MapPin, 
  Home, 
  Droplets, 
  Trees, 
  ShoppingBag,
  HeartHandshake,
  History,
  ShieldCheck,
  MapPinned,
  Building,
  Headphones
} from 'lucide-react';

export const CombinedFeaturesSection: React.FC = () => {
  const { t, language } = useData();

  const facilities = [
    { icon: Route, label: t.facilities.f1Title },
    { icon: Zap, label: t.facilities.f2Title, highlightIcon: true },
    { icon: FileCheck2, label: t.facilities.f3Title },
    { icon: MapPin, label: t.facilities.f4Title },
    { icon: Home, label: t.facilities.f5Title },
    { icon: Droplets, label: t.facilities.f6Title },
    { icon: Trees, label: t.facilities.f7Title },
    { icon: ShoppingBag, label: t.facilities.f8Title },
  ];

  const whyChooseUs = [
    { 
      icon: HeartHandshake, 
      title: t.whyUs.p1Title, 
      desc: t.whyUs.p1Desc,
    },
    { 
      icon: History, 
      title: t.whyUs.p2Title, 
      desc: t.whyUs.p2Desc,
    },
    { 
      icon: ShieldCheck, 
      title: t.whyUs.p3Title, 
      desc: t.whyUs.p3Desc,
    },
    { 
      icon: MapPinned, 
      title: t.whyUs.p4Title, 
      desc: t.whyUs.p4Desc,
    },
    { 
      icon: Building, 
      title: t.whyUs.p5Title, 
      desc: t.whyUs.p5Desc,
    },
    { 
      icon: Headphones, 
      title: t.whyUs.p6Title, 
      desc: t.whyUs.p6Desc,
    },
  ];

  return (
    <section id="facilities" className="py-14 sm:py-20 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          
          {/* Left Column: प्रोजेक्टच्या सुविधा / Amenities */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 font-serif-luxury">
              {t.facilities.heading}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {facilities.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div 
                    key={idx}
                    className="flex flex-col items-center text-center p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-500 hover:bg-amber-50/20 transition-all group hover:-translate-y-0.5 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#031d2e] border border-amber-500/40 flex items-center justify-center mb-2 shadow">
                      <IconComp className="w-5 h-5 text-[#F59E0B] group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="text-xs font-semibold text-slate-800 leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Why Sai Sukh Land Developers */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 font-serif-luxury">
              {t.whyUs.heading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {whyChooseUs.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#031d2e] border border-[#062e49] text-white flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-md"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-[#062c44] border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B] shrink-0">
                        <IconComp className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="font-bold text-xs text-white font-serif-luxury leading-tight">
                        {item.title}
                      </h4>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
