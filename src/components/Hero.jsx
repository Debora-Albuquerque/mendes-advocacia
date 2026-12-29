import { WHATSAPP_URL } from '../data/content';

export function Hero() {
  return (
    <section className="bg-[#F8F7F4] text-[#0E1A2B] pt-10 pb-12 md:pt-16 md:pb-20 border-b border-[#E5E2DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Coluna principal: Título tipográfico, fio dourado, apoio e ações */}
          <div className="md:col-span-8">
            <div className="w-16 h-[2px] bg-[#B8925A] mb-6" aria-hidden="true" />

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight text-[#0E1A2B]">
              Assessoria jurídica estratégica para proteger o seu{' '}
              <span className="italic text-[#7D6033] font-medium">
                patrimônio e seus negócios
              </span>
              .
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Atuação preventiva e contenciosa com rigor técnico, transparência e
              atendimento personalizado para empresas e pessoas físicas.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg bg-[#0E1A2B] hover:bg-[#1A2D47] text-[#F8F7F4] font-semibold text-base transition-colors"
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

          {/* Coluna lateral estreita no desktop (>= 768px): Cidade, horário e OAB */}
          <aside className="md:col-span-4 md:border-l md:border-[#E5E2DC] md:pl-8 pt-6 md:pt-1 border-t border-[#E5E2DC] md:border-t-0 space-y-5 text-sm sm:text-base text-[#4B5563]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7D6033]">
                Atendimento
              </p>
              <p className="mt-1 text-[#111827] font-medium">
                Presencial em Mogi das Cruzes/SP
              </p>
              <p className="text-[#4B5563]">Digital para todo o Brasil</p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7D6033]">
                Horário
              </p>
              <p className="mt-1 text-[#111827]">Segunda a Sexta, das 09h às 18h</p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7D6033]">
                Registro
              </p>
              <p className="mt-1 text-[#111827]">OAB/SP 000.000 • Sigilo profissional</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
