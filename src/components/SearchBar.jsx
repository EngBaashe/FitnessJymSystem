import React from 'react';

const SearchBar = ({ value, onChange, placeholder }) => {
  const handleChange = (e) => onChange(e.target.value);

  return (
    <div className="relative w-full">
      <input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-white dark:bg-neutral-950/80 border border-gray-300 dark:border-neutral-900 rounded-xl px-3 py-2 text-xs text-black dark:text-neutral-100 placeholder:text-gray-500 dark:placeholder:text-neutral-500 focus:outline-none focus:border-gray-500 dark:focus:border-neutral-500 transition-colors"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-gray-500 dark:text-neutral-500">
        ⌘
      </span>
    </div>
  );
};

export default SearchBar;