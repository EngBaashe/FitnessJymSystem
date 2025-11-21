// src/components/ThemeTest.jsx
import React from 'react';
import { useUI } from '../context/UIContext.jsx';

const ThemeTest = () => {
  const { theme } = useUI();
  
  return (
    <div className="fixed bottom-4 left-4 z-50 p-4 rounded-lg bg-white dark:bg-black border border-gray-300 dark:border-neutral-700">
      <div className="text-sm font-medium mb-2">Theme Test</div>
      
      <div className="space-y-2 text-xs">
        <div className="bg-white dark:bg-black p-2 border">
          bg-white dark:bg-black
        </div>
        <div className="bg-gray-100 dark:bg-neutral-900 p-2 border">
          bg-gray-100 dark:bg-neutral-900
        </div>
        <div className="text-black dark:text-white p-2 border">
          text-black dark:text-white
        </div>
        <div className="text-gray-600 dark:text-neutral-400 p-2 border">
          text-gray-600 dark:text-neutral-400
        </div>
      </div>
      
      <div className="mt-2 text-xs text-gray-500">
        Current theme: <strong>{theme}</strong>
      </div>
    </div>
  );
};

export default ThemeTest;