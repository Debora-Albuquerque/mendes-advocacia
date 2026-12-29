import { OFFICE_PILLARS } from '../data/content';

export function AboutOffice() {
  return (
    <section id="escritorio" className="bg-[#FFFFFF] py-14 md:py-20 border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Foto horizontal em largura total */}
        <div className="w-full overflow-hidden rounded-lg border border-[#E5E2DC]">
          <img
            src="/fotos/advocacia-hero.jpg"
            alt="Sala de reunião do escritório Mendes & Nogueira Advocacia"
            width={1600}
            height={900}
            className="w-full aspect-[16/9] md:aspect-[21/9] object-cover object-center"
          />
        </div>

        {/* Texto em coluna única abaixo */}
        <div className="mt-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7D6033]">
            O Escritório
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0E1A2B] leading-tight">
            Compromisso técnico, ética e proximidade em cada etapa
          </h2>

          <div className="mt-5 space-y-4 text-base text-[#4B5563] leading-relaxed">
            <p>
              O escritório <strong className="font-semibold text-[#111827]">Mendes &amp; Nogueira Advocacia</strong> nasceu
              com o propósito de oferecer orientação jurídica sólida, acessível e alinhada às
              necessidades reais de empresas e pessoas físicas.
            </p>
            <p>
              Valorizamos o atendimento direto com os sócios responsáveis e a comunicação
              clara — sem juridiquês desnecessário — para que cada cliente compreenda com
              segurança as alternativas, os riscos e as etapas da sua demanda.
            </p>
          </div>

          {/* Três diferenciais como lista simples, separada por fios */}
          <ul className="mt-8 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
            {OFFICE_PILLARS.map((pillar) => (
              <li key={pillar.title} className="py-5">
                <h3 className="font-serif text-lg font-semibold text-[#0E1A2B]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-base text-[#4B5563] leading-relaxed">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
