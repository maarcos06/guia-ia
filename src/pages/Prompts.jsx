import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Terminal, 
  Database, 
  Layers, 
  XCircle, 
  CheckCircle2, 
  ArrowRight,
  Zap,
  BookOpen,
  Workflow,
  Coins,
  Gauge,
  Code2,
  FileBox,
  ChevronDown,
  BrainCircuit,
  GitBranch,
  Skull,
  ShieldAlert,
  Server,
  Network
} from "lucide-react";
import { cn } from "../utils/cn";

const easeOut = [0.16, 1, 0.3, 1];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: easeOut }
  }
};

export default function Prompts() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500/30 overflow-hidden">
      
      {/* PROGRESS BAR */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-indigo-500 to-emerald-400 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* HERO SECTION */}
      <motion.section 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen px-6 pt-32 pb-20 flex flex-col items-center justify-center text-center z-10"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-8 text-xs font-medium text-purple-300 tracking-wide uppercase shadow-[0_0_20px_rgba(168,85,247,0.2)]"
        >
          <Terminal className="w-4 h-4" />
          Más allá de la Caja de Texto
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: easeOut }}
          className="text-6xl md:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-neutral-500 mb-8"
        >
          El "Prompt Engineer" <br className="hidden md:block" /> ha muerto.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easeOut }}
          className="text-xl md:text-2xl text-neutral-400 max-w-3xl leading-relaxed mb-16 mx-auto"
        >
          Tratar de controlar a una IA escribiendo párrafos kilométricos en un chat es el equivalente a gritarle instrucciones a un empleado por la ventana. El verdadero juego de las élites se llama <strong>Ingeniería de Contexto</strong>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-10 flex flex-col items-center gap-2 text-neutral-500"
        >
          <span className="text-xs uppercase tracking-widest">Desciende al Sistema</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.section>

      {/* LA EVOLUCIÓN (TIMELINE) */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 py-32 border-t border-white/5">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">La Evolución de la Comunicación</h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            ¿En qué nivel te quedaste estancado? Si sigues en el Nivel 1 o 2, estás compitiendo con herramientas del pasado.
          </p>
        </motion.div>

        <div className="relative">
          {/* Linea central */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-500/50 to-transparent -translate-x-1/2" />

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-24"
          >
            {[
              {
                level: "Nivel 1",
                title: "Vibe Coding (Amateur)",
                desc: "Lanzar un deseo al aire y esperar que la IA adivine la arquitectura. Código frágil que no escala.",
                code: '"Hazme un clon de Netflix en React."',
                color: "text-red-400",
                bg: "bg-red-500/10",
                border: "border-red-500/20"
              },
              {
                level: "Nivel 2",
                title: "Zero-Shot con Reglas (Junior)",
                desc: "Se añaden detalles y restricciones, pero se sigue usando un chat que pierde la memoria a los 20 mensajes.",
                code: '"Crea un Navbar en React usando Tailwind. No uses clases, solo hooks. El logo va a la izquierda."',
                color: "text-orange-400",
                bg: "bg-orange-500/10",
                border: "border-orange-500/20"
              },
              {
                level: "Nivel 3",
                title: "Estructuras XML (Mid-Level)",
                desc: "Se entiende que la IA es una máquina de parseo. Se usan etiquetas para delimitar rol, contexto y formato.",
                code: "<role>Frontend Dev</role>\n<task>Refactor Navbar</task>",
                color: "text-yellow-400",
                bg: "bg-yellow-500/10",
                border: "border-yellow-500/20"
              },
              {
                level: "Nivel 4",
                title: "System Instructions Globales (Senior)",
                desc: "Se inyecta un .cursorrules o GEMINI.md estático en todo el proyecto. La IA nunca se desvía del stack aprobado por el equipo.",
                code: "// .cursorrules\nSiempre usa Server Components en Next 15.",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
                border: "border-emerald-500/20"
              },
              {
                level: "Nivel 5",
                title: "Orquestación de Contexto (Arquitecto IA)",
                desc: "El prompt dinámico desaparece casi por completo. La IA lee el entorno local, se conecta a APIs vía MCP y lee memoria persistente antes de actuar.",
                code: "> Agente iniciando...\n> Leyendo memoria.md\n> Conectando BBDD local (MCP)",
                color: "text-purple-400",
                bg: "bg-purple-500/10",
                border: "border-purple-500/20"
              }
            ].map((item, index) => (
              <div key={item.level} className={`relative flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-black border-2 border-purple-500 rounded-full -translate-x-1/2 z-10" />
                
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <motion.div 
                    variants={fadeUp}
                    className={`p-6 md:p-8 rounded-3xl ${item.bg} ${item.border} border backdrop-blur-sm`}
                  >
                    <span className={`text-sm font-bold uppercase tracking-wider ${item.color} mb-2 block`}>{item.level}</span>
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-neutral-400 mb-6 leading-relaxed">{item.desc}</p>
                    <div className="bg-black/50 p-4 rounded-xl font-mono text-sm text-neutral-300 whitespace-pre-wrap text-left border border-white/5">
                      {item.code}
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ANATOMÍA DEL SYSTEM PROMPT PERFECTO (DEEP DIVE) */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 py-32 bg-neutral-900/20 border-y border-white/5">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">La Anatomía del Archivo de Sistema</h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            Incluso en un entorno agéntico Nivel 5, necesitas un archivo fundacional que defina las leyes de la física para tu IA. Si vas a escribir un <code>global_context.md</code>, así se diseña una mente artificial.
          </p>
        </motion.div>

        <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Editor sidebar */}
          <div className="w-full lg:w-1/3 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#111] p-8 space-y-8 overflow-y-auto max-h-[800px]">
            <motion.div whileHover={{ x: 5 }} className="cursor-pointer group">
              <h4 className="text-lg font-bold text-purple-400 flex items-center gap-3 mb-2">
                <BrainCircuit className="w-5 h-5" /> 1. Rol y Meta (Persona)
              </h4>
              <p className="text-sm text-neutral-500 group-hover:text-neutral-300 transition-colors">Un agente sin rol es un asistente genérico y complaciente. Define su nivel de <em>seniority</em>, su actitud hacia el código y su objetivo final. ¿Es un revisor crítico o un creador rápido?</p>
            </motion.div>
            
            <motion.div whileHover={{ x: 5 }} className="cursor-pointer group">
              <h4 className="text-lg font-bold text-blue-400 flex items-center gap-3 mb-2">
                <Database className="w-5 h-5" /> 2. Contexto Ambiental
              </h4>
              <p className="text-sm text-neutral-500 group-hover:text-neutral-300 transition-colors">El stack tecnológico exacto, la versión de las librerías, el modelo mental de la arquitectura y el modelo de datos. Evita que la IA asuma tecnologías obsoletas.</p>
            </motion.div>
            
            <motion.div whileHover={{ x: 5 }} className="cursor-pointer group">
              <h4 className="text-lg font-bold text-red-400 flex items-center gap-3 mb-2">
                <ShieldAlert className="w-5 h-5" /> 3. Restricciones Críticas
              </h4>
              <p className="text-sm text-neutral-500 group-hover:text-neutral-300 transition-colors">Las IA tienden a alucinar soluciones complejas. Decirle qué <strong>NO</strong> hacer es la forma más rápida de mantener el código limpio. Prohíbe librerías o atajos específicos.</p>
            </motion.div>

            <motion.div whileHover={{ x: 5 }} className="cursor-pointer group">
              <h4 className="text-lg font-bold text-yellow-400 flex items-center gap-3 mb-2">
                <GitBranch className="w-5 h-5" /> 4. Procedimientos (SOPs)
              </h4>
              <p className="text-sm text-neutral-500 group-hover:text-neutral-300 transition-colors">Cómo quieres que la IA procese la información. ¿Debe buscar archivos antes de escribir? ¿Debe ejecutar tests después de guardar?</p>
            </motion.div>
            
            <motion.div whileHover={{ x: 5 }} className="cursor-pointer group">
              <h4 className="text-lg font-bold text-emerald-400 flex items-center gap-3 mb-2">
                <FileBox className="w-5 h-5" /> 5. Formato de Salida
              </h4>
              <p className="text-sm text-neutral-500 group-hover:text-neutral-300 transition-colors">Obliga a la IA a pensar paso a paso (Chain of Thought) usando etiquetas y a devolver el resultado en un formato automatizable sin disculpas ni charlas.</p>
            </motion.div>
          </div>
          
          {/* Editor code area */}
          <div className="w-full lg:w-2/3 bg-[#050505] p-8 lg:p-12 font-mono text-sm lg:text-base overflow-x-auto relative">
            <div className="absolute top-0 left-0 right-0 h-10 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
              <span className="ml-4 text-xs font-mono text-neutral-500">global_architecture.md</span>
            </div>
<pre className="text-neutral-300 mt-8 leading-relaxed">
<span className="text-purple-400">&lt;role&gt;</span>
Eres un Ingeniero Frontend Principal en una startup FinTech. 
Tu misión es escribir código extremadamente robusto y mantenible.
Priorizas la legibilidad y la seguridad sobre los atajos rápidos.
Asume que estás hablando con otro ingeniero Senior. Cero charlas.
<span className="text-purple-400">&lt;/role&gt;</span>

<span className="text-blue-400">&lt;context&gt;</span>
- Stack: Next.js 15 (App Router), TailwindCSS v4, Zustand.
- Arquitectura: Patrón de componentes de presentación aislados.
- Estado: La UI siempre asume transacciones optimistas.
- BBDD: PostgreSQL con Prisma ORM.
<span className="text-blue-400">&lt;/context&gt;</span>

<span className="text-red-400">&lt;constraints&gt;</span>
- NUNCA uses `any` en TypeScript. Fallar la compilación es preferible.
- NO crees componentes de clase bajo ningún concepto.
- NO uses `useEffect` para fetch de datos, usa Server Components.
- Si una librería no está en package.json, pide permiso explícito.
<span className="text-red-400">&lt;/constraints&gt;</span>

<span className="text-yellow-400">&lt;workflow&gt;</span>
1. Antes de modificar un archivo, usa grep_search para ver quién lo importa.
2. Lee siempre el archivo memory.md para ver errores previos conocidos.
3. Escribe los tests de Vitest antes de la implementación final.
<span className="text-yellow-400">&lt;/workflow&gt;</span>

<span className="text-emerald-400">&lt;output_format&gt;</span>
- Piensa el diseño paso a paso dentro de etiquetas &lt;thinking&gt;
- Devuelve el código completo sin preámbulos tipo "Aquí tienes..."
<span className="text-emerald-400">&lt;/output_format&gt;</span>
</pre>
          </div>
        </div>
      </section>

      {/* LA ECONOMÍA DEL CONTEXTO */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 py-32">
        <div className="bg-gradient-to-br from-amber-950/30 to-black border border-amber-500/20 rounded-[3rem] p-10 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col items-center text-center mb-16 relative z-10">
            <div className="w-20 h-20 bg-amber-500/20 rounded-3xl flex items-center justify-center mb-6 border border-amber-500/30">
              <Coins className="w-10 h-10 text-amber-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">La Economía del Contexto</h2>
            <p className="text-xl text-neutral-400 max-w-3xl leading-relaxed">
              Tener una ventana de contexto de 2 Millones de tokens no significa que debas llenarla de basura. Los mejores orquestadores entienden el coste, la atención del modelo y la latencia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-black/60 border border-amber-500/10 rounded-3xl p-10 hover:border-amber-500/30 transition-colors"
            >
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <Gauge className="w-6 h-6 text-amber-500" /> El problema "Lost in the Middle"
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                Imagina leer un libro de 1000 páginas en 5 segundos. Recordarás el primer y el último capítulo, pero olvidarás los detalles del medio. Las IA sufren de esto. 
                <br/><br/>
                Inyectar el código fuente entero de tu empresa en un prompt diluye la atención del modelo. <strong>Curar el contexto mediante RAG y búsquedas quirúrgicas es superior a acumularlo.</strong>
              </p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-black/60 border border-amber-500/10 rounded-3xl p-10 hover:border-amber-500/30 transition-colors"
            >
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <Zap className="w-6 h-6 text-amber-500" /> Prompt Caching Radical
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                Las APIs modernas de Anthropic (Claude) permiten guardar partes del prompt en caché. 
                <br/><br/>
                <strong>La Regla de Oro:</strong> Pon el contenido estático grande (Documentación, System Prompts, Reglas del Repo) al PRINCIPIO. El contenido dinámico (tu orden actual) al FINAL. Reducirás latencia y ahorrarás un 90% en costes de API recurrentes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LOS 4 PILARES DEL CONTEXTO (BENTO GRID EXPANDIDO) */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 py-32 border-t border-white/5">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">El Arsenal del Orquestador</h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
            ¿Cómo logras que la IA tenga la información correcta en el momento exacto sin escribir un solo prompt manual? Automatizando la inyección.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* MCP */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-gradient-to-br from-indigo-900/30 to-[#0a0a0a] border border-indigo-500/20 rounded-[2rem] p-10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full group-hover:bg-indigo-500/20 transition-all duration-700" />
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mb-8">
                  <Network className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Model Context Protocol (MCP)</h3>
                <p className="text-neutral-300 text-lg leading-relaxed max-w-2xl mb-8">
                  El protocolo impulsado por Anthropic que conecta los LLMs a la realidad. En lugar de explicarle a la IA la forma de tu base de datos, levantas un servidor MCP local.
                </p>
              </div>
              <div className="bg-black/60 border border-indigo-500/30 rounded-xl p-6 font-mono text-sm text-indigo-200">
                La IA usa una herramienta en vivo: <br/>
                <code>{`> call_mcp_postgres: "SELECT schema FROM tables;"`}</code><br/>
                La IA ya no "imagina", la IA <strong>ve</strong>.
              </div>
            </div>
          </motion.div>

          {/* System Instructions Modulares */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, delay: 0.1 }}
            className="md:col-span-4 bg-neutral-900/40 border border-white/10 rounded-[2rem] p-10 hover:border-white/20 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8">
                <Layers className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Árbol de Contextos</h3>
              <p className="text-neutral-400 leading-relaxed mb-6">
                No mezcles reglas de Frontend y Backend en un solo archivo masivo.
              </p>
            </div>
            <div className="bg-black p-5 rounded-xl border border-white/5 font-mono text-xs text-neutral-500 space-y-2">
              <p>├── GEMINI.md <span className="text-neutral-600">(Reglas globales)</span></p>
              <p>├── /frontend</p>
              <p>│   └── GEMINI.md <span className="text-emerald-600/70">(Reglas React)</span></p>
              <p>└── /backend</p>
              <p>    └── GEMINI.md <span className="text-blue-600/70">(Reglas Node)</span></p>
            </div>
          </motion.div>

          {/* Memoria Persistente */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, delay: 0.2 }}
            className="md:col-span-5 bg-neutral-900/40 border border-white/10 rounded-[2rem] p-10 hover:border-white/20 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8">
                <BrainCircuit className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Engramas (Memoria)</h3>
              <p className="text-neutral-400 leading-relaxed">
                Las IA sufren de amnesia severa. Las élites configuran agentes para que, tras resolver un bug complejo, escriban la solución en un archivo local <code>memory.md</code>. Al iniciar una nueva tarea al día siguiente, la IA lee sus aprendizajes pasados.
              </p>
            </div>
          </motion.div>

          {/* RAG & Documentación */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, delay: 0.3 }}
            className="md:col-span-7 bg-gradient-to-br from-emerald-900/30 to-[#0a0a0a] border border-emerald-500/20 rounded-[2rem] p-10 relative overflow-hidden group"
          >
             <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-500/10 blur-[80px] rounded-full group-hover:bg-emerald-500/20 transition-colors" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mb-8">
                <BookOpen className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">RAG Estático Oficial</h3>
              <p className="text-neutral-300 text-lg leading-relaxed max-w-xl mb-6">
                Nunca confíes en el conocimiento base de un modelo si usas tecnologías bleeding-edge. Inyectar la documentación oficial estática en el contexto fuerza a la IA a usar APIs modernas, eliminando por completo las alucinaciones.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SPEC-DRIVEN DEVELOPMENT (THE PROCESS) */}
      <section className="relative z-20 max-w-5xl mx-auto px-6 py-32 border-t border-white/5">
        <div className="text-center mb-24">
          <Workflow className="w-16 h-16 text-purple-400 mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Spec-Driven Development
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Pedir código directamente a la IA ("Vibe Coding") sin planificación es un suicidio técnico en proyectos complejos. Los desarrolladores Senior operan mediante Especificaciones Técnicas (Specs) iterativas.
          </p>
        </div>

        <div className="space-y-6">
          {[
            {
              step: "01",
              title: "Generación de la Especificación",
              desc: "Le explicas el problema de negocio a la IA y le pides que genere un documento Markdown (Spec) detallando la arquitectura, modelos de datos, endpoints necesarios y casos de prueba edge. NO SE ESCRIBE CÓDIGO AÚN.",
              icon: <FileBox className="w-6 h-6 text-white" />
            },
            {
              step: "02",
              title: "Validación Humana",
              desc: "El Arquitecto Humano revisa la Spec.md. Aquí es donde aportas valor: decides si la arquitectura elegida por la IA escala, si es demasiado compleja o si viola reglas del negocio. Apruebas el documento.",
              icon: <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            },
            {
              step: "03",
              title: "Ejecución Quirúrgica Limitada",
              desc: "Le pasas la Spec aprobada al Agente Codificador y le instruyes: 'Implementa ÚNICAMENTE el Paso 1 de la Especificación'. Al reducir drásticamente el alcance y darle un mapa perfecto, el código generado es impecable.",
              icon: <Code2 className="w-6 h-6 text-blue-400" />
            },
            {
              step: "04",
              title: "Evaluación Automatizada",
              desc: "El código se somete a los tests (Vitest/Jest) definidos en la Spec. Si falla, el Agente lee el error del terminal y se autocorrige. Solo cuando pasa en verde, avanzas al Paso 2.",
              icon: <Zap className="w-6 h-6 text-purple-400" />
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0f0f0f] border border-white/5 p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-start md:items-center hover:bg-[#151515] transition-colors"
            >
              <div className="flex-shrink-0 w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center font-mono text-2xl font-bold text-neutral-500">
                {item.step}
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                  {item.title} {item.icon}
                </h4>
                <p className="text-neutral-400 text-lg leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ANTI-PATTERNS (LO QUE NO DEBES HACER) */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 py-32 bg-red-950/10 border-y border-red-500/10">
        <div className="text-center mb-20">
          <Skull className="w-16 h-16 text-red-500 mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Anti-Patrones Destructivos
          </h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Comportamientos que delatan a un amateur intentando jugar en las grandes ligas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-500/5 border border-red-500/20 p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-red-400 mb-4">El Mega-Prompt de Dios</h3>
            <p className="text-neutral-400 leading-relaxed">
              Intentar escribir un prompt de 4000 palabras que incluya roles, contexto, 10 tareas distintas y formato de salida. La IA colapsará intentando priorizar, fallará en la mitad de las tareas y arruinará el código. <strong>Divide y vencerás.</strong>
            </p>
          </div>
          <div className="bg-red-500/5 border border-red-500/20 p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-red-400 mb-4">Micro-gestión de Sintaxis</h3>
            <p className="text-neutral-400 leading-relaxed">
              Decirle a la IA: <em>"Haz un array, recórrelo con map, luego pon un condicional if..."</em>. Estás perdiendo el tiempo. Dile el resultado del negocio que necesitas y las restricciones arquitectónicas; deja que la IA resuelva la lógica de bajo nivel.
            </p>
          </div>
          <div className="bg-red-500/5 border border-red-500/20 p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-red-400 mb-4">Ignorar el Ecosistema Local</h3>
            <p className="text-neutral-400 leading-relaxed">
              Dejar que la IA invente soluciones cuando tu equipo ya tiene utilidades creadas para eso (ej. un manejador de fechas custom). Si no le permites leer el repositorio con herramientas antes de actuar, reinventará la rueda mal.
            </p>
          </div>
        </div>
      </section>

      {/* EL FUTURO (PROVOCATIVO) */}
      <section className="relative z-20 max-w-4xl mx-auto px-6 py-40">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="border-l-4 border-purple-500 pl-8 py-4 bg-gradient-to-r from-purple-500/5 to-transparent rounded-r-3xl"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">El verdadero cuello de botella ya no es el código.</h2>
          <p className="text-2xl text-neutral-300 leading-relaxed mb-8 font-serif italic border-b border-white/10 pb-8">
            "Las empresas no contratarán más picadores de código. Contratarán orquestadores de sistemas capaces de guiar enjambres de Agentes."
          </p>
          <div className="text-neutral-400 space-y-6 max-w-3xl text-lg">
            <p>
              Dentro de 24 meses, un agente podrá refactorizar 10,000 líneas de código en 5 segundos. Conocer la sintaxis de memoria será un producto tan básico como saber mecanografía. El valor de un profesional de élite residirá en:
            </p>
            <ul className="list-disc pl-5 space-y-4 text-neutral-300">
              <li>Traducir problemas humanos ambiguos en jerarquías de tareas algorítmicas claras.</li>
              <li>Diseñar sistemas de validación automáticos infalibles.</li>
              <li>Mantener arquitecturas simples, porque la complejidad innecesaria es el mayor enemigo de un sistema agéntico.</li>
            </ul>
            <p className="mt-10 text-purple-400 font-bold text-xl">
              Si tu único valor añadido hoy es ser el traductor entre JIRA y JavaScript, estás en peligro. Si tu valor es resolver problemas complejos de producto diseñando equipos de Agentes, este es tu momento dorado.
            </p>
          </div>
        </motion.div>
      </section>

      {/* CTA FINAL */}
      <section className="relative z-20 max-w-4xl mx-auto px-6 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="bg-gradient-to-b from-neutral-900 to-black border border-white/10 rounded-[3rem] p-12 md:p-20 shadow-[0_0_80px_rgba(168,85,247,0.1)] overflow-hidden relative group"
        >
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-purple-500/20 rounded-full blur-[100px] pointer-events-none group-hover:bg-purple-500/30 transition-colors duration-1000" />
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 relative z-10 tracking-tight">
            Ha llegado el momento de delegar.
          </h2>
          <p className="text-neutral-400 mb-12 max-w-2xl mx-auto relative z-10 text-xl leading-relaxed">
            Ya entiendes que no necesitas escribir "el prompt perfecto", necesitas construir un entorno perfecto. El siguiente paso es conocer a las entidades autónomas que vivirán en ese entorno: <strong>los Agentes</strong>.
          </p>
          <Link
            to="/herramientas"
            className="inline-flex items-center justify-center gap-3 bg-white text-black font-bold px-10 py-5 rounded-full hover:bg-neutral-200 transition-colors relative z-10 text-lg hover:scale-105 active:scale-95 duration-300"
          >
            Explorar Agentes y Orquestación
            <ArrowRight className="w-6 h-6" />
          </Link>
        </motion.div>
      </section>

      {/* Footer simple para consistencia */}
      <footer className="py-12 border-t border-white/5 text-center text-neutral-500 text-sm">
        <p>© 2026 Guía IA Interactiva. Construido para Orquestadores.</p>
      </footer>

    </div>
  );
}