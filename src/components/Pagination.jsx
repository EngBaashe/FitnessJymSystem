import React from 'react';

const Pagination = ({ page, totalPages, onChange }) => {
  const handlePrev = () => page > 1 && onChange(page - 1);
  const handleNext = () => page < totalPages && onChange(page + 1);

  return (
    <div className="flex items-center justify-between mt-2 text-[11px] text-neutral-400">
      <span>
        Page {page} / {totalPages}
      </span>
      
      <div className="flex items-center gap-2">
        <button
          onClick={handlePrev}
          className="px-2 py-1 rounded-full border border-neutral-800 hover:border-neutral-500 hover:text-white disabled:opacity-40 disabled:hover:border-neutral-800 transition-colors"
          disabled={page === 1}
        >
          Prev
        </button>
        
        <button
          onClick={handleNext}
          className="px-2 py-1 rounded-full border border-neutral-800 hover:border-neutral-500 hover:text-white disabled:opacity-40 disabled:hover:border-neutral-800 transition-colors"
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;