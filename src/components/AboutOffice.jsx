import { UserCheck, Eye, Shield } from 'lucide-react';
import { OFFICE_PILLARS } from '../data/content';

const PILLAR_ICONS = [UserCheck, Eye, Shield];

export function AboutOffice() {
  return (
    <section id="escritorio" className="bg-[#FFFFFF] py-16 md:py-24 border-y border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Foto */}
          <div className="lg:col-span-5">
            <img
              src="/fotos/detalhe-juridico.jpg"
              alt="Detalhes arquitetônicos e jurídicos do escritório Mendes & Nogueira"
              width={1000}
              height={1000}
              className="w-full aspect-[4/3] lg:aspect-[4/4] object-cover rounded-xl border border-[#E5E2DC]"
            />
          </div>

          {/* Conteúdo Institucional */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7D6033]">
              O Escritório
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#111827] leading-tight">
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

            <div className="mt-8 space-y-4 pt-6 border-t border-[#E5E2DC]">
              {OFFICE_PILLARS.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index];
                return (
                  <div key={pillar.title} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[#F8F7F4] border border-[#E5E2DC] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[#7D6033]" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-[#111827]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
