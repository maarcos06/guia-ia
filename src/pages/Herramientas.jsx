import ModuleSection from "../components/Sections/ModuleSection";
import { HerramientasVisual } from "../components/Visuals/HerramientasVisual";
import HerramientasSection from "../components/Sections/HerramientasSection";

export default function Herramientas() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <div className="pt-16 min-h-screen flex items-center">
        <ModuleSection
          id="herramientas"
          number={3}
          title="Herramientas de Trabajo Diario"
          description={
            <>
              <p>
                El arsenal del desarrollador y estudiante moderno se divide según el objetivo y el entorno.
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-4 text-neutral-400">
                <li><strong className="text-neutral-300">Gestión del Conocimiento:</strong> NotebookLM para estudiar PDFs y crear "Deep Dives" tipo podcast.</li>
                <li><strong className="text-neutral-300">Ejecución AI-First:</strong> Editores como Cursor o Windsurf que comprenden todo el contexto del proyecto y editan múltiples archivos.</li>
                <li><strong className="text-neutral-300">Local vs Nube:</strong> Modelos potentes en la nube (Claude Opus) vs IA local (Ollama) para privacidad y baja latencia.</li>
              </ul>
            </>
          }
        >
          <HerramientasVisual />
        </ModuleSection>
      </div>

      {/* Contenido Extendido Interactivo */}
      <HerramientasSection />
    </div>
  );
}