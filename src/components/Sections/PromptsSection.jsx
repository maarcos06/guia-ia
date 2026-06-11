import { motion } from "framer-motion";
import { 
  Sparkles, 
  User, 
  FileText, 
  Target, 
  AlertTriangle, 
  LayoutList, 
  FileCode, 
  Search, 
  Map, 
  TerminalSquare, 
  CheckCircle2, 
  Network, 
  BookOpen, 
  HardDrive, 
  Users, 
  GitBranch, 
  ShieldCheck,
  ArrowRight
} from "lucide-react";
import ExpandableInfo from "../../ExpandableInfo";

// Curva de animación premium (Apple ease-out)
const easeOut = [0.16, 1, 0.3, 1];

export default function PromptsSection() {
  return (
    <section className="relative w-full min-h-screen bg-black text-white font-sans overflow-hidden pt-24 pb-32 selection:bg-purple-500/30">
      
      {/* 1. HERO SECTION */}
      <div className="relative max-w-5xl mx-auto px-6 pt-16 pb-24 text-center flex flex-col items-center z-10">
        {/* Glow de fondo central */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/10 mb-8 text-xs font-bold text-purple-400 tracking-wide uppercase shadow-[0_0_15px_rgba(168,85,247,0.2)]"
        >
          <Sparkles className="w-3 h-3" /> Nivel Avanzado
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: easeOut }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 mb-6"
        >
          El Salto Agéntico: <br className="hidden md:block" />
          <span className="text-white">De Chatbots a Empleados</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easeOut }}
          className="text-lg md:text-xl text-neutral-400 max-w-2xl leading-relaxed mb-12"
        >
          Domina la ingeniería de prompts y aprende a orquestar sistemas multiagente. Pasa de hacer preguntas aisladas a liderar un ejército de asistentes que planifican, codifican y operan herramientas externas por ti.
        </motion.p>

        {/* Concepto Central Callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
          className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 md:p-8 max-w-3xl backdrop-blur-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-purple-500" />
          <p className="text-neutral-300 md:text-lg leading-relaxed font-medium">
            <span className="text-purple-400 font-bold">"Basura entra, basura sale" (GIGO).</span><br />
            El rendimiento de una IA depende 100% de la calidad de tus instrucciones y de la arquitectura de tu sistema.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 space-y-32 relative z-20">
        
        {/* 2. INGENIERÍA DE PROMPTS EFICAZ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ingeniería de Prompts Eficaz</h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Para obtener resultados de nivel Senior, no basta con pedir "haz un código para un login". Evita alucinaciones estructurando tus peticiones con precisión.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Anatomía del Prompt */}
            <div className="bg-[#0d0d0d] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                <h3 className="font-mono text-sm text-neutral-300">anatomia_prompt.md</h3>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                </div>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex gap-4 items-start">
                  <User className="w-5 h-5 text-purple-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">1. Rol</h4>
                    <p className="text-sm text-neutral-400">Quién es la IA y su nivel de experiencia (ej. "Actúa como un Arquitecto de Software").</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <FileText className="w-5 h-5 text-blue-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">2. Contexto</h4>
                    <p className="text-sm text-neutral-400">Información del proyecto, tecnologías y el objetivo final.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Target className="w-5 h-5 text-emerald-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">3. Tarea</h4>
                    <p className="text-sm text-neutral-400">La instrucción exacta y detallada de lo que debe hacer.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <AlertTriangle className="w-5 h-5 text-amber-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">4. Restricciones</h4>
                    <p className="text-sm text-neutral-400">Qué reglas debe seguir y qué <em>no</em> debe hacer bajo ninguna circunstancia.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <LayoutList className="w-5 h-5 text-rose-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">5. Formato de Salida</h4>
                    <p className="text-sm text-neutral-400">Cómo debe entregar la respuesta (ej. tablas, JSON, bloques de código).</p>
                  </div>
                </div>
              </div>
            </div>

            {/* System Prompts y agents.md */}
            <div className="bg-neutral-900/50 border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-colors">
              <div className="w-12 h-12 bg-white/5 text-white rounded-xl flex items-center justify-center mb-6">
                <FileCode className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">System Prompts y <span className="font-mono text-purple-400 text-lg">agents.md</span></h3>
              <p className="text-neutral-400 leading-relaxed mb-6">
                Son archivos base que le dan el <strong>"alma"</strong> al proyecto. Definen las reglas generales, el stack tecnológico y las convenciones de código para no tener que repetirlas en cada interacción.
              </p>
              <div className="bg-[#0d0d0d] border border-white/5 p-4 rounded-xl font-mono text-xs text-neutral-300">
                <span className="text-neutral-500"># Estructura típica de agents.md</span><br/><br/>
                <span className="text-blue-400">- Usa React 18 y Tailwind CSS.</span><br/>
                <span className="text-blue-400">- No uses clases CSS personalizadas, solo utilidades.</span><br/>
                <span className="text-blue-400">- Manejo de estado con Zustand.</span><br/>
                <span className="text-amber-400">- NUNCA dejes `console.log` en el código final.</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. EL BUCLE DEL AGENTE (THE LOOP) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="bg-neutral-900/30 border border-white/5 rounded-[3rem] p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-50 pointer-events-none" />
          
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">De Chatbot a Agente: El Bucle Autónomo</h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              La diferencia fundamental: un chat funciona en un solo turno. Un agente opera en un <strong>bucle autónomo</strong> continuo hasta completar su objetivo.
            </p>
          </div>

          {/* Timeline Circular / Pasos conectados */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            {[
              { icon: <Search />, title: "1. Entiende", desc: "Analiza la petición y el estado actual de los archivos.", color: "text-blue-400" },
              { icon: <Map />, title: "2. Planifica", desc: "Traza una estrategia (Plan Mode) antes de escribir. Tú validas.", color: "text-amber-400" },
              { icon: <TerminalSquare />, title: "3. Actúa", desc: "Ejecuta comandos, crea archivos o escribe código.", color: "text-purple-400" },
              { icon: <CheckCircle2 />, title: "4. Autoevalúa", desc: "Verifica errores en consola y se autocorrige repitiendo el bucle.", color: "text-emerald-400" }
            ].map((step, idx) => (
              <div key={idx} className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 relative group hover:border-white/20 transition-colors">
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${step.color}`}>
                  {step.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                <p className="text-sm text-neutral-400">{step.desc}</p>
                
                {/* Flecha conectora (visible en desktop) */}
                {idx < 3 && (
                  <div className="hidden md:block absolute -right-5 top-12 text-neutral-600 z-20">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Banner Diagrama Bucle */}
          <div className="mt-12 rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative z-10 max-w-4xl mx-auto bg-black">
            <img src="/446489ad-2781-4cfd-ab46-26ecff5d63c5_1027x444.png" alt="Diagrama Bucle Agente" className="w-full h-auto object-cover opacity-80 hover:opacity-100 transition-opacity" />
          </div>
        </motion.div>

        {/* 4. SUPERPODERES AGÉNTICOS (BENTO BOX) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-2">Los Superpoderes Agénticos</h2>
            <p className="text-neutral-400 text-lg">Un agente aislado es útil, pero con estas piezas se vuelve imbatible.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* MCP - Tarjeta Destacada */}
            <div className="md:col-span-2 bg-[#0d0d0d]/90 border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.05)] rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Network className="w-40 h-40 text-purple-500" />
              </div>
              <Network className="w-10 h-10 text-purple-400 mb-6 relative z-10" />
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">MCP (Model Context Protocol)</h3>
              <p className="text-purple-300 font-mono text-xs uppercase tracking-wider mb-4 relative z-10">El Traductor Universal</p>
              <p className="text-neutral-400 leading-relaxed relative z-10 max-w-xl">
                Es un estándar que permite al agente salir de su entorno y conectarse a herramientas externas de forma segura. Gracias al MCP, tu IA puede <strong>leer tu base de datos, publicar en GitHub, consultar Notion o enviar mensajes por Slack</strong> automáticamente.
              </p>
            </div>

            {/* Skills / SOPs */}
            <div className="md:col-span-1 bg-neutral-900/50 border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-colors">
              <BookOpen className="w-8 h-8 text-sky-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">Skills (SOPs)</h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-4">
                Procedimientos Operativos Estándar. Archivos que enseñan a la IA cómo hacer una tarea específica (ej. "cómo crear un componente en React").
              </p>
              <p className="text-xs text-sky-400 font-mono bg-sky-400/10 inline-block px-2 py-1 rounded">Evita saturar la memoria</p>
            </div>

            {/* Memoria Persistente */}
            <div className="md:col-span-3 bg-neutral-900/50 border border-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center gap-6 hover:border-white/10 transition-colors">
              <div className="w-14 h-14 bg-white/5 text-emerald-400 rounded-2xl flex items-center justify-center shrink-0">
                <HardDrive className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Memoria Persistente (Engram / memory.md)</h3>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-4xl">
                  Las IA sufren de "amnesia" cuando su ventana de contexto se llena. Para evitar perder conocimiento clave (preferencias, aprendizajes de errores), los agentes guardan esta información en archivos de memoria persistente a los que siempre acceden.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 5. ORQUESTACIÓN MULTIAGENTE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl font-bold text-white">Orquestación Multiagente & Control</h2>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0d0d0d] border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-colors">
              <Users className="w-8 h-8 text-blue-400 mb-6" />
              <h3 className="text-lg font-bold text-white mb-3">Divide y Vencerás</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Un "Agente Orquestador" divide una tarea inmensa y despliega "Subagentes" en paralelo (ej. un investigador, un diseñador, un implementador y un revisor de seguridad).
              </p>
            </div>

            <div className="bg-[#0d0d0d] border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-colors">
              <GitBranch className="w-8 h-8 text-orange-400 mb-6" />
              <h3 className="text-lg font-bold text-white mb-3">Git Worktrees</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Para evitar el caos de múltiples IAs modificando el mismo archivo a la vez, los agentes trabajan en ramas de código aisladas sin sobrescribir el trabajo de los demás.
              </p>
            </div>

            <div className="bg-purple-900/10 border border-purple-500/20 rounded-3xl p-8">
              <ShieldCheck className="w-8 h-8 text-purple-400 mb-6" />
              <h3 className="text-lg font-bold text-white mb-3">Human in the Loop</h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                La IA ejecuta pero sin un buen artista detrás no crea más que lo obvio. Mantenerte en el bucle para guiar, validar estrategias y auditar es vital para evitar el <em>vibe coding</em> (programar a ciegas).
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}