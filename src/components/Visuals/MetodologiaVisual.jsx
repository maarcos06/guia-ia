import { motion } from "framer-motion";

export function MetodologiaVisual() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-4 py-2 bg-white/10 rounded-lg border border-white/20 text-white font-medium text-sm"
        >
          Spec-Driven Development
        </motion.div>
        <div className="w-px h-6 bg-white/20" />
      </div>

      <div className="flex gap-4">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.2 }}
            className="flex flex-col items-center p-4 bg-neutral-900 border border-white/5 rounded-xl w-24"
          >
            <div className="w-8 h-8 rounded-full bg-white/5 mb-3 flex items-center justify-center text-neutral-400 text-xs font-mono">A{i}</div>
            <div className="w-full h-1 bg-white/10 rounded-full" />
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="w-px h-6 bg-white/20" />
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="px-6 py-3 bg-green-500/10 rounded-lg border border-green-500/20 text-green-400 font-medium text-sm"
        >
          CI/CD Testing & Validación
        </motion.div>
      </div>
    </div>
  );
}
