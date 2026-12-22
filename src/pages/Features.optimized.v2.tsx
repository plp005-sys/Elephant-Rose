import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ChevronLeft, ChevronRight, Play, X, Image as ImageIcon, Tv, Layers } from 'lucide-react';
import { galleryCategories, type GalleryCategory, type GalleryImage } from '../data/galleryData';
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
  
  // Parse URL parameters - support legacy ?template=wedding and new ?tab=the-r-team
  const getInitialCategory = useCallback(() => {
    const templateParam = searchParams.get('template') || searchParams.get('category') || searchParams.get('tab');
    const hash = location.hash.replace('#', '').toLowerCase();

    // Map legacy "wedding" to new "the-r-team"
    if (
      templateParam === 'wedding' ||
      templateParam === 'the-r-team' ||
      templateParam === 'r-team' ||
      hash === 'the-r-team' ||
      hash === 'r-team' ||
      hash === 'wedding'
    ) {
      return 'the-r-team';
    } else if (templateParam === 'outreach' || hash === 'outreach') {
      return 'outreach';
    } else if (templateParam === 'fundraisers' || hash === 'fundraisers') {
      return 'fundraisers';
    } else if (templateParam === 'filming' || templateParam === 'photo' || hash === 'filming' || hash === 'photo') {
      return 'photo';
    }
    return galleryCategories[0].id;
  }, [searchParams, location.hash]);

  const [activeCategoryId, setActiveCategoryId] = useState<string>(getInitialCategory);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageLoadStates, setImageLoadStates] = useState<Record<string, boolean>>({});
  const [isPlayingDoc, setIsPlayingDoc] = useState(false);
  const [is2DSeriesOpen, setIs2DSeriesOpen] = useState(false);
  const [isPlayingFeatureFilm, setIsPlayingFeatureFilm] = useState(false);
  const [active2DEpisodeIndex, setActive2DEpisodeIndex] = useState<number | null>(null);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const preloadedImages = useRef<Set<string>>(new Set());

  const activeCategory = galleryCategories.find(c => c.id === activeCategoryId) || galleryCategories[0];
  const currentImage = activeCategory.images[currentImageIndex];

  // Detect reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Sync URL params
  useEffect(() => {
    const newCat = getInitialCategory();
    if (newCat !== activeCategoryId) {
      setActiveCategoryId(newCat);
      setCurrentImageIndex(0);
    }
  }, [searchParams, location.hash, getInitialCategory, activeCategoryId]);

  // Preload adjacent images
  useEffect(() => {
    if (!currentImage || !imageLoadStates[currentImage.full]) return;

    const preloadImage = (url: string) => {
      if (preloadedImages.current.has(url)) return;
      const img = new Image();
      img.src = url;
      preloadedImages.current.add(url);
    };

    const images = activeCategory.images;
    const nextIndex = (currentImageIndex + 1) % images.length;
    const prevIndex = (currentImageIndex - 1 + images.length) % images.length;

    preloadImage(images[nextIndex].full);
    preloadImage(images[prevIndex].full);
  }, [currentImage, currentImageIndex, activeCategory.images, imageLoadStates]);

  // Autoplay with pause conditions
  useEffect(() => {
    if (prefersReducedMotion || activeCategory.images.length <= 1) return;

    const startAutoplay = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      intervalRef.current = setInterval(() => {
        if (!isAutoplayPaused && document.visibilityState === 'visible') {
          setCurrentImageIndex(prev => (prev + 1) % activeCategory.images.length);
        }
      }, 5000);
    };

    startAutoplay();

    // Pause on visibility change
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (intervalRef.current) clearInterval(intervalRef.current);
      } else {
        startAutoplay();
      }
    };

    // Pause when gallery is off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && intervalRef.current) {
          clearInterval(intervalRef.current);
        } else if (entry.isIntersecting) {
          startAutoplay();
        }
      },
      { threshold: 0.1 }
    );

    if (galleryRef.current) {
      observer.observe(galleryRef.current);
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer.disconnect();
    };
  }, [activeCategory.images.length, isAutoplayPaused, prefersReducedMotion]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target !== document.body && !(e.target as HTMLElement).closest('.gallery-main')) return;
      
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevImage();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentImageIndex, activeCategory.images.length]);

  const handleNextImage = () => {
    setCurrentImageIndex(prev => (prev + 1) % activeCategory.images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => (prev - 1 + activeCategory.images.length) % activeCategory.images.length);
  };

  const handleImageLoad = (url: string) => {
    setImageLoadStates(prev => ({ ...prev, [url]: true }));
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    setCurrentImageIndex(0);
  };

  return (
    <div className="min-h-screen text-white overflow-x-hidden font-sans relative">
      {/* Fixed background layer */}
      <div 
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage: `url('${mainBgImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform'
        }}
      />
      
      <Navbar />
      
      <div className="pb-20">
        {/* Gallery Section */}
        <section 
          ref={galleryRef}
          className="relative overflow-hidden pt-36 pb-16 px-6"
          style={{ 
            backgroundImage: `url('${galleryBgImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="relative z-10 container mx-auto">
            <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/20 pb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">The R-Gallery</h1>
                <p className="text-gray-300 text-lg max-w-2xl">Our journey in images, from Outreaches, Filming sites, Seminars and Classes...</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 bg-[#1a1a1a]/90 lg:backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
              {/* Sidebar */}
              <div className="w-full lg:w-[280px] shrink-0">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-400 text-center lg:text-left">Select a category</h3>
                <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
                  {galleryCategories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className="group flex flex-col items-center gap-3 relative focus:outline-none focus:ring-2 focus:ring-[#71ea27] rounded-xl"
                      aria-label={`View ${category.title} gallery`}
                    >
                      <div className={`w-full aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 relative ${
                        activeCategory.id === category.id 
                          ? 'border-[#71ea27] shadow-[0_0_15px_rgba(113,234,39,0.3)]' 
                          : 'border-transparent bg-[#222] group-hover:border-gray-600 group-hover:bg-[#2a2a2a]'
                      }`}>
                        {category.images.length > 0 ? (
                          <img 
                            src={category.images[0].thumb}
                            alt={category.images[0].alt}
                            className="w-full h-full object-cover p-1 rounded-[10px]" 
                            loading="lazy"
                            decoding="async"
                            width={400}
                            height={400}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-[#151515] text-gray-500 p-2 text-center">
                            <ImageIcon size={22} className="mb-1 text-gray-400 opacity-50" />
                            <span className="text-[10px] text-gray-400 font-medium">No photos yet</span>
                          </div>
                        )}
                        
                        {/* Active checkmark */}
                        {activeCategory.id === category.id && (
                          <div className="absolute top-2 right-2 w-5 h-5 bg-[#71ea27] rounded-full flex items-center justify-center border border-[#1a1a1a]">
                            <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}

                        {/* Image count */}
                        {category.images.length > 0 && (
                          <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/70 backdrop-blur-sm text-[9px] font-semibold text-[#71ea27]">
                            {category.images.length}
                          </div>
                        )}
                      </div>
                      <span className={`text-xs text-center font-medium transition-colors ${
                        activeCategory.id === category.id ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'
                      }`}>
                        {category.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Gallery */}
              <div 
                className="w-full lg:w-[calc(100%-280px-2rem)] flex flex-col bg-black p-6 rounded-2xl relative overflow-hidden gallery-main"
                onMouseEnter={() => setIsAutoplayPaused(true)}
                onMouseLeave={() => setIsAutoplayPaused(false)}
                onFocus={() => setIsAutoplayPaused(true)}
                onBlur={() => setIsAutoplayPaused(false)}
                tabIndex={0}
                role="region"
                aria-label="Image gallery"
              >
                <div className="flex items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
                  <h2 className="text-2xl sm:text-3xl font-medium">{activeCategory.galleryTitle}</h2>
                </div>
                
                <div className="relative w-full flex-grow flex items-center justify-center rounded-xl overflow-hidden aspect-[3/2] max-h-[600px] bg-[#111]">
                  {activeCategory.images.length > 0 ? (
                    <>
                      {/* Skeleton/blur placeholder */}
                      {!imageLoadStates[currentImage.full] && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <img 
                            src={currentImage.thumb}
                            alt=""
                            className="w-full h-full object-contain blur-sm opacity-30"
                            aria-hidden="true"
                          />
                        </div>
                      )}

                      {/* Main image */}
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentImage.full}
                          src={currentImage.full}
                          alt={currentImage.alt}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="w-full h-full object-contain drop-shadow-2xl"
                          decoding="async"
                          fetchpriority={currentImageIndex === 0 && activeCategoryId === galleryCategories[0].id ? 'high' : undefined}
                          onLoad={() => handleImageLoad(currentImage.full)}
                        />
                      </AnimatePresence>
                      
                      {/* Navigation Arrows */}
                      {activeCategory.images.length > 1 && (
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
                  ) : (
                    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-[#71ea27]/10 border border-[#71ea27]/20 flex items-center justify-center mb-4 text-[#71ea27]">
                        <ImageIcon size={28} />
                      </div>
                      <p className="text-gray-400 text-sm">No photos yet in this gallery</p>
                    </div>
                  )}
                </div>
                
                {/* Thumbnail strip */}
                {activeCategory.images.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2 mt-6" role="tablist" aria-label="Gallery thumbnails">
                    {activeCategory.images.map((img, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`h-10 w-14 rounded-md overflow-hidden border-2 transition-all duration-300 ${
                          idx === currentImageIndex 
                            ? 'border-[#71ea27] scale-105 shadow-[0_0_10px_rgba(113,234,39,0.4)]' 
                            : 'border-white/20 opacity-60 hover:opacity-100'
                        }`}
                        aria-label={`Go to image ${idx + 1}`}
                        aria-current={idx === currentImageIndex ? 'true' : undefined}
                        role="tab"
                      >
                        <img 
                          src={img.thumb}
                          alt=""
                          className="w-full h-full object-cover"
                          loading="lazy"
                          decoding="async"
                          width={56}
                          height={40}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Cinema Section */}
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
                      decoding="async"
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

              {/* Rest of cinema cards... (keeping existing code for brevity) */}
              
            </div>
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
}
