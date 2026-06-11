import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ModuleSection from "../components/Sections/ModuleSection";
import { MetodologiaVisual } from "../components/Visuals/MetodologiaVisual";

export default function Metodologia() {
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-12 min-h-screen bg-black flex flex-col">
      {/* Botón de volver atrás */}
      <div className="max-w-7xl mx-auto px-6 w-full mb-4 z-10">
        <button 
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:bg-white/10 hover:text-white transition-all text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver atrás
        </button>
      </div>

      {/* Contenido de Metodología */}
      <div className="flex-1 flex items-center -mt-8">
        <ModuleSection
          id="metodologia"
          number={5}
          title="Metodología de Desarrollo Moderno"
          description={
            <>
              <p>
                El enfoque para crear software seguro a gran velocidad sin perder el control.
              </p>
              <p className="mt-4">
                <strong>Spec-Driven Development (SDD):</strong> El humano escribe requerimientos, la IA construye. Usando <em>Git Worktrees</em>, múltiples agentes pueden trabajar en paralelo sin sobrescribir código.
              </p>
              <p className="mt-4">
                Evita el "Vibe Coding" ciego. El humano debe mantenerse en el bucle y priorizar un testing automatizado riguroso (CI/CD).
              </p>
            </>
          }
        >
          <MetodologiaVisual />
        </ModuleSection>
      </div>
    </div>
  );
}