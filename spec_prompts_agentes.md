## 1. Hero Section (Introducción)
*   **Título Principal:** El Salto Agéntico: De Chatbots a Empleados Autónomos.
*   **Subtítulo:** Domina la ingeniería de prompts y aprende a orquestar sistemas multiagente. Pasa de hacer preguntas aisladas a liderar un ejército de asistentes que planifican, codifican y operan herramientas externas por ti.
*   **Concepto Central:** "Basura entra, basura sale" (GIGO). El rendimiento de una IA depende 100% de la calidad de tus instrucciones y de la arquitectura de tu sistema.

## 2. Ingeniería de Prompts Eficaz
Para obtener resultados de nivel Senior, no basta con pedir "haz un código para un login". Un prompt profesional debe evitar alucinaciones y estructurarse utilizando etiquetas XML y formato Markdown.
*   **La Anatomía del Prompt Perfecto:**
    *   **Rol:** Quién es la IA y su nivel de experiencia (ej. "Actúa como un Arquitecto de Software").
    *   **Contexto:** Información del proyecto, tecnologías y el objetivo final.
    *   **Tarea:** La instrucción exacta y detallada de lo que debe hacer.
    *   **Restricciones:** Qué reglas debe seguir y qué *no* debe hacer bajo ninguna circunstancia.
    *   **Formato de Salida:** Cómo debe entregar la respuesta (ej. tablas, JSON, bloques de código).
*   **System Prompts y `agents.md`:** Archivos base que le dan el "alma" al proyecto. Definen las reglas generales, el stack tecnológico y las convenciones de código para no tener que repetirlas en cada interacción.

## 3. De Chatbot a Agente: El Bucle Autónomo (The Loop)
La diferencia fundamental: un chat funciona en un solo turno (pregunta-respuesta). Un agente opera en un bucle autónomo hasta completar su objetivo.
*   **Entiende:** Analiza la petición y el estado actual de los archivos.
*   **Planifica (Plan Mode):** Trazar una estrategia paso a paso antes de escribir código. El humano (orquestador) valida este plan.
*   **Actúa:** Ejecuta comandos, crea archivos o escribe código.
*   **Se Autoevalúa:** Verifica si el código funciona, lee los errores de la terminal y se autocorrige si es necesario, repitiendo el bucle.

## 4. Los Superpoderes Agénticos (Ampliando las Capacidades)
Un agente puro está aislado, pero con estas tres piezas clave se convierte en un sistema imbatible:
*   **MCP (Model Context Protocol):** El traductor universal. Es un estándar que permite al agente salir de su entorno y conectarse a herramientas externas de forma segura. Gracias al MCP, tu IA puede leer tu base de datos, publicar en GitHub, consultar Notion o enviar mensajes por Slack automáticamente.
*   **Skills (Habilidades / SOPs):** Procedimientos Operativos Estándar. Son archivos pequeños que enseñan a la IA cómo hacer una tarea específica (ej. "cómo redactar una propuesta" o "cómo crear un componente en React"). Al usar Skills, evitamos saturar la ventana de contexto de la IA con instrucciones repetitivas.
*   **Memoria Persistente (Engram / memory.md):** Las IA sufren de "amnesia" cuando su ventana de contexto se llena y se compacta. Para evitar perder conocimiento clave (preferencias del usuario, aprendizajes de errores pasados), los agentes guardan esta información en archivos de memoria persistente a los que siempre pueden acceder.

## 5. Orquestación Multiagente y Human in the Loop
El estado del arte del desarrollo:
*   **Divide y Vencerás:** Un "Agente Orquestador" divide una tarea grande y despliega "Subagentes" en paralelo (ej. un investigador, un diseñador, un implementador y un revisor de seguridad).
*   **Git Worktrees:** Para evitar el caos de múltiples IAs modificando el mismo archivo a la vez, los agentes trabajan en ramas de código aisladas (*Worktrees*).
*   **Human in the Loop:** A pesar de la automatización, tú eres "Tony Stark" y la IA es "Jarvis". Mantenerte en el bucle para guiar, validar estrategias y auditar la seguridad es la única forma de evitar el *vibe coding* (programar a ciegas) y asegurar que el software sea robusto.
