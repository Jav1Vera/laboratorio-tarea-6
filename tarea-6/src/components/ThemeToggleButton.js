import React from 'react';

function ThemeToggleButton({ currentTheme, onToggle }) {
  // Texto del botón que cambia según el tema actual
  const buttonText = currentTheme === 'light' ? 'Modo Noche 🌙' : 'Modo Día ☀️';

  return (
    <button 
      className="theme-toggle-button"
      onClick={onToggle}
    >
      {buttonText}
    </button>
  );
}

export default ThemeToggleButton;