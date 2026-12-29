import { WORKFLOW_STEPS } from '../data/content';

export function HowWeWork() {
  return (
    <section id="como-atuamos" className="bg-[#F8F7F4] py-14 md:py-20 border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7D6033]">
            Como Atuamos
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0E1A2B] leading-tight">
            Método transparente da primeira conversa ao acompanhamento
          </h2>
        </div>

        {/* Linha do tempo vertical com três etapas e um único número por etapa */}
        <ol className="mt-10 relative border-l border-[#B8925A]/50 ml-3 sm:ml-4 space-y-10">
          {WORKFLOW_STEPS.map((step) => (
            <li key={step.number} className="pl-7 sm:pl-9 relative">
              <span
                className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#F8F7F4] border-2 border-[#B8925A]"
                aria-hidden="true"
              />
              <span className="font-serif text-2xl font-semibold text-[#7D6033] block">
                {step.number}
              </span>
              <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#0E1A2B]">
                {step.title}
              </h3>
              <p className="mt-2 text-base text-[#4B5563] leading-relaxed max-w-2xl">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
