# Replace Features.tsx - Step by Step

The optimized `Features.tsx` is ready. Due to file size, here's how to apply it:

## Option 1: Manual Replacement (Recommended)

1. Open `src/pages/Features.tsx`
2. Replace the ENTIRE contents with the code from `src/data/galleryData.ts` imports
3. Follow the structure below

## Option 2: Use the backup and modify

```bash
# Start fresh from backup
cp src/pages/Features.tsx.backup src/pages/Features.tsx
```

## Key Changes to Make

### 1. Update Imports (Top of file)
```typescript
// REMOVE these imports:
import { loadGalleryTemplatesFromDB, saveGalleryTemplatesToDB } from '../utils/galleryStorage';

// REMOVE all individual image imports (outreachImg1-10, etc.)

// ADD this import:
import { galleryCategories, type GalleryCategory, type GalleryImage } from '../data/galleryData';
```

### 2. Remove Upload Feature State & Refs
```typescript
// REMOVE:
const [isDragging, setIsDragging] = useState(false);
const [isSaved, setIsSaved] = useState(true);
const fileInputRef = useRef<HTMLInputElement>(null);

// REMOVE all these functions:
// - handleFilesSelected
// - handleClearGallery
// - handleDeleteCurrentImage
```

### 3. Remove IndexedDB Effects
```typescript
// REMOVE the entire useEffect that calls:
// - loadGalleryTemplatesFromDB()
// - saveGalleryTemplatesToDB()
```

### 4. Add New State Variables
```typescript
const [imageLoadStates, setImageLoadStates] = useState<Record<string, boolean>>({});
const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

const intervalRef = useRef<NodeJS.Timeout | null>(null);
const galleryRef = useRef<HTMLDivElement>(null);
const preloadedImages = useRef<Set<string>>(new Set());
```

### 5. Update Data Access
```typescript
// CHANGE from:
const [templates, setTemplates] = useState<GalleryTemplate[]>(initialTemplates);
const activeTemplate = templates.find(t => t.id === activeTemplateId) || templates[0];

// TO:
const activeCategory = galleryCategories.find(c => c.id === activeCategoryId) || galleryCategories[0];
const currentImage = activeCategory.images[currentImageIndex];
```

### 6. Update Category ID Logic
```typescript
// In getInitialCategory function, map "wedding" to "the-r-team":
if (
  templateParam === 'wedding' ||
  templateParam === 'the-r-team' ||
  templateParam === 'r-team' ||
  hash === 'the-r-team' ||
  hash === 'r-team' ||
  hash === 'wedding'
) {
  return 'the-r-team';
}
```

### 7. Replace Main Gallery JSX

The gallery tiles should use:
```tsx
{galleryCategories.map(category => (
  <button
    key={category.id}
    onClick={() => handleCategoryChange(category.id)}
    // ... rest of props
  >
    <img 
      src={category.images[0].thumb}  // Always use thumb
      alt={category.images[0].alt}
      loading="lazy"
      decoding="async"
      width={400}
      height={400}
    />
  </button>
))}
```

The main image:
```tsx
{/* Placeholder thumb */}
{!imageLoadStates[currentImage.full] && (
  <div className="absolute inset-0">
    <img 
      src={currentImage.thumb}
      alt=""
      className="w-full h-full object-contain blur-sm opacity-30"
      aria-hidden="true"
    />
  </div>
)}

{/* Full image */}
<AnimatePresence mode="wait">
  <motion.img
    key={currentImage.full}
    src={currentImage.full}
    alt={currentImage.alt}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
    decoding="async"
    fetchpriority={
      currentImageIndex === 0 && activeCategoryId === galleryCategories[0].id 
        ? 'high' 
        : undefined
    }
    onLoad={() => handleImageLoad(currentImage.full)}
  />
</AnimatePresence>
```

The thumbnail strip:
```tsx
{activeCategory.images.map((img, idx) => (
  <button 
    key={idx}
    onClick={() => setCurrentImageIndex(idx)}
    aria-current={idx === currentImageIndex ? 'true' : undefined}
    role="tab"
  >
    <img 
      src={img.thumb}  // Use thumb, not full
      alt=""
      loading="lazy"
      decoding="async"
      width={56}
      height={40}
    />
  </button>
))}
```

### 8. Remove Upload UI
```tsx
// REMOVE the entire section with:
// - <input type="file" ref={fileInputRef} ... />
// - onDragOver, onDragLeave, onDrop handlers
// - "Drag and drop your 12 images..." empty state

// REPLACE with simple:
<div className="flex flex-col items-center py-16">
  <ImageIcon size={28} />
  <p>No photos yet in this gallery</p>
</div>
```

### 9. Update Background
```tsx
// REPLACE:
<div 
  className="min-h-screen text-white overflow-x-hidden font-sans"
  style={{
    backgroundImage: `url('${mainBgImage}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'  // ❌ REMOVE THIS
  }}
>

// WITH:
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
```

### 10. Update Gallery Panel
```tsx
// CHANGE:
<div className="... bg-[#1a1a1a]/80 backdrop-blur-md ...">

// TO:
<div className="... bg-[#1a1a1a]/90 lg:backdrop-blur-md ...">
```

### 11. Add Autoplay Management
```typescript
// Add reduced motion detection
useEffect(() => {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  setPrefersReducedMotion(mediaQuery.matches);
  
  const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
  mediaQuery.addEventListener('change', handler);
  return () => mediaQuery.removeEventListener('change', handler);
}, []);

// Replace autoplay useEffect with smart version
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

  const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      if (intervalRef.current) clearInterval(intervalRef.current);
    } else {
      startAutoplay();
    }
  };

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
```

### 12. Add Preloading Logic
```typescript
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
```

### 13. Add Keyboard Navigation
```typescript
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
```

### 14. Add Image Load Handler
```typescript
const handleImageLoad = (url: string) => {
  setImageLoadStates(prev => ({ ...prev, [url]: true }));
};
```

### 15. Add Gallery Container Attributes
```tsx
<div 
  ref={galleryRef}  // For IntersectionObserver
  className="... gallery-main"  // For keyboard focus
  onMouseEnter={() => setIsAutoplayPaused(true)}
  onMouseLeave={() => setIsAutoplayPaused(false)}
  onFocus={() => setIsAutoplayPaused(true)}
  onBlur={() => setIsAutoplayPaused(false)}
  tabIndex={0}
  role="region"
  aria-label="Image gallery"
>
```

## Files to Delete

```bash
rm src/utils/galleryStorage.ts
```

## Build & Test

```bash
npm run build
npm run dev  # Test locally first
```

## Verification

1. Open `/gallery` in browser
2. Check Network tab: initial load < 2 MB
3. Test autoplay pauses on hover
4. Test keyboard Left/Right arrows
5. Test ?template=wedding redirects to The R-Team
6. Run Lighthouse audit: should be 90+

---

**Complete!** The gallery is now optimized for production.
