import React from 'react';

const Badge = ({ status }) => {
  const getBadgeStyles = () => {
    switch (status) {
      case 'Paid':
      case 'Active':
        return 'border-emerald-500/50 text-emerald-300';
      case 'Pending':
        return 'border-amber-500/60 text-amber-300';
      case 'Overdue':
      case 'Inactive':
        return 'border-red-500/60 text-red-300';
      default:
        return 'border-neutral-700 text-neutral-300';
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