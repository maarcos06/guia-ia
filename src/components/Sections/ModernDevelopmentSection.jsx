import { motion } from "framer-motion";
import { 
  GitBranch, 
  Terminal, 
  ShieldAlert, 
  Workflow,
  Code2,
  Users
} from "lucide-react";

export default function ModernDevelopmentSection() {
  const easeOut = [0.16, 1, 0.3, 1];

  return (
    <section className="relative w-full min-h-screen bg-black text-white font-sans overflow-hidden pt-24 pb-32">
      
      {/* Glow de fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Hero */}
      <div className="relative max-w-5xl mx-auto px-6 text-center flex flex-col items-center z-10 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 mb-8 text-xs font-mono text-emerald-400 tracking-wider uppercase"
        >
          <Workflow className="w-3 h-3" /> Spec-Driven Development
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 mb-6"
        >
          El peligro del <br className="hidden md:block" />
          "Vibe Coding"
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
          className="text-lg md:text-xl text-neutral-400 max-w-3xl leading-relaxed"
        >
          Delegar código ciegamente a Cursor o Copilot y darle a "Aceptar" sin tests es una receta para el desastre. El desarrollo moderno exige <strong>validación humana y sistemas multiagente</strong> trabajando en ramas aisladas.
        </motion.p>
      </div>

      {/* Flujo de Trabajo Moderno */}
      <div className="max-w-6xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Spec-Driven */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-neutral-900/50 border border-white/5 rounded-3xl p-8 hover:border-emerald-500/30 transition-colors"
          >
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center mb-6">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">1. SDD (Spec-Driven)</h3>
            <p className="text-neutral-400 leading-relaxed text-sm">
              Tú no escribes el código. Tú escribes el archivo `spec.md` definiendo arquitectura, requerimientos y reglas. Los agentes leen la especificación y construyen basándose en ella.
            </p>
          </motion.div>

          {/* Git Worktrees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-neutral-900/50 border border-white/5 rounded-3xl p-8 hover:border-emerald-500/30 transition-colors"
          >
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center mb-6">
              <GitBranch className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">2. Git Worktrees</h3>
            <p className="text-neutral-400 leading-relaxed text-sm">
              ¿Varios agentes trabajando a la vez? Usamos Git Worktrees para que el agente Frontend y el agente Backend operen en carpetas físicas separadas sin pisarse el código.
            </p>
          </motion.div>

          {/* Testing Riguroso */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-neutral-900/50 border border-white/5 rounded-3xl p-8 hover:border-red-500/30 transition-colors"
          >
            <div className="w-12 h-12 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center mb-6">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">3. Evaluación Automática</h3>
            <p className="text-neutral-400 leading-relaxed text-sm">
              La IA alucina. Si el agente A escribe el código, el agente B escribe los tests (TDD), y un pipeline de CI/CD (GitHub Actions) los ejecuta. <strong>El humano audita.</strong>
            </p>
          </motion.div>

        </div>
      </div>

      {/* Multiagente vs Humanos */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10">
          <div className="flex items-center gap-4 mb-8">
             <Users className="w-8 h-8 text-neutral-400" />
             <h3 className="text-2xl font-bold">La Jerarquía de Agentes</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div>
                <p className="text-neutral-500 uppercase tracking-widest text-xs font-bold mb-6">Antes (Equipos Humanos)</p>
                <div className="space-y-4 font-mono text-sm">
                   <div className="p-4 border border-white/5 bg-neutral-900 rounded-lg text-white">CEO (Estrategia)</div>
                   <div className="pl-6 border-l border-white/10 ml-4 py-2 text-neutral-400">↳ Managers (Supervisión)</div>
                   <div className="pl-12 border-l border-white/10 ml-4 py-2 text-neutral-500">↳ Juniors (Ejecución y Código)</div>
                </div>
             </div>
             <div>
                <p className="text-emerald-500 uppercase tracking-widest text-xs font-bold mb-6">Ahora (Orquestación IA)</p>
                <div className="space-y-4 font-mono text-sm">
                   <div className="p-4 border border-emerald-500/20 bg-emerald-500/10 rounded-lg text-emerald-400 font-bold">Humano (Orquestador / Spec)</div>
                   <div className="pl-6 border-l border-emerald-500/20 ml-4 py-2 text-emerald-300">↳ Agente Supervisor (Claude Opus)</div>
                   <div className="pl-12 border-l border-emerald-500/20 ml-4 py-2 text-emerald-200">↳ Micro-agentes especializados (Qwen/Llama)</div>
                </div>
             </div>
          </div>
          <p className="mt-10 text-neutral-400 leading-relaxed max-w-2xl">
            Tú ya no eres el ejecutor. Eres el CEO de un equipo de IAs. Tu trabajo es definir la arquitectura, escribir buenas especificaciones (`specs`) y validar los resultados. El código es simplemente el subproducto de tu orquestación.
          </p>
        </div>
      </div>

    </section>
  );
}