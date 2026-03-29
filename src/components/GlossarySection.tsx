import { recommendations, glossary } from "@/data/recipes";
import { CheckCircle, Languages } from "lucide-react";

export default function GlossarySection() {
  return (
    <>
      {/* Recommendations */}
      <section id="recomendaciones" className="py-16 md:py-24 bg-gradient-to-b from-white to-amber-50/50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-amber-600 font-medium tracking-[0.2em] uppercase text-sm">
              Consejos
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mt-3">
              Top 5 Recomendaciones Finales
            </h2>
            <div className="w-16 h-1 bg-amber-400 mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-4">
            {recommendations.map((rec, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
              >
                <span className="shrink-0 w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-lg">
                  {i + 1}
                </span>
                <div className="flex items-start gap-2 pt-1">
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <p className="text-gray-700 leading-relaxed">{rec}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Glossary */}
      <section id="glosario" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-amber-600 font-medium tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-2">
              <Languages className="w-4 h-4" />
              Referencia
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mt-3">
              Glosario de Alimentos
            </h2>
            <div className="w-16 h-1 bg-amber-400 mx-auto mt-4 rounded-full" />
            <p className="text-gray-500 mt-4">Español — English</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {glossary.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-white rounded-lg px-4 py-3 border border-gray-100 hover:border-amber-200 transition-colors duration-200"
              >
                <span className="text-gray-800 font-medium text-sm">{item.es}</span>
                <span className="text-gray-400 mx-2">→</span>
                <span className="text-amber-700 text-sm italic">{item.en}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="font-playfair text-3xl font-bold mb-2">
            Hígado <span className="text-amber-400">Vital</span>
          </h3>
          <p className="text-gray-400 mb-4">Por Lic. Valeria Rosas — Especialista en Nutrición Integrativa</p>
          <div className="w-12 h-px bg-amber-400/50 mx-auto mb-4" />
          <p className="text-amber-300/80 italic text-sm max-w-lg mx-auto">
            "Ser Feliz y Ser Saludable es una decisión de vida que sólo puedes tomar tú. ¡Comienza Hoy!"
          </p>
          <p className="text-gray-500 text-xs mt-6">© 2025 — Todos los derechos reservados</p>
        </div>
      </footer>
    </>
  );
}