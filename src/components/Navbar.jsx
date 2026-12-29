import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_URL } from '../data/content';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0E1A2B]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-16 lg:h-[72px]">
          {/* Esquerda: Monograma + Nome */}
          <a href="#" className="flex items-center gap-2.5 group min-w-0">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-md border border-[#B8925A] bg-[#0E1A2B] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#B8925A]/10">
              <span className="font-serif text-xs md:text-sm font-semibold tracking-wider text-[#B8925A]">
                M&amp;N
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-sm sm:text-lg font-semibold text-[#F8F7F4] leading-tight tracking-tight truncate">
                Mendes &amp; Nogueira
              </span>
              <span className="text-[11px] sm:text-xs text-[#CBD5E1] tracking-wide truncate">
                Advocacia • OAB/SP 000.000
              </span>
            </div>
          </a>

          {/* Centro (Desktop): Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#CBD5E1] hover:text-[#B8925A] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Direita: CTA compacto no mobile + completo no desktop + Hambúrguer */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden inline-flex items-center justify-center min-h-[44px] px-3 py-2 bg-[#B8925A] hover:bg-[#9E7B47] text-[#0E1A2B] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              Contato
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-[#B8925A] hover:bg-[#9E7B47] text-[#0E1A2B] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              Entrar em contato
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-lg text-[#F8F7F4] hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-white/10 bg-[#0E1A2B]">
          <nav className="px-4 py-4 space-y-1" aria-label="Navegação móvel">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#F8F7F4] hover:bg-white/5 hover:text-[#B8925A] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 bg-[#B8925A] hover:bg-[#9E7B47] text-[#0E1A2B] text-base font-semibold rounded-lg transition-colors"
              >
                Entrar em contato
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
