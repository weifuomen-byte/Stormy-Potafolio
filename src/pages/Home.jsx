import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Square,
  Volume2, 
  VolumeX, 
  Mail,
  Eye,
  Box,
  CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGlobalAudio } from '../context/AudioContext.jsx';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const {
    isPlaying,
    isMuted,
    progress,
    currentTime,
    duration,
    entered,
    handleEnterSite,
    togglePlay,
    stopSong,
    toggleMute,
    handleSeek
  } = useGlobalAudio();

  const [views, setViews] = useState(0);

  const videoSrc = "https://r2.guns.lol/7359e442-04b6-4640-8eb8-a737d920447c.mp4";
  const avatarSrc = "/killua-avatar.jpg";
  const avatarDecoration = "https://cdn.discordapp.com/avatar-decoration-presets/a_d3da36040163ee0f9176dfe7ced45cdc.png";

  useEffect(() => {
    const storedViews = localStorage.getItem('stormmy_portfolio_views_v2');
    let count = storedViews ? parseInt(storedViews, 10) : 0;
    if (!sessionStorage.getItem('stormmy_session_counted')) {
      count += 1;
      localStorage.setItem('stormmy_portfolio_views_v2', count.toString());
      sessionStorage.setItem('stormmy_session_counted', 'true');
    }
    setViews(count);
  }, []);

  const formatTime = (secs) => {
    if (isNaN(secs) || secs === 0) return "0:00";
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  return (
    <div className="guns-home-root animate-fade-in">
      <div className="guns-bg-video-container">
        <video
          src={videoSrc}
          autoPlay
          loop
          playsInline
          muted
          className="guns-bg-video"
        />
        <div className="guns-video-blur-layer"></div>
        <div className="guns-video-vignette"></div>
      </div>

      {!entered && (
        <div className="guns-enter-overlay animate-fade-in" onClick={handleEnterSite}>
          <div className="enter-text-pulse">click to enter...</div>
        </div>
      )}

      <button 
        className="guns-volume-toggle-btn"
        onClick={toggleMute}
        title={isMuted ? "Activar audio" : "Silenciar audio"}
        aria-label="Silenciar / Activar sonido"
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>

      <div className="container guns-card-wrapper">
        <div className="guns-profile-card">
          
          <div className="guns-avatar-container">
            <div className="guns-avatar-wrapper">
              <img src={avatarSrc} alt="Stormy Avatar" className="guns-avatar-img" />
              <img src={avatarDecoration} alt="Headset Decoration" className="guns-avatar-decoration" />
              <div className="guns-status-dot-wrap" title="En línea">
                <span className="guns-status-dot"></span>
              </div>
            </div>
          </div>

          <div className="guns-header-row">
            <h1 className="guns-username">Stormmy</h1>
          </div>

          <div className="guns-subhead-row">
            <h2 className="guns-subtitle">
              Developer / Staff Manager
            </h2>
          </div>

          <div className="guns-discord-presence">
            <div className="presence-top">
              <div className="presence-user-badge">
                <span className="presence-online-pulse"></span>
                <span className="presence-display-name">Stormmy</span>
                <span className="presence-tag-pill">@stormmy.dev</span>
              </div>
            </div>
            <div className="presence-status-marquee">
              <CheckCircle2
                size={16}
                className="comisiones-check-animated"
              />
              <span className="marquee-text">
                Comisiones On
              </span>
            </div>
          </div>

          <div className="guns-spotify-widget">
            <div className="spotify-widget-left">
              <div className={`spotify-cover-art ${isPlaying ? 'rotating' : ''}`} onClick={togglePlay} title="Pausar / Reproducir">
                <img src={avatarSrc} alt="Cover" className="spotify-cover-img" />
                <div className="spotify-vinyl-center"></div>
              </div>
              <div className="spotify-track-meta">
                <div className="spotify-title-line">
                  <span className="spotify-track-name">TRIZZIE — Killua Hunter x Hunter</span>
                  {isPlaying && (
                    <span className="spotify-equalizer">
                      <span></span><span></span><span></span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="spotify-widget-controls">
              <button 
                className="spotify-ctrl-btn play" 
                onClick={togglePlay}
                title={isPlaying ? "Pausar música" : "Reproducir música"}
              >
                {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
              </button>

              <button 
                className="spotify-ctrl-btn stop" 
                onClick={stopSong}
                title="Detener y quitar canción"
              >
                <Square size={12} fill="currentColor" />
              </button>
            </div>
          </div>

          <div className="spotify-progress-container">
            <div className="spotify-track-bar">
              <div 
                className="spotify-progress-fill" 
                style={{ width: `${progress}%` }}
              >
                <div className="spotify-progress-thumb"></div>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={progress || 0} 
                onChange={(e) => handleSeek(parseFloat(e.target.value))} 
                className="spotify-seek-input" 
              />
            </div>
            <div className="spotify-time-stamps">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="guns-social-links-row">
            <a 
              href="https://youtube.com/@oficial.stormy" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="guns-social-btn"
              title="YouTube"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span className="social-btn-label">YouTube</span>
            </a>
            <a 
              href="https://instagram.com/oficial.stormy/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="guns-social-btn"
              title="Instagram"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
              <span className="social-btn-label">Instagram</span>
            </a>
            <button 
              onClick={() => { navigate('/contacto'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="guns-social-btn"
              title="Discord: stormydev"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              <span className="social-btn-label">Discord</span>
            </button>
            <a 
              href="https://namemc.com/Stormmy_" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="guns-social-btn"
              title="NameMC (Minecraft)"
            >
              <Box size={17} />
              <span className="social-btn-label">NameMC</span>
            </a>
            <a 
              href="mailto:stormyoficial.es@gmail.com" 
              className="guns-social-btn"
              title="Correo Electrónico"
            >
              <Mail size={17} />
              <span className="social-btn-label">Correo</span>
            </a>
          </div>

          <div className="guns-card-bottom-bar">
            <div className="guns-views-count" title="Vistas registradas">
              <Eye size={13} />
              <span>{views} {views === 1 ? 'vista' : 'vistas'}</span>
            </div>
            <div className="guns-sub-label">
              <span>Copyright © 2020 - 2026 | Stormmy</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
