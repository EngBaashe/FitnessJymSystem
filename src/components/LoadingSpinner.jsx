import React from 'react';
import './LoadingSpinner.css'; // Keeps the custom animations

// Utility class to keep Tailwind classes manageable
const SPIN_RING_CLASSES = "h-20 w-20 rounded-full border-4 relative";

const LoadingSpinner = ({ fullScreen = true }) => {
  const overlayClass = fullScreen
    ? "fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-black"
    : "flex items-center justify-center w-full h-full bg-white dark:bg-black";

  return (
    <div className={overlayClass} role="status" aria-live="polite" aria-label="Content is loading">
      <div className="flex flex-col items-center">
        {/* Spinning logo container */}
        <div className="relative mb-6">
          <div className={SPIN_RING_CLASSES}>
            {/* Outer Ring: Slow, subtle spin */}
            <div className="absolute inset-0 rounded-full border-4 border-gray-300 dark:border-neutral-700 opacity-50 border-t-transparent animate-slow-spin"></div>

            {/* Inner Accent Arc: Faster, more visible spin with an accent color */}
            <div
              className="absolute inset-0 rounded-full border-4 border-transparent border-t-black dark:border-t-white animate-fast-spin"
              style={{ clipPath: 'polygon(0 0, 50% 0, 50% 50%, 0 50%)' }}
            ></div>
          </div>
          
          {/* Logo in center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="/Logo/Logo, Sample.jpg"
              alt="Fitness Jym Logo - Loading"
              className="h-12 w-12 object-cover rounded-full shadow-lg"
              loading="eager"
            />
          </div>
        </div>

        {/* Loading text */}
        <div className="text-center">
          <p className="text-lg font-semibold text-black dark:text-white mb-1 tracking-wider">
            Fitness Jym
          </p>
          <p className="text-sm text-gray-600 dark:text-neutral-400">
            {/* <span className="dot-animation">Loading...</span> */}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;