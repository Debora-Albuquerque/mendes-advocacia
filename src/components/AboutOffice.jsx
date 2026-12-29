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

          <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
            Atendimento direto com os sócios e explicações claras, sem juridiquês.
          </p>
        </div>
      </div>
    </section>
  );
}
