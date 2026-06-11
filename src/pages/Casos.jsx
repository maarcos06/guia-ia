import ModuleSection from "../components/Sections/ModuleSection";
import { CasosVisual } from "../components/Visuals/CasosVisual";

export default function Casos() {
  return (
    <div className="pt-16 min-h-screen flex items-center">
      <ModuleSection
        id="casos"
        number={6}
        reverse
        title="Casos Prácticos"
        description={
          <>
            <p>
              Todo el ecosistema se cristaliza en flujos de trabajo que antes requerían semanas y ahora se resuelven en minutos.
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-4 text-neutral-400">
              <li><strong>De PDF a Campus Virtual:</strong> Analizar un temario y generar una web interactiva con tests.</li>
              <li><strong>Gestor de Anuncios:</strong> Agentes analizando campañas, adaptando copy y publicando con MCP.</li>
              <li><strong>Auto RRSS:</strong> Make + ChatGPT para resumir noticias y publicar en LinkedIn.</li>
              <li><strong>Organización:</strong> IA reestructurando cientos de clips en un proyecto ordenado.</li>
            </ul>
          </>
        }
      >
        <CasosVisual />
      </ModuleSection>
    </div>
  );
}