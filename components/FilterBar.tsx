'use client';

import type { FilterType } from '@/app/page';

type FilterBarProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
};

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function FilterBar({ filter, onFilterChange, activeCount, completedCount }: FilterBarProps) {
  const counts: Record<FilterType, number | null> = {
    all: null,
    active: activeCount,
    completed: completedCount,
  };

  return (
    <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-4">
      {filters.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onFilterChange(value)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-200 ${
            filter === value
              ? 'bg-white text-violet-600 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {label}
          {counts[value] !== null && (
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs ${
                filter === value
                  ? 'bg-violet-100 text-violet-600'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {counts[value]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
