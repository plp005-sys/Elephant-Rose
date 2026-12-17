import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Do you deliver within Zimbabwe?',
    answer: 'Yes! We deliver to all major cities and towns in Zimbabwe. Delivery typically takes 3-5 business days within Harare and 5-7 days for other regions. Contact us for specific delivery details to your area.',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'International shipping is available for books and select merchandise. Shipping times and costs vary by destination. Please contact us via WhatsApp or email with your location for a custom quote.',
  },
  {
    question: 'Is bulk or school pricing available?',
    answer: 'Absolutely! We offer special pricing for schools, libraries, and bulk orders (20+ items). Our "Rosie the African Elephant" book is perfect for classroom reading programs. Contact us to discuss your needs and receive a custom quote.',
  },
  {
    question: 'How are donations used?',
    answer: 'Every dollar directly supports our conservation education programs in rural Zimbabwe: tree planting projects, environmental education in schools, borehole water projects, and the Garden of Peace sanctuary. We maintain full transparency—contact us for detailed impact reports.',
  },
  {
    question: 'Can I track my order?',
    answer: 'Yes! Once your order is confirmed via WhatsApp, we\'ll provide you with tracking updates and expected delivery dates. Feel free to reach out anytime for order status.',
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqData.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden hover:border-white/30 transition-colors"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none focus:ring-2 focus:ring-[#71ea27] min-h-[44px]"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
            >
              <span className="text-white font-bold text-base md:text-lg pr-4">
                {item.question}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="shrink-0"
              >
                <ChevronDown className="w-6 h-6 text-[#71ea27]" />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-answer-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
