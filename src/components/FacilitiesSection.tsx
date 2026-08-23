import React from 'react';
import { useData } from '../context/DataContext';
import { 
  Route, 
  Zap, 
  FileCheck, 
  MapPin, 
  Home, 
  Droplets, 
  Trees, 
  ShoppingBag,
  Sparkles
} from 'lucide-react';

export const FacilitiesSection: React.FC = () => {
  const { t } = useData();

  const facilities = [
    {
      id: 1,
      icon: Route,
      title: t.facilities.f1Title,
      desc: t.facilities.f1Desc,
      tag: '२४ तास कनेक्टिव्हिटी',
    },
    {
      id: 2,
      icon: Zap,
      title: t.facilities.f2Title,
      desc: t.facilities.f2Desc,
      tag: 'महावितरण वीज जोडणी',
    },
    {
      id: 3,
      icon: FileCheck,
      title: t.facilities.f3Title,
      desc: t.facilities.f3Desc,
      tag: '१००% निर्वेध ७/१२',
    },
    {
      id: 4,
      icon: MapPin,
      title: t.facilities.f4Title,
      desc: t.facilities.f4Desc,
      tag: 'मोक्याचे ठिकाण',
    },
    {
      id: 5,
      icon: Home,
      title: t.facilities.f5Title,
      desc: t.facilities.f5Desc,
      tag: 'सुरक्षित परिसर',
    },
    {
      id: 6,
      icon: Droplets,
      title: t.facilities.f6Title,
      desc: t.facilities.f6Desc,
      tag: 'मुबलक पाणीपुरवठा',
    },
    {
      id: 7,
      icon: Trees,
      title: t.facilities.f7Title,
      desc: t.facilities.f7Desc,
      tag: 'ऑक्सिजन पार्क झोन',
    },
    {
      id: 8,
      icon: ShoppingBag,
      title: t.facilities.f8Title,
      desc: t.facilities.f8Desc,
      tag: 'सर्व सोयी जवळ',
    },
  ];

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-[#03101F] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#064E45]/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F4C430]" />
            <span>Modern Infrastructure & Amenities</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            {t.facilities.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-amber-200/80 font-medium max-w-xl mx-auto">
            {t.facilities.subHeading}
          </p>
        </div>

        {/* Facilities 8 Cards Grid (4x2 on desktop, 2x4 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((fac) => {
            const IconComp = fac.icon;
            return (
              <div
                key={fac.id}
                className="p-6 rounded-2xl bg-[#06152E] border border-amber-500/20 hover:border-[#F4C430]/70 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-amber-950/40 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon with Gold & Emerald Container */}
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#064E45] to-[#03101F] border border-amber-500/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <IconComp className="w-6 h-6 text-[#F4C430]" />
                  </div>

                  {/* Title & Tag */}
                  <h3 className="font-serif-luxury text-lg font-bold text-white mb-2 group-hover:text-[#F4C430] transition-colors">
                    {fac.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {fac.desc}
                  </p>
                </div>

                {/* Subtag */}
                <div className="pt-3 border-t border-slate-800">
                  <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-800/60 inline-block">
                    ✓ {fac.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
