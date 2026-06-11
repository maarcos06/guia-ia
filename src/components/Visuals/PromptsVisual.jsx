import { motion } from "framer-motion";

export function PromptsVisual() {
  const blocks = [
    { label: "Rol", desc: "Quién es la IA", color: "border-sky-500/50 text-sky-400" },
    { label: "Contexto", desc: "Background del proyecto", color: "border-indigo-500/50 text-indigo-400" },
    { label: "Tarea", desc: "Instrucción exacta", color: "border-purple-500/50 text-purple-400" },
    { label: "Restricciones", desc: "Qué NO hacer", color: "border-pink-500/50 text-pink-400" },
    { label: "Formato", desc: "Estructura de salida", color: "border-rose-500/50 text-rose-400" }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="w-full max-w-sm space-y-3">
        {blocks.map((block, index) => (
          <motion.div
            key={block.label}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
            className={`flex items-center justify-between p-4 rounded-xl border bg-black/50 backdrop-blur-sm ${block.color}`}
          >
            <span className="font-mono font-medium">{block.label}</span>
            <span className="text-xs text-neutral-400">{block.desc}</span>
          </motion.div>
        ))}
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-6 p-4 rounded-xl border border-dashed border-white/20 bg-neutral-900/50 text-center"
        >
          <span className="text-xs text-neutral-500 font-mono">system_prompt.md</span>
        </motion.div>
      </div>
    </div>
  );
}
