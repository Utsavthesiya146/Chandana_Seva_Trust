import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { TRUST_INFO } from '../data/trustData';

export function FloatingContact() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed right-3 sm:right-5 bottom-5 z-30 flex flex-col gap-3"
    >
      <motion.a
        href={`tel:+91${TRUST_INFO.phoneRaw}`}
        aria-label={`Call Chandana Seva Trust at ${TRUST_INFO.phoneDisplay}`}
        title={`Call ${TRUST_INFO.phoneDisplay}`}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="w-12 h-12 rounded-full bg-[#123D32] hover:bg-[#0D2E25] text-white shadow-[0_12px_28px_-8px_rgba(18,61,50,0.6)] border border-[#C6A15B]/55 flex items-center justify-center transition-colors"
      >
        <Phone className="w-5 h-5 text-[#DFC07C]" />
      </motion.a>
      <motion.a
        href={TRUST_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Chandana Seva Trust on WhatsApp"
        title="WhatsApp Chandana Seva Trust"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="w-12 h-12 rounded-full bg-[#176B50] hover:bg-[#12553F] text-white shadow-[0_12px_28px_-8px_rgba(23,107,80,0.6)] border border-[#FAF8F2]/30 flex items-center justify-center transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
      </motion.a>
    </div>
  );
}
