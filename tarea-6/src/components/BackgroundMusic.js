import React, { useEffect, useRef } from 'react';

function BackgroundMusic({ theme }) {
  const audioRef = useRef(null);

  // Música
  const darkMusic = process.env.PUBLIC_URL + '/music/dark-theme.mp3';
  const lightMusic = process.env.PUBLIC_URL + '/music/light-theme.mp3';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Cambia el track cuando cambia el tema
    audio.src = theme === 'dark' ? darkMusic : lightMusic;
    audio.volume = 0.3; // volumen bajo para fondo
    audio.loop = true;

    // Reproducir cuando el usuario haya interactuado (para evitar bloqueos)
    const playAudio = () => {
      audio.play().catch(() => {});
      window.removeEventListener('click', playAudio);
    };
    window.addEventListener('click', playAudio);

    return () => window.removeEventListener('click', playAudio);
  }, [theme]);

  return <audio ref={audioRef} />;
}

export default BackgroundMusic;