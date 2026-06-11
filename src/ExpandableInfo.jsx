import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ExpandableInfo({ title, children, color = "sky" }) {
  const [isOpen, setIsOpen] = useState(false);

  // Mapeo simple de colores para el hover basado en la prop 'color'
  const hoverColors = {
    sky: "hover:text-sky-400",
    emerald: "hover:text-emerald-400",
    amber: "hover:text-amber-400",
    orange: "hover:text-[#D97757]"
  };

  const colorClass = hoverColors[color] || hoverColors.sky;

  return (
    <div className="mt-8 border-t border-white/5 pt-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`group flex items-center justify-between w-full text-left text-sm font-medium text-neutral-400 ${colorClass} transition-colors`}
      >
        {title}
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="p-1 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4 pb-2 text-sm text-neutral-400 space-y-3">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}