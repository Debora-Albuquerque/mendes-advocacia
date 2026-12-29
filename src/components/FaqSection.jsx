import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="duvidas" className="bg-[#FFFFFF] py-6 lg:py-8 scroll-mt-20">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Título à esquerda no desktop */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-[clamp(1.375rem,1.15rem+0.9vw,1.75rem)] font-semibold text-[#0E1A2B] leading-tight">
              Dúvidas frequentes
            </h2>
          </div>

          {/* Perguntas à direita no desktop — todas fechadas ao carregar */}
          <div className="lg:col-span-8 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    className="w-full min-h-[44px] py-3 flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-[clamp(1.0625rem,1rem+0.3vw,1.1875rem)] font-medium text-[#111827] group-hover:text-[#7D6033] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#7D6033] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-3 pr-6 text-base text-[#4B5563] leading-relaxed max-w-[65ch]">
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
