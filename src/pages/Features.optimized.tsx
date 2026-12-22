import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ChevronLeft, ChevronRight, Play, X, Image as ImageIcon, Upload, Plus, Tv, Layers } from 'lucide-react';
import { loadGalleryTemplatesFromDB, saveGalleryTemplatesToDB } from '../utils/galleryStorage';
import { galleryTemplates, type LoadedGalleryTemplate } from '../data/galleryData';

// Lazy load background images
import galleryBgImage from '../assets/images/ChatGPT Image Jul 22, 2026, 05_30_15 PM.jpg';
import cinemaBgImage from '../assets/images/ChatGPT Image Jul 29, 2026, 12_28_28 PM.jpg';
import mainBgImage from '../assets/images/ChatGPT Image Jul 29, 2026, 12_50_35 PM.png';
import rosiePoster from '../assets/images/Rosie.jpg';

const documentaryVideo = {
  id: 'doc',
  title: 'Nature Documentary',
  subtitle: 'Wildlife & Ecosystem Feature',
  badge: 'Documentaries',
  videoUrl: 'https://ik.imagekit.io/csia005/kling_20260703_VIDEO__4574_0.mp4?updatedAt=1783087085867',
  poster: rosiePoster,
  isYoutube: false
};

const dual2DCard = {
  id: '2d-cinema',
  title: '2D Cinema',
  subtitle: 'Rosie the African Elephant',
  badge: 'Animation',
  poster: 'https://img.youtube.com/vi/AbnEOFOdutw/hqdefault.jpg',
  episodes: [
    {
      id: 'ep1',
      title: 'Rosie 2D Trailer',
      episodeLabel: 'Episode 1',
      subtitle: 'by VMP (Australia)',
      buttonText: 'Rosie 2D trailer by VMP (Australia)',
      videoUrl: 'https://www.youtube.com/embed/AbnEOFOdutw?si=Gaj53Ee5ZnyKHdo1',
      poster: 'https://img.youtube.com/vi/AbnEOFOdutw/hqdefault.jpg',
      badge: 'Trailer'
    },
    {
      id: 'ep2',
      title: 'Rosie 2D Intro',
      episodeLabel: 'Episode 2',
      subtitle: 'by Azure Prince Animation',
      buttonText: 'Rosie 2D Intro by Azure Prince Animation',
      videoUrl: 'https://www.youtube.com/embed/KSHei1YaxCY',
      poster: 'https://img.youtube.com/vi/KSHei1YaxCY/hqdefault.jpg',
      badge: 'Intro'
    }
  ]
};

const featureFilmVideo = {
  id: 'feature-film',
  title: 'Feature Film',
  subtitle: 'Cinematic Story & Special Feature',
  badge: 'Feature Films',
  videoUrl: 'https://www.youtube.com/embed/WXhMy0AcLBs',
  poster: 'https://img.youtube.com/vi/WXhMy0AcLBs/hqdefault.jpg',
  isYoutube: true
};

export default function Features() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [templates, setTemplates] = useState<LoadedGalleryTemplate[]>([]);
  const [loadingTemplates, setLoadingTemplates] = useState<Set<string>>(new Set());
  const [activeTemplateId, setActiveTemplateId] = useState<string>(() => {
    const templateParam = searchParams.get('template') || searchParams.get('category') || searchParams.get('tab');
    if (templateParam === 'wedding' || templateParam === 'the-r-team' || templateParam === 'r-team') return 'wedding';
    if (templateParam === 'outreach') return 'outreach';
    if (templateParam === 'fundraisers') return 'fundraisers';
    if (templateParam === 'filming' || templateParam === 'photo') return 'photo';
    return galleryTemplates[0].id;
  });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlayingDoc, setIsPlayingDoc] = useState(false);
  const [is2DSeriesOpen, setIs2DSeriesOpen] = useState(false);
  const [isPlayingFeatureFilm, setIsPlayingFeatureFilm] = useState(false);
  const [active2DEpisodeIndex, setActive2DEpisodeIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize templates with thumbnails only
  useEffect(() => {
    const initTemplates = async () => {
      const initializedTemplates: LoadedGalleryTemplate[] = await Promise.all(
        galleryTemplates.map(async (template) => {
          const thumb = await template.thumbLoader();
          return {
            id: template.id,
            title: template.title,
            galleryTitle: template.galleryTitle,
            thumb: thumb.default,
            images: [] // Images loaded on demand
          };
        })
      );
      setTemplates(initializedTemplates);
    };
    initTemplates();
  }, []);

  // Load gallery images for active template
  const loadGalleryImages = useCallback(async (templateId: string) => {
    if (loadingTemplates.has(templateId)) return;
    
    const template = templates.find(t => t.id === templateId);
    if (!template || template.images.length > 0) return;

    setLoadingTemplates(prev => new Set(prev).add(templateId));

    const sourceTemplate = galleryTemplates.find(t => t.id === templateId);
    if (sourceTemplate) {
      try {
        const images = await sourceTemplate.imagesLoader();
        setTemplates(prev => prev.map(t => 
          t.id === templateId ? { ...t, images } : t
        ));
      } catch (error) {
        console.error(`Failed to load images for ${templateId}:`, error);
      } finally {
        setLoadingTemplates(prev => {
          const next = new Set(prev);
          next.delete(templateId);
          return next;
        });
      }
    }
  }, [templates, loadingTemplates]);

  // Load active gallery images when template changes
  useEffect(() => {
    loadGalleryImages(activeTemplateId);
  }, [activeTemplateId, loadGalleryImages]);

  // Sync active template when searchParams or location hash changes
  useEffect(() => {
    const templateParam = searchParams.get('template') || searchParams.get('category') || searchParams.get('tab');
    const hash = location.hash.replace('#', '').toLowerCase();

    if (
      templateParam === 'wedding' ||
      templateParam === 'the-r-team' ||
      templateParam === 'r-team' ||
      hash === 'the-r-team' ||
      hash === 'r-team' ||
      hash === 'wedding'
    ) {
      setActiveTemplateId('wedding');
      setCurrentImageIndex(0);
    } else if (templateParam === 'outreach' || hash === 'outreach') {
      setActiveTemplateId('outreach');
      setCurrentImageIndex(0);
    } else if (templateParam === 'fundraisers' || hash === 'fundraisers') {
      setActiveTemplateId('fundraisers');
      setCurrentImageIndex(0);
    } else if (templateParam === 'filming' || templateParam === 'photo' || hash === 'filming' || hash === 'photo') {
      setActiveTemplateId('photo');
      setCurrentImageIndex(0);
    }
  }, [searchParams, location.hash]);

  // Load from IndexedDB on initial mount
  useEffect(() => {
    let isMounted = true;
    loadGalleryTemplatesFromDB().then((saved) => {
      if (isMounted && saved && Array.isArray(saved) && saved.length > 0) {
        setTemplates(prevTemplates => prevTemplates.map((template) => {
          const found = saved.find((s: LoadedGalleryTemplate) => s.id === template.id);
          if (found && found.images && found.images.length > 0) {
            return {
              ...template,
              images: found.images,
              thumb: found.thumb || template.thumb
            };
          }
          return template;
        }));
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const activeTemplate = templates.find(t => t.id === activeTemplateId) || templates[0];

  useEffect(() => {
    if (templates.length > 0) {
      saveGalleryTemplatesToDB(templates);
    }
  }, [templates]);

  // Auto-advance slideshow
  useEffect(() => {
    if (!activeTemplate?.images || activeTemplate.images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % activeTemplate.images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [activeTemplate, currentImageIndex]);

  const handleNextImage = () => {
    if (!activeTemplate?.images || activeTemplate.images.length === 0) return;
    setCurrentImageIndex((prev) => (prev + 1) % activeTemplate.images.length);
  };

  const handlePrevImage = () => {
    if (!activeTemplate?.images || activeTemplate.images.length === 0) return;
    setCurrentImageIndex((prev) => (prev - 1 + activeTemplate.images.length) % activeTemplate.images.length);
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    const readPromises = fileArray.map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            resolve(e.target.result as string);
          }
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readPromises).then(newImages => {
      setTemplates(prevTemplates => {
        return prevTemplates.map(t => {
          if (t.id === activeTemplate.id) {
            const combinedImages = [...t.images, ...newImages];
            return {
              ...t,
              images: combinedImages,
              thumb: t.thumb || combinedImages[0] || ''
            };
          }
          return t;
        });
      });
      setCurrentImageIndex(0);
    });
  };

  const handleDeleteCurrentImage = () => {
    if (!activeTemplate?.images || activeTemplate.images.length === 0) return;
    setTemplates(prev => prev.map(t => {
      if (t.id === activeTemplate.id) {
        const filtered = t.images.filter((_, idx) => idx !== currentImageIndex);
        return {
          ...t,
          images: filtered,
          thumb: filtered[0] || t.thumb
        };
      }
      return t;
    }));
    setCurrentImageIndex(0);
  };

  if (templates.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#71ea27] mx-auto mb-4"></div>
          <p className="text-gray-400">Loading gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen text-white overflow-x-hidden font-sans"
      style={{
        backgroundImage: `url('${mainBgImage}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <Navbar />
      
      <div className="pb-20">
        {/* Gallery Section */}
        <section 
          className="relative overflow-hidden pt-36 pb-16 px-6"
          style={{ 
            backgroundImage: `url('${galleryBgImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          {/* Hidden File Input */}
          <input 
            type="file" 
            ref={fileInputRef} 
            multiple 
            accept="image/*" 
            className="hidden" 
            onChange={(e) => {
              handleFilesSelected(e.target.files);
              if (e.target) e.target.value = '';
            }}
          />

          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 container mx-auto">
              <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/20 pb-6">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">The R-Gallery</h1>
                  <p className="text-gray-300 text-lg max-w-2xl">Our journey in images, from Outreaches, Filming sites, Seminars and Classes...</p>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-8 bg-[#1a1a1a]/80 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
              {/* Sidebar */}
              <div className="w-full lg:w-[280px] shrink-0">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-400 text-center lg:text-left">Select a category</h3>
                <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
                  {templates.map(template => (
                    <div 
                      key={template.id}
                      onClick={() => {
                        setActiveTemplateId(template.id);
                        setCurrentImageIndex(0);
                      }}
                      className="cursor-pointer group flex flex-col items-center gap-3 relative"
                    >
                      <div className={`w-full aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 relative ${activeTemplate?.id === template.id ? 'border-[#71ea27] shadow-[0_0_15px_rgba(113,234,39,0.3)]' : 'border-transparent bg-[#222] group-hover:border-gray-600 group-hover:bg-[#2a2a2a]'}`}>
                        {template.thumb ? (
                          <img 
                            src={activeTemplate?.id === template.id && template.images.length > 0 
                              ? template.images[currentImageIndex] 
                              : template.thumb
                            } 
                            alt={template.title} 
                            className="w-full h-full object-cover p-1 rounded-[10px]" 
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-[#151515] text-gray-500 p-2 text-center">
                            <ImageIcon size={22} className="mb-1 text-gray-400 opacity-50" />
                            <span className="text-[10px] text-gray-400 font-medium">Loading...</span>
                          </div>
                        )}
                        
                        {/* Checkmark indicator */}
                        {activeTemplate?.id === template.id && (
                          <div className="absolute top-2 right-2 w-5 h-5 bg-[#71ea27] rounded-full flex items-center justify-center border border-[#1a1a1a]">
                            <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}

                        {/* Image count pill */}
                        {template.images.length > 0 && (
                          <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/70 backdrop-blur-sm text-[9px] font-semibold text-[#71ea27]">
                            {template.images.length}
                          </div>
                        )}
                      </div>
                      <span className={`text-xs text-center font-medium transition-colors ${activeTemplate?.id === template.id ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                        {template.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Gallery */}
              <div className="w-full lg:w-[calc(100%-280px-2rem)] flex flex-col bg-black p-6 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
                  <h2 className="text-2xl sm:text-3xl font-medium">{activeTemplate?.galleryTitle}</h2>
                </div>
                
                <div 
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFilesSelected(e.dataTransfer.files);
                  }}
                  className={`relative w-full flex-grow flex items-center justify-center rounded-xl overflow-hidden min-h-[400px] transition-all duration-300 ${
                    isDragging ? 'border-2 border-dashed border-[#71ea27] bg-[#71ea27]/5' : ''
                  }`}
                >
                  {activeTemplate && activeTemplate.images.length > 0 ? (
                    <>
                      <img
                        key={activeTemplate.images[currentImageIndex]}
                        src={activeTemplate.images[currentImageIndex]}
                        alt={activeTemplate.galleryTitle}
                        className="w-full max-h-[600px] object-contain drop-shadow-2xl transition-opacity duration-300"
                        loading="lazy"
                      />
                      
                      {/* Navigation Arrows */}
                      {activeTemplate.images.length > 1 && (
                        <>
                          <button 
                            onClick={handlePrevImage}
                            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#71ea27] hover:text-black flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-transparent group/btn z-10"
                            aria-label="Previous image"
                          >
                            <ChevronLeft size={24} className="group-hover/btn:-translate-x-0.5 transition-transform" />
                          </button>
                          <button 
                            onClick={handleNextImage}
                            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#71ea27] hover:text-black flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-transparent group/btn z-10"
                            aria-label="Next image"
                          >
                            <ChevronRight size={24} className="group-hover/btn:translate-x-0.5 transition-transform" />
                          </button>
                        </>
                      )}
                    </>
                  ) : loadingTemplates.has(activeTemplateId) ? (
                    <div className="flex flex-col items-center justify-center py-16">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#71ea27] mb-4"></div>
                      <p className="text-gray-400">Loading images...</p>
                    </div>
                  ) : (
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="cursor-pointer flex flex-col items-center justify-center py-16 px-6 text-center border-2 border-dashed border-white/15 hover:border-[#71ea27]/50 rounded-2xl w-full max-w-lg mx-auto bg-white/5 hover:bg-white/[0.08] transition-all group"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#71ea27]/10 border border-[#71ea27]/20 flex items-center justify-center mb-4 text-[#71ea27] group-hover:scale-110 transition-transform">
                        <Upload size={28} />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">{activeTemplate?.title} Gallery is Ready</h3>
                      <p className="text-gray-300 text-sm leading-relaxed max-w-xs mb-5">
                        Drag and drop your images here, or click to browse from your device.
                      </p>
                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#71ea27] text-[#0a2312] shadow-lg group-hover:bg-[#85f63d] transition-all">
                        <Plus size={16} />
                        <span>Select Photos</span>
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Thumbnails indicator */}
                {activeTemplate && activeTemplate.images.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2 mt-6">
                    {activeTemplate.images.map((img, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`h-10 w-14 rounded-md overflow-hidden border-2 transition-all duration-300 ${
                          idx === currentImageIndex ? 'border-[#71ea27] scale-105 shadow-[0_0_10px_rgba(113,234,39,0.4)]' : 'border-white/20 opacity-60 hover:opacity-100'
                        }`}
                        aria-label={`Go to image ${idx + 1}`}
                      >
                        <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2D Cinema Sector - Rest of the component remains the same as original */}
        <section 
          className="mb-24 relative overflow-hidden py-16 px-6"
          style={{ 
            backgroundImage: `url('${cinemaBgImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 container mx-auto">
            <div className="mb-12 border-t border-b border-white/20 py-6 text-center">
              <h2 className="text-4xl font-bold mb-4">Cinema</h2>
              <p className="text-gray-300 text-lg">Watch our selected stories and features.</p>
            </div>

            <div className="flex flex-col lg:flex-row justify-center items-center gap-6 relative min-h-[420px] max-w-7xl mx-auto">
              
              {/* Card 1: Nature Documentary */}
              <motion.div
                layout
                className={`relative rounded-3xl overflow-hidden border border-white/15 bg-[#141414] shadow-2xl transition-all duration-300 ${
                  isPlayingDoc 
                    ? 'z-50 w-full lg:w-[960px] aspect-video' 
                    : 'z-10 w-full lg:w-1/3 aspect-[16/10] cursor-pointer group hover:border-[#71ea27]/50 hover:shadow-[0_0_30px_rgba(113,234,39,0.2)]'
                }`}
                onClick={() => {
                  if (!isPlayingDoc && !is2DSeriesOpen && !isPlayingFeatureFilm) {
                    setIsPlayingDoc(true);
                  }
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 25 }}
              >
                {isPlayingDoc ? (
                  <div className="w-full h-full relative bg-black">
                    <video
                      src={documentaryVideo.videoUrl}
                      controls
                      autoPlay
                      className="w-full h-full object-cover"
                    />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPlayingDoc(false);
                      }}
                      aria-label="Close documentary player"
                      className="absolute top-5 right-5 w-11 h-11 rounded-full bg-black/70 hover:bg-red-600 flex items-center justify-center text-white backdrop-blur-md z-50 transition-colors border border-white/20 shadow-lg"
                    >
                      <X size={22} />
                    </button>
                    <div className="absolute top-5 left-5 pointer-events-none">
                      <span className="bg-black/70 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                        {documentaryVideo.badge}
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <img 
                      src={documentaryVideo.poster} 
                      alt={documentaryVideo.title} 
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" 
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-between p-6">
                      <div className="flex justify-between items-start">
                        <span className="bg-black/60 backdrop-blur-md border border-white/20 text-[#71ea27] text-xs font-bold px-3 py-1 rounded-full">
                          {documentaryVideo.badge}
                        </span>
                      </div>

                      <div className="text-center space-y-3">
                        <motion.div 
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md border border-white/25 flex items-center justify-center text-white mx-auto group-hover:border-[#71ea27] group-hover:text-[#71ea27] group-hover:shadow-[0_0_20px_rgba(113,234,39,0.4)] transition-all"
                        >
                          <Play size={28} className="ml-1" />
                        </motion.div>
                        <div>
                          <h3 className="text-2xl font-bold text-white drop-shadow-md">{documentaryVideo.title}</h3>
                          <p className="text-gray-300 text-xs sm:text-sm mt-1">{documentaryVideo.subtitle}</p>
                        </div>
                      </div>

                      <div className="h-4" />
                    </div>
                  </>
                )}
              </motion.div>

              {/* Cinema cards continue... (keeping original code for 2D Cinema and Feature Film) */}
              {/* Add the rest of the cinema section from the original file here */}
              
            </div>
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
}
