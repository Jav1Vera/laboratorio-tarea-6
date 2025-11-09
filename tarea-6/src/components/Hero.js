import React, { useState } from 'react';

function Hero({ theme }) {
  // Haikus
  const haikuDark = "Relojes de noche,\nEl silencio es de lujo,\nSolo tic-tac.";
  const haikuLight = "Oro en la esfera,\nBrilla la luz del día,\nNuevos negocios.";
  const mainHaiku = theme === 'dark' ? haikuDark : haikuLight;

  // Consejos
  const tips = [
    "Carga la Bip antes de salir. No confíes en el respawn del metro.",
    "Si ves una micro vacía en hora punta… es trampa.",
    "A veces la mejor estrategia es esperar a que pase el Transantiago bugueado.",
    "El sol de las 3 PM en verano tiene daño de área. Usa poción de bloqueador.",
    "El lag del Wi-Fi en cafés hipster es parte del lore del juego.",
    "Recuerda: incluso en Santiago, siempre hay checkpoints en las plazas con sombra."
  ];

  // Estado para el índice del tip
  const [tipIndex, setTipIndex] = useState(0);

  // Título del bloque de consejos
  const gameTipTitle = "Consejo del día";

  // Texto del consejo actual
  const gameTip = tips[tipIndex];

  // Función que avanza al siguiente consejo
  const handleNextTip = () => {
    setTipIndex(prev => (prev + 1) % tips.length);
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* Bloque izquierda: Haiku */}
        <div className="hero-left">
          <p className="haiku-text" aria-live="polite">{mainHaiku}</p>
        </div>

        {/* Bloque derecha: Texto + botón */}
        <div className="hero-right">
          <h2>{gameTipTitle}</h2>
          <p className="hero-subtitle">{gameTip}</p>
          <button
            className="hero-cta-button"
            onClick={handleNextTip}
            aria-label="Siguiente consejo"
          >
            Siguiente
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;