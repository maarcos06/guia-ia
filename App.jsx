import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import IaLocalSection from "./components/Sections/IaLocalSection";
// Importa tu barra de navegación general si la tienes extraída

export default function App() {
  return (
    <BrowserRouter>
      {/* Si tienes un Header/Nav global, ponlo aquí arriba para que salga en todas las páginas */}
      
      <Routes>
        {/* Página principal con Hero y Fundamentos */}
        <Route path="/" element={<Home />} />
        
        {/* Subpáginas (Módulos independientes) */}
        <Route path="/ia-local" element={<IaLocalSection />} />
        
        {/* Aquí puedes añadir las rutas a los futuros componentes */}
        <Route path="/prompts" element={
          <div className="min-h-screen bg-black text-white pt-32 text-center font-mono">Construyendo sección Prompts...</div>
        } />
        <Route path="/herramientas" element={
          <div className="min-h-screen bg-black text-white pt-32 text-center font-mono">Construyendo sección Herramientas...</div>
        } />
      </Routes>
    </BrowserRouter>
  );
}