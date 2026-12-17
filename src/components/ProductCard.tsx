import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Award } from 'lucide-react';
import type { MerchItem } from '../data/merch';

interface ProductCardProps {
  item: MerchItem;
  index: number;
  onImageClick: (item: MerchItem) => void;
}

export default function ProductCard({ item, index, onImageClick }: ProductCardProps) {
  const whatsappMessage = encodeURIComponent(`Hi! I'd like to order: ${item.name}`);
  const whatsappLink = `https://wa.me/263772112011?text=${whatsappMessage}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden hover:bg-white/15 hover:border-white/30 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 group"
    >
      {/* Image */}
      <button
        onClick={() => onImageClick(item)}
        className="w-full aspect-square bg-white/5 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#71ea27] relative"
        aria-label={`View details for ${item.name}`}
      >
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          width={400}
          height={400}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {item.badge && (
          <div className="absolute top-3 right-3 bg-[#71ea27] text-[#050b06] px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            {item.badge}
          </div>
        )}
      </button>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-white font-bold text-xl mb-2">{item.name}</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{item.story}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <span className="text-[#71ea27] text-2xl font-bold">{item.price}</span>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#71ea27] text-[#050b06] px-5 py-2.5 rounded-full font-bold text-sm hover:bg-[#85f63d] transition-all hover:scale-105 shadow-lg min-h-[44px]"
          >
            <ShoppingBag className="w-4 h-4" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
}
