import { WORKFLOW_STEPS } from '../data/content';

export function HowWeWork() {
  return (
    <section id="como-atuamos" className="bg-[#F8F7F4] py-6 lg:py-8 border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-[clamp(1.375rem,1.15rem+0.9vw,1.75rem)] font-semibold text-[#0E1A2B] leading-tight">
          Como atuamos
        </h2>

        {/* Linha do tempo vertical com três etapas e um único número por etapa */}
        <ol className="mt-6 relative border-l border-[#B8925A]/50 ml-3 sm:ml-4 space-y-6">
          {WORKFLOW_STEPS.map((step) => (
            <li key={step.number} className="pl-6 sm:pl-8 relative">
              <span
                className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#F8F7F4] border-2 border-[#B8925A]"
                aria-hidden="true"
              />
              <span className="font-serif text-[0.8125rem] font-semibold tracking-wider text-[#7D6033] block">
                {step.number}
              </span>
              <h3 className="mt-0.5 font-serif text-[clamp(1.0625rem,1rem+0.3vw,1.1875rem)] font-semibold text-[#0E1A2B]">
                {step.title}
              </h3>
              <p className="mt-1 text-base text-[#4B5563] leading-relaxed max-w-[65ch]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
