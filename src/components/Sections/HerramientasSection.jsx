import { motion } from "framer-motion";
import { 
  Terminal, 
  Layers, 
  Workflow, 
  BrainCircuit, 
  Code2, 
  Settings, 
  FolderTree, 
  FileCode2, 
  Rocket, 
  Headphones, 
  Library, 
  FileQuestion,
  ListTree,
  Sparkles,
  ExternalLink,
  GitBranch,
  Cpu,
  Zap,
  CheckCircle2
} from "lucide-react";
import ExpandableInfo from "../../ExpandableInfo";

// Curva de animación premium (Apple ease-out)
const easeOut = [0.16, 1, 0.3, 1];

export default function HerramientasSection() {
  return (
    <section className="relative w-full min-h-screen bg-black text-white font-sans overflow-hidden pt-24 pb-32 selection:bg-white/20">
      
      {/* 1. HERO SECTION */}
      <div className="relative max-w-5xl mx-auto px-6 pt-16 pb-24 text-center flex flex-col items-center z-10">
        {/* Glow de fondo central */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8 text-xs font-medium text-neutral-300 tracking-wide uppercase"
        >
          <Zap className="w-3 h-3 text-yellow-400" /> Arsenal 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: easeOut }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 mb-6"
        >
          Tu Arsenal <br className="hidden md:block" />
          <span className="text-white">de IA</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easeOut }}
          className="text-lg md:text-xl text-neutral-400 max-w-2xl leading-relaxed mb-12"
        >
          Conoce las herramientas clave que transforman a un trabajador tradicional en un director de sistemas automatizados. Desde la investigación hasta la programación agéntica.
        </motion.p>

        {/* Concepto Central Callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
          className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 md:p-8 max-w-3xl backdrop-blur-sm relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <p className="text-neutral-300 md:text-lg leading-relaxed relative z-10">
            El desarrollo moderno ya no se basa en "picar código" o redactar manualmente, sino en orquestar un equipo de herramientas impulsadas por IA utilizando la metodología de <strong className="text-white font-semibold">Spec-Driven Development (SDD)</strong>.
          </p>
        </motion.div>
      </div>

      {/* 1.5 ESQUEMA DE SPEC-DRIVEN DEVELOPMENT (NUEVO) */}
      <div className="max-w-7xl mx-auto px-6 mb-32 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 md:p-12 overflow-hidden relative"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">El Paradigma SDD</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              Spec-Driven Development cambia tu rol de <strong>Ejecutor</strong> a <strong>Orquestador</strong>. El código es un subproducto; el valor real está en la especificación.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 relative">
            {/* Línea conectora */}
            <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-white/10 via-white/30 to-white/10 -translate-y-1/2 z-0" />
            
            <div className="bg-neutral-900/80 border border-white/5 p-4 md:p-6 rounded-2xl relative z-10 flex flex-col items-center text-center hover:border-white/20 transition-colors">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 md:mb-6 border border-blue-500/30">
                <BrainCircuit className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />
              </div>
              <h3 className="text-base md:text-xl font-bold text-white mb-2">1. Humano (Piensa)</h3>
              <p className="text-xs md:text-sm text-neutral-400">
                Define la arquitectura, las reglas de negocio y las restricciones (Spec). No escribe código, escribe instrucciones precisas.
              </p>
            </div>

            <div className="bg-neutral-900/80 border border-white/5 p-4 md:p-6 rounded-2xl relative z-10 flex flex-col items-center text-center hover:border-white/20 transition-colors">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-purple-500/20 flex items-center justify-center mb-4 md:mb-6 border border-purple-500/30">
                <Cpu className="w-6 h-6 md:w-8 md:h-8 text-purple-400" />
              </div>
              <h3 className="text-base md:text-xl font-bold text-white mb-2">2. IA (Ejecuta)</h3>
              <p className="text-xs md:text-sm text-neutral-400">
                Agentes como Claude Code o Cursor leen la especificación y generan la implementación, pruebas y estructura de archivos.
              </p>
            </div>

            <div className="bg-neutral-900/80 border border-white/5 p-4 md:p-6 rounded-2xl relative z-10 flex flex-col items-center text-center hover:border-white/20 transition-colors col-span-2 md:col-span-1">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 md:mb-6 border border-emerald-500/30">
                <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-emerald-400" />
              </div>
              <h3 className="text-base md:text-xl font-bold text-white mb-2">3. Humano (Valida)</h3>
              <p className="text-xs md:text-sm text-neutral-400">
                El orquestador revisa los resultados, corre pruebas automáticas e itera sobre la especificación original si es necesario.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. BENTO GRID - ECOSISTEMAS */}
      <div className="max-w-7xl mx-auto px-6 space-y-32 relative z-20">

        {/* BLOQUE A: CLAUDE (Naranja/Terracota) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-[#D97757]/10 flex items-center justify-center border border-[#D97757]/20 p-2 shadow-[0_0_30px_rgba(217,119,87,0.15)]">
              <img src="/claudecode-color.png" alt="Claude Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white">Ecosistema Claude</h2>
              <p className="text-[#D97757] font-medium text-base tracking-wide uppercase mt-1">La Vanguardia Agéntica</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Niveles */}
            <div className="md:col-span-2 bg-neutral-900/40 border border-white/5 rounded-3xl p-6 md:p-8 hover:border-[#D97757]/30 transition-all duration-500 hover:bg-neutral-900/60 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#D97757]/5 rounded-full blur-3xl pointer-events-none" />
              
              <p className="text-neutral-400 mb-8 text-lg">Se divide en tres niveles de interacción evolucionados:</p>
              <div className="space-y-6">
                <div className="flex gap-6 group">
                  <div className="min-w-28 text-white font-semibold flex items-center gap-2"><Terminal className="w-4 h-4 text-neutral-500" /> Chat</div>
                  <div className="text-neutral-400 text-sm leading-relaxed group-hover:text-neutral-300 transition-colors">El chatbot tradicional para consultas rápidas, brainstorming o resolución de dudas aisladas.</div>
                </div>
                <div className="flex gap-6 border-t border-white/5 pt-6 group">
                  <div className="min-w-28 text-white font-semibold flex items-center gap-2"><FolderTree className="w-4 h-4 text-[#D97757]/70" /> Cowork</div>
                  <div className="text-neutral-400 text-sm leading-relaxed group-hover:text-neutral-300 transition-colors">Punto intermedio. Acceso a carpetas locales y edición de múltiples archivos simultáneos sin salir del navegador.</div>
                </div>
                <div className="flex gap-6 border-t border-white/5 pt-6 group">
                  <div className="min-w-28 text-[#D97757] font-bold flex items-center gap-2"><Code2 className="w-4 h-4 text-[#D97757]" /> Code</div>
                  <div className="text-neutral-300 text-sm leading-relaxed">
                    Núcleo para desarrolladores. Opera en terminal con bucle autónomo: <strong className="text-white">Entiende → Planifica → Actúa → Evalúa</strong>. Puede ejecutar comandos bash por sí mismo.
                  </div>
                </div>
              </div>
              
              {/* Imagen Showcase Claude Code */}
              <div className="mt-10 rounded-xl overflow-hidden border border-white/10 opacity-90 hover:opacity-100 transition-opacity shadow-2xl relative group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <img src="/446489ad-2781-4cfd-ab46-26ecff5d63c5_1027x444.png" alt="Terminal de Claude Code" className="w-full h-auto object-cover" />
              </div>

              <div className="mt-8">
                <ExpandableInfo title="Saber más: Documentación y Recursos Oficiales" color="orange">
                  <a href="https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#D97757] transition-colors mb-3">
                    <ExternalLink className="w-4 h-4" /> Anthropic Prompt Engineering Interactive Tutorial
                  </a>
                  <a href="https://modelcontextprotocol.io/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#D97757] transition-colors">
                    <ExternalLink className="w-4 h-4" /> Web Oficial del Model Context Protocol (MCP)
                  </a>
                </ExpandableInfo>
              </div>
            </div>

            {/* Superpoderes */}
            <div className="md:col-span-1 flex flex-col gap-6">
              <div className="bg-[#D97757]/5 border border-[#D97757]/20 rounded-3xl p-8 relative overflow-hidden flex-1 group hover:bg-[#D97757]/10 transition-colors duration-500">
                <div className="absolute -bottom-10 -right-10 p-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <Workflow className="w-48 h-48 text-[#D97757]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Superpoderes Code</h3>
                <div className="space-y-6 relative z-10">
                  <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-[#D97757]/30 rounded-2xl p-5 hover:border-[#D97757]/60 transition-colors">
                    <div className="flex items-center gap-3 text-[#D97757] font-bold mb-3 text-lg">
                      <Layers className="w-5 h-5" /> MCP
                    </div>
                    <p className="text-sm text-neutral-300 leading-relaxed">El traductor universal. Permite a Claude conectarse con herramientas externas (Notion, Slack, Github, Postgres) y ejecutar acciones directamente en ellas de forma autónoma.</p>
                  </div>
                  <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-[#D97757]/30 rounded-2xl p-5 hover:border-[#D97757]/60 transition-colors">
                    <div className="flex items-center gap-3 text-[#D97757] font-bold mb-3 text-lg">
                      <Settings className="w-5 h-5" /> Skills
                    </div>
                    <p className="text-sm text-neutral-300 leading-relaxed">Documentos de procedimientos estandarizados (SOPs). Le enseñan a la IA cómo hacer una tarea específica y repetitiva sin que pierda contexto.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* BLOQUE B: GPT / OPENAI (Verde) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 p-2 shadow-[0_0_30px_rgba(16,185,129,0.15)] overflow-hidden">
              <img src="/ChatGPT_logo.svg.png" alt="ChatGPT Logo" className="w-full h-full object-contain drop-shadow-md" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white">Ecosistema GPT / OpenAI</h2>
              <p className="text-emerald-400 font-medium text-base tracking-wide uppercase mt-1">El Gigante Versátil</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-neutral-900/40 border border-white/5 rounded-3xl p-8 hover:border-emerald-500/30 transition-all duration-500">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/30">
                <BrainCircuit className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Razonamiento vs Generación</h3>
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-black/50 border border-white/5">
                  <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" /> Modelos de Razonamiento (Senior)
                  </h4>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Ej: o1, o3-mini. Generan una "cadena de pensamiento" interna antes de responder. Ideales para problemas matemáticos, lógica compleja o arquitectura de software profunda. <strong>Tardan más, pero fallan menos en lógica.</strong>
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-black/50 border border-white/5">
                  <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                    <Code2 className="w-4 h-4" /> Modelos GPT (Junior Rápido)
                  </h4>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Ej: GPT-4o. Modelos generativos ultra rápidos. Excelentes para manipulación de texto, extracción de datos, y seguir instrucciones precisas de formato (JSON, XML).
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-neutral-900/40 border border-white/5 rounded-3xl p-8 hover:border-emerald-500/30 transition-all duration-500 flex flex-col">
              <h3 className="text-2xl font-bold text-white mb-8">Herramientas Base</h3>
              <ul className="space-y-6 flex-1">
                <li className="flex items-start gap-4 text-neutral-300 p-4 rounded-xl hover:bg-white/5 transition-colors">
                  <Code2 className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block mb-1">Agents SDK & Deep Research</strong>
                    <span className="text-sm text-neutral-400 leading-relaxed">Frameworks para crear flujos autónomos. Permiten a la IA investigar en la web profundamente y usar "Computer Use" (interacción visual y control del cursor/teclado en pantalla).</span>
                  </div>
                </li>
                <li className="flex items-start gap-4 text-neutral-300 p-4 rounded-xl hover:bg-white/5 transition-colors">
                  <Sparkles className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block mb-1">System Prompts & Custom GPTs</strong>
                    <span className="text-sm text-neutral-400 leading-relaxed">Mecanismos para preconfigurar el comportamiento, "personalidad" y reglas estrictas, asegurando consistencia en la salida.</span>
                  </div>
                </li>
              </ul>

              <div className="mt-8">
                <ExpandableInfo title="Saber más: Papers y Guías de OpenAI" color="emerald">
                  <a href="https://platform.openai.com/docs/guides/prompt-engineering" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-400 transition-colors mb-3">
                    <ExternalLink className="w-4 h-4" /> Guía Oficial de Prompt Engineering (OpenAI)
                  </a>
                  <a href="https://openai.com/index/introducing-deep-research/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                    <ExternalLink className="w-4 h-4" /> Presentación y Casos de Uso de Deep Research
                  </a>
                </ExpandableInfo>
              </div>
            </div>

            {/* SECCIÓN CODEX */}
            <div className="md:col-span-2 bg-gradient-to-br from-emerald-900/20 to-black border border-emerald-500/20 rounded-3xl p-8 md:p-12 hover:border-emerald-500/40 transition-colors flex flex-col md:flex-row gap-12 items-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.1),transparent_50%)] pointer-events-none" />
              
              <div className="flex-1 relative z-10">
                <div className="inline-block px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold mb-6">
                  El Motor Original
                </div>
                <h3 className="text-3xl font-bold text-white mb-6">OpenAI Codex</h3>
                <p className="text-neutral-300 mb-6 leading-relaxed text-lg">
                  Entrenado con miles de millones de líneas de código público, Codex es el cerebro detrás de innovaciones como <strong className="text-white border-b border-emerald-500/50 pb-0.5">GitHub Copilot</strong>. Demostró al mundo por primera vez cómo la IA puede comprender el contexto de un problema a partir de un simple comentario en lenguaje natural.
                </p>
                <div className="flex items-center gap-3 text-emerald-400 font-medium bg-black/40 px-4 py-2 rounded-lg inline-flex border border-white/5">
                  <Code2 className="w-5 h-5" /> De idea a código funcional en segundos
                </div>
              </div>
              <div className="w-full md:w-[45%] rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative z-10">
                <div className="absolute inset-0 bg-emerald-500/10 mix-blend-overlay pointer-events-none" />
                <img src="/codex-app.png" alt="Interfaz de OpenAI Codex" className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* BLOQUE C: GEMINI (Azul Brillante) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-sky-500/20 overflow-hidden p-2 shadow-[0_0_30px_rgba(14,165,233,0.15)]">
              <img src="/Google_Gemini_icon_2025.svg.png" alt="Gemini Logo" className="w-full h-full object-contain drop-shadow-md" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white">Google Gemini</h2>
              <p className="text-sky-400 font-medium text-base tracking-wide uppercase mt-1">El Modo Bestia de Contexto Masivo</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 bg-gradient-to-b from-sky-900/20 to-black border border-sky-500/20 rounded-3xl p-8 flex flex-col justify-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-sky-500 mb-2 relative z-10 drop-shadow-xl">1M+</div>
              <div className="text-sky-400 font-bold mb-6 tracking-widest uppercase text-sm relative z-10">Tokens de Contexto</div>
              <p className="text-neutral-300 text-sm leading-relaxed relative z-10">
                Gemini 1.5 Pro no es un simple autocompletador. Puede digerir libros enteros, horas de video, repositorios de código completos y encontrar la "aguja en el pajar" con precisión casi perfecta.
              </p>
            </div>
            
            <div className="md:col-span-2 bg-neutral-900/40 border border-white/5 rounded-3xl p-8 md:p-10 hover:border-sky-500/30 transition-all duration-500">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <Zap className="w-6 h-6 text-sky-400" /> Casos de Uso Prácticos
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-3 p-6 rounded-2xl bg-black/60 border border-white/5 hover:border-sky-500/40 transition-colors group">
                  <FolderTree className="w-8 h-8 text-sky-400 group-hover:scale-110 transition-transform" />
                  <h4 className="text-white font-bold text-lg">Organización del Caos</h4>
                  <p className="text-sm text-neutral-400">Analiza cientos de clips de video, audios y capturas sueltas, comprende su contenido y genera un script para reestructurarlos en subcarpetas lógicas.</p>
                </div>
                <div className="flex flex-col gap-3 p-6 rounded-2xl bg-black/60 border border-white/5 hover:border-sky-500/40 transition-colors group">
                  <FileCode2 className="w-8 h-8 text-sky-400 group-hover:scale-110 transition-transform" />
                  <h4 className="text-white font-bold text-lg">De PDF a App Web</h4>
                  <p className="text-sm text-neutral-400">Lee un PDF universitario denso de 140 páginas y programa en segundos un Campus Virtual interactivo en HTML/JS con cuestionarios extraídos del texto.</p>
                </div>
                <div className="flex flex-col gap-3 p-6 rounded-2xl bg-black/60 border border-white/5 sm:col-span-2 hover:border-sky-500/40 transition-colors group">
                  <Rocket className="w-8 h-8 text-sky-400 group-hover:scale-110 transition-transform" />
                  <h4 className="text-white font-bold text-lg">Asistente de Lanzamientos (End-to-End)</h4>
                  <p className="text-sm text-neutral-400">A partir de un documento de idea de negocio (1 página), genera el análisis de mercado profundo, el copy de la landing page, el código de la landing, y los correos de la campaña, todo manteniendo una coherencia absoluta gracias a su inmenso contexto.</p>
                </div>
              </div>

              <div className="mt-10">
                <ExpandableInfo title="Saber más: Arquitectura de 1 Millón de Tokens" color="sky">
                  <a href="https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-400 transition-colors mb-3">
                    <ExternalLink className="w-4 h-4" /> Cómo funciona Gemini 1.5 Pro y su memoria masiva
                  </a>
                  <a href="https://cloud.google.com/use-cases/code-assist" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                    <ExternalLink className="w-4 h-4" /> Documentación Oficial de Gemini Code Assist
                  </a>
                </ExpandableInfo>
              </div>
            </div>
          </div>
        </motion.div>

        {/* BLOQUE D: NOTEBOOK LM (Amarillo/Ámbar) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-amber-400/20 p-2 overflow-hidden shadow-[0_0_30px_rgba(251,191,36,0.15)]">
              <img src="/google-notebooklm-logo-icon (1).svg" alt="NotebookLM Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white">NotebookLM</h2>
              <p className="text-amber-400 font-medium text-base tracking-wide uppercase mt-1">Tu Segundo Cerebro y Copiloto de Estudio</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-amber-400/10 border border-amber-400/20 rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:bg-amber-400/20 transition-colors duration-500">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Headphones className="w-64 h-64 text-amber-400" />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-center">
                <div className="inline-block px-3 py-1 rounded-full border border-amber-400/30 bg-black/50 text-amber-400 text-xs font-bold mb-6 self-start backdrop-blur-md">
                  Audio Overviews
                </div>
                <h3 className="text-3xl font-bold text-white mb-6">Deep Dive (Podcast)</h3>
                <p className="text-neutral-300 mb-8 text-lg leading-relaxed max-w-md">
                  Su función más revolucionaria. Transforma textos académicos, PDFs legales o apuntes densos en un <strong>"Talk-Show" de audio hiperrealista</strong> donde dos presentadores de IA debaten los conceptos clave. Simplifican la jerga con ejemplos cotidianos para facilitar el aprendizaje auditivo.
                </p>
                <button className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-black px-6 py-3 rounded-full font-bold text-sm transition-colors self-start shadow-lg shadow-amber-400/20">
                  <Headphones className="w-4 h-4" /> Simular Deep Dive
                </button>
              </div>
            </div>

            <div className="bg-neutral-900/40 border border-white/5 rounded-3xl p-8 md:p-12 hover:border-amber-400/20 transition-all duration-500 flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-amber-400/10 flex items-center justify-center border border-amber-400/20">
                  <BrainCircuit className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Cero Alucinaciones (RAG)</h3>
              </div>
              <p className="text-neutral-300 mb-8 text-lg leading-relaxed">
                NotebookLM aplica RAG (Retrieval-Augmented Generation) de forma nativa. Esto significa que basa sus respuestas <strong className="text-amber-400">únicamente</strong> en los documentos (PDFs, audios, enlaces) que tú le proporcionas, asegurando precisión absoluta.
              </p>
              
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-4 text-white p-4 rounded-xl bg-black/40 border border-white/5 hover:border-amber-400/30 transition-colors">
                  <FileQuestion className="w-6 h-6 text-amber-400" /> 
                  <span className="font-medium">Cuestionarios y Tarjetas Didácticas (Flashcards)</span>
                </div>
                <div className="flex items-center gap-4 text-white p-4 rounded-xl bg-black/40 border border-white/5 hover:border-amber-400/30 transition-colors">
                  <ListTree className="w-6 h-6 text-amber-400" /> 
                  <span className="font-medium">Mapas Mentales y Líneas de Tiempo</span>
                </div>
                <div className="flex items-center gap-4 text-white p-4 rounded-xl bg-black/40 border border-white/5 hover:border-amber-400/30 transition-colors">
                  <Library className="w-6 h-6 text-amber-400" /> 
                  <span className="font-medium">Preguntas Frecuentes (FAQs) e Infografías</span>
                </div>
              </div>

              <div className="mt-8">
                <ExpandableInfo title="Saber más: Arquitectura RAG y Tutoriales" color="amber">
                  <a href="https://notebooklm.google.com/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-amber-400 transition-colors mb-3">
                    <ExternalLink className="w-4 h-4" /> Probar NotebookLM Oficialmente
                  </a>
                  <a href="https://www.youtube.com/watch?v=T-D1KVIuvjA" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
                    <ExternalLink className="w-4 h-4" /> IBM: ¿Qué es RAG (Retrieval-Augmented Generation)? (Video)
                  </a>
                </ExpandableInfo>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}