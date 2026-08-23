import React from 'react';
import { useData } from '../context/DataContext';
import { BrandLogo } from './BrandLogo';
import { 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Youtube, 
  MessageCircle,
  ExternalLink,
  Lock,
  ArrowUp
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { t, language, contactInfo, setIsAdminOpen, openLoginModal, adminSession } = useData();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerAddress = language === 'mr'
    ? contactInfo.address
    : 'Loni Khurd, Tal. Rahata, Dist. Ahmednagar, Maharashtra - 413736';

  const footerDesc = language === 'en'
    ? 'Plotting & Land Development in Loni Khurd, Rahata, Ahmednagar. Transparent deals, 100% clear 7/12 title deeds, and trusted infrastructure services.'
    : language === 'hi'
    ? 'लोणी खुर्द, राहाता, अहमदनगर में प्लॉटिंग और भूमि विकास। पारदर्शी सौदे, 100% स्पष्ट 7/12 दस्तावेज और गुणवत्तापूर्ण सेवाएं।'
    : 'Plotting & Land Development in Loni Khurd, Rahata, Ahmednagar. पारदर्शक व्यवहार, 100% स्पष्ट 7/12 व दर्जेदार सेवा.';

  return (
    <footer id="contact" className="bg-[#000000] text-slate-300 pt-16 pb-10 border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main 4-Column Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Socials */}
          <div className="space-y-4">
            <BrandLogo size="md" />

            <p className="text-xs text-slate-400 leading-relaxed">
              {footerDesc}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#0a192f] hover:bg-[#1877F2] text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/10 hover:border-transparent"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#0a192f] hover:bg-[#E4405F] text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/10 hover:border-transparent"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#0a192f] hover:bg-[#FF0000] text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/10 hover:border-transparent"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${contactInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#0a192f] hover:bg-[#25D366] text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/10 hover:border-transparent"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif-luxury">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('plots')} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  {t.nav.plots}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('facilities')} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  {t.nav.facilities}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('gallery')} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  {t.nav.gallery}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Information */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif-luxury">
              {t.footer.contactUs}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a href={`tel:${contactInfo.primaryPhone}`} className="hover:text-[#F59E0B] block">
                    {contactInfo.primaryPhone}
                  </a>
                  <a href={`tel:${contactInfo.secondaryPhone}`} className="hover:text-[#F59E0B] block">
                    {contactInfo.secondaryPhone}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#F59E0B] truncate">
                  {contactInfo.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  {footerAddress}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Find Us & Map */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif-luxury">
              {language === 'en' ? 'Find Us' : language === 'hi' ? 'हमारा स्थान' : 'आमचे लोकेशन'}
            </h4>
            
            {/* Map Box */}
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0a192f] aspect-[16/9] relative group">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=500&q=80"
                alt="Map location Loni Khurd"
                className="w-full h-full object-cover opacity-75 group-hover:opacity-100 transition-opacity"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-center">
                <span className="text-[11px] font-bold text-white bg-black/80 backdrop-blur-sm px-3 py-1 rounded-md border border-white/20">
                  📍 {language === 'mr' ? 'लोणी खुर्द, राहाता' : 'Loni Khurd, Rahata'}
                </span>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Loni+Khurd+Rahata+Ahmednagar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-md bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-bold transition-colors border border-white/15"
            >
              <span>{language === 'en' ? 'Get Directions' : language === 'hi' ? 'दिशा-निर्देश देखें' : 'नकाशा पहा'}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#F59E0B]" />
            </a>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Live DB Status, Admin Login & Back to Top */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 Sai Sukh Land Developers. {t.footer.rights}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)] animate-pulse"></div>
            <span className="text-emerald-400 font-medium tracking-tight">
              {language === 'en' ? 'Live Database Connected' : 'थेट डेटाबेस जोडला आहे'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                if (adminSession?.isAuthenticated) {
                  setIsAdminOpen(true);
                } else {
                  openLoginModal();
                }
              }}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#F59E0B] transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>{language === 'en' ? 'Owner / Admin Panel' : 'मालक / ॲडमिन पॅनेल'}</span>
            </button>

            <span>•</span>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <span>{language === 'en' ? 'Back to Top' : 'वर जा'}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
