import React from 'react';
import { useData } from '../context/DataContext';
import { 
  Building2, 
  Users, 
  MapPin, 
  FileCheck2, 
  ArrowRight,
  Route
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { t, language } = useData();

  const statCards = [
    {
      icon: Route,
      value: '2020',
      label: language === 'en' ? 'Since' : language === 'hi' ? 'स्थापना वर्ष' : 'Since',
    },
    {
      icon: Users,
      value: '100+',
      label: language === 'en' ? 'Trusted Customers' : language === 'hi' ? 'संतुष्ट ग्राहक' : 'Trusted Customers',
    },
    {
      icon: MapPin,
      value: language === 'en' ? 'Premium' : language === 'hi' ? 'प्रीमियम' : 'Premium',
      label: language === 'en' ? 'Locations' : language === 'hi' ? 'स्थान' : 'Locations',
    },
    {
      icon: FileCheck2,
      value: language === 'en' ? 'Clear' : language === 'hi' ? 'स्पष्ट' : 'Clear',
      label: language === 'en' ? 'Documentation' : language === 'hi' ? 'कागदपत्रे' : 'Documentation',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* 3 Column Grid: Left Description, Center Photo, Right 4 Metric Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading and Narrative */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-serif-luxury leading-tight">
              {t.about.heading}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'mr' 
                ? '2020 पासून Sai Sukh Land Developers आपल्या सेवेत कार्यरत आहे. स्पष्ट कागदपत्रे, योग्य लोकेशन, दर्जेदार लँड डेव्हलपमेंट आणि विश्वासार्ह सेवा यांना आम्ही नेहमीच प्राधान्य देतो. आजपर्यंत 100+ ग्राहकांचा विश्वास मिळवत आम्ही ग्राहकांना त्यांच्या भविष्यासाठी योग्य प्लॉट निवडण्यास मदत करत आहोत.'
                : language === 'hi'
                ? '2020 से Sai Sukh Land Developers आपकी सेवा में कार्यरत है। स्पष्ट दस्तावेज, उपयुक्त स्थान, गुणवत्तापूर्ण भूमि विकास और विश्वसनीय सेवाओं को हम हमेशा प्राथमिकता देते हैं। 100+ से अधिक संतुष्ट ग्राहकों के साथ हम आपके सुरक्षित भविष्य की नींव रखते हैं।'
                : 'Since 2020, Sai Sukh Land Developers has been dedicated to delivering premium, clear title plotted developments in high-growth corridors. With over 100+ satisfied families, we ensure transparent transactions, government approvals, and hassle-free site visits.'}
            </p>

            <div className="pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById('plots');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-[#061d2d] hover:bg-[#03101F] text-white px-5 py-2.5 rounded-md text-xs sm:text-sm font-bold transition-all shadow-md group cursor-pointer"
              >
                <span>{language === 'mr' ? 'आमच्याबद्दल अधिक जाणून घ्या' : language === 'hi' ? 'हमारे बारे में और जानें' : 'Know More About Us'}</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Center Column: Project Photo */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="relative rounded-xl overflow-hidden shadow-lg border border-slate-200 aspect-[4/3] w-full group">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                alt="Sai Sukh Land Development Project"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: 4 Dark Green/Navy Metric Cards (2x2) matching Image */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3.5">
            {statCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#031d2e] border border-[#062e49] shadow-md text-white flex items-center gap-3 transition-transform hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#062c44] border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B] shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <div className="text-left">
                    <div className="text-base sm:text-lg font-black text-white leading-tight font-serif-luxury">
                      {card.value}
                    </div>
                    <div className="text-[11px] font-medium text-slate-300 leading-tight">
                      {card.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
