import { WHATSAPP_URL } from '../data/content';

export function Hero() {
  return (
    <section className="bg-[#F8F7F4] text-[#0E1A2B] py-6 lg:py-8 border-b border-[#E5E2DC]">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Coluna principal: Título tipográfico, fio dourado, apoio e ações */}
          <div className="md:col-span-8">
            <div className="w-14 h-[2px] bg-[#B8925A] mb-4" aria-hidden="true" />

            <h1 className="font-serif text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)] font-semibold leading-[1.15] tracking-tight text-[#0E1A2B]">
              Assessoria jurídica para o seu{' '}
              <span className="italic text-[#7D6033] font-medium">
                patrimônio e seus negócios
              </span>
              .
            </h1>

            <p className="mt-3 text-base text-[#4B5563] leading-relaxed max-w-[65ch]">
              Atendimento a empresas e pessoas, em Mogi das Cruzes ou on-line.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0E1A2B] hover:bg-[#1A2D47] text-[#F8F7F4] font-semibold text-base transition-colors"
              >
                Entrar em contato
              </a>

              <a
                href="#areas"
                className="inline-flex items-center min-h-[44px] px-2 text-base font-medium text-[#0E1A2B] hover:text-[#7D6033] underline decoration-[#B8925A] underline-offset-4 transition-colors"
              >
                Ver áreas de atuação
              </a>
            </div>
          </div>

          {/* Coluna lateral estreita no desktop (>= 768px): Só atendimento e horário */}
          <aside className="md:col-span-4 md:border-l md:border-[#E5E2DC] md:pl-6 pt-4 md:pt-1 border-t border-[#E5E2DC] md:border-t-0 space-y-4 text-base text-[#4B5563]">
            <div>
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-[#7D6033]">
                Atendimento
              </p>
              <p className="mt-1 text-[#111827] font-medium">
                Mogi das Cruzes/SP e on-line
              </p>
            </div>

            <div>
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-[#7D6033]">
                Horário
              </p>
              <p className="mt-1 text-[#111827]">Seg. a Sex., 09h às 18h</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
