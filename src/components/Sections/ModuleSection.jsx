import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export default function ModuleSection({ 
  id,
  title, 
  number, 
  description, 
  children,
  reverse = false 
}) {
  return (
    <section 
      id={id}
      className="relative min-h-screen flex items-center py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className={cn(
          "grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center",
          reverse ? "lg:flex-row-reverse" : ""
        )}>
          
          {/* Lado de Texto */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={cn("flex flex-col gap-6", reverse ? "lg:col-start-2" : "lg:col-start-1")}
          >
            <div className="flex items-center gap-4">
              <span className="text-xl md:text-2xl font-semibold text-neutral-600">
                0{number}
              </span>
              <div className="h-px bg-neutral-800 flex-1" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              {title}
            </h2>
            
            <div className="text-lg text-neutral-400 leading-relaxed space-y-4">
              {description}
            </div>
          </motion.div>

          {/* Lado Visual (Esquemas, gráficos, etc) */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "relative bg-neutral-900/50 rounded-3xl border border-white/5 aspect-square lg:aspect-auto lg:h-[600px] flex items-center justify-center p-8 overflow-hidden",
              reverse ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-2"
            )}
          >
            {/* Ruido sutil para el fondo de la tarjeta */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
            
            <div className="relative z-10 w-full h-full">
              {children}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
