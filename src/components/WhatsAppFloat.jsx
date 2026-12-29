import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/content';

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0E1A2B] border border-[#B8925A]/60 text-[#F8F7F4] shadow-lg hover:bg-[#162740] hover:border-[#B8925A] transition-colors"
    >
      <MessageCircle className="w-5 h-5 text-[#B8925A]" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide">
        Falar com o Escritório
      </span>
    </a>
  );
}
