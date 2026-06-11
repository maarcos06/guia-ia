export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md bg-black/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Un logo minimalista de texto por ahora */}
          <span className="text-white font-semibold tracking-tight text-lg">
            IA Interactiva.
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#fundamentos" className="text-sm text-neutral-400 hover:text-white transition-colors">
            Fundamentos
          </a>
          <a href="#prompts" className="text-sm text-neutral-400 hover:text-white transition-colors">
            Prompts
          </a>
          <a href="#herramientas" className="text-sm text-neutral-400 hover:text-white transition-colors">
            Herramientas
          </a>
        </nav>
        <button className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-neutral-200 transition-colors">
          Empezar
        </button>
      </div>
    </header>
  );
}
