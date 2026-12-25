import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ activePage, setActivePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'trayectoria', label: 'Trayectoria' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'contacto', label: 'Contacto' },
  ];

  const handleNav = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar-container">
      <nav className="navbar-inner">
        {/* Brand */}
        <button 
          onClick={() => handleNav('inicio')} 
          className="brand-logo"
          aria-label="Ir al inicio"
        >
          <span className="brand-badge">S</span>
          <span className="brand-name">Stormy</span>
          <span className="brand-dot"></span>
        </button>

        {/* Desktop Nav Links */}
        <div className="nav-desktop-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`nav-link ${activePage === item.id ? 'active' : ''}`}
            >
              {item.label}
              {activePage === item.id && <span className="nav-link-indicator" />}
            </button>
          ))}
        </div>

        {/* CTA Right */}
        <div className="nav-cta-wrapper">
          <button 
            onClick={() => handleNav('contacto')} 
            className="btn btn-primary btn-sm nav-cta-btn"
          >
            <span>Hablemos</span>
            <ArrowUpRight size={14} />
          </button>

          {/* Mobile hamburger button */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay animate-fade-in">
          <div className="mobile-menu-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`mobile-nav-link ${activePage === item.id ? 'active' : ''}`}
              >
                <span>{item.label}</span>
                {activePage === item.id && <span className="mobile-pill">Actual</span>}
              </button>
            ))}
            <div className="mobile-menu-footer">
              <button
                onClick={() => handleNav('contacto')}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Contactar conmigo
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
