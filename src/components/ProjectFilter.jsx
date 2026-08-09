import React from 'react';

export default function ProjectFilter({ categories, activeFilter, onSelectFilter }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectFilter(cat)}
          className={`px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-bold transition-all ${
            activeFilter === cat
              ? 'bg-primary text-on-primary shadow-md'
              : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container border border-outline-variant/40'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
