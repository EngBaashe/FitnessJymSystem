import React, { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './routes/AppRouter.jsx';
import { UIProvider, useUI } from './context/UIContext.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import './App.css';


const AppContent = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // Slightly longer for app-wide loading

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return <AppRouter />;
};

const App = () => {
  return (
    <BrowserRouter>
      <UIProvider>
        <AppContent />
      </UIProvider>
    </BrowserRouter>
  );
};

export default App;