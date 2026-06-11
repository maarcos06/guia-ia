import { motion } from "framer-motion";

export function FundamentosVisual() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8">
      {/* Representación de la Arquitectura de Tokens */}
      <div className="flex flex-col items-center gap-4 w-full max-w-sm">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full bg-black border border-white/10 rounded-2xl p-6 text-center shadow-[0_0_40px_rgba(56,189,248,0.1)]"
        >
          <div className="text-sky-400 font-mono text-sm mb-2">Usuario</div>
          <div className="text-white font-medium">Define la Estrategia</div>
        </motion.div>

        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />

        <div className="grid grid-cols-2 gap-4 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-neutral-900 border border-white/5 rounded-xl p-4 text-center"
          >
            <div className="text-neutral-500 font-mono text-xs mb-1">Contexto</div>
            <div className="text-neutral-300 text-sm">Memoria</div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="bg-neutral-900 border border-white/5 rounded-xl p-4 text-center"
          >
            <div className="text-neutral-500 font-mono text-xs mb-1">Parámetros</div>
            <div className="text-neutral-300 text-sm">Razonamiento</div>
          </motion.div>
        </div>

        <div className="w-px h-8 bg-gradient-to-t from-white/20 to-transparent" />

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="w-full bg-black border border-white/10 rounded-2xl p-6 text-center"
        >
          <div className="text-neutral-500 font-mono text-sm mb-2">IA (Ejecutor)</div>
          <div className="text-white font-medium">Sintaxis & Procesamiento</div>
        </motion.div>
      </div>
    </div>
  );
}
