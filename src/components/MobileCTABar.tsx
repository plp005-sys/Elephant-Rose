import { MessageCircle, HeartHandshake } from 'lucide-react';

export default function MobileCTABar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#050b06]/95 backdrop-blur-lg border-t border-white/20 p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
      <div className="flex gap-3 max-w-md mx-auto">
        <a
          href="https://wa.me/263772112011"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-4 py-3 rounded-full font-bold text-sm hover:bg-white/20 transition-all min-h-[44px]"
        >
          <MessageCircle className="w-5 h-5" />
          WhatsApp
        </a>
        <a
          href="#donate"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#71ea27] text-[#050b06] px-4 py-3 rounded-full font-bold text-sm hover:bg-[#85f63d] transition-all shadow-lg min-h-[44px]"
        >
          <HeartHandshake className="w-5 h-5" />
          Donate
        </a>
      </div>
    </div>
  );
}
