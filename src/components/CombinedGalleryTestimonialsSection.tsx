import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Quote, Sparkles, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export const CombinedGalleryTestimonialsSection: React.FC = () => {
  const { t, language, gallery, testimonials } = useData();
  const [currentTestimonialIdx, setCurrentTestimonialIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  // Take 4 images for the 4-grid preview
  const displayPhotos = gallery.slice(0, 4);

  const defaultReview = language === 'en'
    ? 'Show authentic customer experiences here. Experience with Sai Sukh Land Developers has been extremely trustworthy, smooth, and satisfying.'
    : language === 'hi'
    ? 'यहाँ ग्राहकों के वास्तविक अनुभव देखें। साई सुख लैंड डेवलपर्स के साथ हमारा अनुभव बेहद विश्वसनीय और संतोषजनक रहा।'
    : 'येथे तुमचा खरा ग्राहक अनुभव दाखवा. Sai Sukh Land Developers सोबतचा अनुभव अत्यंत विश्वासार्ह आणि समाधानकारक राहिला.';

  const currentTestimonial = testimonials[currentTestimonialIdx] || {
    name: language === 'en' ? 'Happy Customer' : 'समाधानी ग्राहक',
    review: defaultReview,
    marathiReview: defaultReview,
  };

  const testimonialText = language === 'en'
    ? (currentTestimonial.review || currentTestimonial.marathiReview)
    : (currentTestimonial.marathiReview || currentTestimonial.review);

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-[#f8fafc] text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Gallery 4 thumbnails + View Full Gallery button */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 font-serif-luxury">
              {t.gallery.heading}
            </h2>

            {/* 4 Images Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              {displayPhotos.map((item, idx) => (
                <div
                  key={item.id || idx}
                  onClick={() => setLightboxImg(item.imageUrl)}
                  className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-200 border border-slate-200 hover:border-amber-500 cursor-pointer shadow-sm hover:scale-[1.02] transition-all"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>

            {/* View Full Gallery Dark Button */}
            <div className="flex justify-start">
              <button
                onClick={() => {
                  if (displayPhotos.length > 0) {
                    setLightboxImg(displayPhotos[0].imageUrl);
                  }
                }}
                className="px-5 py-2.5 rounded-md bg-[#031d2e] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow transition-all cursor-pointer"
              >
                {language === 'en' ? 'View Full Gallery' : language === 'hi' ? 'पूरी गैलरी देखें' : 'संपूर्ण गॅलरी पहा'}
              </button>
            </div>
          </div>

          {/* Right Column: 100+ Trusted Customers Testimonials */}
          <div id="testimonials">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 font-serif-luxury">
              {t.testimonials.heading}
            </h2>

            <div className="p-6 sm:p-7 rounded-xl bg-[#031d2e] border border-[#062e49] text-white shadow-lg relative min-h-[190px] flex flex-col justify-between">
              
              {/* Giant Gold Quote Mark */}
              <div className="text-4xl sm:text-5xl font-serif text-[#F59E0B] font-black leading-none mb-1 select-none">
                “
              </div>

              {/* Review Text */}
              <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed italic mb-4">
                {testimonialText}
              </p>

              {/* Client Name & Slider Indicators */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <span className="text-xs sm:text-sm font-bold text-[#F59E0B] font-serif-luxury">
                  – {currentTestimonial.name}
                </span>

                {/* Slider Dots */}
                <div className="flex items-center gap-1.5">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentTestimonialIdx(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        currentTestimonialIdx === idx ? 'w-5 bg-[#F59E0B]' : 'w-2 bg-slate-600 hover:bg-slate-400'
                      }`}
                      aria-label={`Testimonial ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative max-w-4xl max-h-[85vh]">
            <img
              src={lightboxImg}
              alt="Sai Sukh Plot Project"
              className="max-h-[80vh] rounded-xl object-contain border border-[#F59E0B]/40 shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 px-3.5 py-1.5 bg-[#03101F]/80 text-[#F59E0B] border border-[#F59E0B]/40 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
            >
              ✕ {language === 'en' ? 'Close' : 'बंद करा'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
