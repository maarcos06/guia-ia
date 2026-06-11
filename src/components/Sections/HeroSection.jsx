import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Destello sutil de fondo Apple Pro style */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-neutral-900/50 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-neutral-400 animate-pulse" />
          <span className="text-xs font-mono text-neutral-400 tracking-wider uppercase">
            El fin del ejecutor
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-600 mb-8"
        >
          El código ya no es <br className="hidden md:block" />
          el cuello de botella.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-6"
        >
          <p className="text-xl md:text-2xl text-neutral-300 font-medium leading-relaxed">
            La pregunta dejó de ser <em>"¿qué prompt uso?"</em>.
          </p>
          <p className="text-lg text-neutral-400 leading-relaxed">
            Ahora es: <strong>"¿cómo diseño un sistema donde un equipo de agentes haga esto por mí?"</strong>. Si sigues pensando en autocompletar líneas, ya llegas tarde. Bienvenido a la era de la orquestación.
          </p>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.8 }}
           className="mt-20 flex flex-col items-center gap-4 opacity-50"
        >
          <span className="text-xs text-neutral-500 font-mono uppercase tracking-widest">Descubre el paradigma</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-neutral-500 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
