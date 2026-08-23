import React from 'react';
import { useData } from '../context/DataContext';
import { 
  Building2, 
  MapPin, 
  Layers, 
  Zap, 
  Droplet, 
  CheckCircle, 
  Calendar, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const { t, language, projects, openSiteVisitModal } = useData();

  const formatPrice = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#06152E] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#064E45]/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-3">
            <Building2 className="w-3.5 h-3.5 text-[#F4C430]" />
            <span>{language === 'en' ? 'Townships & Plotted Communities' : language === 'hi' ? 'टाउनशिप और प्लॉटेड प्रोजेक्ट' : 'टाउनशिप आणि प्लॉटेड प्रोजेक्ट्स'}</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            {t.projects.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-amber-200/80 font-medium max-w-xl mx-auto">
            {t.projects.subHeading}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => {
            const projectName = language === 'mr' ? (project.marathiName || project.name) : project.name;
            const projectLocation = language === 'mr' ? (project.marathiLocation || project.location) : project.location;
            const projectDesc = language === 'mr' ? (project.marathiDescription || project.description) : project.description;
            
            const statusLabel = project.status === 'Available'
              ? (language === 'en' ? '🟢 Booking Open' : language === 'hi' ? '🟢 बुकिंग जारी है' : '🟢 बुकिंग सुरू आहे')
              : project.status;

            return (
              <div
                key={project.id}
                className="rounded-3xl bg-[#03101F] border border-amber-500/20 hover:border-[#F4C430]/60 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col group"
              >
                {/* Project Image & Status Badge */}
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <img
                    src={project.coverImage || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80'}
                    alt={projectName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03101F] via-transparent to-black/60" />

                  {/* Top Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#064E45]/90 text-emerald-200 border border-emerald-400/40 backdrop-blur-md">
                      {statusLabel}
                    </span>
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute top-4 right-4 bg-[#03101F]/90 border border-amber-500/50 rounded-xl px-3 py-1.5 backdrop-blur-md text-right">
                    <span className="text-[10px] text-slate-300 block uppercase font-medium">
                      {language === 'en' ? 'Starting From' : language === 'hi' ? 'शुरुआती कीमत' : 'किंमत सुरुवात'}
                    </span>
                    <span className="font-serif-luxury text-sm sm:text-base font-extrabold gold-gradient-text">
                      {formatPrice(project.startingPrice)}*
                    </span>
                  </div>

                  {/* Project Name and Location */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-serif-luxury text-2xl font-bold text-white leading-tight drop-shadow-md">
                      {projectName}
                    </h3>
                    <div className="flex items-center gap-1.5 text-slate-300 text-xs sm:text-sm mt-1 drop-shadow">
                      <MapPin className="w-4 h-4 text-[#F4C430] shrink-0" />
                      <span>{projectLocation}</span>
                    </div>
                  </div>
                </div>

                {/* Project Details Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  
                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {projectDesc}
                  </p>

                  {/* Key Highlights Metrics */}
                  <div className="grid grid-cols-3 gap-2 p-3.5 rounded-2xl bg-[#06152E] border border-slate-800 text-center">
                    <div>
                      <span className="text-[11px] text-slate-400 block">{t.projects.totalPlots}</span>
                      <span className="text-sm sm:text-base font-bold text-white">
                        {project.totalPlots} {language === 'en' ? 'Plots' : 'प्लॉट्स'}
                      </span>
                    </div>
                    <div className="border-x border-slate-800">
                      <span className="text-[11px] text-slate-400 block">{t.projects.available}</span>
                      <span className="text-sm sm:text-base font-bold text-emerald-400">
                        {project.availablePlots} {language === 'en' ? 'Available' : 'बाकी'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block">{t.projects.roadWidth}</span>
                      <span className="text-sm sm:text-base font-bold text-[#F4C430]">{project.roadWidth}</span>
                    </div>
                  </div>

                  {/* Amenities Badges */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#064E45]/40 border border-emerald-500/30 text-emerald-200 text-xs font-semibold">
                      <CheckCircle className="w-3.5 h-3.5 text-[#F4C430]" />
                      <span>{language === 'en' ? '100% Clear 7/12' : '१००% क्लिअर ७/१२'}</span>
                    </span>
                    {project.waterFacility && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-950/40 border border-blue-500/30 text-blue-200 text-xs font-semibold">
                        <Droplet className="w-3.5 h-3.5 text-blue-400" />
                        <span>{language === 'en' ? '24/7 Water Supply' : '२४ तास पाणी'}</span>
                      </span>
                    )}
                    {project.electricityFacility && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs font-semibold">
                        <Zap className="w-3.5 h-3.5 text-[#F4C430]" />
                        <span>{language === 'en' ? 'Electricity & Street Lights' : 'विद्युत खांब व दिवे'}</span>
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => {
                        const el = document.getElementById('plots');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="py-2.5 px-4 rounded-xl bg-[#06152E] border border-amber-500/40 text-amber-200 hover:border-[#F4C430] hover:text-[#F4C430] text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{t.projects.viewPlots}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => openSiteVisitModal(project.id)}
                      className="py-2.5 px-4 rounded-xl gold-gradient-bg text-slate-950 hover:brightness-110 text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{t.nav.bookSiteVisit}</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
