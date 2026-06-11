import { motion } from "framer-motion";
import { 
  Sparkles, 
  Terminal, 
  Database,
  Globe,
  HardDrive,
  Network
} from "lucide-react";

export default function ContextEngineeringSection() {
  const easeOut = [0.16, 1, 0.3, 1];

  return (
    <section className="relative w-full min-h-screen bg-black text-white font-sans overflow-hidden pt-24 pb-32">
      
      {/* Glow de fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Hero */}
      <div className="relative max-w-5xl mx-auto px-6 text-center flex flex-col items-center z-10 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 mb-8 text-xs font-mono text-indigo-400 tracking-wider uppercase"
        >
          <Sparkles className="w-3 h-3" /> Context Engineering
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 mb-6"
        >
          El Prompt Engineering <br className="hidden md:block" />
          es una fase puente.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
          className="text-lg md:text-xl text-neutral-400 max-w-3xl leading-relaxed"
        >
          El error que comete casi todo el mundo es tratar a la IA como un buscador avanzado. Pierden horas ajustando palabras en un cajón de texto. <strong>La ventaja de los mejores profesionales es que no diseñan prompts; diseñan el contexto.</strong>
        </motion.p>
      </div>

      {/* Conceptos Core */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 mb-32">
        
        {/* Qué es Contexto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-neutral-900/50 border border-white/5 rounded-3xl p-10 hover:border-indigo-500/30 transition-colors"
        >
          <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-6">
            <Database className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold mb-4">¿Qué entra en el contexto?</h3>
          <p className="text-neutral-400 leading-relaxed mb-6">
            La pregunta ya no es <em>"¿qué le digo?"</em>, sino <em>"¿qué información necesita el modelo en su memoria a corto plazo para no tener que inventar?"</em>.
          </p>
          <ul className="space-y-4 text-neutral-300">
            <li className="flex items-center gap-3"><span className="text-indigo-400 font-mono text-sm">01</span> Documentación técnica (RAG)</li>
            <li className="flex items-center gap-3"><span className="text-indigo-400 font-mono text-sm">02</span> Convenciones del equipo (.cursorrules)</li>
            <li className="flex items-center gap-3"><span className="text-indigo-400 font-mono text-sm">03</span> Esquemas de base de datos</li>
            <li className="flex items-center gap-3"><span className="text-indigo-400 font-mono text-sm">04</span> Historial de errores recientes</li>
          </ul>
        </motion.div>

        {/* MCP Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-neutral-900/50 border border-white/5 rounded-3xl p-10 hover:border-indigo-500/30 transition-colors"
        >
          <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-6">
            <Network className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold mb-4">La conexión con la realidad</h3>
          <p className="text-neutral-400 leading-relaxed mb-6">
            Un prompt estático está ciego. Un sistema moderno usa herramientas. La IA debe ser capaz de consultar tu GitHub, leer tus bases de datos y ejecutar comandos.
          </p>
          <div className="bg-black/50 border border-white/5 rounded-xl p-6 font-mono text-sm">
            <div className="text-neutral-500 mb-2">// El flujo moderno:</div>
            <div className="text-indigo-300">Usuario -{'>'} Pide una feature</div>
            <div className="text-neutral-400 ml-4">↳ Agente lee la base de datos</div>
            <div className="text-neutral-400 ml-4">↳ Agente busca la API doc</div>
            <div className="text-indigo-400 font-bold ml-4">↳ Agente escribe el código</div>
          </div>
        </motion.div>

      </div>

    </section>
  );
}