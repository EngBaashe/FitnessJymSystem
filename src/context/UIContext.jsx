import React, { createContext, useContext, useState, useEffect } from 'react';

const UIContext = createContext(null);

const UIProvider = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleSidebar = () => setSidebarCollapsed(prev => !prev);
  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark');

  const value = {
    sidebarCollapsed,
    toggleSidebar,
    theme,
    toggleTheme
  };

  return (
    <UIContext.Provider value={value}>
      {children}
    </UIContext.Provider>
  );
};

const useUI = () => useContext(UIContext);

export { UIProvider, useUI };