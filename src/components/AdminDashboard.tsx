import React, { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import { BrandLogo } from './BrandLogo';
import { 
  X, 
  LayoutDashboard, 
  Users, 
  MapPin, 
  DollarSign, 
  Image as ImageIcon, 
  Phone, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  LogOut,
  Calendar,
  Layers,
  Sparkles,
  Upload,
  RefreshCw,
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    isAdminOpen, 
    setIsAdminOpen, 
    leads, 
    deleteLead, 
    plots, 
    updatePlot, 
    addPlot, 
    deletePlot, 
    priceStats, 
    updatePriceStats, 
    contactInfo, 
    updateContactInfo,
    gallery,
    addGalleryItem,
    deleteGalleryItem,
    openPlotDetailModal,
    logoutAdmin,
    adminSession,
    updateAdminCredentials
  } = useData();

  const [activeTab, setActiveTab] = useState<'leads' | 'plots' | 'pricing' | 'gallery' | 'contact' | 'security'>('leads');

  // Form states for Credentials/Security Tab
  const [newLoginIdInput, setNewLoginIdInput] = useState(adminSession?.email || '');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [securityStatusMsg, setSecurityStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form states for adding plot
  const [newPlotNumber, setNewPlotNumber] = useState('');
  const [newPlotSize, setNewPlotSize] = useState('1.5 Guntha (1635 sq.ft)');
  const [newPlotPrice, setNewPlotPrice] = useState(499000);
  const [newPlotPricePerGuntha, setNewPlotPricePerGuntha] = useState(250000);
  const [newPlotProject, setNewPlotProject] = useState('Sai Sukh Residency');
  const [newPlotRoad, setNewPlotRoad] = useState('20 Ft Road');

  // Form states for gallery
  const [newGalleryTitle, setNewGalleryTitle] = useState('');
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryCategory, setNewGalleryCategory] = useState<'roads' | 'development' | 'events' | 'layout'>('roads');

  // Pricing form
  const [startingPrice, setStartingPrice] = useState(priceStats.startingPrice);
  const [pricePerGuntha, setPricePerGuntha] = useState(priceStats.pricePerGuntha);
  const [savedPricing, setSavedPricing] = useState(false);

  // Contact & Brand form
  const [primaryPhone, setPrimaryPhone] = useState(contactInfo.primaryPhone);
  const [secondaryPhone, setSecondaryPhone] = useState(contactInfo.secondaryPhone);
  const [whatsappNumber, setWhatsappNumber] = useState(contactInfo.whatsapp);
  const [emailAddress, setEmailAddress] = useState(contactInfo.email);
  const [logoUrl, setLogoUrl] = useState(contactInfo.logoUrl || '');
  const [savedContact, setSavedContact] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isAdminOpen || !adminSession?.isAuthenticated) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        if (loadEvt.target?.result) {
          setLogoUrl(loadEvt.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlotNumber) return;

    addPlot({
      projectId: 'proj-1',
      projectName: newPlotProject,
      plotNumber: newPlotNumber,
      plotSize: newPlotSize,
      price: Number(newPlotPrice),
      pricePerGuntha: Number(newPlotPricePerGuntha),
      availability: 'Available',
      roadWidth: newPlotRoad,
      features: ['20 Ft Road', '7/12 Clear', 'Electricity', 'Water'],
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    });

    setNewPlotNumber('');
  };

  const handleAddGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryTitle || !newGalleryUrl) return;

    addGalleryItem({
      title: newGalleryTitle,
      category: newGalleryCategory,
      imageUrl: newGalleryUrl,
    });

    setNewGalleryTitle('');
    setNewGalleryUrl('');
  };

  const handleSavePricing = (e: React.FormEvent) => {
    e.preventDefault();
    updatePriceStats({
      startingPrice: Number(startingPrice),
      pricePerGuntha: Number(pricePerGuntha),
    });
    setSavedPricing(true);
    setTimeout(() => setSavedPricing(false), 2000);
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    updateContactInfo({
      logoUrl,
      primaryPhone,
      secondaryPhone,
      whatsapp: whatsappNumber,
      email: emailAddress,
    });
    setSavedContact(true);
    setTimeout(() => setSavedContact(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#06152E] rounded-2xl shadow-2xl border border-[#C9A227]/40 overflow-hidden my-4 flex flex-col h-[90vh] text-white">
        
        {/* Admin Top Header */}
        <div className="bg-[#03101F] text-white px-6 py-4 flex items-center justify-between border-b border-[#C9A227]/30 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C9A227] text-[#03101F] flex items-center justify-center font-bold shadow-lg">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white flex items-center gap-2 font-serif-luxury">
                <span>Sai Sukh Admin Panel</span>
                <span className="text-[10px] bg-[#064E45] text-emerald-300 px-2.5 py-0.5 rounded-full border border-[#C9A227]/30 font-sans font-bold">
                  Owner Mode
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Manage plots, leads, pricing & gallery photos in real-time
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                logoutAdmin();
              }}
              className="px-3 py-1.5 rounded-lg bg-red-950/70 hover:bg-red-900 text-red-200 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors border border-red-800/60 cursor-pointer"
              title="Securely Log Out of Owner Dashboard"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>

            <button
              onClick={() => setIsAdminOpen(false)}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/10 cursor-pointer"
              title="Close Panel"
              aria-label="Close panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="bg-[#03101F]/90 px-6 border-b border-white/10 flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('leads')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'leads' ? 'border-[#C9A227] text-[#C9A227] bg-[#06152E]' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Site Visit Leads ({leads.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('plots')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'plots' ? 'border-[#C9A227] text-[#C9A227] bg-[#06152E]' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Plots Inventory ({plots.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('pricing')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'pricing' ? 'border-[#C9A227] text-[#C9A227] bg-[#06152E]' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Global Pricing Banner</span>
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'gallery' ? 'border-[#C9A227] text-[#C9A227] bg-[#06152E]' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Gallery Photos ({gallery.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('contact')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'contact' ? 'border-[#C9A227] text-[#C9A227] bg-[#06152E]' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#C9A227]" />
            <span>Brand Logo & Contact</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('security');
              setSecurityStatusMsg(null);
            }}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'security' ? 'border-[#C9A227] text-[#C9A227] bg-[#06152E]' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <KeyRound className="w-4 h-4 text-amber-400" />
            <span>Change Login ID & Password</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-[#06152E]">
          
          {/* TAB 1: LEADS */}
          {activeTab === 'leads' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-white font-serif-luxury">
                  सर्व चौकशी व साईट व्हिजिट विनंत्या (Customer Inquiries)
                </h3>
                <span className="text-xs bg-[#064E45] text-emerald-300 font-bold px-3 py-1 rounded-full border border-[#C9A227]/30">
                  Total Leads: {leads.length}
                </span>
              </div>

              {leads.length === 0 ? (
                <div className="text-center py-12 bg-[#03101F] rounded-xl border border-white/10">
                  <p className="text-sm text-slate-400">कोणतीही चौकशी उपलब्ध नाही.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-[#03101F] p-4 rounded-xl border border-white/10 shadow-md flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-bold text-sm text-white font-serif-luxury">{lead.name}</h4>
                            <a href={`tel:${lead.phone}`} className="text-xs font-bold text-[#C9A227] hover:underline">
                              📞 {lead.phone}
                            </a>
                          </div>
                          <span className="text-[10px] font-bold bg-[#06152E] px-2 py-0.5 rounded text-slate-400 border border-white/5">
                            {lead.createdAt}
                          </span>
                        </div>

                        <div className="text-xs text-slate-300 bg-[#06152E] p-2.5 rounded-lg space-y-1 border border-white/5">
                          <div><strong>प्रोजेक्ट:</strong> {lead.projectInterested}</div>
                          <div><strong>प्रकार:</strong> {lead.type}</div>
                          {lead.visitDate && <div><strong>तारीख:</strong> {lead.visitDate}</div>}
                          {lead.pickupLocation && <div><strong>पिकअप:</strong> {lead.pickupLocation}</div>}
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                        <a
                          href={`https://wa.me/91${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`नमस्कार ${lead.name}, Sai Sukh Land Developers कडून संपर्क करत आहोत.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-md bg-[#25D366] text-white text-xs font-bold shadow"
                        >
                          WhatsApp Reply
                        </a>

                        <button
                          onClick={() => deleteLead(lead.id)}
                          className="text-red-400 hover:text-red-300 text-xs font-bold p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PLOTS */}
          {activeTab === 'plots' && (
            <div className="space-y-6">
              {/* Add New Plot Form */}
              <div className="bg-[#03101F] p-5 rounded-xl border border-white/10 shadow-md">
                <h4 className="font-bold text-sm text-white mb-3 flex items-center gap-2 font-serif-luxury">
                  <Plus className="w-4 h-4 text-[#C9A227]" />
                  <span>नवीन प्लॉट जोडा (Add New Plot)</span>
                </h4>

                <form onSubmit={handleAddPlot} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">प्रोजेक्ट नाव</label>
                    <input
                      type="text"
                      value={newPlotProject}
                      onChange={(e) => setNewPlotProject(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/15 rounded-md focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">प्लॉट नंबर</label>
                    <input
                      type="text"
                      required
                      placeholder="उदा. Plot No. 12"
                      value={newPlotNumber}
                      onChange={(e) => setNewPlotNumber(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/15 rounded-md focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">प्लॉट साईझ</label>
                    <input
                      type="text"
                      value={newPlotSize}
                      onChange={(e) => setNewPlotSize(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/15 rounded-md focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Starting Price (₹)</label>
                    <input
                      type="number"
                      value={newPlotPrice}
                      onChange={(e) => setNewPlotPrice(Number(e.target.value))}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/15 rounded-md focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Price Per Guntha (₹)</label>
                    <input
                      type="number"
                      value={newPlotPricePerGuntha}
                      onChange={(e) => setNewPlotPricePerGuntha(Number(e.target.value))}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/15 rounded-md focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Road Width</label>
                    <input
                      type="text"
                      value={newPlotRoad}
                      onChange={(e) => setNewPlotRoad(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/15 rounded-md focus:border-[#C9A227]"
                    />
                  </div>

                  <div className="sm:col-span-3 pt-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-gradient-to-r from-[#C9A227] to-[#F4C430] hover:brightness-110 text-[#03101F] text-xs font-bold rounded-lg cursor-pointer shadow-md"
                    >
                      प्लॉट जोडा (+ Add Plot)
                    </button>
                  </div>
                </form>
              </div>

              {/* Plots Table */}
              <div className="bg-[#03101F] rounded-xl border border-white/10 overflow-hidden shadow-md">
                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                  <h4 className="font-bold text-sm text-white font-serif-luxury">विद्यमान प्लॉट्स यादी ({plots.length})</h4>
                  <span className="text-[11px] text-slate-400">
                    Sold निवडल्यास वेबसाइटवरील प्रतिमेवर Sold Out चा स्टॅम्प दिसेल.
                  </span>
                </div>

                <div className="divide-y divide-white/10">
                  {plots.map((plot) => {
                    const isPlotSold = plot.availability === 'Sold';
                    return (
                      <div key={plot.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {/* Thumbnail with Sold stamp if sold */}
                          <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-slate-900">
                            <img
                              src={plot.image || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=200&q=80'}
                              alt={plot.plotNumber}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            {isPlotSold && (
                              <div className="absolute inset-0 bg-red-950/80 flex items-center justify-center">
                                <span className="text-[8px] font-black text-white uppercase tracking-tighter bg-red-600 px-1 rounded">
                                  SOLD
                                </span>
                              </div>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-white font-serif-luxury">{plot.projectName} – {plot.plotNumber}</span>
                              <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${
                                isPlotSold
                                  ? 'bg-red-600 text-white border-red-400'
                                  : plot.availability === 'Reserved'
                                  ? 'bg-amber-500 text-black border-amber-300'
                                  : 'bg-[#064E45] text-emerald-300 border-[#C9A227]/30'
                              }`}>
                                {isPlotSold ? '🔴 SOLD OUT' : plot.availability}
                              </span>
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">
                              साईझ: {plot.plotSize} | किंमत: ₹{plot.price.toLocaleString('en-IN')} | दर/गुंठा: ₹{plot.pricePerGuntha.toLocaleString('en-IN')}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="text-[11px] text-slate-400 font-bold">Status:</label>
                          <select
                            value={plot.availability}
                            onChange={(e) => updatePlot(plot.id, { availability: e.target.value as any })}
                            className={`text-xs border rounded px-3 py-1.5 font-bold cursor-pointer transition-colors ${
                              isPlotSold 
                                ? 'bg-red-900/60 border-red-500 text-red-200' 
                                : 'bg-[#06152E] border-white/20 text-white'
                            }`}
                          >
                            <option value="Available" className="bg-[#06152E] text-emerald-300">🟢 Available (उपलब्ध)</option>
                            <option value="Reserved" className="bg-[#06152E] text-amber-300">🟡 Reserved (राखीव)</option>
                            <option value="Sold" className="bg-[#06152E] text-red-300">🔴 Sold (Sold Out)</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => openPlotDetailModal(plot)}
                            className="px-2.5 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded font-medium border border-white/10"
                            title="Preview Plot Modal"
                          >
                            Preview
                          </button>

                          <button
                            type="button"
                            onClick={() => deletePlot(plot.id)}
                            className="p-1.5 text-red-400 hover:text-red-300 cursor-pointer"
                            title="Delete plot"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRICING BANNER */}
          {activeTab === 'pricing' && (
            <div className="bg-[#03101F] p-6 rounded-xl border border-white/10 shadow-md max-w-xl space-y-4">
              <h4 className="font-bold text-base text-white font-serif-luxury">वेबसाइटवरील मुख्य किंमत बॅनर बदला</h4>
              <p className="text-xs text-slate-400">
                येथे बदल केल्यास संपूर्ण वेबसाइटवरील Starting Price व Price Per Guntha आपोआप अपडेट होईल.
              </p>

              <form onSubmit={handleSavePricing} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Plots Starting From (₹)
                  </label>
                  <input
                    type="number"
                    value={startingPrice}
                    onChange={(e) => setStartingPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm bg-[#06152E] text-white border border-white/20 rounded-lg focus:border-[#C9A227]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Price Per Guntha (₹)
                  </label>
                  <input
                    type="number"
                    value={pricePerGuntha}
                    onChange={(e) => setPricePerGuntha(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm bg-[#06152E] text-white border border-white/20 rounded-lg focus:border-[#C9A227]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-[#C9A227] to-[#F4C430] text-[#03101F] text-xs font-bold rounded-lg cursor-pointer flex items-center gap-2 shadow-lg"
                >
                  {savedPricing ? <Check className="w-4 h-4 text-[#03101F]" /> : null}
                  <span>{savedPricing ? 'किंमत अपडेट झाली!' : 'बदल जतन करा (Save Changes)'}</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              {/* Add Image */}
              <div className="bg-[#03101F] p-5 rounded-xl border border-white/10 shadow-md max-w-xl">
                <h4 className="font-bold text-sm text-white mb-3 font-serif-luxury">नवीन फोटो जोडा (Add Photo)</h4>
                <form onSubmit={handleAddGallery} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">शीर्षक / Title</label>
                    <input
                      type="text"
                      required
                      placeholder="उदा. साईट रस्ते काम"
                      value={newGalleryTitle}
                      onChange={(e) => setNewGalleryTitle(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/20 rounded-md focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Image URL</label>
                    <input
                      type="url"
                      required
                      placeholder="https://images.unsplash.com/..."
                      value={newGalleryUrl}
                      onChange={(e) => setNewGalleryUrl(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-[#06152E] text-white border border-white/20 rounded-md focus:border-[#C9A227]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-[#C9A227] to-[#F4C430] text-[#03101F] text-xs font-bold rounded-lg cursor-pointer"
                  >
                    फोटो जोडा (+ Add Photo)
                  </button>
                </form>
              </div>

              {/* Gallery Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {gallery.map((item) => (
                  <div key={item.id} className="bg-[#03101F] rounded-xl border border-white/10 overflow-hidden shadow-md relative group">
                    <img src={item.imageUrl} alt={item.title} className="w-full aspect-[4/3] object-cover" />
                    <div className="p-2.5 flex items-center justify-between text-xs">
                      <span className="font-bold truncate text-slate-200">{item.title}</span>
                      <button
                        onClick={() => deleteGalleryItem(item.id)}
                        className="text-red-400 hover:text-red-300 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: BRAND & CONTACT SETTINGS */}
          {activeTab === 'contact' && (
            <div className="space-y-6 max-w-2xl">
              {/* Logo Management Card */}
              <div className="bg-[#03101F] p-6 rounded-xl border border-[#C9A227]/40 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div>
                    <h4 className="font-bold text-base text-white font-serif-luxury flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#C9A227]" />
                      <span>ब्रँड लोगो बदला (Brand Logo Customizer)</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Upload your logo image to display in the corner where "Sai Sukh Land Developers" is shown.
                    </p>
                  </div>
                </div>

                {/* Live Preview Box */}
                <div className="p-4 bg-[#06152E] rounded-xl border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#10243E] via-[#06152E] to-[#03101F] border-2 border-[#C9A227] flex items-center justify-center p-1 overflow-hidden shadow-lg">
                      {logoUrl ? (
                        <img src={logoUrl} alt="Preview Logo" className="w-full h-full object-contain" />
                      ) : (
                        <BrandLogo size="lg" showText={false} />
                      )}
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-semibold">Live Preview in Corner:</div>
                      <div className="text-lg font-bold text-white font-serif-luxury leading-tight">SAI SUKH</div>
                      <div className="text-[10px] text-[#C9A227] tracking-[0.2em] uppercase font-bold">Land Developers</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3.5 py-2 bg-[#C9A227] hover:bg-[#F4C430] text-[#03101F] font-bold text-xs rounded-lg flex items-center gap-1.5 transition-all shadow cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Logo File</span>
                    </button>

                    {logoUrl && (
                      <button
                        type="button"
                        onClick={() => setLogoUrl('')}
                        className="px-3 py-2 bg-[#06152E] hover:bg-red-900/60 text-slate-300 hover:text-white text-xs font-bold rounded-lg border border-white/20 transition-all cursor-pointer"
                        title="Reset to default luxury crest"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>

                {/* Custom Logo Image URL Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    किंवा Logo Image URL टाका (Or enter Image URL)
                  </label>
                  <input
                    type="url"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="https://example.com/your-logo.png"
                    className="w-full px-3 py-2 text-xs bg-[#06152E] text-white border border-white/20 rounded-lg focus:border-[#C9A227]"
                  />
                </div>
              </div>

              {/* Contact Info Card */}
              <div className="bg-[#03101F] p-6 rounded-xl border border-white/10 shadow-md space-y-4">
                <h4 className="font-bold text-base text-white font-serif-luxury">
                  संपर्क माहिती बदला (Contact Numbers & Info)
                </h4>

                <form onSubmit={handleSaveContact} className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Primary Phone</label>
                    <input
                      type="text"
                      value={primaryPhone}
                      onChange={(e) => setPrimaryPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#06152E] text-white border border-white/20 rounded-lg focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Secondary Phone</label>
                    <input
                      type="text"
                      value={secondaryPhone}
                      onChange={(e) => setSecondaryPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#06152E] text-white border border-white/20 rounded-lg focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">WhatsApp Number (with country code, e.g. 917821036754)</label>
                    <input
                      type="text"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#06152E] text-white border border-white/20 rounded-lg focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#06152E] text-white border border-white/20 rounded-lg focus:border-[#C9A227]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-[#C9A227] to-[#F4C430] text-[#03101F] text-xs font-bold rounded-lg cursor-pointer flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all"
                  >
                    {savedContact ? <Check className="w-4 h-4 text-[#03101F]" /> : null}
                    <span>{savedContact ? 'बदल यशस्वीरित्या सेव्ह झाले!' : 'सर्व बदल जतन करा (Save Logo & Contact)'}</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 6: CHANGE LOGIN ID & PASSWORD (SECURITY) */}
          {activeTab === 'security' && (
            <div className="space-y-6 max-w-xl">
              <div className="bg-[#03101F] p-6 rounded-2xl border border-amber-500/30 shadow-2xl space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-white font-serif-luxury">
                      लॉगिन आयडी आणि पासवर्ड बदला (Change Login ID & Password)
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Update your confidential Owner Portal login credentials securely.
                    </p>
                  </div>
                </div>

                {securityStatusMsg && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs flex items-center gap-2.5 ${
                      securityStatusMsg.type === 'success'
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                        : 'bg-red-950/60 border-red-500/40 text-red-300'
                    }`}
                  >
                    {securityStatusMsg.type === 'success' ? (
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-red-400 shrink-0" />
                    )}
                    <span>{securityStatusMsg.text}</span>
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newLoginIdInput.trim()) {
                      setSecurityStatusMsg({ type: 'error', text: 'Please enter a valid Login ID or Email.' });
                      return;
                    }
                    if (newPasswordInput.length < 6) {
                      setSecurityStatusMsg({ type: 'error', text: 'Password must be at least 6 characters long.' });
                      return;
                    }
                    if (newPasswordInput !== confirmPasswordInput) {
                      setSecurityStatusMsg({ type: 'error', text: 'New Password and Confirm Password do not match.' });
                      return;
                    }

                    const res = updateAdminCredentials(newLoginIdInput, newPasswordInput);
                    if (res.success) {
                      setSecurityStatusMsg({
                        type: 'success',
                        text: 'Credentials updated successfully! Use your new Login ID & Password for future logins.',
                      });
                      setNewPasswordInput('');
                      setConfirmPasswordInput('');
                    } else {
                      setSecurityStatusMsg({ type: 'error', text: res.message || 'Failed to update credentials.' });
                    }
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center justify-between">
                      <span>नवीन लॉगिन आयडी / ईमेल (New Login ID / Email)</span>
                      <span className="text-[11px] text-slate-400 font-normal">Active: {adminSession?.email || 'Owner'}</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={newLoginIdInput}
                      onChange={(e) => setNewLoginIdInput(e.target.value)}
                      placeholder="e.g. yourname@gmail.com or new-login-id"
                      className="w-full px-3.5 py-2.5 text-xs bg-[#06152E] text-white border border-white/20 rounded-xl focus:border-amber-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      नवीन पासवर्ड (New Password)
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                        placeholder="Enter your secret new password (min 6 characters)"
                        className="w-full px-3.5 py-2.5 text-xs bg-[#06152E] text-white border border-white/20 rounded-xl focus:border-amber-400 focus:outline-none transition-colors pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                        aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      नवीन पासवर्ड पुष्टी करा (Confirm New Password)
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        placeholder="Re-enter your new password"
                        className="w-full px-3.5 py-2.5 text-xs bg-[#06152E] text-white border border-white/20 rounded-xl focus:border-amber-400 focus:outline-none transition-colors pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-[#C9A227] to-[#F4C430] hover:brightness-110 text-[#03101F] text-xs font-bold rounded-xl cursor-pointer flex items-center justify-center gap-2 shadow-lg transition-all"
                    >
                      <Check className="w-4 h-4 text-[#03101F]" />
                      <span>नवीन क्रेडेन्शियल्स सेव्ह करा (Save New Credentials)</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
