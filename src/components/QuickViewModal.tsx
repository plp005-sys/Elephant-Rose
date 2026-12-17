import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Award } from 'lucide-react';
import type { MerchItem } from '../data/merch';

interface QuickViewModalProps {
  item: MerchItem | null;
  onClose: () => void;
}

export default function QuickViewModal({ item, onClose }: QuickViewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (item) {
      triggerRef.current = document.activeElement as HTMLElement;
      closeButtonRef.current?.focus();

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';

      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = '';
        triggerRef.current?.focus();
      };
    }
  }, [item, onClose]);

  if (!item) return null;

  const whatsappMessage = encodeURIComponent(`Hi! I'd like to order: ${item.name}`);
  const whatsappLink = `https://wa.me/263772112011?text=${whatsappMessage}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#050b06] border border-white/20 rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          {/* Close Button */}
          <div className="sticky top-0 right-0 z-10 flex justify-end p-4 bg-gradient-to-b from-[#050b06] to-transparent">
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all focus:outline-none focus:ring-2 focus:ring-[#71ea27] min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 p-6 pt-0">
            {/* Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/5">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              {item.badge && (
                <div className="absolute top-4 right-4 bg-[#71ea27] text-[#050b06] px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  {item.badge}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <h2 id="modal-title" className="text-3xl font-bold text-white mb-3">
                  {item.name}
                </h2>
                <p className="text-gray-300 text-base leading-relaxed mb-4">
                  {item.story}
                </p>
                {item.description && (
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-y border-white/10">
                  <span className="text-gray-400 text-sm font-medium">Price</span>
                  <span className="text-[#71ea27] text-3xl font-bold">{item.price}</span>
                </div>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#71ea27] text-[#050b06] px-6 py-4 rounded-full font-bold text-base hover:bg-[#85f63d] transition-all hover:scale-105 shadow-lg min-h-[44px]"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
