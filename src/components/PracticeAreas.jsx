import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/content';

export function PracticeAreas() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState(null);

  const handleKeyDown = (event, index) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % PRACTICE_AREAS.length;
      setActiveIndex(next);
      document.getElementById(`area-tab-${PRACTICE_AREAS[next].id}`)?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (index - 1 + PRACTICE_AREAS.length) % PRACTICE_AREAS.length;
      setActiveIndex(prev);
      document.getElementById(`area-tab-${PRACTICE_AREAS[prev].id}`)?.focus();
    }
  };

  const activeArea = PRACTICE_AREAS[activeIndex];

  return (
    <section id="areas" className="bg-[#FFFFFF] py-6 lg:py-8 border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-[clamp(1.375rem,1.15rem+0.9vw,1.75rem)] font-semibold text-[#0E1A2B] leading-tight">
          Áreas de atuação
        </h2>

        {/* Celular (< 768px): Sanfona em lista, um item por linha, sem cartões */}
        <div className="mt-5 md:hidden divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
          {PRACTICE_AREAS.map((area, index) => {
            const isOpen = mobileOpenIndex === index;
            return (
              <div key={area.id}>
                <button
                  type="button"
                  onClick={() => setMobileOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`area-mobile-panel-${area.id}`}
                  className="w-full min-h-[44px] py-3 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-[clamp(1.0625rem,1rem+0.3vw,1.1875rem)] font-medium text-[#111827]">
                    {area.title}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#7D6033] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p
                    id={`area-mobile-panel-${area.id}`}
                    className="pb-3 pr-6 text-base text-[#4B5563] leading-relaxed max-w-[65ch]"
                  >
                    {area.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop (>= 768px): Abas verticais à esquerda e descrição à direita */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 mt-6 items-start">
          <div
            role="tablist"
            aria-label="Áreas de atuação jurídica"
            aria-orientation="vertical"
            className="md:col-span-5 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]"
          >
            {PRACTICE_AREAS.map((area, index) => {
              const isSelected = activeIndex === index;
              return (
                <button
                  key={area.id}
                  id={`area-tab-${area.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`area-panel-${area.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`w-full min-h-[44px] py-3 px-3 text-left flex items-center justify-between transition-colors border-l-2 ${
                    isSelected
                      ? 'border-l-[#B8925A] bg-[#F8F7F4] text-[#0E1A2B] font-semibold'
                      : 'border-l-transparent text-[#4B5563] hover:text-[#0E1A2B] hover:bg-[#F8F7F4]/60'
                  }`}
                >
                  <span className="font-serif text-[clamp(1.0625rem,1rem+0.3vw,1.1875rem)]">
                    {area.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`area-panel-${activeArea.id}`}
            role="tabpanel"
            aria-labelledby={`area-tab-${activeArea.id}`}
            className="md:col-span-7 bg-[#F8F7F4] border border-[#E5E2DC] rounded-lg p-6 lg:p-7"
          >
            <div className="w-10 h-[2px] bg-[#B8925A] mb-4" aria-hidden="true" />
            <h3 className="font-serif text-[clamp(1.0625rem,1rem+0.3vw,1.1875rem)] font-semibold text-[#0E1A2B]">
              {activeArea.title}
            </h3>
            <p className="mt-3 text-base text-[#4B5563] leading-relaxed max-w-[65ch]">
              {activeArea.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
