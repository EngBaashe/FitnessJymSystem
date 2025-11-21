import React from 'react';

const Badge = ({ status }) => {
  const getBadgeStyles = () => {
    switch (status) {
      case 'Paid':
      case 'Active':
        return 'border-emerald-500/60 text-emerald-600 dark:border-emerald-500/50 dark:text-emerald-300';
      case 'Pending':
        return 'border-amber-500/60 text-amber-600 dark:border-amber-500/60 dark:text-amber-300';
      case 'Overdue':
      case 'Inactive':
        return 'border-red-500/60 text-red-600 dark:border-red-500/60 dark:text-red-300';
      default:
        return 'border-gray-400 text-gray-600 dark:border-neutral-700 dark:text-neutral-300';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] ${getBadgeStyles()}`}
    >
      {status}
    </span>
  );
};

export default Badge;