import React from 'react';

const SectionHeader = ({ title, subtitle, right }) => {
  return (
    <div className="flex items-center justify-between gap-3 mb-3">
      <div>
        <h2 className="heading-lg">{title}</h2>
        {subtitle && (
          <p className="text-subtle mt-0.5">{subtitle}</p>
        )}
      </div>

      {right && (
        <div className="flex-shrink-0">
          {right}
        </div>
      )}
    </div>
  );
};

export default SectionHeader;