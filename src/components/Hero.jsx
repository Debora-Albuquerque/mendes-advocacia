import { WHATSAPP_URL } from '../data/content';

export function Hero() {
  return (
    <section className="bg-[#0E1A2B] text-[#F8F7F4] pt-8 pb-12 md:pt-14 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Coluna de Texto */}
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#B8925A]/30 text-xs font-medium text-[#E5D3B3] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B8925A] shrink-0" />
              <span>Atendimento Presencial em Mogi das Cruzes • Digital em todo o Brasil</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-semibold leading-[1.15] tracking-tight text-[#F8F7F4]">
              Assessoria jurídica estratégica para proteger o seu{' '}
              <span className="italic text-[#D4B07A] font-medium">
                patrimônio e seus negócios
              </span>
              .
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              Atuação preventiva e contenciosa com rigor técnico, transparência e
              atendimento personalizado para empresas e pessoas físicas.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg bg-[#B8925A] hover:bg-[#9E7B47] text-[#0E1A2B] font-semibold text-base transition-colors"
              >
                Entrar em contato
              </a>

              <a
                href="#areas"
                className="inline-flex items-center min-h-[44px] px-2 text-base font-medium text-[#F8F7F4] hover:text-[#D4B07A] transition-colors"
              >
                Ver áreas de atuação →
              </a>
            </div>

            <div className="border-t border-white/10 pt-5 mt-6 text-sm text-slate-300 tracking-wide">
              OAB/SP 000.000 &nbsp;•&nbsp; Atuação Preventiva e Contenciosa &nbsp;•&nbsp; Sigilo profissional
            </div>
          </div>

          {/* Coluna da Foto */}
          <div className="md:col-span-5">
            <img
              src="/fotos/advocacia-hero.jpg"
              alt="Ambiente do escritório Mendes & Nogueira Advocacia"
              width={1200}
              height={900}
              className="w-full aspect-[4/3] md:aspect-[4/3] lg:aspect-[16/11] object-cover object-center rounded-xl border border-white/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
