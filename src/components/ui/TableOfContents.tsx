import { chapters } from "@/data/recipes";
import { BookOpen } from "lucide-react";

export default function TableOfContents() {
  return (
    <section id="indice" className="py-16 md:py-24">
      <div className="text-center mb-12">
        <span className="text-amber-600 font-medium tracking-[0.2em] uppercase text-sm">
          Contenido
        </span>
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mt-3">
          Índice
        </h2>
        <div className="w-16 h-1 bg-amber-400 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-0">
        {chapters.map((chapter) => (
          <a
            key={chapter.id}
            href={`#capitulo-${chapter.number}`}
            className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div
              className="h-56 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${chapter.image})` }}
            />
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{
                background: `linear-gradient(to top, ${chapter.color}ee 0%, ${chapter.color}88 40%, transparent 100%)`,
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-white/70" />
                <span className="text-white/70 text-xs font-medium tracking-wider uppercase">
                  Capítulo {chapter.number}
                </span>
              </div>
              <h3 className="font-playfair text-2xl font-bold text-white mb-1">
                {chapter.title}
              </h3>
              <p className="text-white/80 text-sm">{chapter.subtitle}</p>
              <span className="inline-block mt-3 text-white/60 text-xs bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
                {chapter.recipes.length} recetas
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}