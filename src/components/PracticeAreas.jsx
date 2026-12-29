import {
  Building2,
  Scale,
  Landmark,
  Home,
  ShieldCheck,
  FileSearch,
} from 'lucide-react';
import { PRACTICE_AREAS } from '../data/content';

const ICON_MAP = {
  Building2,
  Scale,
  Landmark,
  Home,
  ShieldCheck,
  FileSearch,
};

export function PracticeAreas() {
  return (
    <section id="areas" className="bg-[#F8F7F4] py-16 md:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7D6033]">
            Áreas de Atuação
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#111827] leading-tight">
            Soluções jurídicas sob medida para cada demanda
          </h2>
          <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
            Atuação multidisciplinar pautada pela técnica jurídica, análise de riscos e
            condução responsável dos interesses de nossos clientes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRACTICE_AREAS.map((area) => {
            const Icon = ICON_MAP[area.iconName];
            return (
              <article
                key={area.id}
                className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-xl p-5 sm:p-7 transition-colors hover:border-[#7D6033]/60"
              >
                <div className="flex items-center gap-3.5 md:block">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg bg-[#F8F7F4] border border-[#E5E2DC] flex items-center justify-center shrink-0 md:mb-5">
                    <Icon className="w-5 h-5 text-[#7D6033]" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#111827] leading-snug">
                    {area.title}
                  </h3>
                </div>
                <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
                  {area.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
