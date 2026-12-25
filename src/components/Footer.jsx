import React from 'react';
import './Footer.css';

export default function Footer({ setActivePage }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            <span className="footer-brand-badge">S</span>
            <span className="footer-brand-name">Stormy</span>
          </div>
          <p className="footer-motto">
            Desarrollo técnico, bots de Discord, soluciones de Minecraft y experiencias web minimalistas.
          </p>
        </div>

        <div className="footer-links-group">
          <div className="footer-column">
            <h4 className="footer-column-title">Navegación</h4>
            <button onClick={() => { setActivePage('inicio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Inicio</button>
            <button onClick={() => { setActivePage('sobre-mi'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Sobre mí</button>
            <button onClick={() => { setActivePage('trayectoria'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Trayectoria</button>
            <button onClick={() => { setActivePage('proyectos'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Proyectos</button>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">Especialidades</h4>
            <span>Bots de Discord</span>
            <span>Servidores Minecraft</span>
            <span>Desarrollo Web</span>
            <span>Diseño Gráfico</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copyright">
            © {currentYear} Stormy. Todos los derechos reservados.
          </p>
          <p className="footer-tagline">
            Construido con precisión y código limpio.
          </p>
        </div>
      </div>
    </footer>
  );
}
