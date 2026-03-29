import type { Chapter } from "@/data/recipes";
import RecipeCard from "./RecipeCard";

interface ChapterSectionProps {
  chapter: Chapter;
}

export default function ChapterSection({ chapter }: ChapterSectionProps) {
  return (
    <section id={`capitulo-${chapter.number}`} className="py-16 md:py-24">
      {/* Chapter Header */}
      <div className="relative rounded-3xl overflow-hidden mb-12 mx-4 md:mx-0">
        <div
          className="h-64 md:h-80 bg-cover bg-center"
          style={{ backgroundImage: `url(${chapter.image})` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${chapter.color}dd 0%, ${chapter.color}88 50%, transparent 100%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center">
          <div className="px-8 md:px-12">
            <span className="text-white/70 text-sm font-medium tracking-[0.2em] uppercase">
              Capítulo {chapter.number}
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-2 mb-3">
              {chapter.title}
            </h2>
            <p className="text-white/80 text-lg font-light">{chapter.subtitle}</p>
            <div className="mt-4 flex items-center gap-2">
              <span className="bg-white/20 backdrop-blur-sm text-white text-sm px-4 py-1.5 rounded-full">
                {chapter.recipes.length} recetas
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-0">
        {chapter.recipes.map((recipe, index) => (
          <RecipeCard key={recipe.id} recipe={recipe} color={chapter.color} index={index} />
        ))}
      </div>
    </section>
  );
}