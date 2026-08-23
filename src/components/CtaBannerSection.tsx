import React from 'react';
import { useData } from '../context/DataContext';
import { Calendar, MessageCircle } from 'lucide-react';

export const CtaBannerSection: React.FC = () => {
  const { t, language, contactInfo, openSiteVisitModal } = useData();

  const ctaHeading = language === 'en' 
    ? 'Experience Your Dream Plot in Person!' 
    : language === 'hi' 
    ? 'अपने सपनों का प्लॉट व्यक्तिगत रूप से देखें!' 
    : 'तुमच्या स्वप्नातील प्लॉट प्रत्यक्ष पाहा!';

  const ctaDesc = language === 'en'
    ? 'Book a site visit today and inspect our prime location, 20 ft wide internal roads, electricity, water lines, and verified 7/12 documentation in person.'
    : language === 'hi'
    ? 'आज ही साइट विजिट बुक करें और हमारे प्रोजेक्ट की प्राइम लोकेशन, 20 फीट चौड़ी सड़कें, बिजली, पानी और प्रमाणित 7/12 दस्तावेजों का प्रत्यक्ष अनुभव लें।'
    : 'आजच Site Visit बुक करा आणि आमच्या प्रोजेक्टची लोकेशन, 20 Ft रुंद रस्ते, वीज, पाणी आणि उपलब्ध सुविधा प्रत्यक्ष अनुभवा.';

  const whatsAppVisitMsg = language === 'en'
    ? 'Hello Sai Sukh Land Developers, I would like to schedule a free site visit.'
    : language === 'hi'
    ? 'नमस्ते साई सुख लैंड डेवलपर्स, मैं एक मुफ्त साइट विजिट शेड्यूल करना चाहता हूँ।'
    : 'नमस्कार Sai Sukh Land Developers, मला प्रोजेक्टच्या Site Visit बद्दल चौकशी करायची आहे.';

  return (
    <section className="py-10 sm:py-16 bg-[#000000] px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-2xl bg-[#031d2e] border border-[#062e49] p-8 sm:p-12 text-white shadow-2xl text-center relative overflow-hidden">
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-serif-luxury">
              {ctaHeading}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
              {ctaDesc}
            </p>

            {/* 2 CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <button
                onClick={() => openSiteVisitModal()}
                className="px-6 py-3 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold text-xs sm:text-sm shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-black" />
                <span>{t.nav.bookSiteVisit}</span>
              </button>

              <a
                href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(whatsAppVisitMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{language === 'en' ? 'WhatsApp Us' : 'WhatsApp वर संपर्क'}</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
