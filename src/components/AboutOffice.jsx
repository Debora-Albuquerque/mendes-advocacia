import { OFFICE_PILLARS } from '../data/content';

export function AboutOffice() {
  return (
    <section id="escritorio" className="bg-[#FFFFFF] py-6 lg:py-8 border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Foto horizontal em largura total (máximo 320px no desktop, sem cortar o rosto) */}
        <div className="w-full overflow-hidden rounded-lg border border-[#E5E2DC]">
          <img
            src="/fotos/advocacia-hero.jpg"
            alt="Sala de reunião do escritório Mendes & Nogueira Advocacia"
            width={1600}
            height={900}
            className="w-full h-[200px] sm:h-[260px] lg:h-[320px] object-cover object-[50%_25%]"
          />
        </div>

        {/* Texto em coluna única abaixo */}
        <div className="mt-6 max-w-[65ch]">
          <h2 className="font-serif text-[clamp(1.375rem,1.15rem+0.9vw,1.75rem)] font-semibold text-[#0E1A2B] leading-tight">
            O escritório
          </h2>

          <div className="mt-3 space-y-3 text-base text-[#4B5563] leading-relaxed">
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
          <ul className="mt-6 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
            {OFFICE_PILLARS.map((pillar) => (
              <li key={pillar.title} className="py-4">
                <h3 className="font-serif text-[clamp(1.0625rem,1rem+0.3vw,1.1875rem)] font-semibold text-[#0E1A2B]">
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
