import { motion } from "framer-motion";

export function CasosVisual() {
  const cases = [
    { title: "Campus Virtual", icon: "📚", color: "from-blue-500/20 to-transparent", border: "border-blue-500/20" },
    { title: "Gestor Meta Ads", icon: "🎯", color: "from-purple-500/20 to-transparent", border: "border-purple-500/20" },
    { title: "Auto RRSS", icon: "📱", color: "from-sky-500/20 to-transparent", border: "border-sky-500/20" },
    { title: "Editor de Video", icon: "🎬", color: "from-rose-500/20 to-transparent", border: "border-rose-500/20" },
  ];

  return (
    <div className="w-full h-full flex flex-wrap content-center justify-center gap-4 p-4">
      {cases.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
          className={`w-36 h-36 flex flex-col items-center justify-center bg-gradient-to-b ${item.color} ${item.border} border rounded-2xl gap-3`}
        >
          <span className="text-3xl">{item.icon}</span>
          <span className="text-xs text-white font-medium text-center px-2">{item.title}</span>
        </motion.div>
      ))}
    </div>
  );
}
