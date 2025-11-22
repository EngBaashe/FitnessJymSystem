import React from 'react';

const Pagination = ({ page, totalPages, onChange }) => {
  const handlePrev = () => page > 1 && onChange(page - 1);
  const handleNext = () => page < totalPages && onChange(page + 1);

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => onChange(i)}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            i === page
              ? 'bg-gray-800 text-white shadow-sm'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-between mt-4 px-1">
      <span className="text-sm text-gray-600 dark:text-neutral-400 font-medium">
        Page {page} of {totalPages}
      </span>

      <div className="flex items-center gap-2">
        <button
          onClick={handlePrev}
          className="px-4 py-2 rounded-lg bg-gray-300 text-gray-800 hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
          disabled={page === 1}
        >
          ← Previous
        </button>

        <div className="flex gap-1">
          {renderPageNumbers()}
        </div>

        <button
          onClick={handleNext}
          className="px-4 py-2 rounded-lg bg-gray-300 text-gray-800 hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
          disabled={page === totalPages}
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Pagination;