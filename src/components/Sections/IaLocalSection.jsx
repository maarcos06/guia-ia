import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Banknote, 
  Settings2, 
  Terminal,
  MonitorPlay,
  ExternalLink,
  Cpu,
  HardDrive,
  Zap,
  Layers,
  Command,
  Download
} from "lucide-react";
import ExpandableInfo from "../../ExpandableInfo";

export default function IaLocalSection() {
  const beneficios = [
    {
      title: "100% Gratis",
      desc: "Sin suscripciones mensuales ni costes por uso de tokens. Descarga y usa para siempre.",
      icon: <Banknote className="w-6 h-6" />
    },
    {
      title: "Privacidad Total",
      desc: "Tus datos, prompts y documentos nunca salen de tu ordenador. Ideal para información sensible.",
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      title: "Control Absoluto",
      desc: "Ajusta parámetros, cambia de modelo sin restricciones y trabaja sin conexión a internet.",
      icon: <Settings2 className="w-6 h-6" />
    }
  ];

  const tutorialSteps = [
    {
      title: "Instalar Ollama",
      desc: "Descarga e instala el motor de IA local desde tu terminal o la web oficial.",
      code: "curl -fsSL https://ollama.com/install.sh | sh"
    },
    {
      title: "Descargar un Modelo",
      desc: "Ejecuta un modelo eficiente y rápido como Llama 3 directamente en tu entorno.",
      code: "ollama run llama3"
    },
    {
      title: "Conectar con Claude Code",
      desc: "Configura Claude Code para que dirija sus peticiones a tu modelo local de Ollama.",
      code: "claude config set api_base http://localhost:11434\nclaude config set model ollama/llama3"
    }
  ];

  return (
    <section 
      id="ia-local" 
      className="relative w-full bg-black text-white overflow-hidden font-sans pt-24 pb-32 selection:bg-sky-500/30"
    >
      {/* Luz de fondo ambiental */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Hero Banner */}
      <div className="max-w-5xl mx-auto px-6 pt-16 pb-24 text-center flex flex-col items-center relative z-10">
        
        {/* Animación Central (Procesador) */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-10 relative"
        >
          <div className="w-24 h-24 rounded-3xl bg-[#0d0d0d] border border-sky-500/30 flex items-center justify-center backdrop-blur-xl relative z-10 shadow-[0_0_50px_rgba(14,165,233,0.15)]">
            <Cpu className="w-12 h-12 text-sky-400" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-sky-400/30 rounded-3xl animate-ping opacity-50" />
          <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center z-20">
             <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/20 bg-sky-500/10 mb-8 text-xs font-bold text-sky-400 tracking-wide uppercase shadow-[0_0_15px_rgba(14,165,233,0.1)]"
        >
          Revolución Privada
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 mb-6"
        >
          Inteligencia Artificial <br className="hidden md:block" />
          <span className="text-white">en Local</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-neutral-400 max-w-2xl mb-12 leading-relaxed"
        >
          Ejecuta modelos de IA avanzados de forma gratuita y completamente privada en tu propio ordenador. Toma el control total de tus datos.
        </motion.p>

      </div>

      {/* Beneficios Clave */}
      <div className="max-w-6xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {beneficios.map((item, i) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-neutral-900/50 border border-white/5 rounded-3xl p-8 hover:border-sky-500/30 transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity text-sky-400">
                {item.icon}
              </div>
              <div className="w-12 h-12 bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">{item.title}</h3>
              <p className="text-neutral-400 leading-relaxed relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Herramientas Fundamentales (Comparativa) */}
      <div className="max-w-5xl mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            Herramientas Fundamentales
          </h2>
          <p className="text-neutral-400 text-lg">Dos enfoques distintos para correr modelos localmente.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-8">
          {/* LM Studio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#0d0d0d] p-4 md:p-8 rounded-2xl md:rounded-3xl border border-white/5 flex flex-col group hover:border-sky-500/30 transition-colors shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 mb-2 relative z-10">
              <div className="w-8 h-8 md:w-12 h-8 md:h-12 bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-xl flex items-center justify-center">
                <MonitorPlay className="w-4 h-4 md:w-6 h-4 md:h-6" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-white leading-tight">LM Studio</h3>
            </div>
            <p className="text-sky-400 text-[9px] md:text-xs font-mono uppercase tracking-wider mb-4 md:mb-6 relative z-10 leading-snug">La opción visual (GUI)</p>

            {/* Imagen App Codex / LM Studio */}
            <div className="mb-4 md:mb-8 rounded-lg md:rounded-xl bg-black/50 border border-white/5 flex items-center justify-center relative overflow-hidden transition-colors group-hover:border-sky-500/30">
              <img src="/lmstudio-ui.gif" alt="LM Studio Interface" className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>

            <ul className="space-y-3 md:space-y-4 text-neutral-400 text-xs md:text-base flex-1 relative z-10">
              <li className="flex items-start gap-2 md:gap-3">
                <Layers className="w-4 h-4 md:w-5 md:h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>Interfaz gráfica (GUI) intuitiva y fácil de usar.</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3">
                <Download className="w-4 h-4 md:w-5 md:h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>Buscador integrado para descargar modelos de Hugging Face.</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3 hidden md:flex">
                <Zap className="w-4 h-4 md:w-5 md:h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>Servidor local compatible con la API de OpenAI (drop-in replacement).</span>
              </li>
            </ul>

            <div className="relative z-10 mt-4 md:mt-0">
              <ExpandableInfo title={<span className="text-[10px] md:text-base">Saber más: Requisitos</span>} color="sky">
              <a href="https://lmstudio.ai/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-400 transition-colors text-xs md:text-base">
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4" /> Descargar LM Studio Oficial
              </a>
            </ExpandableInfo>
            </div>
          </motion.div>

          {/* Ollama */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#0d0d0d] p-4 md:p-8 rounded-2xl md:rounded-3xl border border-white/5 flex flex-col group hover:border-emerald-500/30 transition-colors shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 mb-2 relative z-10">
              <div className="w-8 h-8 md:w-12 h-8 md:h-12 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl flex items-center justify-center">
                <Terminal className="w-4 h-4 md:w-6 h-4 md:h-6" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-white leading-tight">Ollama</h3>
            </div>
            <p className="text-emerald-400 text-[9px] md:text-xs font-mono uppercase tracking-wider mb-4 md:mb-6 relative z-10 leading-snug">El poder de la Terminal (CLI)</p>

            {/* Mini Mockup Visual de la Terminal */}
            <div className="mb-4 md:mb-8 p-2 md:p-4 rounded-lg md:rounded-xl bg-black/50 border border-white/5 flex items-center justify-center h-20 md:h-32 relative overflow-hidden transition-colors">
               <div className="w-full max-w-[220px] h-full max-h-24 bg-black rounded-lg border border-white/10 flex flex-col shadow-2xl font-mono text-[8px] md:text-[10px] p-2 md:p-3 text-left">
                  <div className="text-neutral-500 mb-1 md:mb-2">$ ollama run llama3</div>
                  <div className="text-emerald-400/70">⠋ loading model...</div>
                  <div className="text-emerald-400 mt-1">✓ success</div>
                  <div className="text-white mt-1 md:mt-2 flex items-center">&gt; <span className="w-1 md:w-1.5 h-2 md:h-3 bg-white ml-1 animate-pulse"></span></div>
               </div>
            </div>

            <ul className="space-y-3 md:space-y-4 text-neutral-400 text-xs md:text-base flex-1 relative z-10">
              <li className="flex items-start gap-2 md:gap-3">
                <Zap className="w-4 h-4 md:w-5 md:h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Ejecución ultrarrápida desde la terminal (CLI).</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3">
                <Command className="w-4 h-4 md:w-5 md:h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Gestión de modelos con comandos simples (ej: ollama run).</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3 hidden md:flex">
                <Cpu className="w-4 h-4 md:w-5 md:h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Ideal para integraciones con agentes y herramientas de desarrollo.</span>
              </li>
            </ul>

            <div className="relative z-10 mt-4 md:mt-0">
              <ExpandableInfo title={<span className="text-[10px] md:text-base">Saber más: Comandos</span>} color="emerald">
              <a href="https://ollama.com/library" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-400 transition-colors text-xs md:text-base mb-2">
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4" /> Directorio completo de modelos de Ollama
              </a>
              <a href="https://github.com/ollama/ollama/blob/main/README.md" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-400 transition-colors text-xs md:text-base">
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4" /> Documentación y CLI Commands (GitHub)
              </a>
            </ExpandableInfo>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* SECCIÓN ELIGE TU MODELO */}
      <div className="max-w-5xl mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            Elige tu Modelo (LLM)
          </h2>
          <p className="text-neutral-400 text-lg">Cómo saber qué modelo soporta tu máquina y cómo instalarlo.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             whileHover={{ y: -5 }}
             transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
             className="md:col-span-2 bg-[#0d0d0d] border border-white/5 shadow-2xl rounded-3xl p-8 hover:border-sky-500/30 transition-colors group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <HardDrive className="w-40 h-40 text-sky-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white relative z-10">1. Parámetros vs RAM (VRAM)</h3>
            <p className="text-neutral-400 mb-4 relative z-10">La regla general es fijarse en la cantidad de "Billones de parámetros" (B). Cuanto mayor sea, más inteligente, pero más memoria RAM/VRAM consumirá tu ordenador.</p>
            <ul className="list-disc pl-5 space-y-2 text-neutral-400 mb-4 relative z-10">
              <li><strong className="text-white">Modelos pequeños (7B - 8B):</strong> Como <em>Llama 3 (8B)</em> o <em>Qwen (7B)</em>. Necesitan unos <strong>8GB de RAM</strong> (o VRAM en tu gráfica). Son rápidos e ideales para la mayoría de portátiles modernos.</li>
              <li><strong className="text-white">Modelos medianos (14B - 32B):</strong> Como <em>Qwen (32B)</em>. Requieren <strong>16GB - 32GB de RAM</strong>. Perfectos para programar y tareas más complejas.</li>
              <li><strong className="text-white">Modelos enormes (70B+):</strong> Como <em>Llama 3 (70B)</em>. Solo para equipos potentes con <strong>64GB+ de RAM/VRAM</strong>.</li>
            </ul>
            <p className="text-sky-400 font-mono text-sm mt-6 relative z-10 bg-sky-500/10 inline-block px-3 py-1.5 rounded-lg border border-sky-500/20">💡 Tip: Si la IA va lenta, tu máquina está usando "Swap" (disco). Baja a un modelo más pequeño.</p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             whileHover={{ y: -5 }}
             transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
             className="md:col-span-1 bg-neutral-900/50 border border-white/5 rounded-3xl p-8 hover:border-purple-500/30 transition-colors flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">2. Cuantización (Quantization)</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">Los modelos suelen estar "cuantizados" (etiquetas como Q4, Q8). Esto significa que han sido <strong>comprimidos</strong> para ocupar menos memoria sin perder demasiada inteligencia. Un modelo Q4 ocupa casi la mitad y es mucho más veloz.</p>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             whileHover={{ y: -5 }}
             transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
             className="md:col-span-3 bg-[#0d0d0d] border border-white/5 shadow-xl rounded-3xl p-8 hover:border-emerald-500/30 transition-colors group"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">3. Dónde buscar y cómo instalarlos</h3>
            <p className="text-neutral-400 mb-4">El repositorio principal de la IA es <a href="https://huggingface.co/" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">Hugging Face</a>. Sin embargo, con herramientas como <strong>Ollama</strong>, el proceso se simplifica a la terminal:</p>
            <div className="bg-black rounded-xl p-4 font-mono text-sm text-neutral-300 border border-white/10 mb-4">
              <span className="text-neutral-600 select-none mr-2">$</span>
              <span className="text-emerald-400">ollama</span> run llama3
            </div>
            <p className="text-neutral-400">Con <strong>LM Studio</strong>, simplemente usas su barra de búsqueda integrada, tecleas "Mistral" o "Llama", y la propia app te indicará si el modelo cabe en la RAM de tu sistema (con un indicador verde o rojo) antes de darle al botón de descargar.</p>
          </motion.div>
        </div>
      </div>

      {/* Tutorial Timeline */}
      <div id="tutorial-ia-local" className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            Tutorial: Claude Code + Ollama
          </h2>
          <p className="text-neutral-400 text-lg">Configura tu entorno de desarrollo local paso a paso.</p>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12 pb-12">
          {tutorialSteps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 bg-sky-500 rounded-full ring-4 ring-black" />
              
              <div className="mb-2">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1 block">Paso 0{index + 1}</span>
                <h3 className="text-2xl font-bold text-white">{step.title}</h3>
              </div>
              <p className="text-neutral-400 mb-6">{step.desc}</p>
              
              {/* Code Block */}
              <div className="bg-[#0d0d0d] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <div className="flex items-center px-4 py-2 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="ml-4 text-xs font-mono text-neutral-500">terminal</span>
                </div>
                <div className="p-4 overflow-x-auto">
                  <pre className="text-sm font-mono text-sky-100">
                    <code>
                      {step.code.split('\n').map((line, i) => (
                        <div key={i} className="flex">
                          <span className="text-neutral-600 select-none mr-4">$</span>
                          <span>{line}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
