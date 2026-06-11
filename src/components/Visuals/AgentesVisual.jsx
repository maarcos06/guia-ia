import { motion } from "framer-motion";

export function AgentesVisual() {
  const steps = [
    { id: "01", label: "Entender", x: 0, y: -40 },
    { id: "02", label: "Planificar", x: 40, y: 0 },
    { id: "03", label: "Actuar", x: 0, y: 40 },
    { id: "04", label: "Evaluar", x: -40, y: 0 },
  ];

  return (
    <div className="w-full h-full flex items-center justify-center relative">
      {/* Círculo central */}
      <div className="absolute w-48 h-48 rounded-full border border-dashed border-white/10 animate-[spin_20s_linear_infinite]" />
      
      <div className="relative w-64 h-64">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center w-20 h-20 bg-black border border-white/10 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.05)] z-10"
            style={{ 
              transform: `translate(calc(-50% + ${step.x}px), calc(-50% + ${step.y}px))` 
            }}
          >
            <span className="text-[10px] text-neutral-500 font-mono mb-1">{step.id}</span>
            <span className="text-xs font-medium text-white">{step.label}</span>
          </motion.div>
        ))}
        
        {/* Centro MCP */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 bg-sky-500/20 text-sky-400 text-xs font-bold rounded-full blur-[2px] z-0"
        >
          MCP
        </motion.div>
      </div>
    </div>
  );
}
