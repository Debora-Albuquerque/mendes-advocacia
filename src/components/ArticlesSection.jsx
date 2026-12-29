import { ARTICLES } from '../data/content';

export function ArticlesSection() {
  return (
    <section id="artigos" className="bg-[#F8F7F4] py-14 md:py-20 border-b border-[#E5E2DC] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7D6033]">
            Artigos Informativos
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0E1A2B] leading-tight">
            Publicações e notas jurídicas
          </h2>
        </div>

        <ul className="mt-10 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
          {ARTICLES.map((article) => (
            <li key={article.id} className="py-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7D6033]">
                {article.topic}
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#0E1A2B]">
                {article.title}
              </h3>
              <p className="mt-2 text-base text-[#4B5563] leading-relaxed">
                {article.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
