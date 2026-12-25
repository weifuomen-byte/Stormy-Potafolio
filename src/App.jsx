import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import FloatingDock from './components/FloatingDock';
import CommandPalette from './components/CommandPalette';
import ClickEffect from './components/ClickEffect';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import About from './pages/About';
import Trajectory from './pages/Trajectory';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="app-shell" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
          
          {/* Contenido principal ruteado por URLs reales (/sobre-mi, /trayectoria, /proyectos, /contacto) */}
          <main style={{ flex: 1, position: 'relative', zIndex: 2 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sobre-mi" element={<About />} />
              <Route path="/trayectoria" element={<Trajectory />} />
              <Route path="/proyectos" element={<Projects />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          {/* Barra inferior flotante con accesos, tema y buscador Ctrl+K */}
          <FloatingDock onOpenCommandPalette={() => setCmdOpen(true)} />

          {/* Paleta de comandos rápida (Ctrl+K) */}
          <CommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} />

          {/* Animación de click azul celeste */}
          <ClickEffect />
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
