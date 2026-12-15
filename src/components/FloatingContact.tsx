import { Phone, MessageCircle } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';

export function FloatingContact() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed right-3 sm:right-5 bottom-5 z-30 flex flex-col gap-2.5"
    >
      <a
        href={`tel:+91${TRUST_INFO.phoneRaw}`}
        aria-label={`Call Chandana Seva Trust at ${TRUST_INFO.phoneDisplay}`}
        title={`Call ${TRUST_INFO.phoneDisplay}`}
        className="w-12 h-12 rounded-full bg-[#14532D] hover:bg-[#0F3F22] text-white shadow-lg border border-white/20 flex items-center justify-center transition-transform duration-150 hover:scale-105"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={TRUST_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Chandana Seva Trust on WhatsApp"
        title="WhatsApp Chandana Seva Trust"
        className="w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg border border-white/20 flex items-center justify-center transition-transform duration-150 hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
