import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { 
  Phone, 
  MessageCircle, 
  Instagram, 
  Mail, 
  Globe, 
  Menu, 
  X, 
  Compass, 
  Lock,
  ChevronDown,
  Calendar
} from 'lucide-react';
import { Language } from '../types';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const { 
    language, 
    setLanguage, 
    t, 
    contactInfo, 
    openSiteVisitModal, 
    openLoginModal,
    adminSession,
    setIsAdminView
  } = useData();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'plots', 'projects', 'facilities', 'gallery', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'about', label: t.nav.about, href: '#about' },
    { id: 'plots', label: t.nav.availablePlots, href: '#plots' },
    { id: 'projects', label: t.nav.projects, href: '#projects' },
    { id: 'facilities', label: t.nav.facilities, href: '#facilities' },
    { id: 'gallery', label: t.nav.gallery, href: '#gallery' },
    { id: 'testimonials', label: t.nav.testimonials, href: '#testimonials' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'mr', label: 'मराठी' },
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हिंदी' },
  ];

  return (
    <>
      {/* Top micro contact bar on larger screens */}
      <div className="hidden lg:block bg-[#03101F] text-xs text-slate-300 border-b border-amber-900/30 py-1.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a 
              href={`tel:${contactInfo.phone}`} 
              className="flex items-center gap-1.5 hover:text-[#F4C430] transition-colors"
              title="Call Us"
            >
              <Phone className="w-3.5 h-3.5 text-[#F4C430]" />
              <span className="font-semibold">{contactInfo.phone}</span>
            </a>

            <a 
              href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(contactInfo.whatsappGreeting)}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#25D366] transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp: {contactInfo.whatsapp}</span>
            </a>

            <a 
              href={contactInfo.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-pink-400 transition-colors"
              title="Follow Instagram"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-400" />
              <span>{contactInfo.instagramHandle}</span>
            </a>

            <a 
              href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(contactInfo.emailSubject)}&body=${encodeURIComponent(contactInfo.emailBody)}`}
              className="flex items-center gap-1.5 hover:text-[#F4C430] transition-colors"
              title="Email Us"
            >
              <Mail className="w-3.5 h-3.5 text-[#F4C430]" />
              <span>{contactInfo.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[#F59E0B] font-medium text-[11px]">
              {language === 'en' 
                ? '✨ Trusted Land Development & Clear Title Plots Since 2020' 
                : language === 'hi' 
                ? '✨ 2020 से विश्वसनीय प्लॉटिंग व 7/12 सेवा' 
                : '✨ 2020 पासून विश्वासार्ह प्लॉटिंग सेवा'}
            </span>

            <button
              onClick={() => {
                if (adminSession.isAuthenticated) {
                  setIsAdminView(true);
                } else {
                  openLoginModal();
                }
              }}
              className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-[#F59E0B] transition-colors pl-3 border-l border-slate-800 cursor-pointer"
              title="Owner / Admin Portal"
            >
              <Lock className="w-3 h-3 text-[#F59E0B]" />
              <span>{adminSession.isAuthenticated ? 'Owner Dashboard' : (language === 'en' ? '🔐 Owner Login' : '🔐 मालक लॉगिन')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header 
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#000000]/98 backdrop-blur-md shadow-2xl border-b border-white/10 py-2.5' 
            : 'bg-[#000000] backdrop-blur-sm border-b border-white/10 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="group text-left"
            aria-label="Sai Sukh Land Developers Home"
          >
            <BrandLogo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 lg:gap-3 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all relative ${
                    isActive 
                      ? 'text-[#F59E0B] font-bold border-b-2 border-[#F59E0B] pb-1' 
                      : 'text-slate-200 hover:text-[#F59E0B]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-3">
            {/* Inline Language Selector: EN | मराठी | हिंदी */}
            <div className="hidden sm:flex items-center text-xs font-semibold text-white/90 bg-[#111827] px-2.5 py-1.5 rounded-md border border-white/15">
              <span className="text-slate-400 mr-1.5">🌐</span>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1 transition-colors cursor-pointer ${language === 'en' ? 'text-[#F59E0B] font-bold' : 'text-slate-300 hover:text-white'}`}
              >
                EN
              </button>
              <span className="text-slate-600 mx-1">|</span>
              <button
                onClick={() => setLanguage('mr')}
                className={`px-1 transition-colors cursor-pointer ${language === 'mr' ? 'text-[#F59E0B] font-bold' : 'text-slate-300 hover:text-white'}`}
              >
                मराठी
              </button>
              <span className="text-slate-600 mx-1">|</span>
              <button
                onClick={() => setLanguage('hi')}
                className={`px-1 transition-colors cursor-pointer ${language === 'hi' ? 'text-[#F59E0B] font-bold' : 'text-slate-300 hover:text-white'}`}
              >
                हिंदी
              </button>
            </div>

            {/* Golden CTA: Book Site Visit */}
            <button
              onClick={() => openSiteVisitModal()}
              className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-black px-4 sm:px-5 py-2 rounded-md font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 text-black" />
              <span>{t.nav.bookSiteVisit}</span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg bg-[#111827] border border-white/15 text-slate-200 hover:text-[#F59E0B] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#F59E0B]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#000000]/98 border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200 shadow-2xl">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#1e1b4b] text-[#F59E0B] font-semibold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-[#F59E0B]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Mobile language selector & CTAs */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-400 font-medium">
                  {language === 'en' ? 'Language:' : 'भाषा:'}
                </span>
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold ${
                      language === l.code
                        ? 'bg-[#F59E0B] text-black font-bold'
                        : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (adminSession.isAuthenticated) {
                    setIsAdminView(true);
                  } else {
                    openLoginModal();
                  }
                }}
                className="text-xs text-[#C9A227] flex items-center gap-1 hover:underline"
              >
                <Lock className="w-3 h-3" />
                <span>{adminSession.isAuthenticated ? 'Dashboard' : 'Owner Login'}</span>
              </button>
            </div>

            {/* Mobile Site Visit Button */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openSiteVisitModal();
              }}
              className="w-full py-2.5 rounded-lg font-bold text-sm text-slate-950 gold-gradient-bg shadow-md active:scale-95 transition-all text-center flex items-center justify-center gap-2"
            >
              <span>{t.nav.bookSiteVisit}</span>
              <span>→</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
};
