import React from 'react';

const SearchBar = ({ value, onChange, placeholder }) => {
  const handleChange = (e) => onChange(e.target.value);

  return (
    <div className="relative w-full">
      <input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-neutral-950/80 border border-neutral-900 rounded-xl px-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-neutral-500">
        ⌘
      </span>
    </div>
  );
};

export default SearchBar;