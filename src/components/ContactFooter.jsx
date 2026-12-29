import { MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { MAPS_URL, WHATSAPP_URL } from '../data/content';

export function ContactFooter() {
  return (
    <footer id="contato" className="bg-[#0E1A2B] text-[#F8F7F4] pt-14 pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Bloco principal de contato */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#B8925A]">
              Contato e Localização
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F8F7F4] leading-tight">
              Precisa de orientação jurídica segura?
            </h2>
            <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed max-w-xl">
              Entre em contato para atendimento presencial em Mogi das Cruzes ou por
              videoconferência para qualquer região do Brasil.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-3 rounded-lg bg-[#B8925A] hover:bg-[#9E7B47] text-[#0E1A2B] font-semibold text-base transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Entrar em contato via WhatsApp</span>
              </a>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 rounded-lg border border-white/25 hover:border-[#B8925A] text-[#F8F7F4] hover:text-[#B8925A] font-medium text-base transition-colors"
              >
                <span>Como chegar</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Endereço e Horário */}
          <div className="lg:col-span-5 space-y-5 lg:border-l lg:border-white/10 lg:pl-8 pt-6 lg:pt-0 border-t border-white/10 lg:border-t-0 text-base text-[#CBD5E1]">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#B8925A] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#F8F7F4]">Endereço (ilustrativo)</p>
                <p className="mt-0.5 text-sm sm:text-base">
                  Av. Vereador Narciso Yague Guimarães, Centro Cívico — Mogi das Cruzes/SP
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#B8925A] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#F8F7F4]">Horário de Atendimento</p>
                <p className="mt-0.5 text-sm sm:text-base">Segunda a Sexta, das 09h às 18h</p>
              </div>
            </div>
          </div>
        </div>

        {/* Rodapé Ético */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-[#CBD5E1]">
          <span className="font-serif text-base font-semibold text-[#B8925A]">
            Mendes &amp; Nogueira Advocacia
          </span>

          <p className="leading-relaxed max-w-2xl md:text-right">
            Site demonstrativo. Escritório, registro OAB e endereço são fictícios. Conteúdo
            exclusivamente informativo, sem promessa de resultado.
          </p>
        </div>
      </div>
    </footer>
  );
}
