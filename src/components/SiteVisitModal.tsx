import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
  X, 
  Calendar, 
  User, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  MessageCircle,
  Building2
} from 'lucide-react';

export const SiteVisitModal: React.FC = () => {
  const { 
    t,
    language,
    isSiteVisitModalOpen, 
    closeSiteVisitModal, 
    selectedProjectForVisit, 
    projects, 
    contactInfo, 
    addLead 
  } = useData();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProject, setSelectedProject] = useState(selectedProjectForVisit || 'proj-1');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (10 AM - 1 PM)');
  const [pickupNeeded, setPickupNeeded] = useState(false);
  const [pickupLocation, setPickupLocation] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isSiteVisitModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;

    const projName = projects.find(p => p.id === selectedProject)?.name || 'Sai Sukh Residency';

    addLead({
      name: fullName,
      phone,
      projectInterested: projName,
      type: 'Site Visit',
      visitDate: preferredDate || (language === 'en' ? 'As soon as possible' : 'लवकरात लवकर'),
      pickupLocation: pickupNeeded ? (pickupLocation || (language === 'en' ? 'Pickup Requested' : 'पिकअप आवश्यक')) : (language === 'en' ? 'Self Visit' : 'स्वतः'),
    });

    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const projName = projects.find(p => p.id === selectedProject)?.name || 'Sai Sukh Residency';
    const msg = language === 'en'
      ? `*New Site Visit Booking - Sai Sukh Land Developers*\n\n` +
        `👤 *Name:* ${fullName}\n` +
        `📞 *Mobile:* ${phone}\n` +
        `🏡 *Project:* ${projName}\n` +
        `📅 *Date:* ${preferredDate || 'As soon as possible'}\n` +
        `⏰ *Time:* ${preferredTime}\n` +
        `🚗 *Pickup Needed:* ${pickupNeeded ? `Yes (${pickupLocation || 'Requested'})` : 'No'}\n\n` +
        `Please confirm my site visit appointment.`
      : `*नवीन Site Visit Booking - Sai Sukh Land Developers*\n\n` +
        `👤 *नाव:* ${fullName}\n` +
        `📞 *मोबाईल:* ${phone}\n` +
        `🏡 *प्रोजेक्ट:* ${projName}\n` +
        `📅 *तारीख:* ${preferredDate || 'लवकरात लवकर'}\n` +
        `⏰ *वेळ:* ${preferredTime}\n` +
        `🚗 *पिकअप आवश्यक:* ${pickupNeeded ? `होय (${pickupLocation || 'नोंद केली'})` : 'नाही'}\n\n` +
        `कृपया माझी साईट व्हिजिट कन्फर्म करा.`;

    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    closeSiteVisitModal();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#06152E] rounded-2xl shadow-2xl border border-[#C9A227]/40 overflow-hidden my-8 animate-in fade-in zoom-in duration-200 text-white">
        
        {/* Header */}
        <div className="bg-[#03101F] text-white p-5 flex items-center justify-between border-b border-[#C9A227]/30">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C9A227] flex items-center justify-center text-[#03101F] font-bold shadow-lg">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white font-serif-luxury">
                {t.nav.bookSiteVisit}
              </h3>
              <p className="text-xs text-[#C9A227]">
                {language === 'en' ? 'Free on-site visit & guided plot inspection' : 'मोफत साईट व्हिजिट व प्रत्यक्ष प्लॉट पाहणी'}
              </p>
            </div>
          </div>

          <button
            onClick={closeSiteVisitModal}
            className="w-8 h-8 rounded-full bg-[#06152E] hover:bg-red-900/60 text-slate-300 hover:text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#064E45] border border-[#C9A227]/40 text-[#C9A227] flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-8 h-8 text-[#C9A227]" />
              </div>

              <div>
                <h4 className="text-xl font-bold text-white font-serif-luxury">
                  {language === 'en' ? `Thank You, ${fullName}!` : `धन्यवाद ${fullName}!`}
                </h4>
                <p className="text-xs text-slate-300 mt-2 max-w-sm mx-auto">
                  {language === 'en'
                    ? 'Your Site Visit request has been successfully registered. Our team will contact you shortly.'
                    : 'तुमची Site Visit ची नोंद यशस्वीरित्या झाली आहे. आमची टीम लवकरच आपल्याशी संपर्क करेल.'}
                </p>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleWhatsAppSend}
                  className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{language === 'en' ? 'Confirm on WhatsApp' : 'WhatsApp वर कन्फर्म करा'}</span>
                </button>

                <button
                  onClick={closeSiteVisitModal}
                  className="px-5 py-2.5 rounded-xl bg-[#03101F] hover:bg-slate-800 text-slate-200 border border-white/10 text-xs font-bold transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Close' : 'बंद करा'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {language === 'en' ? 'Full Name *' : 'पूर्ण नाव *'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#C9A227] absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={language === 'en' ? 'e.g. Rahul Patil' : 'उदा. राहुल तांबे'}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#03101F] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                  />
                </div>
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {language === 'en' ? 'Mobile Number *' : 'मोबाईल नंबर *'}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#C9A227] absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={language === 'en' ? '10-digit mobile number' : '10 अंकी मोबाईल नंबर'}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#03101F] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                  />
                </div>
              </div>

              {/* Project Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {language === 'en' ? 'Interested Project' : 'इच्छित प्रोजेक्ट'}
                </label>
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-[#03101F] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                >
                  {projects.map((proj) => (
                    <option key={proj.id} value={proj.id} className="bg-[#03101F] text-white">
                      {proj.name} ({language === 'mr' ? proj.marathiLocation || proj.location : proj.location})
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {language === 'en' ? 'Preferred Date' : 'इच्छित तारीख'}
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#03101F] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {language === 'en' ? 'Preferred Time' : 'इच्छित वेळ'}
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#03101F] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                  >
                    <option className="bg-[#03101F]">{language === 'en' ? 'Morning (10 AM - 1 PM)' : 'सकाळ (१० ते १)'}</option>
                    <option className="bg-[#03101F]">{language === 'en' ? 'Afternoon (1 PM - 4 PM)' : 'दुपार (१ ते ४)'}</option>
                    <option className="bg-[#03101F]">{language === 'en' ? 'Evening (4 PM - 6:30 PM)' : 'संध्याकाळ (४ ते ६:३०)'}</option>
                    <option className="bg-[#03101F]">{language === 'en' ? 'Sunday / Weekend Special' : 'रविवार / वीकेंड'}</option>
                  </select>
                </div>
              </div>

              {/* Pickup Requirement Checkbox */}
              <div className="bg-[#03101F] p-3 rounded-lg border border-white/10">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pickupNeeded}
                    onChange={(e) => setPickupNeeded(e.target.checked)}
                    className="w-4 h-4 accent-[#C9A227] rounded"
                  />
                  <span className="text-xs font-bold text-slate-200">
                    {language === 'en'
                      ? 'Need free pickup from Loni Bus Stand / Railway Station?'
                      : 'लोणी बस स्टँड / रेल्वे स्टेशन येथून मोफत पिकअप हवा आहे का?'}
                  </span>
                </label>

                {pickupNeeded && (
                  <div className="mt-2.5">
                    <input
                      type="text"
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      placeholder={language === 'en' ? 'e.g. Loni Bus Stand or Shirdi Station' : 'उदा. लोणी बस स्टँड किंवा शिर्डी स्टेशन'}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/20 rounded-md focus:outline-none focus:border-[#C9A227]"
                    />
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#F4C430] text-[#03101F] font-bold text-xs sm:text-sm hover:brightness-110 transition-all shadow-lg shadow-[#C9A227]/25 cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#03101F]" />
                <span>{t.nav.bookSiteVisit}</span>
              </button>

              <div className="text-center">
                <span className="text-[11px] text-slate-400">
                  {language === 'en' ? 'Or call directly: ' : 'किंवा थेट कॉल करा: '}
                  <a href={`tel:${contactInfo.primaryPhone}`} className="text-[#C9A227] font-bold">
                    {contactInfo.primaryPhone}
                  </a>
                </span>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
