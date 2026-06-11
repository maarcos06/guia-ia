import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Building2, 
  Code2, 
  Workflow, 
  Database, 
  ShieldAlert, 
  LineChart,
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  Zap,
  ServerCog,
  ChevronDown,
  Layers,
  Scale
} from "lucide-react";

const easeOut = [0.16, 1, 0.3, 1];

// Componente para los Casos de Estudio (Acordeón Premium)
const CaseStudyAccordion = ({ title, problem, built, monetization, risk, lessons }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-6 border border-white/10 rounded-xl overflow-hidden bg-black/40 group hover:border-white/20 transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left transition-colors"
      >
        <span className="font-medium text-white flex items-center gap-3 text-lg">
          <LineChart className="w-5 h-5 text-sky-400" />
          {title}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: easeOut }}
        >
          <ChevronDown className="w-5 h-5 text-neutral-400 group-hover:text-white" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="overflow-hidden"
          >
            <div className="p-5 pt-0 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-4">
                <div>
                  <strong className="block text-xs uppercase tracking-widest text-neutral-500 mb-1">El Problema:</strong>
                  <p className="text-sm text-neutral-300 leading-relaxed">{problem}</p>
                </div>
                <div>
                  <strong className="block text-xs uppercase tracking-widest text-sky-400 mb-1">Qué construyeron:</strong>
                  <p className="text-sm text-neutral-300 leading-relaxed">{built}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                  <strong className="block text-xs uppercase tracking-widest text-emerald-400 mb-1">Cómo monetizan:</strong>
                  <p className="text-sm text-neutral-200 font-medium">{monetization}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong className="block text-xs uppercase tracking-widest text-amber-500 mb-1">Barreras/Riesgo:</strong>
                    <p className="text-sm text-neutral-400">{risk}</p>
                  </div>
                  <div>
                    <strong className="block text-xs uppercase tracking-widest text-purple-400 mb-1">Aprendizaje:</strong>
                    <p className="text-sm text-neutral-400">{lessons}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function GanarDinero() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-sky-500/30 overflow-x-hidden pt-24 pb-32">
      
      {/* 1. HERO SECTION */}
      <section className="relative px-6 pt-20 pb-24 flex flex-col items-center justify-center text-center z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 mb-8 text-xs font-bold text-sky-400 tracking-wide uppercase"
        >
          <TrendingUp className="w-4 h-4" />
          Oportunidades Económicas
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: easeOut }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-neutral-200 to-neutral-600 mb-6"
        >
          Dónde está el <br className="hidden md:block" />
          <span className="text-white">Dinero Real</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easeOut }}
          className="text-lg md:text-2xl text-neutral-400 max-w-3xl leading-relaxed mb-12 font-light"
        >
          Olvida los prompts y el contenido genérico. Descubre cómo la Inteligencia Artificial está operando como un <strong>multiplicador de capacidad empresarial</strong>, creando nuevos océanos azules y reduciendo el coste del software a cero.
        </motion.p>
      </section>

      {/* 2. CAMBIO DE ENFOQUE (MINDSET SHIFT) */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden"
        >
          <div className="bg-[#0a0a0a] p-10 md:p-16 flex flex-col justify-center">
            <h3 className="text-neutral-500 font-medium text-sm tracking-widest uppercase mb-4">La Visión Amateúr</h3>
            <div className="text-2xl font-bold text-white mb-6">"¿Cómo gano dinero <br/>con ChatGPT?"</div>
            <p className="text-neutral-400 leading-relaxed text-sm">
              La mayoría piensa que la IA es el producto. Intentan vender prompts, crear agencias de marketing automatizado sin saber marketing, o saturar internet de artículos genéricos y arte vacío. Esto compite en el mercado de la mediocridad donde el margen es cero.
            </p>
          </div>
          <div className="bg-gradient-to-br from-sky-900/20 to-black p-10 md:p-16 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-10">
              <BrainCircuit className="w-48 h-48 text-sky-400" />
            </div>
            <h3 className="text-sky-400 font-bold text-sm tracking-widest uppercase mb-4 relative z-10">La Visión del Fundador</h3>
            <div className="text-2xl md:text-3xl font-bold text-white mb-6 relative z-10 leading-tight">"¿Qué puedo construir hoy que antes requería un equipo entero?"</div>
            <p className="text-neutral-300 leading-relaxed text-sm relative z-10">
              La IA no es el modelo de negocio, es la <strong>ventaja injusta</strong>. El dinero está en resolver problemas corporativos complejos, bajar radicalmente el coste de operación de las empresas tradicionales y crear Micro-SaaS altamente verticalizados.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 3. CATEGORÍAS PROFUNDAS (BENTO GRID) */}
      <section className="relative z-20 max-w-7xl mx-auto px-6 space-y-8 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ecosistema de Oportunidades</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">No veas esto como ideas de negocio, obsérvalo como ineficiencias de mercado que la IA ha hecho rentables de solucionar.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* A. Servicios Potenciados (2 columnas) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="lg:col-span-2 bg-neutral-900/40 border border-white/5 rounded-3xl p-8 hover:bg-neutral-900/60 transition-colors flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">Servicios B2B & Agencias de IA</h3>
            </div>
            <p className="text-neutral-300 leading-relaxed mb-6">
              Las empresas tradicionales están aterradas de quedarse atrás pero no tienen ni el talento técnico ni el tiempo para investigar. Un solo consultor orquestando agentes puede hacer el trabajo de una pequeña consultora tecnológica.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto">
              <div className="bg-black/50 p-5 rounded-2xl border border-white/5">
                <strong className="text-white block mb-2 text-sm">El Problema:</strong>
                <span className="text-neutral-400 text-sm">Equipos perdiendo horas conciliando datos, atendiendo tickets repetitivos o buscando en PDFs interminables.</span>
              </div>
              <div className="bg-black/50 p-5 rounded-2xl border border-white/5">
                <strong className="text-blue-400 block mb-2 text-sm">La Oferta (ROI):</strong>
                <span className="text-neutral-400 text-sm">Vendes <strong className="text-white">eficiencia</strong>. RAG internos, agentes de voz 24/7 y automatización del CRM. Retainers mensuales altos.</span>
              </div>
            </div>
          </motion.div>

          {/* B. Micro-SaaS (1 columna) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
            className="lg:col-span-1 bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/20 rounded-3xl p-8 hover:border-purple-500/40 transition-colors"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-400">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Micro-SaaS Vertical</h3>
            </div>
            <p className="text-neutral-300 text-sm leading-relaxed mb-6">
              El coste de desarrollar software se desploma gracias a herramientas de Spec-Driven Development (Cursor, Windsurf).
            </p>
            <ul className="space-y-4">
              <li className="text-sm text-neutral-400"><strong className="text-purple-400">Estrategia:</strong> Resuelve un problema minúsculo para un nicho con alto poder adquisitivo (Clínicas, Abogados, Arquitectos).</li>
              <li className="text-sm text-neutral-400"><strong className="text-purple-400">Ejemplo:</strong> SaaS que redacta apelaciones de multas de tráfico basándose en la normativa municipal (Suscripción $49/m).</li>
            </ul>
          </motion.div>

          {/* C. Automatización Interna (1 columna) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
            className="lg:col-span-1 bg-neutral-900/40 border border-white/5 rounded-3xl p-8 hover:bg-neutral-900/60 transition-colors"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400">
                <Workflow className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Automatización de Procesos</h3>
            </div>
            <p className="text-neutral-300 text-sm leading-relaxed mb-6">
              Una gran parte del trabajo administrativo es enrutar información del Punto A al Punto B.
            </p>
            <div className="bg-black/50 p-4 rounded-xl border border-white/5 text-sm text-neutral-400">
              <strong className="text-white block mb-1">Impacto Oculto:</strong>
              Conectar bandejas de entrada, extraer facturas, clasificarlas y subirlas al ERP automáticamente ahorra el salario de 2 personas al año. Vendes la infraestructura.
            </div>
          </motion.div>

          {/* D. Activos Digitales (1 columna) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.3, ease: easeOut }}
            className="lg:col-span-1 bg-neutral-900/40 border border-white/5 rounded-3xl p-8 hover:bg-neutral-900/60 transition-colors"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 text-amber-400">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Activos Digitales & APIs</h3>
            </div>
            <p className="text-neutral-300 text-sm leading-relaxed mb-6">
              No hablamos de PDFs en Gumroad. Hablamos de construir infraestructura, datos y plantillas técnicas de alto valor.
            </p>
            <div className="bg-black/50 p-4 rounded-xl border border-white/5 text-sm text-neutral-400">
              <strong className="text-white block mb-1">El Modelo:</strong>
              Bases de datos enriquecidas con IA, directorios verticales, Boilerplates de código para lanzar SaaS, APIs que resumen papers médicos. Construyes una vez, vendes infinitamente.
            </div>
          </motion.div>

          {/* E. Océanos Azules (1 columna - Destacado) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.4, ease: easeOut }}
            className="lg:col-span-1 bg-[#0a0a0a] border border-sky-500/30 rounded-3xl p-8 shadow-[0_0_40px_rgba(14,165,233,0.1)] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-sky-500/10 to-transparent pointer-events-none" />
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center border border-sky-500/40 text-sky-400">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Océanos Azules (Vacíos)</h3>
            </div>
            <p className="text-neutral-300 text-sm leading-relaxed mb-6 relative z-10">
              Negocios emergentes de infraestructura donde la demanda acaba de nacer y la oferta es nula.
            </p>
            <ul className="space-y-3 relative z-10">
              <li className="text-sm text-neutral-400 flex items-center gap-2"><Zap className="w-4 h-4 text-sky-400" /> Auditorías de gobernanza IA</li>
              <li className="text-sm text-neutral-400 flex items-center gap-2"><Zap className="w-4 h-4 text-sky-400" /> Seguridad (Prevención Prompt Injection)</li>
              <li className="text-sm text-neutral-400 flex items-center gap-2"><Zap className="w-4 h-4 text-sky-400" /> Implementación de MCPs corporativos</li>
            </ul>
          </motion.div>

        </div>
      </section>

      {/* 4. CASOS DE ESTUDIO REALES */}
      <section className="relative z-20 max-w-4xl mx-auto px-6 mb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Análisis de Casos Reales</h2>
          <p className="text-neutral-400 text-lg">Desmontando negocios rentables construidos con mentalidad de orquestador.</p>
        </div>

        <CaseStudyAccordion 
          title="El Agente Telefónico para Clínicas Dentales"
          problem="Las clínicas pierden hasta un 30% de citas potenciales porque los pacientes llaman fuera de horario comercial o cuando la recepción está saturada."
          built="Una centralita virtual con Vapi y un LLM configurado con un System Prompt estricto. El agente responde, revisa el calendario (API de Google/Calendly) y agenda citas en tiempo real con latencia <1s."
          monetization="Cobro de $1,500-$3,000 por el setup inicial (Configuración y testeo) + $300-$500/mes de mantenimiento (Retainer) por clínica."
          risk="Las clínicas son reacias a que una IA hable con sus pacientes. Se requiere mucha validación humana (Shadowing) las primeras semanas."
          lessons="El dinero no está en vender 'IA', está en vender 'Recuperación de ingresos perdidos'. Si salvas 3 citas al mes, el sistema se paga solo."
        />

        <CaseStudyAccordion 
          title="Micro-SaaS para Correctores de Exámenes"
          problem="Profesores de institutos invierten entre 10 y 15 horas de su fin de semana corrigiendo ensayos y preguntas de desarrollo abierto de forma manual."
          built="Una aplicación web sencilla (Next.js + Tailwind) donde el profesor sube las fotos de los exámenes y una rúbrica en PDF. La IA (Claude Opus) procesa la imagen, extrae el texto, califica según la rúbrica y justifica la nota."
          monetization="Modelo B2C por suscripción. $12/mes o pago por uso (créditos) para profesores agobiados."
          risk="Altamente reproducible. La retención (Churn) puede ser un problema en los meses de vacaciones escolares."
          lessons="Este código antes costaba $30k hacerlo. Hoy, usando un orquestador como Cursor, un desarrollador solitario lo lanzó en 4 días (SDD)."
        />

        <CaseStudyAccordion 
          title="RAG Normativo para Asesorías (B2B Interno)"
          problem="Gestores administrativos tardan horas buscando excepciones legales en el BOE y PDFs de normativas fiscales que cambian constantemente."
          built="Un pipeline de ingesta automatizada. Cada vez que sale un BOE nuevo, se vectoriza en una base de datos (Pinecone). Construyeron una interfaz de chat privada para la gestoría donde la IA cita exactamente la página y artículo."
          monetization="B2B Enterprise. $10,000 implementación + $1,000/mes por actualización del corpus documental y SLAs."
          risk="Responsabilidad legal. Si el RAG alucina una norma y el gestor se equivoca, las multas son severas. Solución: Citas exactas y forzar la revisión humana obligatoria."
          lessons="Los negocios aburridos (Boring Businesses) tienen presupuestos enormes para solucionar ineficiencias que el mercado B2C ni siquiera conoce."
        />
      </section>

      {/* 5. MAPA DE OPORTUNIDADES (TABLA) */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 mb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Mapa de Riesgo y Escalabilidad</h2>
          <p className="text-neutral-400">Comparativa técnica para decidir por dónde empezar según tus recursos.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-white/10 text-neutral-400 text-sm tracking-widest uppercase">
                <th className="py-4 px-6 font-medium">Modelo de Negocio</th>
                <th className="py-4 px-6 font-medium text-center">Capital Inicial</th>
                <th className="py-4 px-6 font-medium text-center">Conocimiento Téc.</th>
                <th className="py-4 px-6 font-medium text-center">Tiempo a Mercado</th>
                <th className="py-4 px-6 font-medium text-center">Escalabilidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-5 px-6 font-semibold text-white flex items-center gap-3">
                  <Workflow className="w-5 h-5 text-emerald-400" /> Agencias Automatización (AAA)
                </td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Casi Nulo</td>
                <td className="py-5 px-6 text-center text-amber-400 font-medium">Medio</td>
                <td className="py-5 px-6 text-center text-sky-400 font-medium">Semanas</td>
                <td className="py-5 px-6 text-center text-amber-400 font-medium">Media (Vendes Tiempo)</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-5 px-6 font-semibold text-white flex items-center gap-3">
                  <Code2 className="w-5 h-5 text-purple-400" /> Micro-SaaS AI
                </td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Bajo ($100-$500)</td>
                <td className="py-5 px-6 text-center text-red-400 font-medium">Alto (Orquestador)</td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Días/Semanas</td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Infinita</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-5 px-6 font-semibold text-white flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-blue-400" /> B2B / Auditorías IA
                </td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Casi Nulo</td>
                <td className="py-5 px-6 text-center text-amber-400 font-medium">Medio / Alto</td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Días</td>
                <td className="py-5 px-6 text-center text-red-400 font-medium">Baja (Consultoría 1:1)</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-5 px-6 font-semibold text-white flex items-center gap-3">
                  <Database className="w-5 h-5 text-amber-400" /> Creación de Activos / APIs
                </td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Bajo</td>
                <td className="py-5 px-6 text-center text-amber-400 font-medium">Medio</td>
                <td className="py-5 px-6 text-center text-amber-400 font-medium">Meses</td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Alta (Costo marginal 0)</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-5 px-6 font-semibold text-white flex items-center gap-3">
                  <ShieldAlert className="w-5 h-5 text-sky-400" /> Seguridad e Infra (MCPs)
                </td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Bajo</td>
                <td className="py-5 px-6 text-center text-red-400 font-medium">Muy Alto</td>
                <td className="py-5 px-6 text-center text-amber-400 font-medium">Semanas</td>
                <td className="py-5 px-6 text-center text-emerald-400 font-medium">Alta (Contratos Enterprise)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. CTA FINAL */}
      <section className="relative z-20 max-w-4xl mx-auto px-6 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="bg-gradient-to-b from-[#111] to-black border border-white/10 rounded-3xl p-10 md:p-16 shadow-2xl overflow-hidden relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.15),transparent_60%)] pointer-events-none" />
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10 tracking-tight">
            El verdadero cuello de botella ya no es escribir código.
          </h2>
          <p className="text-neutral-400 mb-10 max-w-2xl mx-auto relative z-10 text-lg">
            La barrera de ejecución técnica ha desaparecido. Los ganadores de esta década serán los que tengan una distribución excelente (audiencia) o un profundo conocimiento de problemas nicho. Sé un orquestador.
          </p>
          <Link 
            to="/metodologia" 
            className="inline-flex items-center justify-center gap-2 bg-white text-black font-semibold px-8 py-4 rounded-full hover:bg-neutral-200 transition-colors relative z-10"
          >
            Aprender la Metodología (SDD)
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>
      
    </div>
  );
}