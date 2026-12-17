import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Heart,
  Users,
  Briefcase,
  Calendar,
  Gift,
  UserPlus,
  TreePine,
  GraduationCap,
  Copy,
  CheckCircle2,
  MessageCircle,
  Mail,
  ArrowRight,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedLeaves from '../components/AnimatedLeaves';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import FAQAccordion from '../components/FAQAccordion';
import MobileCTABar from '../components/MobileCTABar';
import { merchItems, type MerchItem } from '../data/merch';

interface WayToSupportProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  link: string;
  linkText: string;
  index: number;
}

function WayCard({ icon: Icon, title, description, link, linkText, index }: WayToSupportProps) {
  const isWhatsApp = link.startsWith('https://wa.me');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 hover:bg-white/15 hover:border-white/30 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1"
    >
      <div className="w-12 h-12 rounded-2xl bg-[#71ea27]/20 border border-[#71ea27]/40 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-[#71ea27]" />
      </div>
      <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-300 text-sm leading-relaxed mb-4">{description}</p>
      <a
        href={link}
        {...(isWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="inline-flex items-center gap-2 text-[#71ea27] font-semibold text-sm hover:gap-3 transition-all"
      >
        {linkText}
        <ArrowRight className="w-4 h-4" />
      </a>
    </motion.div>
  );
}

function ImpactTile({
  amount,
  impact,
  index,
}: {
  amount: string;
  impact: string;
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onViewportEnter={() => !prefersReducedMotion && setIsVisible(true)}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center"
    >
      <motion.div
        initial={{ scale: prefersReducedMotion ? 1 : 0 }}
        animate={{ scale: isVisible || prefersReducedMotion ? 1 : 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-4xl md:text-5xl font-black text-[#71ea27] mb-3"
      >
        {amount}
      </motion.div>
      <div className="text-white text-sm md:text-base font-medium">{impact}</div>
    </motion.div>
  );
}

export default function SupportUs() {
  const location = useLocation();
  const [selectedItem, setSelectedItem] = useState<MerchItem | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Update document title
  useEffect(() => {
    document.title = 'Merch, Fundraising & Ways to Give | The Elephant Rose Foundation';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Support conservation education in rural Zimbabwe through Rosie dolls, books, and fundraising. Shop merch, donate, or partner with The Elephant Rose Foundation.'
      );
    }
  }, []);

  useEffect(() => {
    if (location.hash) {
      const hash = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const waysToSupport = [
    {
      icon: Heart,
      title: 'Monthly Giving (Rosie Friends)',
      description: 'Join our circle of monthly supporters and provide steady funding for tree planting, education programs, and community outreach.',
      link: 'https://wa.me/263772112011?text=' + encodeURIComponent('Hi! I\'d like to become a monthly Rosie Friend supporter.'),
      linkText: 'Become a Rosie Friend',
    },
    {
      icon: TreePine,
      title: 'Sponsor a Tree or Project',
      description: 'Directly fund specific tree plantations, borehole projects, or the Garden of Peace sanctuary. Leave a lasting legacy in Zimbabwe.',
      link: 'https://wa.me/263772112011?text=' + encodeURIComponent('Hi! I\'d like to sponsor a tree or project.'),
      linkText: 'Sponsor Now',
    },
    {
      icon: GraduationCap,
      title: 'School Partnerships',
      description: 'Bring Rosie to your school! Bulk book orders plus optional in-person or virtual Rosie reading days and conservation workshops.',
      link: 'https://wa.me/263772112011?text=' + encodeURIComponent('Hi! I\'d like to arrange a school partnership.'),
      linkText: 'Partner with Us',
    },
    {
      icon: Briefcase,
      title: 'Corporate Partnerships (CSR)',
      description: 'Align your brand with conservation through sponsorships, employee engagement programs, and corporate social responsibility initiatives.',
      link: '/contact#get-in-touch',
      linkText: 'Explore CSR Options',
    },
    {
      icon: Calendar,
      title: 'Events & Film Screenings',
      description: 'Host a fundraising event, documentary screening, or conservation talk in your community. We provide materials and support.',
      link: 'https://wa.me/263772112011?text=' + encodeURIComponent('Hi! I\'d like to host an event or screening.'),
      linkText: 'Host an Event',
    },
    {
      icon: Users,
      title: 'Diaspora Crowdfunding',
      description: 'Rally your network! Create a fundraising campaign for Zimbabwe conservation and mobilize friends and family worldwide.',
      link: 'https://wa.me/263772112011?text=' + encodeURIComponent('Hi! I\'d like to start a crowdfunding campaign.'),
      linkText: 'Start a Campaign',
    },
    {
      icon: Gift,
      title: 'Fundraise for Us',
      description: 'Celebrate your birthday, wedding, or personal challenge by asking friends to donate to Elephant Rose instead of gifts.',
      link: 'https://wa.me/263772112011?text=' + encodeURIComponent('Hi! I\'d like to fundraise for my special occasion.'),
      linkText: 'Start Fundraising',
    },
    {
      icon: Gift,
      title: 'In-Kind Gifts',
      description: 'Donate seedlings, books, stationery, transport, or other resources our programs need. Every contribution helps.',
      link: '/contact#get-in-touch',
      linkText: 'Donate In-Kind',
    },
    {
      icon: UserPlus,
      title: 'Volunteer / Ambassador (R-Team)',
      description: 'Join the R-Team! Help with field work, education programs, social media, or become a conservation ambassador in your community.',
      link: '/contact#get-in-touch',
      linkText: 'Join the R-Team',
    },
  ];

  return (
    <div className="min-h-screen text-white font-sans overflow-x-hidden relative flex flex-col">
      {/* Background */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1545241047-6083a36a1c08?auto=format&fit=crop&w=2000&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <AnimatedLeaves />
      <Navbar />

      <main className="flex-grow flex flex-col items-center justify-center relative z-10 pt-28 pb-32 md:pb-20 px-4 md:px-8 space-y-20">
        {/* HERO SECTION */}
        <section className="w-full max-w-6xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight text-white drop-shadow-lg"
          >
            Every purchase{' '}
            <span
              className="text-[#71ea27] drop-shadow-[0_2px_12px_rgba(113,234,39,0.4)]"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              plants a seed
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10"
          >
            Rosie dolls, books and fundraisers that fund conservation education for children in
            rural Zimbabwe.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#merch"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('merch')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#71ea27] text-[#050b06] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#85f63d] transition-all hover:scale-105 shadow-[0_0_20px_rgba(113,234,39,0.3)] min-h-[44px]"
            >
              Shop Merch
            </a>
            <a
              href="#donate"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 hover:border-white/50 transition-all min-h-[44px]"
            >
              Donate
            </a>
          </motion.div>
        </section>

        {/* MERCH SECTION */}
        <section id="merch" className="w-full max-w-6xl mx-auto scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Shop Merch</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Every purchase directly supports tree planting and environmental education in rural
              Zimbabwe.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {merchItems.map((item, index) => (
              <ProductCard
                key={item.id}
                item={item}
                index={index}
                onImageClick={setSelectedItem}
              />
            ))}
          </div>
        </section>

        {/* IMPACT STRIP */}
        <section className="w-full max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Your Impact</h2>
            <p className="text-gray-300 text-base">Every contribution creates real change</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ImpactTile amount="$5" impact="10 seedlings planted" index={0} />
            <ImpactTile amount="$20" impact="One school outreach kit" index={1} />
            <ImpactTile amount="$50" impact="Classroom tree planting day" index={2} />
            <ImpactTile amount="$200" impact="Month of borehole operations" index={3} />
          </div>
        </section>

        {/* WAYS TO SUPPORT */}
        <section id="ways" className="w-full max-w-6xl mx-auto scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              More ways to make a difference
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Whether you give time, resources, or funds—every contribution helps us empower
              communities and protect Zimbabwe's environment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {waysToSupport.map((way, index) => (
              <WayCard key={index} {...way} index={index} />
            ))}
          </div>
        </section>

        {/* DONATE SECTION */}
        <section
          id="donate"
          className="w-full max-w-4xl mx-auto scroll-mt-28 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 md:p-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
              Donate Directly
            </h2>
            <p className="text-gray-300 text-center mb-10 max-w-2xl mx-auto">
              Your financial support helps us expand tree planting, water projects, and education
              programs across rural Zimbabwe.
            </p>

            <div className="space-y-6">
              {/* TODO: Replace with real payment details */}
              <div className="bg-[#71ea27]/10 border border-[#71ea27]/30 rounded-2xl p-6">
                <h3 className="text-[#71ea27] font-bold text-lg mb-4">Mobile Money (EcoCash / Paynow)</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-black/30 rounded-lg p-4">
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Phone Number</div>
                      <div className="text-white font-mono font-semibold">
                        TODO: add EcoCash number
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard('TODO', 'ecocash')}
                      disabled
                      className="p-2 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] min-w-[44px]"
                      aria-label="Copy EcoCash number"
                    >
                      {copiedField === 'ecocash' ? (
                        <CheckCircle2 className="w-5 h-5 text-[#71ea27]" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/20 rounded-2xl p-6">
                <h3 className="text-white font-bold text-lg mb-4">Bank Transfer</h3>
                <div className="space-y-3">
                  <div className="bg-black/30 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Bank Name</div>
                        <div className="text-white font-semibold">TODO: add bank name</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Account Name</div>
                        <div className="text-white font-semibold">TODO: add account name</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Account Number</div>
                        <div className="text-white font-mono font-semibold">TODO: add account #</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">Branch</div>
                        <div className="text-white font-semibold">TODO: add branch</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/20 rounded-2xl p-6">
                <h3 className="text-white font-bold text-lg mb-4">International (PayPal / Card)</h3>
                <p className="text-gray-300 text-sm mb-4">
                  For international supporters, please contact us for secure payment links.
                </p>
                <a
                  href="mailto:elephantrose@gmail.com?subject=International Donation"
                  className="inline-flex items-center gap-2 text-[#71ea27] font-semibold hover:gap-3 transition-all"
                >
                  Request Payment Link
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* FAQ SECTION */}
        <section className="w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <FAQAccordion />
        </section>

        {/* CLOSING CTA */}
        <section className="w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-[#71ea27]/20 to-[#71ea27]/10 border border-[#71ea27]/30 rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Questions or ready to partner?
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              We'd love to hear from you. Get in touch to learn more about our work or discuss how
              you can support conservation education in Zimbabwe.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#71ea27] text-[#050b06] px-8 py-4 rounded-full font-bold text-base hover:bg-[#85f63d] transition-all hover:scale-105 shadow-lg min-h-[44px]"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="https://wa.me/263772112011"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-base hover:bg-white/20 hover:border-white/50 transition-all min-h-[44px]"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-gray-400 text-sm">
              <Mail className="w-4 h-4" />
              <a
                href="mailto:elephantrose@gmail.com"
                className="hover:text-[#71ea27] transition-colors"
              >
                elephantrose@gmail.com
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
      <MobileCTABar />
      <QuickViewModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
