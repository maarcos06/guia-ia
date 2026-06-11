# Especificaciones de Contenido: Sección "IA en Local y Gratuita"

## 1. Hero Section (Introducción)
*   **Título Principal:** Tu IA Privada, a Coste Cero.
*   **Subtítulo:** Olvídate de pagar por tokens. Ejecuta los modelos más potentes directamente en tu ordenador, manteniendo la privacidad total de tus datos y sin depender de la nube.
*   **Beneficios Clave:**
    *   **100% Gratis:** Ejecuta modelos de inteligencia artificial usando la potencia de tu hardware sin límites diarios ni suscripciones [5, 7].
    *   **Privacidad Absoluta:** Tus archivos y código nunca salen de tu ordenador, ideal para proyectos confidenciales [8, 9].
    *   **Control Total:** Tú decides qué modelo usar (desde modelos ligeros de 8 billones de parámetros hasta los más pesados) según las capacidades de tu tarjeta gráfica [10].

## 2. Herramientas Fundamentales
Explicar de forma sencilla las dos grandes vías para correr IA local:
*   **LM Studio:** La opción ideal para principiantes. Es una interfaz gráfica (GUI) muy intuitiva que te permite buscar, descargar y chatear con modelos de código abierto (como Qwen o Llama) con solo un clic. Pesa poco y es facilísimo de usar [6, 11, 12].
*   **Ollama:** La herramienta por excelencia para terminal. Permite instalar y correr modelos mediante simples comandos de consola, y es la pieza clave para integrarse con herramientas de desarrollo [13, 14].

## 3. El Combo Definitivo (Tutorial Paso a Paso): Claude Code + Ollama
Esta es la "Killer Feature" de la sección. Explicar cómo tener un agente programador autónomo sin pagar la API de Anthropic [5].
*   **Paso 1: Instalar Claude Code y Ollama.** Descargar Ollama desde su web oficial e instalar Claude Code globalmente en la terminal (mediante npm o PowerShell) [5, 13, 15]. 
*   **Paso 2: Aumentar la ventana de contexto.** Entrar en las configuraciones de Ollama y subir el "Context Length" (la memoria a corto plazo de la IA) al menos a 32,000 para que el agente pueda leer proyectos grandes sin perder el hilo [16, 17].
*   **Paso 3: Descargar el modelo.** Usar la terminal para descargar un modelo optimizado (por ejemplo, ejecutando `ollama run gpt-os` o el modelo equivalente que soporte la máquina) [18, 19].
*   **Paso 4: Conectar y programar.** Configurar Claude Code para que no use la cuenta de Anthropic en la nube, sino el servidor local de Ollama (haciendo un `/logout` de la API de Anthropic si es necesario y apuntando al modelo local) [20]. ¡A partir de aquí, el agente puede crear webs enteras, analizar carpetas y programar gratis [7, 21]!
