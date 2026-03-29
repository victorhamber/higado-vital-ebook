import { HERO_IMAGE } from "@/data/recipes";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 inline-block">
          <span className="text-amber-400 font-medium tracking-[0.3em] uppercase text-sm border border-amber-400/30 px-4 py-2 rounded-full">
            Recetario de Alimentación Vital
          </span>
        </div>
        <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          Hígado <span className="text-amber-400">Vital</span>
        </h1>
        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-4 font-light leading-relaxed">
          Recetas saludables, nutritivas y restaurativas para transformar tu salud y calidad de vida
        </p>
        <p className="text-amber-300/80 text-base md:text-lg font-medium mb-10">
          Por Lic. Valeria Rosas — Especialista en Nutrición Integrativa
        </p>

        <a
          href="#nota-autora"
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5"
        >
          Comenzar a Leer
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}