import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { TRUST_INFO } from '../data/trustData';

export function FloatingContact() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed right-3 sm:right-5 bottom-4 sm:bottom-5 z-30 flex flex-col gap-2.5"
    >
      <motion.a
        href={`tel:+91${TRUST_INFO.phoneRaw}`}
        aria-label={`Call Chandana Seva Trust at ${TRUST_INFO.phoneDisplay}`}
        title={`Call ${TRUST_INFO.phoneDisplay}`}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0D1F18]/88 hover:bg-[#D9531E] backdrop-blur-xl text-white shadow-[0_14px_30px_-8px_rgba(0,0,0,0.55)] border border-white/18 flex items-center justify-center transition-colors"
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
      </motion.a>
      <motion.a
        href={TRUST_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Chandana Seva Trust on WhatsApp"
        title="WhatsApp Chandana Seva Trust"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1F6E52]/92 hover:bg-[#0D1F18] backdrop-blur-xl text-white shadow-[0_14px_30px_-8px_rgba(31,110,82,0.55)] border border-white/20 flex items-center justify-center transition-colors"
      >
        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
      </motion.a>
    </div>
  );
}
