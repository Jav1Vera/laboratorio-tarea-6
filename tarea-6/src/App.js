import React, { useState } from 'react';
import './App.css';
import Hero from './components/Hero'; // Este contendra los haikus
import ThemeToggleButton from './components/ThemeToggleButton'; 
import BackgroundMusic from './components/BackgroundMusic';
// Los demás componentes

function App() {
  // 2. Declaramos el estado inicial: 'dark'
  const [theme, setTheme] = useState('dark'); 

  // 3. Función para cambiar el estado al hacer clic
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    // 4. Aplicamos una clase CSS global que cambia según el estado 'theme'
    <div className={`App ${theme}`}>
      <header>        
        {/* Aquí colocamos el botón. Le pasamos la función para que pueda cambiar el estado en App.js sin morir */}
        <ThemeToggleButton currentTheme={theme} onToggle={toggleTheme} />
      </header>

      <main>
      <Hero theme={theme} />
      <BackgroundMusic theme={theme} />
      </main>
    </div>
  );
}

export default App;