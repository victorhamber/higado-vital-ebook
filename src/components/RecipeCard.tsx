import { useState } from "react";
import { Clock, Users, Flame, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import type { Recipe } from "@/data/recipes";

interface RecipeCardProps {
  recipe: Recipe;
  color: string;
  index: number;
}

export default function RecipeCard({ recipe, color, index }: RecipeCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group border border-gray-100"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <div className="p-5 pb-3">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-playfair text-lg font-bold text-gray-900 leading-snug group-hover:text-gray-700 transition-colors">
            {recipe.name}
          </h3>
          <span
            className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ backgroundColor: color }}
          >
            {index + 1}
          </span>
        </div>

        {/* Meta badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1 text-xs font-medium bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            {recipe.time}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
            <Users className="w-3 h-3" />
            {recipe.servings}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium bg-green-50 text-green-700 px-2.5 py-1 rounded-full">
            <Flame className="w-3 h-3" />
            {recipe.calories}
          </span>
        </div>

        {/* Toggle button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between py-2 px-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-gray-50"
          style={{ color }}
        >
          <span>{isOpen ? "Ocultar receta" : "Ver receta completa"}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Expandable content */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-5 space-y-4">
          {/* Divider */}
          <div className="h-px w-full" style={{ backgroundColor: `${color}20` }} />

          {/* Ingredients */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color }}>
              Ingredientes
            </h4>
            <ul className="space-y-1.5">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: color }} />
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          {/* Preparation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color }}>
              Modo de Preparación
            </h4>
            <ol className="space-y-2">
              {recipe.preparation.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                  <span
                    className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white mt-0.5"
                    style={{ backgroundColor: color }}
                  >
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Tips */}
          {recipe.tips && recipe.tips.length > 0 && (
            <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
              {recipe.tips.map((tip, i) => (
                <p key={i} className="text-sm text-amber-800 flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                  {tip}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}