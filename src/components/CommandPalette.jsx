import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Home,
  User,
  Briefcase,
  FolderGit2,
  Mail,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Copy,
  X,
  CornerDownLeft
} from 'lucide-react';
import { useGlobalAudio } from '../context/AudioContext';
import { useToast } from '../context/ToastContext';
import './CommandPalette.css';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { isPlaying, isMuted, togglePlay, toggleMute } = useGlobalAudio();
  const { showToast } = useToast();

  const commands = [
    {
      id: 'nav-home',
      group: 'Navegación',
      label: 'Ir a Inicio',
      hint: 'stormy.dev/',
      icon: Home,
      action: () => {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'nav-about',
      group: 'Navegación',
      label: 'Ir a Sobre Mí & Studio',
      hint: 'stormy.dev/sobre-mi',
      icon: User,
      action: () => {
        navigate('/sobre-mi');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'nav-trajectory',
      group: 'Navegación',
      label: 'Ir a Trayectoria',
      hint: 'stormy.dev/trayectoria',
      icon: Briefcase,
      action: () => {
        navigate('/trayectoria');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'nav-projects',
      group: 'Navegación',
      label: 'Ir a Proyectos',
      hint: 'stormy.dev/proyectos',
      icon: FolderGit2,
      action: () => {
        navigate('/proyectos');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'nav-contact',
      group: 'Navegación',
      label: 'Ir a Contacto',
      hint: 'stormy.dev/contacto',
      icon: Mail,
      action: () => {
        navigate('/contacto');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 'audio-play',
      group: 'Música',
      label: isPlaying ? 'Pausar música de fondo' : 'Reproducir música de fondo',
      hint: isPlaying ? 'En reproducción' : 'Pausado',
      icon: isPlaying ? Pause : Play,
      action: () => {
        togglePlay();
        showToast(isPlaying ? 'Música pausada' : 'Reproduciendo música');
      }
    },
    {
      id: 'audio-mute',
      group: 'Música',
      label: isMuted ? 'Activar sonido' : 'Silenciar música',
      hint: isMuted ? 'Silenciado' : 'Con sonido',
      icon: isMuted ? Volume2 : VolumeX,
      action: () => {
        toggleMute();
        showToast(isMuted ? 'Sonido activado' : 'Música silenciada');
      }
    },
    {
      id: 'copy-discord',
      group: 'Acciones Rápidas',
      label: 'Copiar Discord: stormydev',
      hint: 'Portapapeles',
      icon: Copy,
      action: () => {
        navigator.clipboard?.writeText('stormydev');
        showToast('Discord copiado: stormydev');
      }
    },
    {
      id: 'copy-email',
      group: 'Acciones Rápidas',
      label: 'Copiar Email: stormyoficial.es@gmail.com',
      hint: 'Portapapeles',
      icon: Copy,
      action: () => {
        navigator.clipboard?.writeText('stormyoficial.es@gmail.com');
        showToast('Email copiado al portapapeles');
      }
    }
  ];

  const filtered = commands.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(query.toLowerCase()) ||
      cmd.group.toLowerCase().includes(query.toLowerCase()) ||
      cmd.hint.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="cmd-backdrop" onClick={onClose}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-row">
          <Search size={17} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Buscar página, música o acción rápida..."
            className="cmd-input"
          />
          <button type="button" className="cmd-close-btn" onClick={onClose} aria-label="Cerrar">
            <X size={15} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No se encontraron comandos para "{query}"</div>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  className={`cmd-item ${isSelected ? 'selected' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                >
                  <div className="cmd-item-left">
                    <span className="cmd-item-icon">
                      <Icon size={15} />
                    </span>
                    <div className="cmd-item-text">
                      <span className="cmd-item-label">{cmd.label}</span>
                      <span className="cmd-item-group">{cmd.group}</span>
                    </div>
                  </div>
                  <div className="cmd-item-right">
                    <span className="cmd-item-hint">{cmd.hint}</span>
                    {isSelected && <CornerDownLeft size={13} className="cmd-enter-icon" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span><kbd>↑↓</kbd> navegar</span>
          <span><kbd>Enter</kbd> ejecutar</span>
          <span><kbd>Esc</kbd> cerrar</span>
        </div>
      </div>
    </div>
  );
}
