import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

const GlobalAudioContext = createContext(null);

export function GlobalAudioProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [entered, setEntered] = useState(false);

  const audioRef = useRef(null);
  const trackSrc = "/audio-track.mp4";

  useEffect(() => {
    const media = audioRef.current;
    if (!media) return;

    const onTimeUpdate = () => {
      const cur = media.currentTime || 0;
      const dur = media.duration || 1;
      setCurrentTime(cur);
      setDuration(media.duration || 0);
      setProgress((cur / dur) * 100);
    };

    const onLoadedMetadata = () => {
      setDuration(media.duration || 0);
    };

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    media.addEventListener('timeupdate', onTimeUpdate);
    media.addEventListener('loadedmetadata', onLoadedMetadata);
    media.addEventListener('play', onPlay);
    media.addEventListener('pause', onPause);
    media.addEventListener('ended', onEnded);

    return () => {
      media.removeEventListener('timeupdate', onTimeUpdate);
      media.removeEventListener('loadedmetadata', onLoadedMetadata);
      media.removeEventListener('play', onPlay);
      media.removeEventListener('pause', onPause);
      media.removeEventListener('ended', onEnded);
    };
  }, []);

  const handleEnterSite = () => {
    setEntered(true);
    const media = audioRef.current;
    if (media) {
      media.muted = false;
      media.volume = 0.8;
      const playPromise = media.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsMuted(false);
          })
          .catch((err) => {
            console.warn("Autoplay audio blocked:", err);
          });
      }
    }
  };

  const togglePlay = () => {
    const media = audioRef.current;
    if (!media) return;
    if (!media.paused) {
      media.pause();
      setIsPlaying(false);
    } else {
      media.muted = false;
      media.volume = 0.8;
      const playPromise = media.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsMuted(false);
          })
          .catch((err) => console.warn("Audio play error:", err));
      }
    }
  };

  const stopSong = () => {
    const media = audioRef.current;
    if (!media) return;
    media.pause();
    media.currentTime = 0;
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
  };

  const toggleMute = () => {
    const media = audioRef.current;
    if (!media) return;
    media.muted = !media.muted;
    setIsMuted(media.muted);
  };

  const handleSeek = (newPercent) => {
    const media = audioRef.current;
    if (media && duration) {
      const newTime = (newPercent / 100) * duration;
      media.currentTime = newTime;
      setProgress(newPercent);
      setCurrentTime(newTime);
    }
  };

  return (
    <GlobalAudioContext.Provider value={{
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
    }}>
      <video
        ref={audioRef}
        src={trackSrc}
        loop
        playsInline
        preload="auto"
        style={{ display: 'none' }}
      />
      {children}
    </GlobalAudioContext.Provider>
  );
}

export function useGlobalAudio() {
  return useContext(GlobalAudioContext);
}
