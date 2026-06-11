import ModuleSection from "../components/Sections/ModuleSection";
import { AgentesVisual } from "../components/Visuals/AgentesVisual";

export default function Agentes() {
  return (
    <div className="pt-16 min-h-screen flex items-center">
      <ModuleSection
        id="agentes"
        number={4}
        reverse
        title="Agentes y Automatización"
        description={
          <>
            <p>
              Aquí pasamos de "chatear" a "delegar". A diferencia de un chatbot, un agente opera de forma autónoma.
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-4 text-neutral-400">
              <li><strong className="text-neutral-300">El Bucle (Loop):</strong> Entiende, Planifica, Actúa y se Autoevalúa.</li>
              <li><strong className="text-neutral-300">MCP (Model Context Protocol):</strong> El traductor que permite a la IA interactuar con GitHub, Notion o bases de datos reales.</li>
              <li><strong className="text-neutral-300">Skills / SOPs:</strong> Procedimientos estandarizados guardados en archivos para que la IA escale sin perder memoria.</li>
            </ul>
          </>
        }
      >
        <AgentesVisual />
      </ModuleSection>
    </div>
  );
}