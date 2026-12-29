import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/content';

export function WhatsAppFloat() {
  const [hideFloat, setHideFloat] = useState(false);

  useEffect(() => {
    const contactSection = document.getElementById('contato');
    if (!contactSection || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideFloat(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  if (hideFloat) return null;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o escritório"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#B8925A] hover:bg-[#9E7B47] text-[#0E1A2B] border border-[#0E1A2B]/15 shadow-lg transition-colors"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm font-semibold tracking-wide">
        Falar com o escritório
      </span>
    </a>
  );
}
