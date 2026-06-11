import Navbar from "./components/Layout/Navbar";
import HeroSection from "./components/Sections/HeroSection";
import ModuleSection from "./components/Sections/ModuleSection";
import { FundamentosVisual } from "./components/Visuals/FundamentosVisual";
import { PromptsVisual } from "./components/Visuals/PromptsVisual";
import { HerramientasVisual } from "./components/Visuals/HerramientasVisual";
import { AgentesVisual } from "./components/Visuals/AgentesVisual";
import { MetodologiaVisual } from "./components/Visuals/MetodologiaVisual";
import { CasosVisual } from "./components/Visuals/CasosVisual";
import IaLocalSection from "./components/Sections/IaLocalSection";

function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-sky-500/30">
      <Navbar />
      <main>
        <HeroSection />
        
        <ModuleSection
          id="fundamentos"
          number={1}
          title="Fundamentos: Arquitectura y Mentalidad"
          description={
            <>
              <p>
                El conocimiento de lenguajes de programación específicos ya no es el centro del desarrollo. El verdadero valor reside en comprender los fundamentos técnicos y adoptar una nueva mentalidad.
              </p>
              <p>
                <strong>Mentalidad de Orquestador:</strong> El humano define la estrategia, audita y valida, mientras la IA ejecuta el trabajo pesado.
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-4 text-neutral-400">
                <li><strong className="text-neutral-300">Tokens & Contexto:</strong> La moneda de cambio y la memoria a corto plazo.</li>
                <li><strong className="text-neutral-300">Alucinaciones & RAG:</strong> Limitar a la IA a responder basándose solo en documentos proporcionados.</li>
              </ul>
            </>
          }
        >
          <FundamentosVisual />
        </ModuleSection>

        <ModuleSection
          id="prompts"
          number={2}
          reverse
          title="Ingeniería de Prompts Eficaz"
          description={
            <>
              <p>
                Saber hablarle a la IA es crucial porque <em>"basura entra, basura sale" (GIGO)</em>. Un prompt profesional requiere una estructura clara y no una simple instrucción al aire.
              </p>
              <p>
                <strong>Estructura del Prompt Perfecto:</strong> Debe incluir un Rol, Contexto, la Tarea Exacta, Restricciones (qué no hacer) y el Formato de Salida.
              </p>
              <p className="mt-4">
                Para no repetir reglas continuamente, usamos <strong>System Prompts</strong> (ej. <code>agents.md</code>), que le dan el "alma" al proyecto estandarizando el comportamiento.
              </p>
            </>
          }
        >
          <PromptsVisual />
        </ModuleSection>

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

        <ModuleSection
          id="ganar-dinero"
          number={7}
          title="Monetización y Modelos de Negocio"
          description={
            <>
              <p>
                Sistemas reales y técnicos para monetizar herramientas agénticas, automatizaciones y software, siempre apalancando tu experiencia previa.
              </p>
              <p className="mt-4">
                <strong>La Regla de Oro (GIGO):</strong> La IA es un multiplicador de habilidades existentes. Si no sabes validar un negocio sin IA, no sabrás hacerlo con IA.
              </p>
              <div className="mt-6">
                <a href="/ganar-dinero" className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 font-medium transition-colors">
                  Explorar Modelos de Negocio
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </div>
            </>
          }
        >
          {/* Using a placeholder visual since a specific visual component for this might not exist yet, or we can use a generic one if we create it. For now, we'll render a simple block or reuse an existing visual style if needed, but a dedicated one is better. Let's create a simple inline visual. */}
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-neutral-900 to-black rounded-2xl border border-white/5 shadow-2xl">
              <div className="w-20 h-20 mb-6 rounded-full bg-sky-500/10 flex items-center justify-center border border-sky-500/20 shadow-[0_0_30px_rgba(14,165,233,0.2)]">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Multiplica tu Valor</h3>
              <p className="text-sm text-neutral-400">Descubre cómo aplicar IA en B2B, Automatización, Software y E-commerce.</p>
          </div>
        </ModuleSection>

        <IaLocalSection />

        {/* Footer simple */}
        <footer className="py-12 border-t border-white/5 mt-32 text-center text-neutral-500 text-sm">
          <p>© 2026 Guía IA Interactiva. Diseñado con IA.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
