import React from 'react';
import { 
  Home as HomeIcon, 
  User, 
  Briefcase, 
  FolderGit2, 
  Mail,
  Search,
  Volume2,
  VolumeX,
  Sun,
  Moon
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useGlobalAudio } from '../context/AudioContext';
import { useTheme } from '../context/ThemeContext';
import './FloatingDock.css';

export default function FloatingDock({ onOpenCommandPalette }) {
  const { isPlaying, togglePlay } = useGlobalAudio();
  const { theme, toggleTheme } = useTheme();

  const dockItems = [
    { to: '/', label: 'Inicio', icon: HomeIcon },
    { to: '/sobre-mi', label: 'Sobre mí', icon: User },
    { to: '/trayectoria', label: 'Trayectoria', icon: Briefcase },
    { to: '/proyectos', label: 'Proyectos', icon: FolderGit2 },
    { to: '/contacto', label: 'Contacto', icon: Mail },
  ];

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="floating-dock-bar">
      <div className="dock-pill-container">
        {dockItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={({ isActive }) => `dock-btn ${isActive ? 'active' : ''}`}
              title={item.label}
              aria-label={item.label}
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 1.8} />
                  <span className="dock-tooltip">{item.label}</span>
                  {isActive && <span className="dock-active-glow" />}
                </>
              )}
            </NavLink>
          );
        })}

        <span style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.14)', margin: '0 4px' }} />

        <button
          type="button"
          onClick={togglePlay}
          className={`dock-btn ${isPlaying ? 'active' : ''}`}
          title={isPlaying ? 'Pausar música' : 'Reproducir música'}
          aria-label="Controlar música"
        >
          {isPlaying ? <Volume2 size={18} strokeWidth={2.2} /> : <VolumeX size={18} strokeWidth={1.8} />}
          <span className="dock-tooltip">{isPlaying ? 'Pausar' : 'Música'}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="dock-btn"
          title={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
          aria-label="Cambiar tema"
        >
          {theme === 'dark' ? <Sun size={17} strokeWidth={1.8} /> : <Moon size={17} strokeWidth={1.8} />}
          <span className="dock-tooltip">{theme === 'dark' ? 'Claro' : 'Oscuro'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="dock-btn"
          title="Comandos rápidos (Ctrl+K)"
          aria-label="Abrir paleta de comandos"
        >
          <Search size={17} strokeWidth={1.8} />
          <span className="dock-tooltip">Ctrl+K</span>
        </button>
      </div>
    </nav>
  );
}
