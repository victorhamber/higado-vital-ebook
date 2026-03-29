import { useState, useEffect } from "react";
import { chapters } from "@/data/recipes";
import HeroSection from "@/components/HeroSection";
import TableOfContents from "@/components/TableOfContents";
import ChapterSection from "@/components/ChapterSection";
import GlossarySection from "@/components/GlossarySection";
import { Menu, X, ChevronUp } from "lucide-react";

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
      setShowTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Índice", href: "#indice" },
    ...chapters.map((c) => ({
      label: `Cap. ${c.number}`,
      href: `#capitulo-${c.number}`,
    })),
    { label: "Consejos", href: "#recomendaciones" },
    { label: "Glosario", href: "#glosario" },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span
              className={`font-playfair text-xl font-bold transition-colors duration-300 ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
            >
              Hígado <span className="text-amber-500">Vital</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 hover:bg-amber-500/10 ${
                  scrolled
                    ? "text-gray-600 hover:text-amber-600"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-gray-700" : "text-white"
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <HeroSection />

      {/* Author Note */}
      <section id="nota-autora" className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-amber-600 font-medium tracking-[0.2em] uppercase text-sm">
              Bienvenidos
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mt-3">
              Nota de la Autora
            </h2>
            <div className="w-16 h-1 bg-amber-400 mx-auto mt-4 rounded-full" />
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 md:p-12 border border-amber-100">
            <div className="space-y-5 text-gray-700 leading-relaxed">
              <p>
                Mi misión es inspirarte, enseñarte, guiarte y acompañarte en tu día a día para
                prevenir enfermedades y transformar tus hábitos, enfocados en lograr la mejor
                versión de ti mismo, disfrutando la vida en plenitud.
              </p>
              <p>
                El concepto de <strong className="text-amber-700">Alimentación Vital</strong> se basa en presentarte una propuesta
                concreta de recetas y recomendaciones que te permitan disfrutar de comer de
                forma saludable, nutritiva y restaurativa, para que puedas recuperarte
                satisfactoriamente o mantener tu salud.
              </p>
              <p>
                Si de algo estamos seguros, es que después de recibir un diagnóstico de hígado
                graso, necesitas hacer algunos cambios en tu estilo de vida, sobre todo en tu
                alimentación. Pero tu cuerpo no te pide que hagas dieta; te pide que hagas
                cambios de hábitos y comiences una alimentación que puedas mantener en el
                tiempo, que transforme tu salud y tu calidad de vida.
              </p>
              <p>
                La evidencia científica ha destacado que la alimentación que mejor funciona
                cuando se trata de recuperarse de hígado graso, es una que sea versátil,
                variada, con buen sabor, baja en carbohidratos (como la dieta mediterránea) y
                que se convierta en tu alimentación básica de por vida.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-amber-200">
              <blockquote className="text-center">
                <p className="font-playfair text-xl md:text-2xl text-amber-800 italic">
                  "Ser Feliz y Ser Saludable es una decisión de vida que sólo puedes tomar tú. ¡Comienza Hoy!"
                </p>
                <cite className="block mt-3 text-amber-600 font-medium not-italic">
                  — Lic. Valeria Rosas
                </cite>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <div className="max-w-7xl mx-auto">
        <TableOfContents />
      </div>

      {/* Chapters */}
      <div className="max-w-7xl mx-auto">
        {chapters.map((chapter) => (
          <ChapterSection key={chapter.id} chapter={chapter} />
        ))}
      </div>

      {/* Glossary & Footer */}
      <GlossarySection />

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-amber-500 hover:bg-amber-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:-translate-y-0.5"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}