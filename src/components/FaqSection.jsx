import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="duvidas" className="bg-[#FFFFFF] py-14 md:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Título à esquerda no desktop */}
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7D6033]">
              Perguntas Frequentes
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0E1A2B] leading-tight">
              Dúvidas comuns sobre nosso atendimento
            </h2>
          </div>

          {/* Perguntas à direita no desktop */}
          <div className="lg:col-span-8 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question} className="py-3">
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    className="w-full min-h-[44px] py-2 flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg sm:text-xl font-medium text-[#111827] group-hover:text-[#7D6033] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#7D6033] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 pb-2 pr-8 text-base text-[#4B5563] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
