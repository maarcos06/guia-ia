import { motion } from "framer-motion";

export function HerramientasVisual() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6">
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {/* Conocimiento */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="col-span-2 bg-gradient-to-br from-neutral-800 to-black border border-white/10 rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-sky-500/20 rounded-full blur-2xl" />
          <h3 className="text-white font-medium mb-1">NotebookLM</h3>
          <p className="text-sm text-neutral-400">Gestión del Conocimiento y Deep Dives</p>
        </motion.div>

        {/* Ejecución */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-neutral-900 border border-white/5 rounded-2xl p-6"
        >
          <h3 className="text-white font-medium mb-1">IDEs AI-First</h3>
          <p className="text-xs text-neutral-400">Cursor, Windsurf</p>
        </motion.div>

        {/* Modelos */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-neutral-900 border border-white/5 rounded-2xl p-6"
        >
          <h3 className="text-white font-medium mb-1">Modelos</h3>
          <p className="text-xs text-neutral-400">Local (Ollama) vs Nube</p>
        </motion.div>
      </div>
    </div>
  );
}
