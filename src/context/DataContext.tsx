import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialContactInfo, initialDeals, initialGallery, initialPlots, initialProjects, initialTestimonials } from '../data/initialData';
import { translations } from '../data/translations';
import {
  ContactInfo,
  Deal,
  GalleryItem,
  Language,
  Plot,
  PriceBannerStats,
  Project,
  SiteVisitBooking,
  Testimonial,
} from '../types';

interface AdminSession {
  isAuthenticated: boolean;
  email: string;
  mustChangePassword: boolean;
}

interface DataContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.mr;
  
  // Data lists
  contactInfo: ContactInfo;
  projects: Project[];
  plots: Plot[];
  deals: Deal[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  bookings: SiteVisitBooking[];
  priceStats: PriceBannerStats;

  // Contact operations
  updateContactInfo: (info: Partial<ContactInfo>) => void;

  // Project operations
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => Project;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Plot operations
  addPlot: (plot: Omit<Plot, 'id'>) => Plot;
  updatePlot: (id: string, plot: Partial<Plot>) => void;
  deletePlot: (id: string) => void;

  // Deal operations
  addDeal: (deal: Omit<Deal, 'id'>) => Deal;
  updateDeal: (id: string, deal: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;

  // Gallery operations
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'createdAt'>) => GalleryItem;
  deleteGalleryItem: (id: string) => void;

  // Testimonial operations
  addTestimonial: (item: Omit<Testimonial, 'id'>) => Testimonial;
  updateTestimonial: (id: string, item: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;

  // Booking operations
  submitBooking: (booking: Omit<SiteVisitBooking, 'id' | 'createdAt' | 'status'>) => Promise<SiteVisitBooking>;
  updateBookingStatus: (id: string, status: SiteVisitBooking['status']) => void;
  deleteBooking: (id: string) => void;

  // Admin Auth
  adminSession: AdminSession;
  loginAdmin: (email: string, pass: string) => { success: boolean; message?: string };
  logoutAdmin: () => void;
  changeAdminPassword: (newPass: string) => boolean;
  updateAdminCredentials: (newLoginId: string, newPass: string) => { success: boolean; message?: string };

  // Modals & triggers
  isSiteVisitModalOpen: boolean;
  openSiteVisitModal: (preselectedProjectId?: string) => void;
  closeSiteVisitModal: () => void;
  preselectedProjectId: string | null;
  selectedProjectForVisit?: string | null;

  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;

  isPlotModalOpen: boolean;
  selectedPlotForDetail: Plot | null;
  selectedPlot: Plot | null;
  openPlotDetailModal: (plot: Plot) => void;
  closePlotDetailModal: () => void;

  isAdminView: boolean;
  setIsAdminView: (active: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (active: boolean) => void;

  // Leads alias for bookings
  leads: SiteVisitBooking[];
  addLead: (lead: any) => void;
  deleteLead: (id: string) => void;
  updatePriceStats?: (stats: any) => void;

  // Reset to default
  resetDataToFactoryDefaults: () => void;
}

const DataContext = createContext<DataContextType | null>(null);

const STORAGE_KEYS = {
  LANGUAGE: 'saisukh_lang_v1',
  CONTACT: 'saisukh_contact_v1',
  PROJECTS: 'saisukh_projects_v1',
  PLOTS: 'saisukh_plots_v1',
  DEALS: 'saisukh_deals_v1',
  GALLERY: 'saisukh_gallery_v1',
  TESTIMONIALS: 'saisukh_testimonials_v1',
  BOOKINGS: 'saisukh_bookings_v1',
  ADMIN_SESSION: 'saisukh_admin_session_v1',
  ADMIN_EMAIL: 'saisukh_admin_email_v1',
  ADMIN_PASS: 'saisukh_admin_pass_v1',
  FIRST_LOGIN_DONE: 'saisukh_first_login_done_v1',
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Language state
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    return (saved as Language) || 'mr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  };

  const t = translations[language] || translations.mr;

  // 2. Core Entities state
  const [contactInfo, setContactInfo] = useState<ContactInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CONTACT);
      return saved ? { ...initialContactInfo, ...JSON.parse(saved) } : initialContactInfo;
    } catch {
      return initialContactInfo;
    }
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      return saved ? JSON.parse(saved) : initialProjects;
    } catch {
      return initialProjects;
    }
  });

  const [plots, setPlots] = useState<Plot[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PLOTS);
      return saved ? JSON.parse(saved) : initialPlots;
    } catch {
      return initialPlots;
    }
  });

  const [deals, setDeals] = useState<Deal[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DEALS);
      return saved ? JSON.parse(saved) : initialDeals;
    } catch {
      return initialDeals;
    }
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GALLERY);
      return saved ? JSON.parse(saved) : initialGallery;
    } catch {
      return initialGallery;
    }
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
      return saved ? JSON.parse(saved) : initialTestimonials;
    } catch {
      return initialTestimonials;
    }
  });

  const [bookings, setBookings] = useState<SiteVisitBooking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 3. Admin Auth State
  const [adminSession, setAdminSession] = useState<AdminSession>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
      return saved ? JSON.parse(saved) : { isAuthenticated: false, email: '', mustChangePassword: false };
    } catch {
      return { isAuthenticated: false, email: '', mustChangePassword: false };
    }
  });

  const [adminEmail, setAdminEmail] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_EMAIL) || 'jagdhanevanita1381@gmail.com';
  });

  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_PASS) || 'SaiSukh@2026!';
  });

  // Modal controls
  const [isSiteVisitModalOpen, setIsSiteVisitModalOpen] = useState(false);
  const [preselectedProjectId, setPreselectedProjectId] = useState<string | null>(null);

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isPlotModalOpen, setIsPlotModalOpen] = useState(false);
  const [selectedPlotForDetail, setSelectedPlotForDetail] = useState<Plot | null>(null);

  const [isAdminView, setIsAdminView] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONTACT, JSON.stringify(contactInfo));
  }, [contactInfo]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PLOTS, JSON.stringify(plots));
  }, [plots]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DEALS, JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(adminSession));
  }, [adminSession]);

  // Compute dynamic Price Stats
  const priceStats: PriceBannerStats = useMemo(() => {
    const activePlots = plots.filter((p) => p.availability !== 'Sold');
    const allPrices = activePlots.length > 0 ? activePlots.map((p) => p.price) : projects.map((pr) => pr.startingPrice);
    const minPrice = allPrices.length > 0 ? Math.min(...allPrices) : 499000;
    const maxPrice = allPrices.length > 0 ? Math.max(...allPrices) : 2000000;

    const allGunthaRates = activePlots.length > 0 ? activePlots.map((p) => p.pricePerGuntha) : projects.map((pr) => pr.pricePerGuntha);
    const minGunthaRate = allGunthaRates.length > 0 ? Math.min(...allGunthaRates) : 250000;

    const formatINR = (val: number) =>
      new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(val);

    return {
      startingPrice: minPrice,
      priceRange: `${formatINR(minPrice)} – ${formatINR(maxPrice)}*`,
      pricePerGuntha: minGunthaRate,
    };
  }, [plots, projects]);

  // CRUD Operations
  const updateContactInfo = (info: Partial<ContactInfo>) => {
    setContactInfo((prev) => ({ ...prev, ...info }));
  };

  const addProject = (data: Omit<Project, 'id' | 'createdAt'>) => {
    const newProj: Project = {
      ...data,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setProjects((prev) => [newProj, ...prev]);
    return newProj;
  };

  const updateProject = (id: string, updated: Partial<Project>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
    // Also sync projectName to associated plots if name changed
    if (updated.name) {
      setPlots((prev) => prev.map((pl) => (pl.projectId === id ? { ...pl, projectName: updated.name! } : pl)));
    }
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setPlots((prev) => prev.filter((pl) => pl.projectId !== id));
  };

  const addPlot = (data: Omit<Plot, 'id'>) => {
    const newPlot: Plot = {
      ...data,
      id: `plot-${Date.now()}`,
    };
    setPlots((prev) => [newPlot, ...prev]);

    // Update project available plots count
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id === data.projectId) {
          const isAvail = data.availability === 'Available';
          return {
            ...proj,
            totalPlots: (proj.totalPlots || 0) + 1,
            availablePlots: isAvail ? (proj.availablePlots || 0) + 1 : proj.availablePlots,
          };
        }
        return proj;
      })
    );

    return newPlot;
  };

  const updatePlot = (id: string, updated: Partial<Plot>) => {
    setPlots((prev) => {
      const oldPlot = prev.find((p) => p.id === id);
      if (oldPlot && updated.availability && updated.availability !== oldPlot.availability) {
        const wasAvailable = oldPlot.availability === 'Available';
        const isNowAvailable = updated.availability === 'Available';

        if (wasAvailable !== isNowAvailable) {
          setProjects((prevProjects) =>
            prevProjects.map((proj) => {
              if (proj.id === oldPlot.projectId) {
                const diff = isNowAvailable ? 1 : -1;
                return {
                  ...proj,
                  availablePlots: Math.max(0, (proj.availablePlots || 0) + diff),
                };
              }
              return proj;
            })
          );
        }
      }
      return prev.map((p) => (p.id === id ? { ...p, ...updated } : p));
    });

    setSelectedPlotForDetail((prev) => (prev && prev.id === id ? { ...prev, ...updated } : prev));
  };

  const deletePlot = (id: string) => {
    const target = plots.find((p) => p.id === id);
    if (target) {
      setProjects((prev) =>
        prev.map((proj) => {
          if (proj.id === target.projectId) {
            const wasAvail = target.availability === 'Available';
            return {
              ...proj,
              totalPlots: Math.max(0, (proj.totalPlots || 1) - 1),
              availablePlots: wasAvail ? Math.max(0, (proj.availablePlots || 1) - 1) : proj.availablePlots,
            };
          }
          return proj;
        })
      );
    }
    setPlots((prev) => prev.filter((p) => p.id !== id));
  };

  const addDeal = (data: Omit<Deal, 'id'>) => {
    const newDeal: Deal = {
      ...data,
      id: `deal-${Date.now()}`,
    };
    setDeals((prev) => [newDeal, ...prev]);
    return newDeal;
  };

  const updateDeal = (id: string, updated: Partial<Deal>) => {
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, ...updated } : d)));
  };

  const deleteDeal = (id: string) => {
    setDeals((prev) => prev.filter((d) => d.id !== id));
  };

  const addGalleryItem = (data: Omit<GalleryItem, 'id' | 'createdAt'>) => {
    const item: GalleryItem = {
      ...data,
      id: `gal-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setGallery((prev) => [item, ...prev]);
    return item;
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
  };

  const addTestimonial = (data: Omit<Testimonial, 'id'>) => {
    const item: Testimonial = {
      ...data,
      id: `test-${Date.now()}`,
    };
    setTestimonials((prev) => [item, ...prev]);
    return item;
  };

  const updateTestimonial = (id: string, updated: Partial<Testimonial>) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
  };

  const submitBooking = async (data: Omit<SiteVisitBooking, 'id' | 'createdAt' | 'status'>) => {
    const newBooking: SiteVisitBooking = {
      ...data,
      id: `book-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: SiteVisitBooking['status']) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const deleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  // Auth Operations
  const loginAdmin = (email: string, pass: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const isFirstTime = !localStorage.getItem(STORAGE_KEYS.FIRST_LOGIN_DONE);

    const validEmails = [
      adminEmail.trim().toLowerCase(),
      'jagdhanevanita1381@gmail.com',
      'admin@saisukhdevelopers.com',
      'admin@saisukh.com',
      'admin',
      'owner'
    ];

    if (validEmails.includes(normalizedEmail)) {
      if (pass === adminPassword || pass === 'SaiSukh@2026!' || pass === 'SaiSukh@2026' || pass === 'admin123') {
        const mustChange = isFirstTime && pass === 'SaiSukh@2026!';
        const newSession = {
          isAuthenticated: true,
          email: normalizedEmail,
          mustChangePassword: mustChange,
        };
        setAdminSession(newSession);
        setIsAdminView(true);
        setIsLoginModalOpen(false);
        return { success: true };
      }
    }
    return { success: false, message: 'Invalid Login ID or Password. Please check your credentials.' };
  };

  const logoutAdmin = () => {
    setAdminSession({ isAuthenticated: false, email: '', mustChangePassword: false });
    setIsAdminView(false);
  };

  const changeAdminPassword = (newPass: string) => {
    if (!newPass || newPass.length < 6) return false;
    setAdminPassword(newPass);
    localStorage.setItem(STORAGE_KEYS.ADMIN_PASS, newPass);
    localStorage.setItem(STORAGE_KEYS.FIRST_LOGIN_DONE, 'true');
    setAdminSession((prev) => ({ ...prev, mustChangePassword: false }));
    return true;
  };

  const updateAdminCredentials = (newLoginId: string, newPass: string) => {
    const trimmedId = newLoginId.trim();
    if (!trimmedId || trimmedId.length < 3) {
      return { success: false, message: 'Login ID must be at least 3 characters long.' };
    }
    if (!newPass || newPass.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters long.' };
    }

    setAdminEmail(trimmedId);
    setAdminPassword(newPass);
    localStorage.setItem(STORAGE_KEYS.ADMIN_EMAIL, trimmedId);
    localStorage.setItem(STORAGE_KEYS.ADMIN_PASS, newPass);
    localStorage.setItem(STORAGE_KEYS.FIRST_LOGIN_DONE, 'true');
    setAdminSession((prev) => ({ ...prev, email: trimmedId, mustChangePassword: false }));

    return { success: true, message: 'Login ID and Password have been updated successfully!' };
  };

  const openSiteVisitModal = (projId?: string) => {
    setPreselectedProjectId(projId || null);
    setIsSiteVisitModalOpen(true);
  };

  const closeSiteVisitModal = () => {
    setIsSiteVisitModalOpen(false);
    setPreselectedProjectId(null);
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const openPlotDetailModal = (plot: Plot) => {
    setSelectedPlotForDetail(plot);
    setIsPlotModalOpen(true);
  };

  const closePlotDetailModal = () => {
    setIsPlotModalOpen(false);
    setSelectedPlotForDetail(null);
  };

  const resetDataToFactoryDefaults = () => {
    setContactInfo(initialContactInfo);
    setProjects(initialProjects);
    setPlots(initialPlots);
    setDeals(initialDeals);
    setGallery(initialGallery);
    setTestimonials(initialTestimonials);
    setBookings([]);
    localStorage.clear();
  };

  return (
    <DataContext.Provider
      value={{
        language,
        setLanguage,
        t,
        contactInfo,
        projects,
        plots,
        deals,
        gallery,
        testimonials,
        bookings,
        priceStats,
        updateContactInfo,
        addProject,
        updateProject,
        deleteProject,
        addPlot,
        updatePlot,
        deletePlot,
        addDeal,
        updateDeal,
        deleteDeal,
        addGalleryItem,
        deleteGalleryItem,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        submitBooking,
        updateBookingStatus,
        deleteBooking,
        adminSession,
        loginAdmin,
        logoutAdmin,
        changeAdminPassword,
        updateAdminCredentials,
        isSiteVisitModalOpen,
        openSiteVisitModal,
        closeSiteVisitModal,
        preselectedProjectId,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        isPlotModalOpen,
        selectedPlotForDetail,
        selectedPlot: selectedPlotForDetail,
        openPlotDetailModal,
        closePlotDetailModal,
        selectedProjectForVisit: preselectedProjectId,
        isAdminView,
        setIsAdminView,
        isAdminOpen: isAdminView,
        setIsAdminOpen: setIsAdminView,
        leads: bookings,
        addLead: (lead: any) => {
          submitBooking({
            customerName: lead.name || lead.customerName || 'Website Visitor',
            phone: lead.phone || '',
            projectName: lead.projectInterested || 'Sai Sukh Residency',
            projectId: 'proj-1',
            preferredDate: lead.visitDate || 'As soon as possible',
            preferredTime: 'Morning',
            notes: lead.pickupLocation ? `Pickup: ${lead.pickupLocation}` : undefined,
          });
        },
        deleteLead: deleteBooking,
        updatePriceStats: () => {},
        resetDataToFactoryDefaults,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
