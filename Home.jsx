import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Server, BrainCircuit, Database, ShieldAlert, Sparkles, ExternalLink, Bot, Terminal, Cpu, TrendingUp, ChevronDown } from "lucide-react";
import ExpandableInfo from "./src/ExpandableInfo";

// Logos SVG Oficiales
const OpenAILogo = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.1577 5.4457 6.033 6.033 0 0 0 1.624 5.0552c-.0869.4883-.0143.9906.2093 1.4398A5.985 5.985 0 0 0 4.4116 20.3a6.0462 6.0462 0 0 0 6.5117 2.9001 6.0651 6.0651 0 0 0 10.274 2.1709 5.9847 5.9847 0 0 0 3.1578-5.4467 6.033 6.033 0 0 0-1.6232-5.0544 5.953 5.953 0 0 0-.45-1.0488zm-5.8824 10.2198c-1.393.8828-3.189.9866-4.6366.2676l.12-2.1248c.0038-.0522.0305-.098.0746-.1282l5.1278-3.5204.053-.0142v2.3364a3.3235 3.3235 0 0 1-2.1866 3.1554l1.4478-.028-.0001.0562zm-6.2307-1.127c-.8882-1.389-.9935-3.179-.2757-4.6225l-2.0722-1.1718c-.049-.028-.108-.028-.157 0L2.836 6.4526v.053l2.0084 1.1565a3.3235 3.3235 0 0 1 1.4883 3.6062l-.841 1.1685.5566-.0898zm-1.849-11.2361c1.393-.8828 3.189-.9866 4.6366-.2676l-.12 2.1248c-.0038.0522-.0305.098-.0746.1282l-5.1278 3.5204-.053.0142V4.8993a3.3235 3.3235 0 0 1 2.1866-3.1554L7.754 1.8319l.0001-.0562zm10.7416.735c.8882 1.389.9935 3.179.2757 4.6225l2.0722 1.1718c.049.028.108.028.157 0l4.8277-2.6667v-.053l-2.0084-1.1565a3.3235 3.3235 0 0 1-1.4883-3.6062l.841-1.1685-.5566.0898zM9.5404 3.7317c1.3888-.8885 3.1788-.994 4.6222-.2765l1.1717-2.0673c.028-.049.028-.108 0-.157L12.667.4026h-.053l-1.1563 2.0035a3.3235 3.3235 0 0 1-3.606 1.4842l-1.1684-.839.0898.5552zm5.3262 16.5367c-1.3888.8885-3.1788.994-4.6222.2765l-1.1717 2.0673c-.028.049-.028.108 0 .157l2.6672 4.8284h.053l1.1563-2.0035a3.3235 3.3235 0 0 1 3.606-1.4842l1.1684.839-.0898-.5552zM12.0298 15.65a3.42 3.42 0 1 1 0-6.84 3.42 3.42 0 0 1 0 6.84z" />
  </svg>
);

const GeminiLogo = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.042 24c-.198-5.324-4.48-9.605-9.805-9.803v-4.394c5.325-.198 9.607-4.48 9.805-9.803h4.394c.198 5.324 4.48 9.605 9.805 9.803v4.394c-5.325.198-9.607 4.48-9.805 9.803h-4.394z" />
  </svg>
);

const ClaudeLogo = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.35 6.07l-5.6 13.5h3.04l1.24-3.13h4.6l1.23 3.13h3.04l-5.6-13.5h-1.95zm-3.07 8.35l1.6-4.05h.06l1.6 4.05h-3.26z" />
  </svg>
);

// Componente Tarjeta Resposiva (Acordeón en móvil, Tarjeta en Desktop)
const ResponsiveCard = ({ icon: Icon, bgIconColor, title, subtitle, content, delay = 0, className = "", hoverBorderClass = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.5, delay: delay, ease: [0.16, 1, 0.3, 1] }}
      className={`bg-neutral-900/50 border border-white/5 rounded-3xl p-5 md:p-8 transition-colors group relative overflow-hidden ${className} ${hoverBorderClass}`}
    >
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity hidden md:block">
        <Icon className={`w-24 h-24 ${bgIconColor}`} />
      </div>
      
      {/* Cabecera (Clicable en móvil para expandir) */}
      <div 
        className="flex items-center justify-between cursor-pointer md:cursor-default"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div>
          <Icon className={`w-7 h-7 md:w-8 md:h-8 ${bgIconColor} mb-4`} />
          <h3 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">{title}</h3>
          <p className={`${bgIconColor} font-mono text-[10px] md:text-xs uppercase tracking-wider mb-0 md:mb-4`}>{subtitle}</p>
        </div>
        
        {/* Icono de acordeón solo en móvil */}
        <div className="md:hidden">
          <ChevronDown className={`w-5 h-5 text-neutral-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </div>
      
      {/* Contenido (Expandible en móvil, siempre visible en Desktop) */}
      <div className="hidden md:block">
        <p className="text-neutral-400 leading-relaxed relative z-10 mt-4 md:mt-0 text-sm md:text-base">
          {content}
        </p>
      </div>
      
      {/* Contenido Acordeón Móvil */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden"
          >
            <p className="text-neutral-400 leading-relaxed relative z-10 mt-4 text-sm">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-sky-500/30">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-16 md:pt-24 pb-8 md:pb-12">
        {/* Efecto de luz de fondo sutil */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto w-full text-center flex flex-col items-center">
          
          {/* Ventana de Terminal Estilo Claude Code */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl bg-black/40 border border-white/5 rounded-2xl p-5 mb-10 shadow-2xl backdrop-blur-md text-left"
          >
            <div className="flex gap-2 mb-4 border-b border-white/5 pb-4">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="font-mono text-sm md:text-base space-y-3 px-2 pb-2">
              <p className="text-neutral-500">
                <span className="text-emerald-500/80">➜</span> <span className="text-sky-400/80">/sistema</span> architect --deploy
              </p>
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.8 }}
                className="text-neutral-300"
              >
                Cargando protocolos MCP... OK.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 1.6 }}
                className="text-neutral-500"
              >
                <span className="text-emerald-400/80">✔</span> Enjambre de agentes en línea.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 2.4 }}
                className="flex items-center gap-2 text-white/90 mt-4"
              >
                <span className="text-amber-400/80">?</span> ¿Qué problema vamos a resolver hoy? <span className="w-2 h-4 bg-white/70 animate-pulse inline-block" />
              </motion.div>
            </div>
          </motion.div>

          <div className="relative w-full flex flex-col items-center">
            {/* Contenedor del Título */}
            <div className="relative z-40 flex flex-col items-center text-center mb-8 md:mb-12">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 pb-2 drop-shadow-xl"
              >
                Orquesta la IA. <br />
                No escribas código.
              </motion.h1>
            </div>

            {/* Contenedor de la imagen holográfica integrada */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl mx-auto relative z-0 pointer-events-none -mt-20 md:-mt-32 -mb-8 md:-mb-12"
              style={{
                WebkitMaskImage: 'radial-gradient(ellipse 48% 48% at 50% 50%, #000 20%, transparent 100%)',
                maskImage: 'radial-gradient(ellipse 48% 48% at 50% 50%, #000 20%, transparent 100%)'
              }}
            >
              <img 
                src="/Gemini_Generated_Image_aa2o6xaa2o6xaa2o.png" 
                alt="Orquestador de IA" 
                className="w-full h-auto object-cover opacity-60 mix-blend-screen grayscale"
              />
            </motion.div>

            {/* Contenedor del texto inferior */}
            <div className="relative z-20 flex flex-col items-center text-center mt-2 mb-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-base md:text-xl text-neutral-400 font-light max-w-2xl leading-relaxed px-4"
              >
                Explora los ecosistemas de Claude, ChatGPT, Gemini y modelos locales. <br className="hidden md:block"/>
                Domina la mentalidad del desarrollador moderno.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO GRID NAVEGACIÓN */}
      <section className="relative z-20 max-w-6xl mx-auto px-4 md:px-6 pb-16 md:pb-32">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          
          <Link to="/ia-local" className="group block">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="h-full bg-neutral-900/50 border border-white/5 rounded-2xl md:rounded-3xl p-5 md:p-8 hover:border-sky-500/30 transition-colors relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 p-4 md:p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Server className="w-16 h-16 md:w-24 md:h-24 text-sky-400" />
              </div>
              <Server className="w-6 h-6 md:w-8 md:h-8 text-sky-400 mb-3 md:mb-6" />
              <h3 className="text-lg md:text-2xl font-semibold mb-1 md:mb-2 leading-tight">IA Local</h3>
              <p className="text-neutral-400 text-[11px] md:text-base mb-4 md:mb-8 flex-1 leading-snug">Llama o Mistral gratis y privado con Ollama.</p>
              <div className="flex items-center text-sky-400 font-medium text-[10px] md:text-sm gap-1 md:gap-2 mt-auto">
                <span className="hidden sm:inline">Explorar módulo</span>
                <span className="sm:hidden">Explorar</span>
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </Link>

          <Link to="/prompts" className="group block">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="h-full bg-neutral-900/50 border border-white/5 rounded-2xl md:rounded-3xl p-5 md:p-8 hover:border-[#D97757]/40 transition-colors relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 p-4 md:p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                <ClaudeLogo className="w-20 h-20 md:w-32 md:h-32 text-[#D97757]" />
              </div>
              <ClaudeLogo className="w-6 h-6 md:w-8 md:h-8 text-[#D97757] mb-3 md:mb-6" />
              <h3 className="text-lg md:text-2xl font-semibold mb-1 md:mb-2 leading-tight">Prompts</h3>
              <p className="text-neutral-400 text-[11px] md:text-base mb-4 md:mb-8 flex-1 leading-snug">Diseña sistemas en vez de instrucciones ciegas.</p>
              <div className="flex items-center text-[#D97757] font-medium text-[10px] md:text-sm gap-1 md:gap-2 mt-auto">
                <span className="hidden sm:inline">Explorar módulo</span>
                <span className="sm:hidden">Explorar</span>
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </Link>

          <Link to="/herramientas" className="group block">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="h-full bg-neutral-900/50 border border-white/5 rounded-2xl md:rounded-3xl p-5 md:p-8 hover:border-emerald-500/30 transition-colors relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 p-4 md:p-8 flex gap-2 opacity-[0.04] group-hover:opacity-10 transition-opacity">
                <OpenAILogo className="w-16 h-16 md:w-24 md:h-24 text-emerald-400" />
              </div>
              <div className="flex gap-2 md:gap-4 mb-3 md:mb-6">
                <OpenAILogo className="w-6 h-6 md:w-8 md:h-8 text-emerald-400" />
                <GeminiLogo className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />
              </div>
              <h3 className="text-lg md:text-2xl font-semibold mb-1 md:mb-2 leading-tight">Herramientas</h3>
              <p className="text-neutral-400 text-[11px] md:text-base mb-4 md:mb-8 flex-1 leading-snug">Ecosistema actual: ChatGPT, Gemini, etc.</p>
              <div className="flex items-center text-emerald-400 font-medium text-[10px] md:text-sm gap-1 md:gap-2 mt-auto">
                <span className="hidden sm:inline">Explorar módulo</span>
                <span className="sm:hidden">Explorar</span>
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </Link>

          <Link to="/ganar-dinero" className="group block">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="h-full bg-neutral-900/50 border border-white/5 rounded-2xl md:rounded-3xl p-5 md:p-8 hover:border-amber-500/30 transition-colors relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 p-4 md:p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                <TrendingUp className="w-20 h-20 md:w-32 md:h-32 text-amber-400" />
              </div>
              <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-amber-400 mb-3 md:mb-6" />
              <h3 className="text-lg md:text-2xl font-semibold mb-1 md:mb-2 leading-tight">Ingresos</h3>
              <p className="text-neutral-400 text-[11px] md:text-base mb-4 md:mb-8 flex-1 leading-snug">Monetiza automatizaciones e IA.</p>
              <div className="flex items-center text-amber-400 font-medium text-[10px] md:text-sm gap-1 md:gap-2 mt-auto">
                <span className="hidden sm:inline">Explorar módulo</span>
                <span className="sm:hidden">Explorar</span>
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </Link>

        </div>
      </section>

      {/* SECCIÓN FUNDAMENTOS (SCROLL) */}
      <section className="relative border-t border-white/5 bg-black py-16 md:py-32 overflow-hidden">
        {/* Luz de fondo sutil */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-8 md:mb-16"
          >
            <span className="text-2xl font-semibold text-neutral-600">00</span>
            <div className="h-px bg-neutral-800 flex-1" />
            <h2 className="text-3xl font-bold tracking-tight">Fundamentos</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <ResponsiveCard 
              icon={BrainCircuit}
              bgIconColor="text-sky-400"
              title="Mentalidad de Orquestador"
              subtitle="Arquitectura > Sintaxis"
              content={<>El desarrollador deja de ser un "picador de código" para convertirse en un arquitecto. El humano define la estrategia, audita y valida, mientras la IA ejecuta el trabajo pesado.</>}
              hoverBorderClass="hover:border-sky-500/30"
              delay={0}
            />

            <ResponsiveCard 
              icon={Database}
              bgIconColor="text-purple-400"
              title="Ventana de Contexto"
              subtitle="Tokens & Memoria"
              content={<>La ventana de contexto es la memoria a corto plazo de la IA, y los tokens son las piezas de información. Si saturas el contexto, el modelo "olvida" las primeras instrucciones.</>}
              hoverBorderClass="hover:border-purple-500/30"
              delay={0.1}
            />

            <ResponsiveCard 
              icon={ShieldAlert}
              bgIconColor="text-emerald-400"
              title="Alucinaciones & RAG"
              subtitle="Cero Invenciones"
              content={<>Entender que la IA predice texto y puede inventar cosas si no sabe la respuesta (alucinaciones). Para evitarlo, se usan técnicas como <strong>RAG (Retrieval-Augmented Generation)</strong>, que limitan a la IA a responder solo basándose en documentos específicos que tú le proporcionas.</>}
              className="md:col-span-2 bg-[#0d0d0d]/90 shadow-2xl"
              hoverBorderClass="hover:border-emerald-500/30"
              delay={0.2}
            />
          </div>

          {/* DICCIONARIO DEL ORQUESTADOR (NUEVA SECCIÓN) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mt-16 md:mt-24 mb-8 md:mb-12"
          >
            <h3 className="text-2xl font-bold text-white tracking-tight">Ideas clave </h3>
            <div className="h-px bg-white/10 flex-1" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 md:mb-16">
            {/* Tarjeta 1: Chat vs Agente */}
            <ResponsiveCard 
              icon={Bot}
              bgIconColor="text-amber-400"
              title="Chatbot vs. Agente"
              subtitle="Reactivo vs Proactivo"
              content={<>Un <strong>chatbot</strong> es reactivo: espera tu pregunta para dar una respuesta. <br/><br/>Un <strong>agente</strong> es proactivo: le das un objetivo y opera en un bucle autónomo (piensa, decide, usa herramientas externas como tu terminal y actúa) hasta completarlo.</>}
              hoverBorderClass="hover:border-amber-500/30"
              delay={0}
            />

            {/* Tarjeta 2: Prompt vs System Prompt */}
            <ResponsiveCard 
              icon={Terminal}
              bgIconColor="text-blue-400"
              title="Prompt vs. System"
              subtitle="Instrucción vs Alma"
              content={<>El <strong>Prompt</strong> es la instrucción inmediata que escribes en la caja de texto. <br/><br/>El <strong>System Prompt</strong> son las instrucciones base ocultas ("el alma") que definen cómo se comportará la IA en todo momento (su rol, tono y reglas estrictas de formato).</>}
              hoverBorderClass="hover:border-blue-500/30"
              delay={0.1}
            />

            {/* Tarjeta 3: LLM vs Interfaz */}
            <ResponsiveCard 
              icon={Cpu}
              bgIconColor="text-rose-400"
              title="LLM vs. Interfaz"
              subtitle="Motor vs Carrocería"
              content={<>El <strong>LLM</strong> (Large Language Model) es el "motor" o cerebro subyacente que procesa el texto (ej. GPT-4, Llama 3). <br/><br/>La <strong>interfaz</strong> (ej. ChatGPT, LM Studio) es solo la aplicación web o "carrocería" que usas para interactuar visualmente con ese motor.</>}
              hoverBorderClass="hover:border-rose-500/30"
              delay={0.2}
            />
          </div>

          {/* Componente Desplegable */}
          <ExpandableInfo title="Saber más: Documentación Avanzada" color="sky">
            <a href="https://platform.openai.com/docs/models" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
              <ExternalLink className="w-3 h-3" /> Entendiendo los Tokens y Modelos (OpenAI)
            </a>
            <a href="https://www.anthropic.com/news/context-windows" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
              <ExternalLink className="w-3 h-3" /> ¿Qué es la Ventana de Contexto? (Anthropic)
            </a>
          </ExpandableInfo>

        </div>
      </section>

      {/* SECCIÓN FUNDAMENTOS PROVOCATIVOS */}
      <section className="relative border-t border-white/5 bg-black py-16 md:py-32 overflow-hidden">
        {/* Luz de fondo sutil */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-8 md:mb-16"
          >
            <span className="text-2xl font-semibold text-neutral-600">00</span>
            <div className="h-px bg-neutral-800 flex-1" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Verdades Incómodas</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <ResponsiveCard 
              icon={ShieldAlert}
              bgIconColor="text-rose-400"
              title="Vibe Coding es un Peligro"
              subtitle="Cero Control"
              content={<>Pulsar TAB compulsivamente o decirle a Cursor "hazme una app de tareas" sin escribir especificaciones ni tests automatizados te dará un juguete, no un producto. La falta de validación humana en el bucle es una receta para el desastre técnico.</>}
              hoverBorderClass="hover:border-rose-500/30"
              delay={0}
            />

            <ResponsiveCard 
              icon={Terminal}
              bgIconColor="text-purple-400"
              title="Prompt Engineer es temporal"
              subtitle="El Fin del Prompt Ciego"
              content={<>Aprender a escribir "actúa como un experto..." ya no aporta valor. La verdadera ingeniería consiste en construir sistemas que inyecten el contexto necesario en el LLM mediante RAG, MCP y memorias vectoriales.</>}
              hoverBorderClass="hover:border-purple-500/30"
              delay={0.1}
            />
          </div>

        </div>
      </section>

    </div>
  );
}