import React from 'react';

const Badge = ({ status }) => {
  const getBadgeStyles = () => {
    switch (status) {
      case 'Paid':
      case 'Active':
        return 'bg-emerald-500 text-white border-emerald-600';
      case 'Pending':
        return 'bg-amber-500 text-white border-amber-600';
      case 'Overdue':
      case 'Inactive':
        return 'bg-red-500 text-white border-red-600';
      default:
        return 'bg-gray-500 text-white border-gray-600';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-4 py-2 rounded-full border text-sm font-normal shadow-sm ${getBadgeStyles()}`}
    >
      {status}
    </span>
  );
};

export default Badge;