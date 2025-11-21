import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl'
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 -z-10"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className={`w-full ${sizeClasses[size]} bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto relative z-10`}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-black dark:text-white">{title}</h2>
            <button
              onClick={onClose}
              className="h-6 w-6 rounded-full border border-gray-300 dark:border-neutral-700 flex items-center justify-center text-gray-500 dark:text-neutral-400 hover:border-gray-400 dark:hover:border-neutral-500 hover:text-black dark:hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;