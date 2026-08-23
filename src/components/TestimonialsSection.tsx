import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, Users } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { t, testimonials } = useData();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (testimonials.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#03101F] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#064E45]/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-3">
            <Users className="w-3.5 h-3.5 text-[#F4C430]" />
            <span>Trusted by 100+ Families</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            {t.testimonials.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-amber-200/80 font-medium max-w-xl mx-auto">
            {t.testimonials.subHeading}
          </p>
        </div>

        {/* Featured Testimonial Card Slider */}
        <div className="max-w-4xl mx-auto relative">
          
          <div className="rounded-3xl bg-[#06152E] border border-amber-500/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            
            {/* Big Quote Icon background */}
            <Quote className="absolute top-6 right-8 w-24 h-24 text-amber-500/10 pointer-events-none" />

            <div className="flex flex-col items-center text-center space-y-6 relative z-10">
              
              {/* Star Rating */}
              <div className="flex items-center gap-1.5">
                {[...Array(current.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#F4C430] text-[#F4C430]" />
                ))}
              </div>

              {/* Review Text in Marathi */}
              <blockquote className="text-base sm:text-lg md:text-xl text-slate-100 font-medium leading-relaxed italic max-w-2xl">
                “{current.marathiReview || current.review}”
              </blockquote>

              {/* Client Info & Avatar */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-800 w-full justify-center">
                {current.avatarUrl ? (
                  <img
                    src={current.avatarUrl}
                    alt={current.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#F4C430]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#064E45] to-[#03101F] border-2 border-[#F4C430] flex items-center justify-center text-white font-bold text-lg">
                    {current.name.charAt(0)}
                  </div>
                )}

                <div className="text-left">
                  <div className="font-bold text-white text-base flex items-center gap-2">
                    <span>{current.name}</span>
                    {current.verified && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" title="Verified Customer" />
                    )}
                  </div>
                  <div className="text-xs text-amber-300 font-medium">
                    {current.projectPurchased || current.location}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {current.date}
                  </div>
                </div>
              </div>

            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-1.5">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      currentIndex === idx ? 'w-8 bg-[#F4C430]' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-xl bg-[#03101F] border border-slate-700 text-slate-300 hover:text-[#F4C430] hover:border-[#F4C430] transition-colors cursor-pointer"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-xl bg-[#03101F] border border-slate-700 text-slate-300 hover:text-[#F4C430] hover:border-[#F4C430] transition-colors cursor-pointer"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
