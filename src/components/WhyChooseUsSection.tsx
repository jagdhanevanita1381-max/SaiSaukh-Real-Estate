import React from 'react';
import { useData } from '../context/DataContext';
import { 
  HeartHandshake, 
  History, 
  ShieldCheck, 
  MapPinned, 
  Gem, 
  Headphones,
  Sparkles
} from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const { t } = useData();

  const reasons = [
    {
      id: 1,
      icon: HeartHandshake,
      title: t.whyUs.p1Title,
      subtitle: '100+ ग्राहकांचा विश्वास',
      desc: t.whyUs.p1Desc,
      stat: '100+ Happy Families',
    },
    {
      id: 2,
      icon: History,
      title: t.whyUs.p2Title,
      subtitle: '2020 पासून कार्यरत',
      desc: t.whyUs.p2Desc,
      stat: '5+ Years of Excellence',
    },
    {
      id: 3,
      icon: ShieldCheck,
      title: t.whyUs.p3Title,
      subtitle: 'स्पष्ट कागदपत्रे व व्यवहार',
      desc: t.whyUs.p3Desc,
      stat: '100% Clear Title',
    },
    {
      id: 4,
      icon: MapPinned,
      title: t.whyUs.p4Title,
      subtitle: 'महत्त्वाच्या सुविधांच्या जवळ',
      desc: t.whyUs.p4Desc,
      stat: 'High ROI Potential',
    },
    {
      id: 5,
      icon: Gem,
      title: t.whyUs.p5Title,
      subtitle: 'सुंदर व आकर्षक विकास',
      desc: t.whyUs.p5Desc,
      stat: 'Premium Township',
    },
    {
      id: 6,
      icon: Headphones,
      title: t.whyUs.p6Title,
      subtitle: 'Site Visit ते Booking सहकार्य',
      desc: t.whyUs.p6Desc,
      stat: 'End-to-End Support',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#06152E] relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#064E45]/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F4C430]" />
            <span>Customer Trust & Quality</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            {t.whyUs.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-amber-200/80 font-medium max-w-xl mx-auto">
            {t.whyUs.subHeading}
          </p>
        </div>

        {/* 6 Core Reason Cards (3x2 Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.id}
                className="p-7 rounded-2xl bg-[#03101F] border border-amber-500/20 hover:border-[#F4C430]/70 transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Icon + Stat pill */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#064E45] to-[#03101F] border border-amber-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6 text-[#F4C430]" />
                    </div>
                    <span className="text-[11px] font-bold text-[#F4C430] bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-800/60">
                      {item.stat}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-serif-luxury text-xl font-bold text-white mb-1 group-hover:text-[#F4C430] transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs font-semibold text-amber-300/90 mb-3">
                    {item.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Sai Sukh Assurance</span>
                  <span className="text-emerald-400 font-semibold">✓ १००% खात्री</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
