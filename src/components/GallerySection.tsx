import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { GalleryCategory, GalleryItem } from '../types';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { t, gallery } = useData();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories: { id: string; label: string }[] = [
    { id: 'ALL', label: t.gallery.filterAll },
    { id: 'Township Aerial', label: 'Township Aerial' },
    { id: 'Entrance & Gates', label: 'प्रवेशद्वार (Entrance)' },
    { id: 'Internal Roads', label: 'रस्ते (Roads)' },
    { id: 'Plots Layout', label: 'प्लॉट्स लेआउट' },
    { id: 'Landscaping & Greenery', label: 'वृक्षारोपण व निसर्ग' },
  ];

  const filteredGallery = useMemo(() => {
    if (selectedCategory === 'ALL') return gallery;
    return gallery.filter((item) => item.category === selectedCategory);
  }, [gallery, selectedCategory]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredGallery.length);
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#06152E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#064E45]/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-3">
            <Camera className="w-3.5 h-3.5 text-[#F4C430]" />
            <span>Actual Site Photographs</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            {t.gallery.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-amber-200/80 font-medium max-w-xl mx-auto">
            {t.gallery.subHeading}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#F4C430] text-slate-950 shadow-lg shadow-amber-500/20 scale-105'
                  : 'bg-[#03101F] text-slate-300 border border-slate-800 hover:border-amber-500/40 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxIndex(index)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#03101F] border border-amber-500/20 hover:border-[#F4C430] cursor-pointer shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#03101F]/90 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-5">
                <div className="flex justify-end">
                  <span className="p-2 rounded-lg bg-black/60 text-[#F4C430] backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-[#F4C430] uppercase tracking-wider block">
                    {item.category}
                  </span>
                  <h4 className="font-serif-luxury text-base sm:text-lg font-bold text-white leading-tight">
                    {item.marathiTitle || item.title}
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeLightboxIndex !== null && filteredGallery[activeLightboxIndex] && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveLightboxIndex(null)}
        >
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-5 right-5 p-3 rounded-full bg-slate-800/80 text-white hover:text-[#F4C430] transition-colors z-50"
            title="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 p-3 rounded-full bg-slate-800/80 text-white hover:text-[#F4C430] transition-colors z-50"
            title="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 p-3 rounded-full bg-slate-800/80 text-white hover:text-[#F4C430] transition-colors z-50"
            title="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div 
            className="max-w-5xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredGallery[activeLightboxIndex].imageUrl}
              alt={filteredGallery[activeLightboxIndex].title}
              className="max-h-[70vh] max-w-full rounded-2xl object-contain shadow-2xl border border-amber-500/40"
              referrerPolicy="no-referrer"
            />
            <div className="text-center mt-4">
              <span className="text-xs font-semibold text-[#F4C430] uppercase tracking-wider block">
                {filteredGallery[activeLightboxIndex].category}
              </span>
              <h3 className="font-serif-luxury text-xl font-bold text-white mt-1">
                {filteredGallery[activeLightboxIndex].marathiTitle || filteredGallery[activeLightboxIndex].title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
