import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, Volume2, VolumeX, Music, Disc3 } from 'lucide-react';
import './MusicPlayer.css';

// Lista de pistas relajantes / lofi libres de derechos con sintetizador de audio fallback
export const playlist = [
  {
    title: "Quiet Moonlight",
    artist: "Lofi Stormy Sessions",
    album: "Midnight Code",
    // Audio ambiental relajante libre de copyright
    src: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3",
    cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150&auto=format&fit=crop&q=80"
  },
  {
    title: "Dreamy Atmosphere",
    artist: "Chill Waves",
    album: "Deep Focus",
    src: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=chill-abstract-intention-12099.mp3",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80"
  },
  {
    title: "Cyber Serenity",
    artist: "Minimal Beats",
    album: "Codeflow",
    src: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=lofi-chill-medium-version-159456.mp3",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=150&auto=format&fit=crop&q=80"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  
  const audioRef = useRef(null);
  const currentTrack = playlist[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(currentTrack.src);
      audioRef.current.volume = 0.5;
    } else {
      audioRef.current.src = currentTrack.src;
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }

    const audio = audioRef.current;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration || 0);
    const onEnded = () => handleNext();

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', onEnded);
    };
  }, [currentTrackIndex]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn("Autoplay blocked or audio load error:", err);
        setIsPlaying(false);
      });
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const formatTime = (secs) => {
    if (isNaN(secs) || secs === 0) return "0:00";
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  return (
    <div className={`spotify-player-widget ${isExpanded ? 'expanded' : ''}`}>
      {/* Mini Bar View */}
      <div className="player-inner">
        {/* Cover / Vinyl Art */}
        <div className={`player-cover-wrap ${isPlaying ? 'spinning' : ''}`} onClick={() => setIsExpanded(!isExpanded)}>
          <img src={currentTrack.cover} alt={currentTrack.title} className="player-cover-img" />
          <div className="player-cover-center-hole"></div>
        </div>

        {/* Track Metadata */}
        <div className="player-info" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="player-title-row">
            <span className="player-track-name">{currentTrack.title}</span>
            {isPlaying && (
              <span className="spotify-bars-animation">
                <span></span><span></span><span></span>
              </span>
            )}
          </div>
          <span className="player-artist-name">{currentTrack.artist}</span>
        </div>

        {/* Player Controls */}
        <div className="player-controls">
          <button 
            className="player-btn play-btn" 
            onClick={togglePlay}
            title={isPlaying ? "Pausar música" : "Reproducir música relajante"}
            aria-label={isPlaying ? "Pausar" : "Reproducir"}
          >
            {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          </button>
          
          <button 
            className="player-btn skip-btn" 
            onClick={handleNext}
            title="Siguiente pista"
            aria-label="Siguiente"
          >
            <SkipForward size={14} />
          </button>

          <button 
            className="player-btn mute-btn" 
            onClick={toggleMute}
            title={isMuted ? "Activar sonido" : "Silenciar"}
            aria-label="Silenciar"
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </div>

      {/* Progress Line */}
      <div className="player-timeline">
        <input 
          type="range" 
          min="0" 
          max={duration || 100} 
          value={currentTime} 
          onChange={handleSeek}
          className="player-timeline-slider"
        />
        <div 
          className="player-timeline-fill" 
          style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
        />
      </div>

      {/* Expanded Details on Click */}
      {isExpanded && (
        <div className="player-expanded-panel animate-fade-in">
          <div className="expanded-badge">
            <span className="spotify-dot"></span>
            <span>Spotify Player Aesthetic • Stormy Relax Mode</span>
          </div>
          <div className="expanded-time-display">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
