import { WORKFLOW_STEPS } from '../data/content';

export function HowWeWork() {
  return (
    <section id="como-atuamos" className="bg-[#F8F7F4] py-16 md:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8925A]">
            Como Atuamos
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#111827] leading-tight">
            Método transparente da primeira conversa ao acompanhamento
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-xl p-7 flex flex-col"
            >
              <span className="font-serif text-3xl font-semibold text-[#B8925A]">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#111827]">
                {step.number}. {step.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
