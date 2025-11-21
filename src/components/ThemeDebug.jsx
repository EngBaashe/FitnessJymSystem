// Create this file as src/components/ThemeDebug.jsx
import React from 'react';
import { useUI } from '../context/UIContext.jsx';

const ThemeDebug = () => {
  const { theme, toggleTheme } = useUI();

  const hasDarkClass = document.documentElement.classList.contains('dark');

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      zIndex: 1000,
      padding: '10px',
      background: theme === 'dark' ? '#000' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000',
      border: '2px solid red'
    }}>
      <p>Theme: {theme}</p>
      <p>Has dark class: {hasDarkClass ? 'Yes' : 'No'}</p>
      <button onClick={toggleTheme} style={{ padding: '5px', marginTop: '5px' }}>
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeDebug;