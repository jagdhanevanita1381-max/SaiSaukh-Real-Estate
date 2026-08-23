import React from 'react';
import { useData } from '../context/DataContext';
import { Phone, MessageCircle, Calendar } from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const { t, language, contactInfo, openSiteVisitModal } = useData();

  const desktopWhatsAppMsg = language === 'en'
    ? 'Hello Sai Sukh Land Developers, I would like to inquire about your available plots.'
    : language === 'hi'
    ? 'नमस्ते साई सुख लैंड डेवलपर्स, मैं उपलब्ध प्लॉट्स के बारे में पूछताछ करना चाहता हूँ।'
    : 'नमस्कार Sai Sukh Land Developers, मला उपलब्ध प्लॉट्सबद्दल चौकशी करायची आहे.';

  const mobileWhatsAppMsg = language === 'en'
    ? 'Hello, I would like details about available plots.'
    : language === 'hi'
    ? 'नमस्ते, मुझे उपलब्ध प्लॉट्स की जानकारी चाहिए।'
    : 'नमस्कार, मला प्लॉटबद्दल माहिती हवी आहे.';

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end gap-3">
        <a
          href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(desktopWhatsAppMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
          aria-label="WhatsApp Chat"
        >
          <MessageCircle className="w-6 h-6 fill-white" />
          <span className="text-xs font-bold whitespace-nowrap">
            {language === 'en' ? 'Chat on WhatsApp' : 'WhatsApp वर संपर्क करा'}
          </span>
        </a>
      </div>

      {/* Mobile Fixed Bottom Contact Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#03101F] border-t border-[#C9A227]/30 px-3 py-2 flex items-center gap-2 shadow-2xl backdrop-blur-lg">
        <a
          href={`tel:${contactInfo.primaryPhone}`}
          className="flex-1 py-2.5 rounded-lg bg-[#06152E] border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow"
        >
          <Phone className="w-3.5 h-3.5 text-[#C9A227]" />
          <span>{language === 'en' ? 'Call Now' : 'कॉल करा'}</span>
        </a>

        <button
          onClick={() => openSiteVisitModal()}
          className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-[#C9A227] to-[#F4C430] text-[#03101F] font-bold text-xs flex items-center justify-center gap-1.5 shadow"
        >
          <Calendar className="w-3.5 h-3.5 text-[#03101F]" />
          <span>{t.nav.bookSiteVisit}</span>
        </button>

        <a
          href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(mobileWhatsAppMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-lg bg-[#25D366] text-white flex items-center justify-center shadow shrink-0"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-white" />
        </a>
      </div>
    </>
  );
};
